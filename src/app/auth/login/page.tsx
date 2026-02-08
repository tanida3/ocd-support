"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("メールアドレスまたはパスワードが正しくありません");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
  };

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
              ログイン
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

            <form onSubmit={handleLogin} className="space-y-5">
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
                  パスワード
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-border-light rounded-xl bg-white/50 text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary-light focus:bg-white/80 transition-all duration-200"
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
                    ログイン中...
                  </span>
                ) : (
                  "ログイン"
                )}
              </button>
            </form>

            <p className="text-center text-sm text-muted mt-8">
              アカウントをお持ちでない方は{" "}
              <Link
                href="/auth/signup"
                className="text-primary font-medium hover:text-primary-dark transition-colors"
              >
                新規登録
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
