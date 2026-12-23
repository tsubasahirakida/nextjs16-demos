# practical-parts

本の第15章のデモです。環境変数、画像、フォント、メタデータ、OG 画像、sitemap と robots を確かめます。

ビルドには Google Fonts への接続が必要です。

```bash
npm install
NEXT_PUBLIC_LABEL=ビルド時 LABEL=ビルド時 npm run build
NEXT_PUBLIC_LABEL=起動時 LABEL=起動時 npm run start
```

`/env` で、どの値がビルド時に決まるかを比べます。`/` を表示した後、`.next/cache/images` に変換された画像ができます。

## 見本画像の作り直し

`app/photo.jpg`（2400×1350、JPEG の品質60）は、Next.js と一緒に入る `sharp` で、次のコマンドから作りました。

```bash
node -e '
const sharp = require("sharp")
const w = 2400, h = 1350
const buf = Buffer.alloc(w * h * 3)
let seed = 1
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  seed = (seed * 16807) % 2147483647
  const n = seed % 25
  const i = (y * w + x) * 3
  buf[i] = (x * 230) / w + n
  buf[i + 1] = (y * 230) / h + n
  buf[i + 2] = 140 + n
}
sharp(buf, { raw: { width: w, height: h, channels: 3 } }).jpeg({ quality: 60 }).toFile("app/photo.jpg")
'
```
