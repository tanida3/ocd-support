"use client";

import { useState, useEffect, useRef, useCallback } from "react";

type BreathingMethod = {
  id: string;
  name: string;
  description: string;
  phases: { label: string; duration: number; scale: number }[];
};

const methods: BreathingMethod[] = [
  {
    id: "478",
    name: "4-7-8 呼吸法",
    description:
      "リラックス効果が高い呼吸法です。鼻から4秒吸い、7秒止め、8秒かけて口から吐きます。",
    phases: [
      { label: "吸う", duration: 4, scale: 1.4 },
      { label: "止める", duration: 7, scale: 1.4 },
      { label: "吐く", duration: 8, scale: 1.0 },
    ],
  },
  {
    id: "box",
    name: "ボックス呼吸法",
    description:
      "4秒ずつ均等に呼吸する方法です。集中力を高め、不安を和らげます。",
    phases: [
      { label: "吸う", duration: 4, scale: 1.4 },
      { label: "止める", duration: 4, scale: 1.4 },
      { label: "吐く", duration: 4, scale: 1.0 },
      { label: "止める", duration: 4, scale: 1.0 },
    ],
  },
];

export default function BreathingPage() {
  const [selectedMethod, setSelectedMethod] = useState<BreathingMethod | null>(
    null
  );
  const [isRunning, setIsRunning] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [totalCycles] = useState(4);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    setIsRunning(false);
    setCurrentPhase(0);
    setTimeLeft(0);
    setCycles(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isRunning || !selectedMethod) return;

    if (cycles >= totalCycles) {
      stop();
      return;
    }

    const phase = selectedMethod.phases[currentPhase];
    setTimeLeft(phase.duration);

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const nextPhase = currentPhase + 1;
          if (nextPhase >= selectedMethod.phases.length) {
            setCurrentPhase(0);
            setCycles((c) => c + 1);
          } else {
            setCurrentPhase(nextPhase);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, currentPhase, cycles, selectedMethod, totalCycles, stop]);

  const start = (method: BreathingMethod) => {
    setSelectedMethod(method);
    setCurrentPhase(0);
    setCycles(0);
    setIsRunning(true);
  };

  const currentScale =
    isRunning && selectedMethod
      ? selectedMethod.phases[currentPhase]?.scale || 1
      : 1;

  const currentLabel =
    isRunning && selectedMethod
      ? selectedMethod.phases[currentPhase]?.label || ""
      : "";

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold tracking-tight">
          呼吸法エクササイズ
        </h1>
        <p className="text-foreground-soft text-sm mt-2 leading-relaxed">
          呼吸法は不安を和らげる効果的な方法です。以下のエクササイズを試してみましょう。
        </p>
      </div>

      {!isRunning ? (
        <div className="grid gap-5 md:grid-cols-2">
          {methods.map((method, i) => (
            <div
              key={method.id}
              className={`bg-card border border-border-light rounded-2xl p-7 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 group animate-fade-in-up stagger-${i + 1}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-200">
                  <span className="text-lg">🌬️</span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {method.name}
                </h3>
              </div>
              <p className="text-sm text-foreground-soft mb-5 leading-relaxed">
                {method.description}
              </p>
              <div className="flex gap-2 mb-5">
                {method.phases.map((phase, j) => (
                  <span
                    key={j}
                    className="px-3 py-1.5 text-xs bg-primary/8 text-primary rounded-lg font-medium"
                  >
                    {phase.label} {phase.duration}秒
                  </span>
                ))}
              </div>
              <button
                onClick={() => start(method)}
                className="w-full py-3 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all duration-300 active:scale-[0.98]"
              >
                開始する
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gradient-to-b from-card via-primary/3 to-card border border-border-light rounded-2xl p-8 md:p-12 flex flex-col items-center relative overflow-hidden animate-scale-in">
          {/* 背景装飾リング */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="w-[400px] h-[400px] rounded-full border border-primary/10"
              style={{ animation: "breathePulse 8s ease-in-out infinite" }}
            />
            <div
              className="absolute w-[320px] h-[320px] rounded-full border border-primary/8"
              style={{
                animation: "breathePulse 6s ease-in-out infinite 1s",
              }}
            />
          </div>

          <h2 className="text-lg font-semibold mb-2 relative tracking-tight">
            {selectedMethod?.name}
          </h2>
          <p className="text-sm text-muted mb-10 relative">
            サイクル {cycles + 1} / {totalCycles}
          </p>

          {/* メイン呼吸サークル */}
          <div className="relative flex items-center justify-center mb-10">
            {/* 外側グロー */}
            <div
              className="absolute w-56 h-56 rounded-full bg-primary/8 blur-xl transition-transform duration-[1500ms] ease-in-out"
              style={{ transform: `scale(${currentScale * 1.1})` }}
            />

            {/* 中間リング */}
            <div
              className="w-52 h-52 rounded-full border-2 border-primary/20 flex items-center justify-center transition-transform duration-[1500ms] ease-in-out"
              style={{ transform: `scale(${currentScale})` }}
            >
              {/* 内側サークル */}
              <div
                className="w-36 h-36 rounded-full bg-gradient-to-br from-primary/25 to-primary/10 flex items-center justify-center transition-transform duration-[1500ms] ease-in-out"
                style={{
                  transform: `scale(${currentScale * 0.95})`,
                  boxShadow: "0 0 24px rgba(95, 150, 129, 0.15)",
                }}
              >
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary tracking-tight">
                    {timeLeft}
                  </p>
                  <p className="text-sm font-medium text-primary/60 mt-1">
                    {currentLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* フェーズドット */}
          <div className="flex gap-6 mb-10 relative">
            {selectedMethod?.phases.map((phase, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-500 ${
                    i === currentPhase
                      ? "bg-primary scale-125"
                      : i < currentPhase
                        ? "bg-primary/40"
                        : "bg-border"
                  }`}
                  style={
                    i === currentPhase
                      ? { boxShadow: "0 0 12px rgba(95, 150, 129, 0.3)" }
                      : undefined
                  }
                />
                <span
                  className={`text-xs font-medium transition-colors duration-300 ${
                    i === currentPhase ? "text-primary" : "text-muted"
                  }`}
                >
                  {phase.label}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={stop}
            className="px-8 py-3 bg-white/60 backdrop-blur-sm border border-border text-foreground-soft rounded-xl font-medium hover:bg-white/80 transition-all duration-300 relative"
          >
            停止する
          </button>
        </div>
      )}

      {/* コツ */}
      <div className="bg-card border border-border-light rounded-2xl p-6 shadow-xs animate-fade-in-up stagger-3">
        <h2 className="text-lg font-semibold mb-4 tracking-tight">
          呼吸法のコツ
        </h2>
        <ul className="space-y-3 text-sm text-foreground-soft">
          {[
            "楽な姿勢で座るか横になりましょう",
            "鼻から吸い、口からゆっくり吐くことを意識しましょう",
            "呼吸に集中し、雑念が浮かんでも優しく意識を戻しましょう",
            "1日に2〜3回、食事の前や寝る前に行うと効果的です",
            "不安を感じた時にすぐに実践できるよう、普段から練習しておきましょう",
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              </div>
              <span className="leading-relaxed">{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
