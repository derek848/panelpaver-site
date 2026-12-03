import { launch } from "@/site.config";

// Status bar showing the steps from concept to a deployed robot.
export default function LaunchBar() {
  const { steps, current } = launch;
  const pct = Math.round((current / (steps.length - 1)) * 100);

  return (
    <div className="launch" role="region" aria-label="Road to launch">
      <div className="wrap launch-inner">
        <div className="launch-head">
          <span className="launch-title">Road to launch</span>
          <span className="launch-now">
            Step {current + 1} of {steps.length}: <strong>{steps[current].label}</strong>
          </span>
        </div>
        <ol className="launch-steps" style={{ ["--pct" as string]: `${pct}%` }}>
          {steps.map((s, i) => {
            const state = i < current ? "done" : i === current ? "now" : "next";
            return (
              <li key={s.label} className={state} title={s.detail} aria-current={i === current ? "step" : undefined}>
                <span className="dot" aria-hidden="true">{i < current ? "✓" : i + 1}</span>
                <span className="label">{s.label}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
