"use client";
import { useCallback, useEffect, useState } from "react";
import QRCode from "qrcode";

const LS = "krimi-host-pin";

export default function Host() {
  const [pin, setPin] = useState("");
  const [authed, setAuthed] = useState(false);
  const [s, setS] = useState(null);
  const [err, setErr] = useState("");
  const [qr, setQr] = useState("");
  const [origin, setOrigin] = useState("");
  const [copied, setCopied] = useState("");
  const [bellText, setBellText] = useState("");
  const [rang, setRang] = useState("");

  const call = useCallback(
    async (action = "state", extra = {}, p = pin) => {
      const r = await fetch("/api/host", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ pin: p, action, ...extra }),
      });
      const j = await r.json();
      if (!r.ok) {
        setErr(j.error);
        if (r.status === 401) {
          setAuthed(false);
          try { localStorage.removeItem(LS); } catch {}
        }
        return;
      }
      setErr("");
      setAuthed(true);
      setS(j);
    },
    [pin]
  );

  useEffect(() => {
    const o = window.location.origin;
    setOrigin(o);
    QRCode.toDataURL(o, { width: 560, margin: 1, color: { dark: "#0c1511", light: "#ffffff" } }).then(setQr);
    try {
      const saved = localStorage.getItem(LS);
      if (saved) {
        setPin(saved);
        call("state", {}, saved);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!authed) return;
    const id = setInterval(() => call(), 5000);
    return () => clearInterval(id);
  }, [authed, call]);

  function login(e) {
    e.preventDefault();
    try { localStorage.setItem(LS, pin); } catch {}
    call("state");
  }

  function copy(text, key) {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(""), 1500);
  }

  function goPhase(p) {
    const label = s.phases[p].title;
    if (p > s.phase && !confirm(`„${label}“ für alle freischalten?`)) return;
    call("setPhase", { phase: p });
  }

  if (!authed) {
    return (
      <form className="card" onSubmit={login} style={{ marginTop: 60 }}>
        <div className="kicker">Spielleitung</div>
        <h2>Host-Bereich</h2>
        <label htmlFor="pin">PIN</label>
        <input id="pin" type="password" value={pin} onChange={(e) => setPin(e.target.value)} autoFocus />
        {err && <div className="error">{err}</div>}
        <button className="btn block" style={{ marginTop: 14 }}>Öffnen</button>
      </form>
    );
  }
  if (!s) return null;

  const next = Math.min(5, s.phase + 1);

  return (
    <div style={{ maxWidth: 1100 }}>
      <div className="kicker">Spielleitung</div>
      <h1 style={{ fontSize: "2.4rem" }}>Willkommen, {s.host} 👑</h1>
      <p className="muted" style={{ marginTop: -6 }}>Gastgeberin, Spielleiterin und vielleicht Mörderin. Wer es ist, weiß nicht einmal diese Seite.</p>

      {!s.hasDb && (
        <div className="notice">
          ⚠️ Keine Datenbank verbunden – Spielstand liegt nur im Arbeitsspeicher. Auf Vercel bitte Upstash Redis verbinden (siehe README).
        </div>
      )}
      {s.usingDefaultPin && <div className="notice">⚠️ Es wird die Standard-PIN verwendet. Setz auf Vercel die Variable HOST_PIN.</div>}
      {err && <div className="error">{err}</div>}

      <div className="grid2">
        <div className="card gold">
          <h2>Spielphase</h2>
          <p>
            Aktuell: <strong>{s.phases[s.phase].title}</strong>
          </p>
          <div className="phasebar">
            {s.phases.map((p) => (
              <div key={p.id} className={p.id <= s.phase ? "on" : ""} />
            ))}
          </div>
          {s.phase < 5 && (
            <button className="btn block" style={{ marginTop: 12 }} onClick={() => goPhase(next)}>
              Weiter: {s.phases[next].title} →
            </button>
          )}
          <div className="row" style={{ marginTop: 10 }}>
            {s.phases.map((p) => (
              <button key={p.id} className={`btn sm ${p.id === s.phase ? "" : "ghost"}`} onClick={() => goPhase(p.id)}>
                {p.id}: {p.short}
              </button>
            ))}
          </div>
          {s.phase === 4 && (
            <p style={{ marginTop: 12 }}>
              🗳️ {s.votesCast} von {s.players.length} haben abgestimmt.
            </p>
          )}
          {s.tally && (
            <div style={{ marginTop: 12 }}>
              <h3>Abstimmung</h3>
              {s.roles.map((r) => (
                <div key={r.id} className="row" style={{ justifyContent: "space-between" }}>
                  <span>{r.name}</span>
                  <strong>{s.tally[r.id] || 0}</strong>
                </div>
              ))}
            </div>
          )}
          <details style={{ marginTop: 16 }}>
            <summary className="muted small">Ablauf-Tipps</summary>
            <ul className="clean small">
              <li>0 · Einladung: Gäste sehen nur Rolle + Kostüm. Ideal, um den Link schon vorab zu verschicken.</li>
              <li>1 · Aperitif: Geheimnisse + erste Beweise. Vorstellungsrunde, dann Alibis.</li>
              <li>2 · Raclette: Neue Erinnerungen und Funde – die Masken fallen. Perfekt, während die Pfännchen brutzeln.</li>
              <li>3 · Tiramisu: Türchen 24 und das Diktiergerät. Benni legt den Brief auf den Tisch, jemand liest ihn laut vor.</li>
              <li>4 · Anklage: Alle stimmen geheim am Handy ab. Gern vorher eine Runde laut beschuldigen.</li>
              <li>5 · Auflösung: Erscheint auf allen Handys – lest sie gemeinsam.</li>
            </ul>
          </details>
        </div>

        <div className="card center">
          <h2>Zum Scannen</h2>
          {qr && (
            <div className="qr">
              <img src={qr} alt="QR-Code zur Spielseite" />
            </div>
          )}
          <p style={{ marginTop: 10, wordBreak: "break-all" }}>
            <a href={origin}>{origin}</a>
          </p>
          <button className="btn sm ghost" onClick={() => copy(origin, "origin")}>
            {copied === "origin" ? "Kopiert ✓" : "Link kopieren"}
          </button>
        </div>
      </div>

      {(() => {
        const cur = s.intros.find((x) => x.phase === s.phase);
        if (!cur) return (
          <div className="card">
            <h2>📜 Vorlesen</h2>
            <p className="muted">Vor der Party gibt es noch nichts vorzulesen. Sobald du Runde 1 freischaltest, steht hier deine Einleitung.</p>
          </div>
        );
        return (
          <div className="card gold">
            <div className="kicker">Jetzt vorlesen · {s.phases[s.phase].short}</div>
            <h2>📜 Deine Einleitung</h2>
            {cur.recap?.length > 0 && (
              <div className="card slim" style={{ margin: "10px 0" }}>
                <strong>🧾 Was wir bisher wissen – zuerst vorlesen</strong>
                <ul className="clean">{cur.recap.map((t, i) => <li key={i}>{t}</li>)}</ul>
              </div>
            )}
            <div className="letter">{cur.read.map((t, i) => <p key={i}>{t}</p>)}</div>
            <p className="section-label ask">🎬 Regie – danach</p>
            <ul className="clean">{cur.regie.map((t, i) => <li key={i}>{t}</li>)}</ul>
            {s.phase === 1 && (
              <>
                <p className="section-label ask">Reihenfolge der Vorstellungsrunde</p>
                <table className="cast">
                  <tbody>
                    <tr>
                      <td>✝ {s.victim.name}</td>
                      <td className="muted">das Opfer – stellst du kurz vor: {s.victim.teaser}</td>
                    </tr>
                    {s.roles.map((r) => (
                      <tr key={r.id}>
                        <td>{r.name}</td>
                        <td><strong>{r.player?.name ?? "–"}</strong><div className="muted small">{r.teaser}</div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
            {s.phase >= 5 && s.solution && (
              <>
                <p className="section-label reveal">Die Auflösung zum Vorlesen</p>
                <h3>{s.solution.headline}</h3>
                <div className="letter">{s.solution.story.map((t, i) => <p key={i}>{t}</p>)}</div>
                <p className="section-label ask">Die Beweiskette</p>
                <ul className="clean">{s.solution.evidence.map((t, i) => <li key={i}>{t}</li>)}</ul>
                <p className="center" style={{ marginTop: 12 }}><strong>{s.solution.confession}</strong></p>
              </>
            )}
          </div>
        );
      })()}

      <details className="card">
        <summary style={{ cursor: "pointer" }}>
          <h3 style={{ display: "inline" }}>Bisherige Einleitungen</h3>
          <span className="muted small"> · spätere Runden bleiben geheim, du spielst ja mit</span>
        </summary>
        {s.intros.filter((x) => x.phase <= Math.max(1, s.phase)).map((x) => (
          <div key={x.phase} style={{ marginTop: 16 }}>
            <div className="kicker">{s.phases[x.phase].title}</div>
            <div className="letter small">{x.read.map((t, i) => <p key={i}>{t}</p>)}</div>
            <ul className="clean small">{x.regie.map((t, i) => <li key={i}>{t}</li>)}</ul>
          </div>
        ))}
      </details>

      <div className="card">
        <h2>🔔 Die Glocke</h2>
        <p className="muted small">Erscheint sofort groß auf allen Handys (und vibriert).</p>
        <div className="row">
          {s.bellPresets.map((m) => (
            <button key={m} className="btn sm ghost" onClick={() => { call("bell", { msg: m }); setRang(m); setTimeout(() => setRang(""), 2000); }}>
              {m}
            </button>
          ))}
        </div>
        <form
          className="row"
          style={{ marginTop: 10 }}
          onSubmit={(e) => {
            e.preventDefault();
            if (!bellText.trim()) return;
            call("bell", { msg: bellText });
            setRang(bellText);
            setBellText("");
            setTimeout(() => setRang(""), 2000);
          }}
        >
          <input type="text" value={bellText} onChange={(e) => setBellText(e.target.value)} placeholder="Eigene Ansage…" maxLength={140} style={{ flex: 1, minWidth: 180 }} />
          <button className="btn sm">Läuten</button>
        </form>
        {rang && <p className="small" style={{ marginTop: 8 }}>✓ Geläutet: {rang}</p>}
      </div>

      <div className="card">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2 style={{ margin: 0 }}>Besetzung</h2>
          <div className="row" style={{ display: "none" }}>
            <span className="muted small">Spielerzahl:</span>
            {[7, 8].map((n) => (
              <button key={n} className={`btn sm ${s.count === n ? "" : "ghost"}`} onClick={() => call("setCount", { count: n })}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <p className="muted small">
          Die Rollen sind zufällig, aber fest zugelost. Jeder Link zeigt immer dieselbe Rolle. Die Rollen werden passend zum Geschlecht verteilt. Tante Gertrud und Butler Wilhelm sind keine Spielfiguren, ihre Hinweise kommen als Beweismittel.
        </p>
        {s.missing.length > 0 && (
          <p className="small">⏳ Haben ihr Dossier noch nicht geöffnet: <strong>{s.missing.join(", ")}</strong></p>
        )}
        <table className="cast">
          <tbody>
            {s.roles.map((r) => (
              <tr key={r.id}>
                <td>
                  {r.name}
                  {r.optional && <span className="muted small"> (optional)</span>}
                </td>
                <td>
                  {r.player ? (
                    <div className="row" style={{ justifyContent: "space-between" }}>
                      <span>{r.player.name} {r.player.joined ? "✓" : <span className="muted small">(noch nicht geöffnet)</span>}</span>
                      <span className="row">
                        <button className="btn sm ghost" onClick={() => copy(`${origin}/r/${r.player.token}`, r.id)}>
                          {copied === r.id ? "Kopiert ✓" : "Link"}
                        </button>
                        <button
                          className="btn sm danger"
                          title="Namen auf der Startseite wieder freigeben"
                          onClick={() => confirm(`Namen ${r.player.name} auf der Startseite wieder freigeben? (Rolle bleibt gleich.)`) && call("unlock", { token: r.player.token })}
                        >
                          ✕
                        </button>
                      </span>
                    </div>
                  ) : (
                    <span className="muted">– noch frei –</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted small" style={{ marginTop: 10 }}>
          „Link“ kopiert den persönlichen Dossier-Link, falls jemand seinen verliert. ✕ gibt den Namen auf der Startseite wieder frei. Wer den Täter spielt, siehst du hier bewusst nicht.
        </p>
      </div>

      <div className="card">
        <h3>Neues Spiel</h3>
        <p className="muted small">Mischt die Rollen NEU, löscht alle Stimmen und setzt die Phase auf „Einladung“ zurück. Alte Links zeigen danach eine andere Rolle!</p>
        <button className="btn danger" onClick={() => confirm("Wirklich neu mischen? Alle bekommen andere Rollen!") && call("reset")}>
          Neu mischen & zurücksetzen
        </button>
      </div>
    </div>
  );
}
