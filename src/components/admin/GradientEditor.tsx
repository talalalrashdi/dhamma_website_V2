"use client";

type GradientEditorMode = "team" | "work";

type GradientEditorProps = {
  mode: GradientEditorMode;
  onChange: (value: string) => void;
  value: string;
};

const DEFAULT_COLORS: Record<GradientEditorMode, [string, string, string]> = {
  team: ["#1E464F", "#455D65", "#EACF9B"],
  work: ["#1E464F", "#455D65", "#EACF9B"],
};

function extractHexColors(value: string, mode: GradientEditorMode) {
  const matches = value.match(/#[0-9a-fA-F]{3,8}/g) ?? [];
  const defaults = DEFAULT_COLORS[mode];

  return [
    matches[0] ?? defaults[0],
    matches[1] ?? defaults[1],
    matches[2] ?? defaults[2],
  ] as [string, string, string];
}

function buildGradientValue(
  mode: GradientEditorMode,
  colors: [string, string, string],
) {
  if (mode === "team") {
    return `bg-[linear-gradient(135deg,${colors[0]}_0%,${colors[1]}_46%,${colors[2]}_100%)]`;
  }

  return `from-[${colors[0]}] via-[${colors[1]}] to-[${colors[2]}]`;
}

export function GradientEditor({
  mode,
  onChange,
  value,
}: GradientEditorProps) {
  const colors = extractHexColors(value, mode);

  const updateColor = (index: number, nextColor: string) => {
    const next = [...colors] as [string, string, string];
    next[index] = nextColor.toUpperCase();
    onChange(buildGradientValue(mode, next));
  };

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[1.55rem] border border-[var(--color-border)] bg-white/80 p-3">
        <div
          className="h-24 rounded-[1.2rem] border border-black/5"
          style={{
            backgroundImage: `linear-gradient(135deg, ${colors[0]} 0%, ${colors[1]} 46%, ${colors[2]} 100%)`,
          }}
        />

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {colors.map((color, index) => (
            <label className="space-y-2" key={`${mode}-${index}`}>
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                {index === 0 ? "اللون الأول" : index === 1 ? "اللون الأوسط" : "اللون الأخير"}
              </span>
              <div className="flex items-center gap-2 rounded-[1rem] border border-[var(--color-border)] bg-white px-2 py-2">
                <input
                  aria-label={`Gradient color ${index + 1}`}
                  className="h-10 w-10 cursor-pointer rounded-full border-0 bg-transparent p-0"
                  onChange={(event) => updateColor(index, event.target.value)}
                  type="color"
                  value={color}
                />
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5f6773]">
                  {color}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <details className="rounded-[1.35rem] border border-black/5 bg-[#fcfcfd] px-4 py-3">
        <summary className="cursor-pointer text-sm font-semibold text-[#3a4352]">
          تعديل متقدم
        </summary>
        <div className="mt-3">
          <input
            className="w-full rounded-[1.2rem] border border-[var(--color-border)] bg-white/80 px-4 py-3 text-sm outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)]"
            onChange={(event) => onChange(event.target.value)}
            value={value}
          />
        </div>
      </details>
    </div>
  );
}
