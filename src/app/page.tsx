import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-12 relative overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[-15%] right-[-10%] w-96 h-96 rounded-full bg-primary/8 blur-[100px]"
          style={{ animation: "breathePulse 8s ease-in-out infinite" }}
        />
        <div className="absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-warning/6 blur-[120px]" />
        <div
          className="absolute top-[40%] left-[30%] w-72 h-72 rounded-full bg-primary-light/5 blur-[80px]"
          style={{ animation: "breathePulse 8s ease-in-out infinite 3s" }}
        />
      </div>

      <div className="max-w-2xl w-full text-center space-y-10 relative z-10">
        {/* ヘッダー */}
        <div className="space-y-4 animate-fade-in-up">
          <p className="text-xs tracking-[0.3em] text-muted uppercase font-medium">
            あなたのペースで、一歩ずつ
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            <span className="bg-gradient-to-r from-primary-dark via-primary to-accent bg-clip-text text-transparent">
              OCD Support
            </span>
          </h1>
          <p className="text-base md:text-lg text-foreground-soft leading-relaxed max-w-lg mx-auto">
            強迫性障害(OCD)の自己管理をサポートするアプリケーション
          </p>
        </div>

        {/* 機能カード */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 animate-fade-in-up stagger-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4 text-xl">
              🌿
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-base">
              ERP トラッカー
            </h3>
            <p className="text-sm text-foreground-soft leading-relaxed">
              曝露反応妨害法の課題を管理し、不安度の変化を記録できます
            </p>
          </div>
          <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 animate-fade-in-up stagger-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-4 text-xl">
              🍃
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-base">
              思考記録
            </h3>
            <p className="text-sm text-foreground-soft leading-relaxed">
              侵入思考を記録し、認知の歪みを認識して合理的な反論を練習できます
            </p>
          </div>
          <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 animate-fade-in-up stagger-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-warning/20 to-warning/5 flex items-center justify-center mb-4 text-xl">
              🌱
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-base">
              気分トラッカー
            </h3>
            <p className="text-sm text-foreground-soft leading-relaxed">
              日々の不安レベルや気分を記録し、推移をグラフで確認できます
            </p>
          </div>
        </div>

        {/* CTAボタン */}
        <div className="flex gap-4 justify-center pt-2 animate-fade-in-up stagger-4">
          <Link
            href="/auth/login"
            className="px-10 py-3.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-medium shadow-md hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            ログイン
          </Link>
          <Link
            href="/auth/signup"
            className="px-10 py-3.5 bg-white/60 backdrop-blur-sm border border-border text-foreground rounded-xl font-medium hover:bg-white/80 hover:border-primary-light/40 transition-all duration-300"
          >
            新規登録
          </Link>
        </div>

        <p className="text-xs text-muted pt-2 animate-fade-in stagger-5">
          安心・安全なプライベート空間で、あなたの回復をサポートします
        </p>
      </div>
    </div>
  );
}
