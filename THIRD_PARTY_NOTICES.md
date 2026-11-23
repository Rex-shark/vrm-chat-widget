# 第三方聲明（Third-Party Notices）

本專案的程式碼以 MIT 授權釋出（見 `LICENSE`），版權屬於 Rex。以下是專案中使用或依賴的第三方程式碼與素材。

## 隨 repo 提供的第三方程式碼

### pixiv/three-vrm 範例程式

- 檔案：`public/humanoidAnimation/loadMixamoAnimation.js`、`public/humanoidAnimation/mixamoVRMRigMap.js`（未修改）
- 來源：<https://github.com/pixiv/three-vrm>（`packages/three-vrm-core/examples/humanoidAnimation/`）
- 授權：MIT License

```
Copyright (c) 2019-2026 pixiv Inc.

MIT License

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## 執行時從 CDN 載入（不隨 repo 散布）

| 套件 | 版本 | 授權 |
|---|---|---|
| [three.js](https://github.com/mrdoob/three.js) | 0.180.0 | MIT |
| [@pixiv/three-vrm](https://github.com/pixiv/three-vrm) | 3.5.4 | MIT |

## 需自行下載的素材（不隨 repo 散布）

- **VRoid Hub 角色模型**：AvatarSample（VRoid Project）、Emy（Hime11）、クヌギ（カレー舌）、燈水梔子（毒毒）。授權屬於各原作者，下載點與條件見 `public/models/README.md`。
- **Mixamo 動作**（Adobe）：可免費用於個人與商業專案，但不可把動作檔本身再散布。下載方式見 `public/motions/README.md`。

## 外部服務（另行安裝，不隨 repo 散布）

| 服務 | 用途 | 授權 |
|---|---|---|
| [Ollama](https://github.com/ollama/ollama) | 本機 LLM | MIT（所用語言模型各有授權） |
| [openai-edge-tts](https://github.com/travisvn/openai-edge-tts)（使用 [Rex-shark/openai-edge-tts](https://github.com/Rex-shark/openai-edge-tts/tree/fixes) 的 fork） | 文字轉語音 | GPL-3.0 |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | 語音轉文字 | MIT |

openai-edge-tts 使用的是 Microsoft Edge 的線上朗讀服務，並非官方開放的 API，可能隨時失效，不建議用在正式商業產品。商用可改接 Azure AI Speech 等正式服務，只需調整 `server.mjs` 的 `/tts` 代理目標。
