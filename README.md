# PORTFOLIO

- 作成したサイト：https://iso1216.github.io/portfolio/

## 概要

- プロダクト名：portfolio
- 使用言語：TypeScript(React / Next.js)、HTML/CSS
- 開発環境：VSCode
- CSS設計：MUIを使用(使いやすく、シンプルな見た目で作成がしやすい為)

※ 本ブランチは Create React App + JavaScript 構成から Next.js (App Router) + TypeScript へ作り直したものです。Next.js の静的書き出し (`output: 'export'`) でビルドし、GitHub Pages に公開する想定です。

## 作成した背景

本格的に就活が始まる前に、軽くでも自身のプロフィールや製作物をまとめておき、ポートフォリオを通じて自身のことを知ってもらえればと思い作成しました。また、就活終了後も更新は継続して行っていきます。

## ポートフォリオサイトの構成

- トップページはLPになっていて、ヘッダーやフッターから他の情報に遷移ができます。
- PROFILEページは、名前や生年月日などの基本情報から、普段使用している言語が閲覧できます。
- PRODUCTSページは、製作物の一覧が閲覧できGithubや実際のプロダクトに遷移することができます。
- HISTORYページは、これまでの学歴や取得した資格、参加したインターンなどの情報がまとめてあります。

## 開発

```bash
npm install
npm run dev    # 開発サーバー
npm run build  # 静的書き出し (out/ に出力)
```
