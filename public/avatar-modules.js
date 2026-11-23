const STORAGE_KEY = 'vrm-chat-widget.active-avatar';   // 未指定 storageKey 時使用

// 前四個是本專案自製的 Lumi 系列（隨 repo 提供）；第一個是預設角色。
export const AVATAR_MODULES = Object.freeze( [
	Object.freeze( {
		id: 'lumi-q',
		label: 'Lumi(圖轉3D-Astra)',
		modelUrl: './models/lumi-q-expressive.vrm',
		pose: Object.freeze( {
			leftUpperArmZ: -1.02,
			rightUpperArmZ: 1.02,
			leftLowerArmZ: 0,
			rightLowerArmZ: 0,
		} ),
		camera: Object.freeze( {
			stageDistanceScale: 3.0,
			stageFocusFactor: 0.05,
			widgetDistance: 1.75,
			widgetFocusOffset: -0.1,
		} ),
		expressions: Object.freeze( {
			happy: 'happy',
			angry: 'angry',
			sad: 'sad',
			relaxed: 'relaxed',
			Surprised: 'surprised',
			mouth: 'aa',
			blink: 'blink',
			playfulMouth: 'ih',
		} ),
	} ),
	Object.freeze( {
		id: 'lumi',
		label: 'Lumi(Astra)',
		modelUrl: './models/lumi-minimal.vrm',
		pose: Object.freeze( {
			leftUpperArmZ: -1.02,
			rightUpperArmZ: 1.02,
			leftLowerArmZ: 0,
			rightLowerArmZ: 0,
		} ),
		camera: Object.freeze( {
			stageDistanceScale: 2.05,
			stageFocusFactor: 0.28,
			widgetDistance: 2.45,
			widgetFocusOffset: -0.08,
		} ),
		expressions: Object.freeze( {
			happy: 'happy',
			angry: 'angry',
			sad: 'sad',
			relaxed: Object.freeze( { name: 'happy', scale: 0.35 } ),
			Surprised: Object.freeze( { name: 'oh', scale: 0.9 } ),
			mouth: 'aa',
			blink: 'blink',
			playfulMouth: 'ih',
		} ),
	} ),
	Object.freeze( {
		id: 'lumi-q2',
		label: 'Lumi(圖轉3D)',
		modelUrl: './models/lumi-q-minimal.vrm',
		pose: Object.freeze( {
			leftUpperArmZ: -1.02,
			rightUpperArmZ: 1.02,
			leftLowerArmZ: 0,
			rightLowerArmZ: 0,
		} ),
		camera: Object.freeze( {
			stageDistanceScale: 3.0,
			stageFocusFactor: 0.05,
			widgetDistance: 1.75,
			widgetFocusOffset: -0.1,
		} ),
		// Original Q model: body rig only, without facial morph targets.
		expressions: Object.freeze( {} ),
	} ),
	Object.freeze( {
		id: 'lumi-2',
		label: 'Lumi(Fable)',
		modelUrl: './models/lumi-2.vrm',
		pose: Object.freeze( {
			leftUpperArmZ: -1.2,
			rightUpperArmZ: 1.2,
			leftLowerArmZ: 0,
			rightLowerArmZ: 0,
		} ),
		camera: Object.freeze( {
			stageDistanceScale: 0.95,
			stageFocusFactor: 0.3,
			widgetDistance: 1.2,
			widgetFocusOffset: -0.04,
		} ),
		// CH_CyberNeko conversion: body + finger rig only, without facial morph targets.
		expressions: Object.freeze( {} ),
	} ),
	Object.freeze( {
		// 第三方模型：不隨 repo 散布，下載方式見 models/README.md
		thirdParty: true,
		id: 'avatar-sample',
		label: 'AvatarSample',
		modelUrl: './models/avatar-sample-a.vrm',
		pose: Object.freeze( {
			leftUpperArmZ: 1.25,
			rightUpperArmZ: -1.25,
			leftLowerArmZ: 0.2,
			rightLowerArmZ: -0.2,
		} ),
		camera: Object.freeze( {
			stageDistanceScale: 1.15,
			stageFocusFactor: 0.28,
			widgetDistance: 1.15,
			widgetFocusOffset: -0.12,
		} ),
		expressions: Object.freeze( {
			happy: 'happy',
			angry: 'angry',
			sad: 'sad',
			relaxed: 'relaxed',
			Surprised: 'Surprised',
			mouth: 'aa',
			blink: 'blink',
			playfulMouth: 'ih',
		} ),
	} ),
	Object.freeze( {
		// 第三方模型：不隨 repo 散布，下載方式見 models/README.md
		thirdParty: true,
		id: 'emy',
		label: 'Emy',
		modelUrl: './models/emy.vrm',
		pose: Object.freeze( {
			leftUpperArmZ: -1.25,
			rightUpperArmZ: 1.25,
			leftLowerArmZ: -0.2,
			rightLowerArmZ: 0.2,
		} ),
		camera: Object.freeze( {
			stageDistanceScale: 1.15,
			stageFocusFactor: 0.28,
			widgetDistance: 1.15,
			widgetFocusOffset: -0.12,
		} ),
		expressions: Object.freeze( {
			happy: 'happy',
			angry: 'angry',
			sad: 'sad',
			relaxed: 'relaxed',
			Surprised: 'surprised',
			mouth: 'aa',
			blink: 'blink',
			playfulMouth: 'ih',
		} ),
	} ),
	Object.freeze( {
		// 第三方模型：不隨 repo 散布，下載方式見 models/README.md
		thirdParty: true,
		id: 'kunugi',
		label: 'クヌギ',
		modelUrl: './models/kunugi.vrm',
		pose: Object.freeze( {
			leftUpperArmZ: -1.25,
			rightUpperArmZ: 1.25,
			leftLowerArmZ: -0.2,
			rightLowerArmZ: 0.2,
		} ),
		camera: Object.freeze( {
			stageDistanceScale: 1.15,
			stageFocusFactor: 0.28,
			widgetDistance: 1.15,
			widgetFocusOffset: -0.12,
		} ),
		expressions: Object.freeze( {
			happy: 'happy',
			angry: 'angry',
			sad: 'sad',
			relaxed: 'relaxed',
			Surprised: 'surprised',
			mouth: 'aa',
			blink: 'blink',
			playfulMouth: 'ih',
		} ),
	} ),
	Object.freeze( {
		// 第三方模型：不隨 repo 散布，下載方式見 models/README.md
		thirdParty: true,
		id: 'm3',
		label: '燈水梔子',
		modelUrl: './models/m3.vrm',
		pose: Object.freeze( {
			leftUpperArmZ: -1.25,
			rightUpperArmZ: 1.25,
			leftLowerArmZ: -0.2,
			rightLowerArmZ: 0.2,
		} ),
		camera: Object.freeze( {
			stageDistanceScale: 1.15,
			stageFocusFactor: 0.28,
			widgetDistance: 1.25,
			widgetFocusOffset: 0.06,
		} ),
		expressions: Object.freeze( {
			happy: 'happy',
			angry: 'angry',
			sad: 'sad',
			relaxed: 'relaxed',
			Surprised: 'surprised',
			mouth: 'aa',
			blink: 'blink',
			playfulMouth: 'ih',
		} ),
	} ),
] );

