"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const LS = "krimi-token";

export default function Home() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [name, setName] = useState("");
  const [choice, setChoice] = useState("random");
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

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const r = await fetch("/api/join", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, roleId: choice }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      try { localStorage.setItem(LS, d.token); } catch {}
      router.push(`/r/${d.token}`);
    } catch (e) {
      setErr(e.message);
      setBusy(false);
      load();
    }
  }

  const free = data?.roles.filter((r) => !r.taken) ?? [];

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
      </div>

      {existing && (
        <div className="card gold">
          <p>
            Willkommen zurück, <strong>{existing.name}</strong>. Du spielst <strong>{existing.role}</strong>.
          </p>
          <a className="btn block" href={`/r/${existing.token}`}>Zu meinem Dossier</a>
        </div>
      )}

      {data && (
        <form className="card" onSubmit={submit}>
          <h2>Wer bist du?</h2>
          <label htmlFor="name">Dein (echter) Name</label>
          <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="z. B. Paula" autoComplete="given-name" required maxLength={40} />

          <p className="section-label ask" style={{ marginTop: 22 }}>Deine Rolle</p>
          {free.length === 0 ? (
            <p className="muted">Alle Rollen sind vergeben. Frag den Host.</p>
          ) : (
            <div className="roles">
              <button type="button" className={`role-opt ${choice === "random" ? "sel" : ""}`} onClick={() => setChoice("random")}>
                <strong>🎲 Überrasch mich</strong>
                <span className="meta">Du bekommst eine zufällige freie Rolle.</span>
              </button>
              {data.roles.map((r) => (
                <button type="button" key={r.id} disabled={r.taken} className={`role-opt ${choice === r.id ? "sel" : ""}`} onClick={() => setChoice(r.id)}>
                  <strong>{r.name}</strong>
                  <span className="meta">{r.age} Jahre{r.taken ? " · vergeben" : ""}</span>
                  <div>{r.teaser}</div>
                </button>
              ))}
            </div>
          )}

          {err && <div className="error">{err}</div>}
          <button className="btn block" disabled={busy || !name.trim() || free.length === 0}>
            {busy ? "Einen Moment…" : "Dossier öffnen"}
          </button>
          <p className="muted small center" style={{ marginTop: 12 }}>
            Du bekommst einen persönlichen Link. Speicher ihn dir oder setz ein Lesezeichen.
          </p>
        </form>
      )}
    </>
  );
}
