# streaming-and-suspense

本の第14章のデモです。`loading.tsx` と `<Suspense>` で、HTML が分かれて届く様子を確かめます。

```bash
npm install
npm run build
npm run start
npm run chunks -- /suspense  # 別のターミナルで。届いた時刻と中身の目印が出る
```

接続先を変えるときは、環境変数 `BASE_URL` を指定します。