export function getAvatarModule( id ) {
	return AVATAR_MODULES.find( avatar => avatar.id === id ) || AVATAR_MODULES[ 0 ];
}

// 決定一開始要載入的角色，優先順序：上次選的 → 該頁預設角色（defaultId）→ 第一個可用的角色。
// available 為 detectAvailableAvatars() 的結果；沒下載的角色會被跳過。
// 各頁可傳自己的 storageKey，讓舞台版和泡泡版各自記住選擇。
export function getInitialAvatarModule( available, { storageKey = STORAGE_KEY, defaultId } = {} ) {
	let stored = null;
	try {
		stored = localStorage.getItem( storageKey );
	} catch {
		// Storage can be unavailable in privacy-restricted browser contexts.
	}
	const isAvailable = avatar => ! available || available.has( avatar.id );
	const preferred = [ stored, defaultId ]
		.map( id => AVATAR_MODULES.find( avatar => avatar.id === id ) )
		.filter( Boolean );
	return preferred.find( isAvailable ) || AVATAR_MODULES.find( isAvailable ) || AVATAR_MODULES[ 0 ];
}

// 以 HEAD 請求確認各角色的模型檔是否存在，回傳可用角色 id 的 Set。
// 第三方模型不隨 repo 散布，沒下載的角色會在選單裡停用。
export async function detectAvailableAvatars() {
	const results = await Promise.all( AVATAR_MODULES.map( async avatar => {
		try {
			const res = await fetch( avatar.modelUrl, { method: 'HEAD' } );
			return res.ok ? avatar.id : null;
		} catch {
			return null;
		}
	} ) );
	return new Set( results.filter( Boolean ) );
}

export function rememberAvatarModule( avatar, storageKey = STORAGE_KEY ) {
	try {
		localStorage.setItem( storageKey, avatar.id );
	} catch {
		// Storage can be unavailable in privacy-restricted browser contexts.
	}
}

export function populateAvatarSelect( select, selectedId, available ) {
	select.replaceChildren( ...AVATAR_MODULES.map( avatar => {
		const option = document.createElement( 'option' );
		option.value = avatar.id;
		option.textContent = avatar.label;
		if ( available && ! available.has( avatar.id ) ) {
			option.disabled = true;
			option.textContent += '（未下載）';
			option.title = '第三方模型未隨專案提供，下載方式見 models/README.md';
		}
		return option;
	} ) );
	select.value = getAvatarModule( selectedId ).id;
}

function getExpressionBinding( avatar, logicalName ) {
	const configured = avatar.expressions[ logicalName ];
	if ( ! configured ) return null;
	if ( typeof configured === 'string' ) return { name: configured, scale: 1 };
	return { name: configured.name, scale: configured.scale ?? 1 };
}

export function setAvatarExpression( manager, avatar, logicalName, value ) {
	const binding = getExpressionBinding( avatar, logicalName );
	if ( ! binding ) return;
	manager.setValue( binding.name, Math.max( 0, Math.min( 1, value * binding.scale ) ) );
}

export function applyAvatarExpressions( manager, avatar, logicalValues ) {
	const output = new Map();
	for ( const [ logicalName, value ] of Object.entries( logicalValues ) ) {
		const binding = getExpressionBinding( avatar, logicalName );
		if ( ! binding ) continue;
		const scaled = Math.max( 0, Math.min( 1, value * binding.scale ) );
		output.set( binding.name, Math.max( output.get( binding.name ) || 0, scaled ) );
	}

	const names = new Set( Object.keys( logicalValues )
		.map( logicalName => getExpressionBinding( avatar, logicalName )?.name )
		.filter( Boolean ) );
	for ( const name of names ) manager.setValue( name, output.get( name ) || 0 );
}
