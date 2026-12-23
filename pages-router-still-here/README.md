# pages-router-still-here

本の第18章のデモです。Pages Router の `getStaticProps`、`getServerSideProps`、ISR、API Routes を動かし、App Router のページ（`app/about`）と同じプロジェクトに混在させます。

```bash
npm install

# ターミナル1（http://localhost:4000）
npm run api

# ターミナル2
npm run build
npm run start
```

ビルド中にも API を呼ぶので、先に API を起動します。http://localhost:3000 を開き、各ページを再読み込みして、画面の時刻とターミナルのログを見ます。`next dev` では `getStaticProps` もアクセスのたびに実行されるので、`next start` で比べてください。

記事を足してから一覧を作り直す例です。

```bash
curl -X POST http://localhost:4000/posts
curl -X POST http://localhost:3000/api/revalidate -H 'x-revalidate-secret: demo-secret'
```
