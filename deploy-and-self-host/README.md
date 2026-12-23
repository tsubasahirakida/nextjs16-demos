# deploy-and-self-host

本の第19章のデモです。同じアプリを、`next start`、`output: 'standalone'`、`output: 'export'` の3通りでビルドします。出力の形は、環境変数 `NEXT_OUTPUT` で切り替えます（macOS と Linux の書き方です）。

`page.dynamic.tsx` と `route.dynamic.ts` は、サーバが要るファイルです。静的エクスポートのときだけ対象から外すための、このデモ用の名前です。

```bash
npm install

# next start
npm run build
npm run start

# standalone（public と .next/static は手でコピーする）
NEXT_OUTPUT=standalone NEXT_PUBLIC_APP_ENV=staging npm run build
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
APP_ENV=production NEXT_PUBLIC_APP_ENV=production node .next/standalone/server.js

# 静的エクスポート（out/ に出力される）
rm -r .next
NEXT_OUTPUT=export npm run build
```

再検証の受け口は、次のように呼びます。

```bash
curl -X POST http://localhost:3000/api/revalidate -H 'x-revalidate-secret: demo-secret'
```
