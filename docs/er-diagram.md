
# ER図

SAMURAI Storeのデータベース構成を示すER図です。

## テーブル関連図

```mermaid
erDiagram
    users ||--o{ orders : "注文"
    users ||--o{ reviews : "投稿"
    products ||--o{ order_items : "商品"
    products ||--o{ reviews : "レビュー"
    orders ||--|{ order_items : "注文明細"

    users {
        INT id PK
        VARCHAR name
        VARCHAR email UK
        VARCHAR password
        BOOLEAN is_admin
        BOOLEAN enabled
        DATETIME created_at
        DATETIME updated_at
    }

    products {
        INT id PK
        VARCHAR name
        TEXT description
        INT price
        INT stock
        VARCHAR image_url
        INT sales_count
        BOOLEAN is_featured
        DATETIME created_at
        DATETIME updated_at
    }

    orders {
        INT id PK
        INT user_id FK
        INT total_price
        VARCHAR status
        VARCHAR payment_status
        TEXT shipping_address
        DATETIME created_at
        DATETIME updated_at
    }

    order_items {
        INT id PK
        INT order_id FK
        INT product_id FK
        VARCHAR product_name
        INT quantity
        INT unit_price
    }

    reviews {
        INT id PK
        INT product_id FK
        INT user_id FK
        TINYINT score
        TEXT content
        DATETIME created_at
    }
```

## 補足

- users：会員・管理者情報
- products：商品情報
- orders：注文情報
- order_items：注文明細情報
- reviews：レビュー情報

カート情報はlocalStorageで管理するため、DBテーブルは作成していません。

お気に入り・お問い合わせ機能は未実装のため、ER図には含めていません。
