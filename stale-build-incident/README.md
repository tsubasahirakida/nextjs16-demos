# stale-build-incident

本の第10章のデモです。CMS の slug を変えて2回ビルドし、古い一覧が残るのを確かめます。

- `/before`：オプションなしの `fetch`
- `/after`：`node:http` で取得

```bash
npm install

# ターミナル1（http://localhost:4000）
npm run cms

# ターミナル2
rm -r .next   # 前の結果があるときだけ
npm run build
npm run cache

curl -X POST http://localhost:4000/articles/hello/rename -d '{"slug":"hello-nextjs"}'

npm run build
npm run start
```

`/before` と `/after` を比べます。CMS を起動し直すと、記事は最初の状態に戻ります。

記事を足す場合は次のとおりです。

```bash
curl -X POST http://localhost:4000/articles -d '{"slug":"third","title":"3本目の記事"}'
```
