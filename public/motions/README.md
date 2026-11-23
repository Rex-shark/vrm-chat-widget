# motions/ — 動作檔目錄

放 Mixamo 下載的 FBX 動畫檔。**FBX 不進版控**(Mixamo 授權:可自由使用於自有專案,但不可再散布檔案本身),
每台機器自行下載一次。

## 下載「揮手」(stage.html 的 👋 揮手按鈕用)

1. 開 <https://www.mixamo.com>,用 Adobe 帳號登入(免費)。
2. 搜尋 **Waving**,挑一個順眼的(建議挑幅度小、不誇張的)。
3. 右側 **Download**,設定:
   - Format:**FBX Binary (.fbx)**
   - Pose:**No Character**(舊版介面叫 Skin:Without Skin;只要骨架動作,檔案小很多)
   - 其餘預設(30 fps)
4. 下載後改名為 **`wave.fbx`**,放進本目錄:
   `public/motions/wave.fbx`
5. 重新整理 `http://localhost:5004/stage.html` → 按「👋 揮手」。

## 舞台版用到的動作

| 檔案 | Mixamo 原名 | 長度 | stage.html 按鈕 |
|---|---|---|---|
| `wave.fbx` | Waving | 0.5s(程式重複 4 圈) | 👋 揮手 |
| `looking.fbx` | Looking | 4.8s | 👀 張望 |
| `headshake.fbx` | Thoughtful Head Shake | 3.1s | 🤔 搖頭 |
| `arguing.fbx` | Standing Arguing | 20.8s | 🗯️ 爭論 |
| `crying.fbx` | Crying | 6.3s | 😭 哭哭 |
| `drunk.fbx` | Male Drunk Pack → drunk idle | 7.4s | 🍺 醉醺醺 |
| `dwarfidle.fbx` | Dwarf Idle | 2.0s | 🧍 大爺站 |
| `spellcast.fbx` | Wide Arm Spell Casting | 3.5s | 🪄 施法 |
| `crazygesture.fbx` | Crazy Gesture | 5.0s | 🤪 抓狂 |

檔名規則:**全小寫、不留空格**(下載後改名再放入)。

## 關於 Mixamo 的「Pack」(zip)

搜尋結果有些是**動作包**(如 Male Drunk Pack),下載會是 **zip 內含多個 FBX**。
解壓後挑需要的改名放入即可。注意:**walk / run / turn 這類移動動作會讓角色走離原位**,
對站定的看板娘不適用(zip 裡 12 個只取了原地的 drunk idle)。

## 之後要加新動作

1. 同樣方式下載 FBX 放進來(取有意義的檔名,例如 `bow.fbx`)。
2. 在 `stage.html` 的 `MOTIONS` 表加一行,例如:`bow: { url: './motions/bow.fbx', speed: 1.0 }`
   (可選 `repeat`:重複圈數,短 clip 用;`tehe: true`:揮手專用俏皮臉)。
3. 呼叫 `playMotion('bow')`(或再加一顆按鈕)。
