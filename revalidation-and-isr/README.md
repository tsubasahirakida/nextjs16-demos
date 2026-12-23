# revalidation-and-isr

本の第9章のデモです。記事の API を書き換えて、ページを再検証します。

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
