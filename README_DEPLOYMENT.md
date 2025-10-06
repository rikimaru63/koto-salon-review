# KOTOサロン 口コミ自動生成ツール - デプロイメントガイド

## 実装済み機能

### ✅ 1. SEO/MEO強化機能
- **地域情報の自動挿入**: 福島区、野田阪神駅、玉川駅、野田駅などの地域キーワードを自動的に口コミに含める
- **サービス名の最適化**: ハイフ、ハイドラフェイシャル等の施術名を正確に記載
- **店舗名の繰り返し**: KOTOサロンという店名を自然に複数回含める

### ✅ 2. 低評価フィードバック機能
- **評価による分岐**: 星1-3の場合は内部フィードバックフォームを表示
- **LocalStorage保存**: フィードバックをブラウザのローカルストレージに保存（無料）
- **CSV出力機能**: URLに`?admin=true`を追加することで、管理者はフィードバックをCSVでダウンロード可能

### ✅ 3. マルチプラットフォーム対応
- Google マップ
- ホットペッパービューティー（URL要設定）
- Instagram（URL要設定）
- minimo（URL要設定）

### ✅ 4. 多言語対応
- 日本語（デフォルト）
- 英語
- 中国語（簡体字）
- 韓国語
- ブラウザの言語設定を自動検出

## デプロイ手順

### 1. 環境変数の設定
```bash
cp .env.example .env
```
`.env`ファイルを編集し、Gemini APIキーを設定：
```
GEMINI_API_KEY=your_actual_api_key_here
```

### 2. ビルド
```bash
npm install
npm run build
```

### 3. 無料デプロイオプション

#### Option A: Vercel
```bash
npm i -g vercel
vercel
```

#### Option B: Netlify
1. [Netlify](https://www.netlify.com/)にアカウント作成
2. `dist`フォルダをドラッグ&ドロップでアップロード

#### Option C: GitHub Pages
```bash
# package.jsonに追加
"homepage": "https://yourusername.github.io/koto-salon-review"

# デプロイ
npm run build
npx gh-pages -d dist
```

## プラットフォームURL設定

`config/salonData.ts`の以下の部分を実際のURLに更新：

```typescript
hotpepper: {
  url: "https://beauty.hotpepper.jp/...", // 実際のURLに更新
},
instagram: {
  url: "https://www.instagram.com/koto_salon", // 実際のアカウントに更新
},
minimo: {
  url: "https://minimodel.jp/...", // 実際のURLに更新
}
```

## 管理者機能

### フィードバック確認方法
1. デプロイされたURL + `?admin=true` にアクセス
2. 低評価フィードバックを送信
3. CSVファイルが自動ダウンロードされる

### フィードバックデータ構造
- 評価（1-5）
- 選択されたタグ
- カテゴリ（サービス、スタッフ、施設等）
- 詳細メッセージ
- メールアドレス（任意）
- タイムスタンプ
- 言語設定

## 推奨事項

1. **SSL証明書**: HTTPSでのホスティングを推奨
2. **定期バックアップ**: LocalStorageデータを定期的にCSVエクスポート
3. **プライバシーポリシー**: 個人情報取り扱いについての記載を追加
4. **利用規約**: サービス利用に関する規約を明記

## トラブルシューティング

### ビルドエラーの場合
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### APIキーが機能しない場合
- Google Cloud ConsoleでGemini APIが有効になっているか確認
- APIキーの利用制限を確認

### 多言語が表示されない場合
- ブラウザの言語設定を確認
- 手動で言語切り替えボタンをクリック

## サポート

技術的な質問がある場合は、開発者にお問い合わせください。