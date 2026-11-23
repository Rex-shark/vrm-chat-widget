// 極簡零相依伺服器：供應 public/ 靜態檔 + 同源代理 TTS／Chat／STT（避開 CORS）
//  /tts  → openai-edge-tts（預設 :5050）   文字轉語音
//  /chat → Ollama（預設 :11434）           LLM 對話（OpenAI 相容端點）
//  /stt  → whisper.cpp server（預設 :8791） 語音轉文字
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname( fileURLToPath( import.meta.url ) );
const ROOT = path.join( __dirname, 'public' );

const PORT = Number( process.env.PORT || process.argv[ 2 ] || 5004 );
const HOST = process.env.HOST || '127.0.0.1';   // 預設只開放本機；要讓區網連線請設 HOST=0.0.0.0
const TTS_URL = process.env.TTS_URL || 'http://localhost:5050/v1/audio/speech';
const TTS_KEY = process.env.TTS_KEY || 'your_api_key_here';
const TTS_RETRIES = Math.max( 0, Number( process.env.TTS_RETRIES ?? 2 ) || 0 );  // TTS 回 5xx 時最多再試幾次
const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434/v1/chat/completions';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'gemma4:26b-mlx-bf16';
const STT_URL = process.env.STT_URL || 'http://127.0.0.1:8791/inference';                    // 主要 STT 端點
const STT_URL_FALLBACK = process.env.STT_URL_FALLBACK || 'http://127.0.0.1:8792/inference';  // 主要端點連不上時改用

const MIME = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript', '.mjs': 'text/javascript',
	'.css': 'text/css', '.json': 'application/json',
	'.glb': 'model/gltf-binary', '.vrm': 'application/octet-stream',
	'.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
	'.wasm': 'application/wasm', '.hdr': 'application/octet-stream',
};

// 讀取整包 request body（字串，供 JSON 端點用）
function readBody( req ) {
	return new Promise( ( resolve ) => {
		let b = '';
		req.on( 'data', c => b += c );
		req.on( 'end', () => resolve( b ) );
	} );
}

// 讀取整包 request body（Buffer，供 multipart 二進位用——字串版會毀損音檔）
function readBodyBuffer( req ) {
	return new Promise( ( resolve ) => {
		const chunks = [];
		req.on( 'data', c => chunks.push( c ) );
		req.on( 'end', () => resolve( Buffer.concat( chunks ) ) );
	} );
}

const server = http.createServer( async ( req, res ) => {

	// ---- TTS 代理 ----
	if ( req.method === 'POST' && req.url === '/tts' ) {
		try {
			const body = await readBody( req );
			// 微軟朗讀服務偶爾會失敗（openai-edge-tts 回 500，例如 NoAudioReceived），通常重送就好。
			// 只有 5xx 才重試；4xx 是請求本身有問題，連不上（服務沒開）則直接回 502。
			let upstream, buf;
			for ( let attempt = 0; ; attempt ++ ) {
				upstream = await fetch( TTS_URL, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${ TTS_KEY }` },
					body,
				} );
				buf = Buffer.from( await upstream.arrayBuffer() );
				if ( upstream.status < 500 || attempt >= TTS_RETRIES ) break;
				console.warn( `TTS ${ upstream.status }，重試 ${ attempt + 1 }/${ TTS_RETRIES }` );
				await new Promise( r => setTimeout( r, 300 * ( attempt + 1 ) ) );
			}
			res.writeHead( upstream.status, { 'Content-Type': upstream.headers.get( 'content-type' ) || 'audio/mpeg' } );
			res.end( buf );
		} catch ( e ) {
			res.writeHead( 502, { 'Content-Type': 'application/json' } );
			res.end( JSON.stringify( { error: 'TTS proxy failed（openai-edge-tts 是否啟動?）', detail: String( e ) } ) );
		}
		return;
	}

	// ---- LLM 對話代理（→ Ollama）----
	if ( req.method === 'POST' && req.url === '/chat' ) {
		try {
			const payload = JSON.parse( ( await readBody( req ) ) || '{}' );
			const upstream = await fetch( OLLAMA_URL, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify( { model: OLLAMA_MODEL, messages: payload.messages || [], stream: false } ),
			} );
			res.writeHead( upstream.status, { 'Content-Type': 'application/json' } );
			res.end( await upstream.text() );
		} catch ( e ) {
			res.writeHead( 502, { 'Content-Type': 'application/json' } );
			res.end( JSON.stringify( { error: 'Ollama proxy failed（Ollama 是否啟動?）', detail: String( e ) } ) );
		}
		return;
	}

	// ---- STT 代理（→ whisper-server，multipart 原樣轉發）----
	if ( req.method === 'POST' && req.url === '/stt' ) {
		try {
			const body = await readBodyBuffer( req );
			const opts = {
				method: 'POST',
				headers: { 'Content-Type': req.headers[ 'content-type' ] || 'application/octet-stream' },
				body,
			};
			let upstream;
			try {
				upstream = await fetch( STT_URL, opts );
			} catch {
				upstream = await fetch( STT_URL_FALLBACK, opts ); // 主要端點沒開 → 改用備援端點
			}
			res.writeHead( upstream.status, { 'Content-Type': upstream.headers.get( 'content-type' ) || 'application/json' } );
			res.end( await upstream.text() );
		} catch ( e ) {
			res.writeHead( 502, { 'Content-Type': 'application/json' } );
			res.end( JSON.stringify( { error: 'STT proxy failed（whisper.cpp server 是否啟動?）', detail: String( e ) } ) );
		}
		return;
	}

	// ---- 靜態檔 ----
	let urlPath;
	try {
		urlPath = decodeURIComponent( req.url.split( '?' )[ 0 ] );
	} catch {
		res.writeHead( 400 ); res.end( 'Bad request' ); return;
	}
	if ( urlPath === '/' ) urlPath = '/index.html';
	const filePath = path.join( ROOT, path.normalize( urlPath ) );
	if ( ! filePath.startsWith( ROOT + path.sep ) ) { res.writeHead( 403 ); res.end( 'Forbidden' ); return; }

	sendFile( filePath, req.method === 'HEAD', res );

} );

// 串流回應檔案；HEAD 只回標頭（前端用來偵測模型檔是否存在）。
// 若找不到且沒有副檔名，補 .html 再試（讓 /stage 也能對到 stage.html）
function sendFile( filePath, headOnly, res, triedHtml = false ) {
	fs.stat( filePath, ( err, stat ) => {
		if ( err || ! stat.isFile() ) {
			if ( ! triedHtml && path.extname( filePath ) === '' ) {
				return sendFile( filePath + '.html', headOnly, res, true );
			}
			res.writeHead( 404 ); res.end( 'Not found' );
			return;
		}
		res.writeHead( 200, {
			'Content-Type': MIME[ path.extname( filePath ) ] || 'application/octet-stream',
			'Content-Length': stat.size,
		} );
		if ( headOnly ) { res.end(); return; }
		fs.createReadStream( filePath ).pipe( res );
	} );
}

server.listen( PORT, HOST, () => {
	console.log( `vrm-chat-widget: http://${ HOST }:${ PORT }/  (Chat → ${ OLLAMA_URL } [${ OLLAMA_MODEL }] / TTS → ${ TTS_URL } / STT → ${ STT_URL })` );
} );
