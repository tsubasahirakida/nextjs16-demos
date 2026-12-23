# route-handlers

本の第12章のデモです。webhook、RSS、CSV のダウンロード、ブラウザからの検索を Route Handlers で作ります。

```bash
npm install

# ターミナル1（http://localhost:4000）
npm run cms

# ターミナル2
rm -r .next   # 前の結果があるときだけ
npm run build
npm run start
```

ターミナル3で、記事を書き換えて webhook を送ります。

```bash
curl -X POST http://localhost:4000/posts/1/edit
npm run webhook -- --bad   # 署名が違うので 401
npm run webhook
```

`http://localhost:3000/` と `/rss.xml` を再読み込みして比べます。
