"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const LS = "krimi-token";

export default function Home() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [picked, setPicked] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [existing, setExisting] = useState(null);

  async function load() {
    const r = await fetch("/api/roles", { cache: "no-store" });
    setData(await r.json());
  }

  useEffect(() => {
    load();
    try {
      const t = localStorage.getItem(LS);
      if (t)
        fetch(`/api/me?t=${encodeURIComponent(t)}`, { cache: "no-store" })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => d && setExisting({ token: t, name: d.player.name, role: d.role.name }));
    } catch {}
  }, []);

  async function draw() {
    setErr("");
    setBusy(true);
    try {
      const r = await fetch("/api/join", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: picked, roleId: "random" }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      try { localStorage.setItem(LS, d.token); } catch {}
      router.push(`/r/${d.token}`);
    } catch (e) {
      setErr(e.message);
      setBusy(false);
      setPicked(null);
      load();
    }
  }

  return (
    <>
      <div className="hero">
        <div className="kicker">Ein Weihnachtskrimi</div>
        <h1>
          Das letzte <span>Türchen</span>
        </h1>
        <div className="ornament">✦ ✦ ✦</div>
      </div>

      <div className="card">
        {(data?.teaser ?? []).map((p, i) => (
          <p key={i} className={i === 1 ? "letter" : ""}>
            {i === 1 ? <strong>{p}</strong> : p}
          </p>
        ))}
        {data && (
          <p className="muted small" style={{ marginBottom: 0 }}>
            Gastgeberin & oberste Instanz: <strong style={{ color: "var(--gold2)" }}>{data.host} 👑</strong>
          </p>
        )}
      </div>

      {data?.prolog && (
        <div className="card">
          <h2>📖 Die Geschichte</h2>
          {data.prolog.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      {existing && (
        <div className="card gold">
          <p>
            Willkommen zurück, <strong>{existing.name}</strong>. Du spielst <strong>{existing.role}</strong>.
          </p>
          <a className="btn block" href={`/r/${existing.token}`}>Zu meinem Dossier</a>
        </div>
      )}

      {data && (
        <div className="card">
          <h2>{existing ? "Anderer Name?" : "Wer bist du?"}</h2>
          <p className="muted">Tipp auf deinen Namen. Die Rollen sind schon ausgelost – du kannst jederzeit wieder auf deinen Namen tippen und landest in deinem Dossier.</p>
          <div className="roles">
            {data.guests.map((g) => (
              <button
                key={g.name}
                type="button"
                disabled={busy}
                className={`role-opt ${picked === g.name ? "sel" : ""}`}
                onClick={() => setPicked(g.name)}
              >
                <strong>
                  {g.name} {g.name === data.host ? "👑" : ""}
                </strong>
                <span className="meta">{g.joined ? "Dossier öffnen" : g.name === data.host ? "Gastgeberin" : "Rolle aufdecken"}</span>
              </button>
            ))}
          </div>

          {err && <div className="error">{err}</div>}
          {picked && (
            <>
              <p className="center">
                Du bist wirklich <strong>{picked}</strong>? Geschummelt wird erst im Spiel.
              </p>
              <button className="btn block" onClick={draw} disabled={busy}>
                {busy ? "Einen Moment…" : data.guests.find((g) => g.name === picked)?.joined ? "📂 Zu meinem Dossier" : "🎲 Rolle aufdecken"}
              </button>
            </>
          )}
          <p className="muted small center" style={{ marginTop: 12 }}>
            Du bekommst einen persönlichen Link. Setz am besten ein Lesezeichen.
          </p>
        </div>
      )}
    </>
  );
}
