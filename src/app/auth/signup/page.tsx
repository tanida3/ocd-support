"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (password.length < 6) {
      setError("パスワードは6文字以上で入力してください");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName,
        },
      },
    });

    if (error) {
      setError("登録に失敗しました。入力内容を確認してください");
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen flex bg-gradient-to-br from-background via-background-secondary to-primary-lighter/20">
        {/* デスクトップ: ブランディングパネル */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary-lighter/30" />
          <div
            className="absolute top-[20%] right-[10%] w-64 h-64 rounded-full bg-primary/8 blur-[80px]"
            style={{ animation: "breathePulse 8s ease-in-out infinite" }}
          />
          <div
            className="absolute bottom-[20%] left-[15%] w-48 h-48 rounded-full bg-accent/6 blur-[60px]"
            style={{ animation: "breathePulse 8s ease-in-out infinite 3s" }}
          />
          <div className="relative text-center space-y-5 p-12">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shadow-sm">
              <span className="text-3xl">🌿</span>
            </div>
            <h2 className="text-2xl font-bold text-foreground tracking-tight">
              OCD Support
            </h2>
            <p className="text-foreground-soft max-w-xs mx-auto leading-relaxed">
              あなたのペースで、一歩ずつ。安全な空間で回復をサポートします。
            </p>
          </div>
        </div>

        {/* 登録完了カード */}
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md animate-scale-in">
            {/* モバイル: ロゴ */}
            <div className="lg:hidden text-center mb-8">
              <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-3">
                <span className="text-2xl">🌿</span>
              </div>
              <h2 className="text-xl font-bold text-foreground tracking-tight">
                OCD Support
              </h2>
            </div>

            <div className="bg-green-50/70 backdrop-blur-lg border border-green-200/50 rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center shadow-sm">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </div>
              <h1 className="text-2xl font-bold tracking-tight mb-4">
                登録完了
              </h1>
              <p className="text-foreground-soft mb-8 leading-relaxed">
                確認メールを送信しました。メール内のリンクをクリックして登録を完了してください。
              </p>
              <Link
                href="/auth/login"
                className="inline-block w-full py-3.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-medium shadow-md hover:shadow-lg hover:shadow-primary/15 transition-all duration-300 active:scale-[0.98]"
              >
                ログインページへ
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-background via-background-secondary to-primary-lighter/20">
      {/* デスクトップ: ブランディングパネル */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary-lighter/30" />
        <div
          className="absolute top-[20%] right-[10%] w-64 h-64 rounded-full bg-primary/8 blur-[80px]"
          style={{ animation: "breathePulse 8s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-[20%] left-[15%] w-48 h-48 rounded-full bg-accent/6 blur-[60px]"
          style={{ animation: "breathePulse 8s ease-in-out infinite 3s" }}
        />
        <div className="relative text-center space-y-5 p-12">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shadow-sm">
            <span className="text-3xl">🌿</span>
          </div>
          <h2 className="text-2xl font-bold text-foreground tracking-tight">
            OCD Support
          </h2>
          <p className="text-foreground-soft max-w-xs mx-auto leading-relaxed">
            あなたのペースで、一歩ずつ。安全な空間で回復をサポートします。
          </p>
        </div>
      </div>

      {/* フォーム */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* モバイル: ロゴ */}
          <div className="lg:hidden text-center mb-8">
            <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-3">
              <span className="text-2xl">🌿</span>
            </div>
            <h2 className="text-xl font-bold text-foreground tracking-tight">
              OCD Support
            </h2>
          </div>

          <div className="bg-white/70 backdrop-blur-lg border border-white/50 rounded-2xl p-8 shadow-lg">
            <h1 className="text-2xl font-bold text-center mb-8 tracking-tight">
              新規登録
            </h1>

            {error && (
              <div className="bg-danger-light/80 backdrop-blur-sm border border-danger/20 text-danger text-sm rounded-xl p-4 mb-6 flex items-start gap-3 animate-scale-in">
                <svg
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSignup} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground-soft tracking-wide">
                  表示名
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary-light focus:bg-white/80 transition-all duration-200"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground-soft tracking-wide">
                  メールアドレス
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary-light focus:bg-white/80 transition-all duration-200"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground-soft tracking-wide">
                  パスワード（6文字以上）
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary-light focus:bg-white/80 transition-all duration-200"
                  minLength={6}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-medium shadow-md hover:shadow-lg hover:shadow-primary/15 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    登録中...
                  </span>
                ) : (
                  "登録する"
                )}
              </button>
            </form>

            <p className="text-center text-sm text-muted mt-8">
              すでにアカウントをお持ちの方は{" "}
              <Link
                href="/auth/login"
                className="text-primary font-medium hover:text-primary-dark transition-colors"
              >
                ログイン
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
