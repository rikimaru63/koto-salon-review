# 🚀 KOTOサロン 口コミツール - デプロイ準備チェックリスト

## 1️⃣ Google Gemini API キーの取得（無料枠あり）

### 手順：
1. **Google AI Studio にアクセス**
   - URL: https://makersuite.google.com/
   - Googleアカウントでログイン

2. **APIキーを作成**
   - 左メニューの「Get API key」をクリック
   - 「Create API key in new project」をクリック
   - APIキーが表示されるのでコピー（例：`AIzaSyD...`）

3. **注意事項**
   - 無料枠：1分あたり60リクエストまで
   - 月間無料枠あり（通常利用なら十分）
   - APIキーは安全に保管（外部に公開しない）

---

## 2️⃣ 各プラットフォームのURL収集

### 必要なURL：
| プラットフォーム | 必要な情報 | 取得方法 |
|---|---|---|
| **Google Maps** | Place ID または レビュー投稿URL | Google マップでKOTOサロンを検索 → 「クチコミを書く」を右クリック → リンクをコピー |
| **ホットペッパービューティー** | 店舗ページURL | ホットペッパーでKOTOサロンを検索 → 店舗ページのURLをコピー |
| **Instagram** | アカウント名 | KOTOサロンの公式Instagramアカウント（例：@koto_salon） |
| **minimo** | 店舗ページURL | minimoでKOTOサロンを検索 → 店舗ページのURLをコピー |

### 設定ファイルの更新：
```javascript
// config/salonData.ts を編集
hotpepper: {
  url: "https://beauty.hotpepper.jp/slnH000XXXXX/review/", // 実際のURLに変更
},
instagram: {
  url: "https://www.instagram.com/koto_salon_official", // 実際のアカウント
},
minimo: {
  url: "https://minimodel.jp/r/XXXXXX", // 実際のURL
}
```

---

## 3️⃣ デプロイ先の準備（完全無料）

### 🟢 推奨：Vercel（最も簡単）

#### アカウント作成：
1. https://vercel.com/ にアクセス
2. 「Sign Up」→「Continue with GitHub」推奨
3. メール認証を完了

#### デプロイ準備：
```bash
# Vercel CLIをインストール
npm i -g vercel

# ログイン
vercel login
```

### 🟡 代替案：Netlify

#### アカウント作成：
1. https://www.netlify.com/ にアクセス
2. 「Sign up」→ GitHubアカウントで登録
3. メール認証を完了

#### デプロイ方法：
- ドラッグ&ドロップで`dist`フォルダをアップロード
- または GitHub連携で自動デプロイ

---

## 4️⃣ 環境変数の設定

### ローカル設定：
```bash
# .envファイルを作成
cp .env.example .env

# .envを編集
GEMINI_API_KEY=AIzaSyD... # 取得したAPIキーを設定
```

### Vercelでの環境変数設定：
1. Vercelダッシュボード → Settings → Environment Variables
2. 以下を追加：
   - Name: `GEMINI_API_KEY`
   - Value: 取得したAPIキー
   - Environment: Production

### Netlifyでの環境変数設定：
1. Site settings → Environment variables
2. 「Add a variable」をクリック
3. Key: `GEMINI_API_KEY`、Value: APIキー

---

## 5️⃣ 最終デプロイ手順

### A. Vercelの場合：

```bash
# 1. プロジェクトディレクトリに移動
cd "C:\Users\admin\Desktop\開発\copy-of-kotoサロン-口コミ自動生成ツール"

# 2. ビルド
npm run build

# 3. デプロイ（初回）
vercel

# 以下の質問に回答：
# ? Set up and deploy "～"? [Y/n] → Y
# ? Which scope do you want to deploy to? → 自分のアカウント選択
# ? Link to existing project? [y/N] → N
# ? What's your project's name? → koto-salon-review
# ? In which directory is your code located? → ./dist
# ? Want to override the settings? [y/N] → N

# 4. 環境変数を設定（Webダッシュボードから）
```

### B. Netlifyの場合：

```bash
# 1. ビルド
npm run build

# 2. Netlifyサイトにアクセス
# 3. distフォルダをドラッグ&ドロップ
# 4. Site settings → Domain management でカスタムドメイン設定（任意）
# 5. Site settings → Environment variables でAPIキー設定
```

---

## 6️⃣ デプロイ後の確認事項

### ✅ 動作確認チェックリスト：

- [ ] **言語切り替え**が機能するか（右上のフラグボタン）
- [ ] **プラットフォーム選択**が表示されるか
- [ ] **星評価**が選択できるか
- [ ] **タグ選択**が機能するか
- [ ] **AIレビュー生成**が動作するか
- [ ] **低評価（星1-3）**でフィードバックフォームが表示されるか
- [ ] **高評価（星4-5）**でレビュー投稿ボタンが表示されるか
- [ ] **コピー機能**が動作するか

### 📊 管理者機能の確認：

```bash
# フィードバックCSVダウンロード機能
https://your-deployed-url.vercel.app/?admin=true
```

---

## 7️⃣ カスタムドメイン設定（オプション）

### 独自ドメインを使用する場合：

1. **ドメイン取得**（お名前.com、ムームードメイン等）
2. **Vercel/Netlifyでドメイン追加**
3. **DNSレコード設定**：
   - Aレコード: Vercel/Netlifyが提供するIPアドレス
   - CNAMEレコード: 提供されるホスト名

---

## 🆘 トラブルシューティング

### よくある問題と解決方法：

| 問題 | 解決方法 |
|---|---|
| APIキーエラー | .envファイルの`GEMINI_API_KEY`を確認、Vercel/Netlifyの環境変数を確認 |
| ビルドエラー | `npm install`を再実行、node_modulesを削除して再インストール |
| 404エラー | Vercelの場合はdistフォルダを指定、Netlifyはindex.htmlの存在確認 |
| レビュー生成されない | APIキーの有効性確認、コンソールでエラー確認 |
| 日本語が文字化け | UTF-8エンコーディングを確認 |

---

## 📞 サポート情報

### 必要に応じて確認：

- **Gemini API ドキュメント**: https://ai.google.dev/
- **Vercel ドキュメント**: https://vercel.com/docs
- **Netlify ドキュメント**: https://docs.netlify.com/

### 緊急時の対応：

1. デプロイURL + `/index.html` で直接アクセス
2. ブラウザの開発者ツール（F12）でコンソールエラー確認
3. Vercel/Netlifyのデプロイログを確認

---

## ⏱️ 所要時間目安

- APIキー取得: 5分
- URL収集: 10分
- アカウント作成: 5分
- 環境設定: 5分
- デプロイ: 5分
- **合計: 約30分**