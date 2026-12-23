# server-and-client-components

本の第3章のデモです。Server Component と Client Component がどこで実行されるかを確かめます。

```bash
npm install

# 開発サーバ
npm run dev

# 本番ビルドと本番サーバ
npm run build
npm run start
```

http://localhost:3000 を開き、ターミナルとブラウザのコンソールの両方を見ます。`/ids` は `useId` の ID、`/mismatch` はハイドレーションの不一致をわざと起こすページです。
