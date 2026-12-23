# server-actions

本の第11章のデモです。メモ帳で、Server Actions の呼ばれ方と、中で行う確認を比べます。

- `/`：アクションの中で、ログイン・入力・持ち主を確かめる
- `/unsafe`：確認を省いた比較用

ログインは cookie の名前を信じるだけの仮のもので、認証ではありません。

```bash
npm install
npm run build
npm run start
```

別のターミナルから、画面を通さずに直接 POST します（`npm run post -- <パス> <cookie の利用者> <name=値>...`）。

```bash
npm run post -- /unsafe none id=1
npm run post -- / none id=2
npm run post -- / bob id=1
# 別のサイトの Origin を付けると拒否される
ORIGIN=http://evil.example npm run post -- /unsafe none id=2
```

メモはサーバのメモリにあるので、起動し直すと元に戻ります。
