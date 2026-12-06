1. 要件定義書
実装内容に合わせた仕様
1-1. システム概要
項目	内容
システム名	SAMURAI Store
システム種別	ECサイト
開発目的	Next.jsを使用したECサイトの構築を通じたWebアプリケーション開発技術の習得
対象ユーザー	一般ユーザー・管理者
フロントエンド	Next.js / React / TypeScript
バックエンド	Next.js API Routes
データベース	MySQL
認証方式	JWTによる認証
決済サービス	Stripe
カート管理	localStorage
デプロイ環境	Heroku

1-2. システムの利用者と権限
利用者	権限・利用可能な機能
未ログインユーザー	商品閲覧、商品検索、商品詳細確認、会員登録、ログイン、カート追加
一般会員	上記機能、注文、決済、注文履歴確認、会員情報管理、ログアウト
管理者	一般会員の機能、商品登録、商品編集、商品削除、管理者ページへのアクセス

1-3. Webページ・機能一覧
No.	ページ名	主な機能	アクセス権限
1	トップページ	おすすめ商品・新着商品・注目商品の表示	全ユーザー
2	会員登録ページ	新規会員登録	全ユーザー
3	ログインページ	メールアドレス・パスワード認証	全ユーザー
4	商品一覧ページ	商品一覧、検索、並べ替え	全ユーザー
5	商品詳細ページ	商品詳細、レビュー閲覧・投稿、カート追加	全ユーザー（一部機能は会員限定）
6	カートページ	商品確認、数量変更、商品削除、合計金額計算	全ユーザー
7	注文確認ページ	注文内容・配送先・送料確認	ログインユーザー
8	決済ページ	Stripeによる決済	ログインユーザー
9	マイページ	会員情報、注文履歴、パスワード変更等	ログインユーザー
10	管理者用商品一覧ページ	商品一覧、商品削除、編集画面への遷移	管理者
11	管理者用商品登録ページ	商品登録	管理者
12	管理者用商品編集ページ	商品情報更新	管理者


1-4. 機能要件
① 商品管理機能
- 商品一覧の取得・表示
- 商品詳細の取得・表示
- 商品名などによる検索
- 新着順・価格順の並べ替え
- 商品のページネーション
- 商品の新規登録
- 商品情報の編集
- 商品の削除
- 在庫数の管理
- 販売数の管理
- 注目商品フラグの管理
② 会員管理・認証機能
- 新規会員登録
- メールアドレス・パスワードによるログイン
- JWTによる認証状態の管理
- Cookieによる認証トークンの保持
- ログアウト
- 会員情報の編集
- パスワード変更
- 一般会員と管理者の権限管理
③ カート機能
- 商品のカート追加
- カート内商品の一覧表示
- 商品数量の変更
- 商品の削除
- 商品ごとの小計計算
- カート内商品の合計金額計算
データ管理方式：localStorage

カート情報はブラウザのlocalStorageに保存し、MySQLには保存しない。
④ 注文管理機能
- カート内商品の注文確認
- 注文者情報の取得
- 配送先情報の確認
- 送料の計算（500円）
- 注文合計金額の計算
- 注文データの登録
- 注文明細データの登録
- 注文履歴の表示
- 注文ステータスの管理
⑤ 決済機能
- Stripe Checkoutによる決済処理
- テストモードによる決済検証
- 決済成功・失敗の判定
- Webhookによる決済結果の受信
- 決済ステータスの更新
⑥ レビュー機能
- 商品レビューの投稿
- 商品レビューの一覧表示
- 評価（1～5）の登録
- レビュー内容の保存
- 平均評価・レビュー数の取得
⑦ 管理者機能
- 管理者権限の確認
- 管理者専用ページへのアクセス制御
- 商品一覧の管理
- 商品の新規登録
- 商品情報の更新
- 商品の削除
1-5. 非機能要件
分類	要件
セキュリティ	パスワードをハッシュ化して保存する
セキュリティ	JWTによる認証を行う
セキュリティ	Cookieを使用して認証情報を管理する
セキュリティ	管理者権限をサーバー側で確認する
セキュリティ	SQL実行時にプレースホルダーを使用する
セキュリティ	CSRFなどの不正リクエストへの対策を考慮する
データ管理	MySQLで会員・商品・注文情報を管理する
データ管理	カート情報はlocalStorageで管理する
決済	Stripeのテスト環境を使用する
保守性	コンポーネントや共通処理を再利用できる構成にする
レスポンシブ	PC・スマートフォンでの表示に対応する

