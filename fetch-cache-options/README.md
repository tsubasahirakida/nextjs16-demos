# fetch-cache-options

本の第7章のデモです。時刻を返す API に、指定を変えた `fetch` を当てて比べます。

ビルド中にも API を呼ぶので、先に API を起動します。

```bash
npm install

# ターミナル1（http://localhost:4000）
npm run api

# ターミナル2
npm run build
npm run start
```

`.next/cache` に前の結果が残っていると、ビルドしても値が変わらないことがあります（第8章）。やり直すときは `rm -r .next` で消してください。
