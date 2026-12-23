# where-cache-lives

本の第8章のデモです。サーバの `fetch` の結果と HTML が、いつファイルに書かれるかを確かめます。

```bash
npm install

# ターミナル1（http://localhost:4000）
npm run api

# ターミナル2
rm -r .next   # 前の結果があるときだけ
npm run build
npm run cache  # .next の中のキャッシュを一覧にする
npm run start
```
