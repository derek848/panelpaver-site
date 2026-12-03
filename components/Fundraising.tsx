import { fundraising as f } from "@/lib/fundraising";

const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: f.currency, maximumFractionDigits: 0 }).format(n);

export default function Fundraising() {
  const pct = f.goal > 0 ? Math.min(100, Math.round((f.raised / f.goal) * 100)) : 0;
  const updated = new Date(`${f.updated}T12:00:00Z`).toLocaleDateString("en-US", { dateStyle: "medium" });

  return (
    <section id="fund" className="fund">
      <div className="fund-head">
        <div>
          <p className="eyebrow">Fundraising</p>
          <h2>{f.title}</h2>
        </div>
        {f.contactUrl && (
          <a className="btn primary" href={f.contactUrl}>{f.contactLabel}</a>
        )}
      </div>

      <div className="fund-amount">
        <strong>{money(f.raised)}</strong>
        <span>raised of {money(f.goal)} goal</span>
      </div>
      <div
        className="fund-bar"
        role="progressbar"
        aria-label="Prototype funding progress"
        aria-valuemin={0}
        aria-valuemax={f.goal}
        aria-valuenow={f.raised}
        aria-valuetext={`${money(f.raised)} of ${money(f.goal)}`}
      >
        <span style={{ width: `${pct}%` }} />
      </div>
      <div className="fund-meta">
        <span>{pct}% funded</span>
        {f.backers > 0 && <span>{f.backers} {f.backers === 1 ? "backer" : "backers"}</span>}
        <span>{money(Math.max(0, f.goal - f.raised))} to go</span>
        <span>Updated {updated}</span>
      </div>

      <h3 className="fund-sub">What it funds</h3>
      <ol className="fund-list">
        {f.funds.map((x) => (
          <li key={x.title}>
            <strong>{x.title}</strong>
            <span>{x.text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
