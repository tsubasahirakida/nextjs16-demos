# cache-components-migration

本の第17章のデモです。第9章のデモ（`revalidation-and-isr`）を、Cache Components を有効にした形に移しています。`/now`、`/stats`、`/memo` は移行の確認のために足したページです。

ビルド中にも API を呼ぶので、先に API を起動します。起動していないと、ビルドは失敗します。

```bash
npm install

# ターミナル1（http://localhost:4000）
npm run api

# ターミナル2
rm -r .next   # 前の結果があるときだけ
npm run build
npm run start
```

ターミナル3で、記事を書き換えて再検証します。

```bash
curl -X POST http://localhost:4000/posts/1/edit
curl -X POST http://localhost:3000/api/revalidate \
  -H 'x-revalidate-secret: demo-secret' \
  -d '{"tag":"posts"}'
```

記事を足してから、`.next` を消さずにビルドし直すと、一覧が古いままになる様子を確かめられます。

```bash
curl -X POST http://localhost:4000/posts
npm run build
```
