"use client";

export function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card/95 backdrop-blur-md border border-border-light rounded-xl px-4 py-3 shadow-lg text-sm">
      <p className="text-xs text-muted mb-1.5 font-medium">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="font-semibold flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-muted font-normal">{entry.name}:</span>
          <span style={{ color: entry.color }}>{entry.value}</span>
        </p>
      ))}
    </div>
  );
}