1-6. 対象外の機能
今回の開発では、以下の機能は実装対象外とします。
機能	対応
お気に入り機能	未実装
お問い合わせページ	未実装
お問い合わせ管理	未実装
SNS連携	未実装
カート情報のDB保存	未実装
本番環境での実クレジットカード決済	未実装

2. データベース設計
今回の実装では、教材の7テーブルから、お気に入り・お問い合わせを除外した5テーブル構成とします。
2-1. テーブル一覧
No.	テーブル名	用途
1	users	会員・管理者情報
2	products	商品情報
3	orders	注文情報
4	order_items	注文明細情報
5	reviews	商品レビュー情報

DBに保存しないデータ
データ	保存先	理由
カート商品	localStorage	ブラウザ側で管理するため
お気に入り	なし	機能未実装
お問い合わせ	なし	機能未実装

2-2. テーブル定義
① users（会員情報）
会員登録・ログイン・認証・権限管理に使用します。
カラム名	データ型	制約	説明
id	INT	PK・AUTO_INCREMENT	会員ID
name	VARCHAR(255)	NOT NULL	氏名
email	VARCHAR(255)	UNIQUE・NOT NULL	メールアドレス
password	VARCHAR(255)	NOT NULL	ハッシュ化パスワード
is_admin	TINYINT(1)	DEFAULT 0	管理者フラグ
enabled	TINYINT(1)	DEFAULT 1	アカウント有効フラグ
created_at	DATETIME		登録日時
updated_at	DATETIME		更新日時

② products（商品情報）
商品一覧・商品詳細・商品検索・商品管理に使用します。
カラム名	データ型	制約	説明
id	INT	PK・AUTO_INCREMENT	商品ID
name	VARCHAR(255)	NOT NULL	商品名
description	TEXT		商品説明
price	INT	NOT NULL	税込価格
stock	INT	NOT NULL	在庫数
image_url	VARCHAR(255)		商品画像URL
sales_count	INT	DEFAULT 0	販売数
is_featured	TINYINT(1)	DEFAULT 0	注目商品フラグ
created_at	DATETIME		登録日時
updated_at	DATETIME		更新日時

③ orders（注文情報）
注文者・注文金額・配送先・注文状況・決済状況を管理します。
カラム名	データ型	制約	説明
id	INT	PK・AUTO_INCREMENT	注文ID
user_id	INT	FK	注文者ID
total_price	INT	NOT NULL	注文合計金額
status	VARCHAR(50)		注文ステータス
payment_status	VARCHAR(50)		決済ステータス
shipping_address	TEXT		配送先住所
created_at	DATETIME		注文日時
updated_at	DATETIME		更新日時

注文ステータス・決済ステータスは、注文処理やStripe Webhookによって更新します。
④ order_items（注文明細情報）
注文に含まれる商品・数量・注文時点の価格を管理します。
カラム名	データ型	制約	説明
id	INT	PK・AUTO_INCREMENT	注文明細ID
order_id	INT	FK	注文ID
product_id	INT	FK	商品ID
product_name	VARCHAR(255)	NOT NULL	注文時の商品名
quantity	INT	NOT NULL	注文数量
unit_price	INT	NOT NULL	注文時の税込単価

商品名と単価を注文時点の情報として保持することで、後から商品名や販売価格が変更されても、注文履歴を維持できます。
⑤ reviews（レビュー情報）
ユーザーが投稿した商品レビューを管理します。
カラム名	データ型	制約	説明
id	INT	PK・AUTO_INCREMENT	レビューID
product_id	INT	FK	商品ID
user_id	INT	FK	投稿者ID
score	TINYINT	NOT NULL	評価（1～5）
content	TEXT		レビュー内容
created_at	DATETIME