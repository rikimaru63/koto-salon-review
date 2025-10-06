# 🚀 GitHub Pages でのテストデプロイ手順

## メリット
- ✅ **完全無料**
- ✅ **GitHubアカウントだけでOK**
- ✅ **5分でデプロイ完了**
- ✅ **URLは自動生成**（https://yourusername.github.io/koto-salon/）

## ⚠️ 注意点
- APIキーが公開される可能性があるため、**テスト用途限定**
- 本番環境では Vercel/Netlify 推奨（環境変数を安全に管理可能）

---

## 📋 手順

### 1. GitHubリポジトリ作成

1. https://github.com/new にアクセス
2. Repository name: `koto-salon` （任意の名前）
3. Public を選択（無料版の場合必須）
4. 「Create repository」をクリック

### 2. vite.config.ts を修正

```typescript
// vite.config.ts に base を追加
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      base: '/koto-salon/', // GitHubリポジトリ名と同じにする
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      // ... 以下省略
    };
});
```

### 3. ビルド & デプロイ

```bash
# プロジェクトディレクトリで実行
cd "C:\Users\admin\Desktop\開発\copy-of-kotoサロン-口コミ自動生成ツール"

# Gitリポジトリを初期化
git init
git add .
git commit -m "Initial commit"

# GitHubリポジトリを追加（yourusernameを自分のGitHubユーザー名に変更）
git remote add origin https://github.com/yourusername/koto-salon.git
git branch -M main
git push -u origin main

# gh-pagesパッケージをインストール
npm install --save-dev gh-pages

# package.json に追加
npm pkg set scripts.deploy="gh-pages -d dist"

# ビルドしてデプロイ
npm run build
npm run deploy
```

### 4. GitHub Pages を有効化

1. GitHubリポジトリページを開く
2. Settings → Pages
3. Source: `Deploy from a branch`
4. Branch: `gh-pages` / `root`
5. Save

### 5. アクセス確認

デプロイ後、以下のURLでアクセス可能：
```
https://[あなたのGitHubユーザー名].github.io/koto-salon/
```

---

## 🔒 APIキーを安全に使う方法（テスト用）

### Option 1: モックモード（推奨）
APIキーなしでモックデータを使用（既に実装済み）

### Option 2: 制限付きAPIキー
1. Google Cloud Console でAPIキーに制限を設定
2. HTTPリファラー制限：`https://yourusername.github.io/*`
3. API制限：Generative Language API のみ

### Option 3: デモ用の一時キー
テスト期間だけ有効なAPIキーを使用し、テスト後に無効化

---

## 📝 簡易コマンド（コピペ用）

```bash
# 1. 一括セットアップ（初回のみ）
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/koto-salon.git
git push -u origin main

# 2. GitHub Pages デプロイ設定
npm install --save-dev gh-pages
npm pkg set scripts.deploy="gh-pages -d dist"

# 3. デプロイ実行
npm run build && npm run deploy

# 4. 更新時（2回目以降）
git add .
git commit -m "Update"
git push
npm run build && npm run deploy
```

---

## ✅ 動作確認URL

デプロイ完了後（約2-5分）：
- メインページ: `https://yourusername.github.io/koto-salon/`
- 管理者機能: `https://yourusername.github.io/koto-salon/?admin=true`

## 🆘 トラブルシューティング

| 問題 | 解決方法 |
|---|---|
| 404エラー | Settings → Pages でgh-pagesブランチが選択されているか確認 |
| ページが更新されない | Ctrl+F5でキャッシュクリア、または5分待つ |
| APIキーエラー | モックモードで動作確認（APIキーなしでもOK） |