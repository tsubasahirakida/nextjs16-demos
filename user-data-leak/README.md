# user-data-leak

本の第13章のデモです。ある利用者のデータが、他の利用者に見えてしまう書き方を再現します。

- `/`：データアクセス層で確かめ、画面に出す値だけを返す
- `/module`：モジュールの変数に保存する（まねしてはいけない）
- `/unstable`：利用者がキーに入らない `unstable_cache`（まねしてはいけない）
- `/force-cache`：利用者をヘッダに入れた `force-cache`（混ざらないが、応答がファイルに残る）
- `/props`：API の応答を丸ごと Client Component に渡す（まねしてはいけない）

ログインは cookie の名前を信じるだけの仮のもので、認証ではありません。

```bash
npm install
npm run build
npm run api    # 疑似 API（ポート4141）
npm run start  # 別のターミナルで
npm run show -- /module alice bob alice
```

保存されたキャッシュを消すときは `rm -r .next/cache/fetch-cache` を実行します。
