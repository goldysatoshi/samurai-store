"use client";

import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useContext,
  createContext,
} from "react";

// カート内の商品アイテムの型定義
export interface CartItem {
  id: string;
  title: string;
  price: number;
  imageUrl?: string;
  quantity: number;
}

// コンテクストの型定義
interface CartContextType {
  cartItems: CartItem[];
  addItem: (product: Omit<CartItem, "quantity">, addQuantity?: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  updateQuantity: (id: string, newQuantity: number) => void;
  isInCart: (id: string) => boolean;
  totalPrice: number;
  totalQuantity: number;
}

// コンテクストを生成
const CartContext = createContext<CartContextType | undefined>(undefined);

// ローカルストレージのキー名
const STORAGE_KEY = "cartItems";

// カート管理用のカスタムフック
export function useCart() {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error("useCartはCartProviderの内部でのみ使用してください。");
  }

  return context;
}

// コンテクストを提供するコンポーネント
export function CartProvider({ children }: { children: React.ReactNode }) {
  // 初期状態は空配列
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // localStorageからの読み込み完了状態
  const [isLoaded, setIsLoaded] = useState(false);

  // ブラウザ側でlocalStorageからカート情報を読み込む
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(STORAGE_KEY);

      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error("カート読み込みエラー：", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // カートの状態が変更されるたびにlocalStorageを更新
  useEffect(() => {
    // 読み込みが完了するまでは保存しない
    if (!isLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error("カート保存エラー：", error);
    }
  }, [cartItems, isLoaded]);

  // カートに商品を追加する関数
  const addItem = useCallback(
    (targetProduct: Omit<CartItem, "quantity">, addQuantity = 1) => {
      setCartItems((prevCart) => {
        const existingItem = prevCart.find(
          (item) => item.id === targetProduct.id,
        );

        if (existingItem) {
          return prevCart.map((item) =>
            item.id === targetProduct.id
              ? { ...item, quantity: item.quantity + addQuantity }
              : item,
          );
        }

        return [...prevCart, { ...targetProduct, quantity: addQuantity }];
      });
    },
    [],
  );

  // カートから商品を削除する関数
  const removeItem = useCallback((targetId: string) => {
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== targetId));
  }, []);

  // カートを空にする関数
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // 商品の数量を変更する関数
  const updateQuantity = useCallback(
    (targetId: string, newQuantity: number) => {
      setCartItems((prevCart) => {
        if (newQuantity > 0) {
          return prevCart.map((item) =>
            item.id === targetId ? { ...item, quantity: newQuantity } : item,
          );
        }

        return prevCart.filter((item) => item.id !== targetId);
      });
    },
    [],
  );

  // 指定IDの商品がカートに含まれているか
  const isInCart = useCallback(
    (targetId: string) => {
      return cartItems.some((item) => item.id === targetId);
    },
    [cartItems],
  );

  // カート内商品の合計金額
  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  );

  // カート内商品の総数量
  const totalQuantity = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItem,
        removeItem,
        clearCart,
        updateQuantity,
        isInCart,
        totalPrice,
        totalQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
