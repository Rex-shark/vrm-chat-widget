# models/ — 角色模型

## 隨專案提供（自製）

| 選單名稱 | 檔案 | 說明 |
|---|---|---|
| Lumi(圖轉3D-Astra) | `lumi-q-expressive.vrm` | Q 版，含眨眼、視線、情緒、口型與五指骨架（預設角色） |
| Lumi(Astra) | `lumi-minimal.vrm` | 一般比例，含眨眼、情緒與口型 |
| Lumi(圖轉3D) | `lumi-q-minimal.vrm` | Q 版原始外觀，只有身體骨架，沒有臉部表情 |
| Lumi(Fable) | `lumi-2.vrm` | 一般比例，身體與五指骨架，沒有臉部表情 |

Lumi 系列由作者 Rex 製作，授權寫在模型內嵌的 VRM meta（[VRM Public License 1.0](https://vrm.dev/licenses/1.0/)）：

- 任何人都可以使用、扮演這個角色
- 個人與法人皆可商用
- 可以修改，修改後也可以再散布
- **必須署名**（標示作者 Rex）
- 不可用於過度暴力、過度性表現、政治或宗教、反社會或仇恨用途

## 第三方模型（需自行下載）

以下模型的授權屬於原作者，**不隨本 repo 散布**。沒有下載的角色，選單裡會顯示「（未下載）」且無法選取。

下載方式：到 VRoid Hub 頁面下載 VRM，依下表改名後放進本目錄，重新整理頁面即可。

| 選單名稱 | 放置檔名 | 作者 | 商用 | 下載頁 |
|---|---|---|---|---|
| AvatarSample | `avatar-sample-a.vrm` | VRoid Project | 個人、法人皆可 | [VRoid Hub](https://hub.vroid.com/en/characters/2175138617022572467/models/8658222406251251582) |
| Emy | `emy.vrm` | Hime11 | 個人、法人皆可 | [VRoid Hub](https://hub.vroid.com/en/characters/3484567746002090429/models/8875933466969945549) |
| クヌギ | `kunugi.vrm` | カレー舌 | ⚠️ 僅個人營利，**法人不可** | [VRoid Hub](https://hub.vroid.com/en/characters/7784120091053583571/models/2388130553670243196) |
| 燈水梔子 | `m3.vrm` | 毒毒 | 個人、法人皆可 | [VRoid Hub](https://hub.vroid.com/en/characters/846630391686337602/models/3247809799005491310) |

商用欄位依各模型內嵌的 VRM meta 整理。實際使用條件以 VRoid Hub 頁面上的最新說明為準。

## 新增角色

1. 把 VRM 模型放進本目錄。
2. 在 `public/avatar-modules.js` 的 `AVATAR_MODULES` 加一筆設定：模型路徑、待機手臂角度、舞台與泡泡的相機距離、表情對應。
3. 重新整理頁面，舞台版和泡泡版的角色選單都會出現新選項。

模型必須是真正的 VRM（含 VRM extension），把一般 GLB 改副檔名是不行的。
