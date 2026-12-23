# cache-components-basics

本の第16章のデモです。`cacheComponents: true` と `partialPrefetching: true` を有効にして、`'use cache'` を付けた場合と付けない場合を比べます。

ビルド中にも API を呼ぶので、先に API を起動します。起動していないと、ビルドは失敗します。

```bash
npm install

# ターミナル1（http://localhost:4000）
npm run api

# ターミナル2
npm run build
npm run cache   # .next/cache/fetch-cache の中身
npm run start

# ターミナル3
npm run show -- alice bob alice
npm run chunks -- /component
```

`.next/cache` に前の結果が残っていると、ビルドしても値が変わらないことがあります。やり直すときは `rm -r .next` で消してください。
