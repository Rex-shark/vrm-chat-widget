# VRM Chat Widget

會聊天、會說話、有表情的 3D 虛擬角色。在瀏覽器用 [three-vrm](https://github.com/pixiv/three-vrm) 顯示 VRM 模型，串接三個服務：

- **LLM**：本機 [Ollama](https://ollama.com/)，對話內容不經過雲端 AI 服務。
- **STT**：本機 [whisper.cpp](https://github.com/ggml-org/whisper.cpp)，錄音不會離開你的電腦。
- **TTS**：作者 fork 並修正的 [openai-edge-tts](https://github.com/Rex-shark/openai-edge-tts/tree/fixes)，免費使用微軟 Edge 的線上朗讀聲音。要唸的回覆文字會送到微軟。

提供兩種顯示模式：

- **舞台版**（`stage.html`）：全畫面展示，可切換角色、表情和動作，支援語音輸入。
- **泡泡版**（`widget.html`）：縮在網頁右下角的虛擬助理，複製一個區塊就能嵌入任何頁面。

| 舞台版 | 泡泡版 |
|---|---|
| ![舞台版](docs/images/screenshot-stage.png) | ![泡泡版](docs/images/screenshot-widget.png) |

截圖中的角色是 VRoid Project 的 [AvatarSample_A](https://hub.vroid.com/en/characters/2175138617022572467/models/8658222406251251582)，屬於第三方模型，需要自行下載，見[角色與動作](#角色與動作)。

## 功能

- **AI 對話**：透過 Ollama 呼叫本機 LLM。回覆開頭帶情緒標籤（例如 `[happy]`），角色會依此換表情。
- **語音與對嘴**：回覆用 TTS 唸出來，Web Audio `AnalyserNode` 即時取音量驅動嘴型。微軟朗讀服務偶爾會失敗，伺服器會自動重試。
- **語音輸入**（舞台版）：🎤 錄音後在前端轉成 16kHz mono WAV，送到 whisper.cpp 辨識，文字填入輸入框讓你確認再送出。
- **待機動作**：呼吸、重心晃動、自動眨眼、偶爾瞟別處、手部小動作。
- **互動**：視線跟著滑鼠；點角色的頭會害羞。
- **動作播放**（舞台版）：載入 Mixamo FBX 動作，即時重定向到 VRM 骨架。
- **多角色**：選單切換角色，選擇會記在瀏覽器裡；新增角色只要加一筆設定。

### 表情

六種表情可以用按鈕切換，AI 回覆時也會依情緒標籤自動換上，維持約 7 秒後淡回平常。

![六種表情：平常、開心、生氣、難過、放鬆、驚訝](docs/images/expressions.png)

### 動作（舞台版）

九個 Mixamo 動作，一鍵播放，播完自動淡回待機。動作檔需自行下載，見 [`public/motions/README.md`](public/motions/README.md)。

![九個動作：揮手、張望、搖頭、爭論、哭哭、醉醺醺、大爺站、施法、抓狂](docs/images/motions.png)

為了看清全身，動作圖拍攝時把鏡頭拉得比舞台版預設更遠，也隱藏了操作介面。

## 架構

```mermaid
flowchart LR
  B[瀏覽器<br/>stage.html / widget.html] -- 靜態檔 --> S[server.mjs]
  B -- POST /chat --> S -- OpenAI 相容 API --> O[Ollama]
  B -- POST /tts --> S --> T[openai-edge-tts<br/>Rex-shark fork] --> M[(微軟 Edge<br/>線上朗讀)]
  B -- POST /stt --> S --> W[whisper.cpp server]
```

`server.mjs` 是零相依的 Node 伺服器，負責供應 `public/` 的靜態檔，並把 `/chat`、`/tts`、`/stt` 同源代理到本機服務，避開瀏覽器的 CORS 限制。某個服務沒開時只有對應功能失效，其餘照常運作。

三個服務都跑在本機，只有 TTS 會再連到微軟的線上朗讀服務。

## 快速開始

需要 Node.js 18 以上。

```bash
npm start
```

開啟 <http://127.0.0.1:5004/>。只啟動這一步就能看到角色和待機動作；要對話和語音，再啟動下面的服務。

### 1. LLM：Ollama

安裝 [Ollama](https://ollama.com/) 後下載一個模型，並用 `OLLAMA_MODEL` 指定：

```bash
ollama pull gemma4:e4b
```

```bash
OLLAMA_MODEL=gemma4:e4b npm start
```

預設模型是 `gemma4:26b-mlx-bf16`（作者開發時使用，約 52 GB）。記憶體不夠的話請換成較小的模型。

### 2. TTS：openai-edge-tts（作者的 fork）

本專案使用作者 fork 的 [Rex-shark/openai-edge-tts](https://github.com/Rex-shark/openai-edge-tts/tree/fixes)（`fixes` 分支），**不要用原作者 [travisvn/openai-edge-tts](https://github.com/travisvn/openai-edge-tts) 的官方映像**：官方映像裡的 edge-tts 版本太舊，會被微軟朗讀服務拒絕（WebSocket 403），TTS 一律回 500。

fork 合併了上游尚未收下的三個修正：

- 鎖定 edge-tts 7.3.1，修好 403（上游 PR #62）
- SSE 串流修正（#64）
- PCM 低延遲串流（#63）

Docker 可以直接從 GitHub 建置，不必先 clone：

```bash
docker build --build-arg INSTALL_FFMPEG=true -t openai-edge-tts-fork "https://github.com/Rex-shark/openai-edge-tts.git#fixes"
```

```bash
docker run -d --name openai-edge-tts-c -p 5050:5050 --restart unless-stopped openai-edge-tts-fork
```

`INSTALL_FFMPEG=true` 會一併裝 ffmpeg，用來輸出 mp3 以外的格式（例如 pcm）。只用 mp3 的話可以省略。

### 3. STT：whisper.cpp（選用，舞台版的 🎤 按鈕）

依 [whisper.cpp](https://github.com/ggml-org/whisper.cpp) 的說明編譯並下載模型，然後啟動 server：

```bash
./build/bin/whisper-server -m models/ggml-large-v3-turbo.bin --port 8791
```

Whisper 的中文輸出常是簡體字，目前前端沒有做簡轉繁。

### 環境變數

| 變數 | 預設值 | 說明 |
|---|---|---|
| `PORT` | `5004` | 伺服器埠號（也可用 `npm start -- 5099`） |
| `HOST` | `127.0.0.1` | 監聽位址；要讓區網連線請設 `0.0.0.0` |
| `OLLAMA_URL` | `http://localhost:11434/v1/chat/completions` | LLM 端點 |
| `OLLAMA_MODEL` | `gemma4:26b-mlx-bf16` | LLM 模型名稱 |
| `TTS_URL` | `http://localhost:5050/v1/audio/speech` | TTS 端點 |
| `TTS_KEY` | `your_api_key_here` | TTS API key |
| `TTS_RETRIES` | `2` | TTS 回 5xx 時最多重試幾次（微軟朗讀服務偶爾失敗，重送通常就好）；設 `0` 關閉 |
| `STT_URL` | `http://127.0.0.1:8791/inference` | STT 端點 |
| `STT_URL_FALLBACK` | `http://127.0.0.1:8792/inference` | STT 主要端點連不上時改用 |

## 角色與動作

repo 內附作者自製的 **Lumi 系列**四個角色，clone 下來就能用。

另外支援四個 VRoid Hub 上的第三方角色，授權屬於原作者，不隨 repo 散布。沒下載的角色會在選單裡顯示「（未下載）」。下載點與授權條件見 [`public/models/README.md`](public/models/README.md)。

舞台版的 9 個動作按鈕使用 Mixamo 動作，依授權不能再散布，需要自行免費下載。步驟見 [`public/motions/README.md`](public/motions/README.md)。

## 嵌入到自己的網頁

泡泡版的掛件就是 `widget.html` 裡的 `#widget` 區塊，連同它的樣式和 `<script type="module">` 一起複製到你的頁面即可。頁面需要由 `server.mjs`（或任何提供相同 `/chat`、`/tts` 代理的後端）供應。

## 目錄結構

```
server.mjs                靜態檔＋同源代理
public/
  index.html              首頁（選擇顯示模式）
  stage.html              舞台版
  widget.html             泡泡版
  avatar-modules.js       角色設定與切換
  humanoidAnimation/      Mixamo → VRM 動作重定向（pixiv/three-vrm 範例程式）
  models/                 角色模型
  motions/                動作檔（需自行下載）
```

## 授權

- 程式碼：[MIT](LICENSE)，© 2026 Rex
- Lumi 系列模型：授權寫在模型內嵌的 VRM meta，可商用、可改作與再散布，**需署名**。詳見 [`public/models/README.md`](public/models/README.md)
- 第三方程式碼與素材：見 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)
