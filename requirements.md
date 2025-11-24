# Stock App Requirements

## 1. Project Overview
- **Goal**: スプレッドシートで管理している日本株ポートフォリオをインポートし、資産状況を可視化するWebアプリを作成する。
- **Target User**: 個人投資家（自分用）

## 2. Core Features
- [ ] **データインポート**: スプレッドシート（CSV形式を想定）からのデータ取り込み
- [ ] **ポートフォリオ一覧表示**: インポートした全項目のテーブル表示
- [ ] **ダッシュボード/可視化**:
    - **損益 (P/L)**: (評価額 - 取得総額) の合計
    - **配当金の合計額**: 「合計配当金」列の総和
    - **ポートフォリオ全体の配当利回り**: (合計配当金の総和 / 評価額の総和) * 100

## 3. Data Structure (Based on Screenshots)
- 銘柄コード
- 銘柄名
- 保有数量
- 平均取得価額
- 現在値
- (株探) 取得時1株配当金
- (株探) 現在の1株配当金
- 現在配当利回り
- 取得時配当利回り
- YOC (Yield on Cost)
- 取得総額
- 評価額
- 合計配当金

## 4. Tech Stack
- Frontend: React (Vite) + Vanilla CSS
- Backend: なし (ブラウザ完結)
- Persistence: なし (都度CSV読み込み) または LocalStorage
