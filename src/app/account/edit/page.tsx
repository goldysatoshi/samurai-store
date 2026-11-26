import Link from "next/link";
import { Suspense } from "react";
import { getAuthUser } from "@/lib/auth";
import UserEditForm from "@/app/account/edit/UserEditForm";

// 会員編集ページの表示部分
async function UserEditContent() {
  // 会員情報を取得（実行時データ）
  const user = await getAuthUser();

  if (!user) {
    return <p className="text-center mt-10">ログインしてください。</p>;
  }

  return (
    <main className="max-w-md mx-auto py-10">
      <div className="my-4">
        <Link href="/account" className="text-indigo-600 hover:underline">
          ← マイページに戻る
        </Link>
      </div>

      <h1 className="text-center mb-4">会員情報の編集</h1>

      <UserEditForm initialValues={{ name: user.name, email: user.email }} />
    </main>
  );
}

// ページ本体
export default function UserEditPage() {
  return (
    <Suspense fallback={<p className="text-center mt-10">読み込み中...</p>}>
      <UserEditContent />
    </Suspense>
  );
}
