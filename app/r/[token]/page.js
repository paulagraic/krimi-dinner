"use client";
import { use, useCallback, useEffect, useRef, useState } from "react";

function List({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="clean">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}

function Paras({ items, className }) {
  return (
    <div className={className}>
      {items.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
    </div>
  );
}

function Script({ items, title = "Dein Skript – was du sagen kannst" }) {
  if (!items?.length) return null;
  return (
    <>
      <p className="section-label script">🎭 {title}</p>
      {items.map((s, i) => (
        <div key={i} className="say">
          <div className="say-cue">{s.cue}</div>
          <div className="say-line">{s.line}</div>
        </div>
      ))}
    </>
  );
}

function Speech({ text }) {
  if (!text) return null;
  return (
    <div className="say" style={{ marginTop: 10 }}>
      <div className="say-cue">Dein Vorstellungs-Monolog</div>
      <div className="say-line">{text}</div>
    </div>
  );
}

function RoundBlock({ r }) {
  return (
    <div className="card">
      <div className="kicker">{r.title}</div>
      {r.know?.length > 0 && (
        <>
          <p className="section-label know">Das weißt du</p>
          <List items={r.know} />
        </>
      )}
      {r.reveal?.length > 0 && (
        <>
          <p className="section-label reveal">Das gibst du in dieser Runde preis</p>
          <List items={r.reveal} />
        </>
      )}
      {r.ask?.length > 0 && (
        <>
          <p className="section-label ask">Frag die anderen</p>
          <List items={r.ask} />
        </>
      )}
      <Script items={r.say} />
    </div>
  );
}

function EvidenceBlock({ group }) {
  return (
    <>
      <p className="kicker" style={{ marginTop: 20 }}>{group.title}</p>
      {group.items.map((e, i) => (
        <div key={i} className={`card ${e.highlight ? "highlight" : ""}`}>
          <h3>🔎 {e.title}</h3>
          <Paras items={e.text} className={e.highlight ? "letter" : ""} />
        </div>
      ))}
    </>
  );
}

function IntroCard({ d }) {
  if (!d.intro?.length) return null;
  return (
    <details className="card" open={d.phase === 1 || d.player.isHost}>
      <summary style={{ cursor: "pointer" }}>
        <span className="kicker">Einleitung · {d.phases[d.phase].short}</span>
        <h3 style={{ margin: "4px 0 0" }}>{d.player.isHost ? "📜 Lies das laut vor" : `📜 ${d.host} liest vor`}</h3>
      </summary>
      <div style={{ marginTop: 12 }}>
        <Paras items={d.intro} className="letter" />
      </div>
    </details>
  );
}

function Figuren({ d }) {
  return (
    <>
      <div className="card red">
        <div className="kicker" style={{ color: "var(--red2)" }}>Das Opfer</div>
        <h2 style={{ color: "var(--text)", marginBottom: 2 }}>✝ {d.victim.name}</h2>
        <p className="muted small">{d.victim.age} Jahre · {d.victim.teaser}</p>
        <Paras items={d.victim.publicInfo} />
      </div>
      <p className="kicker" style={{ marginTop: 20 }}>Die Verdächtigen</p>
      {(d.cast ?? []).map((c) => (
        <div key={c.id} className={`card ${c.id === d.role.id ? "gold" : ""}`}>
          <h3 style={{ marginBottom: 2 }}>{c.name}</h3>
          <p className="muted small" style={{ marginBottom: 8 }}>
            {c.age} Jahre · gespielt von <strong style={{ color: "var(--gold2)" }}>{c.playedBy}</strong>
            {c.id === d.role.id ? " (du)" : ""}
          </p>
          <p><em>{c.teaser}</em></p>
          <Paras items={c.publicInfo} />
        </div>
      ))}
    </>
  );
}

function HostJoker({ name }) {
  return (
    <div className="card gold">
      <h3>👑 Gastgeberinnen-Privilegien für {name}</h3>
      <ul className="clean">
        <li><strong>Der Joker:</strong> Einmal am Abend darfst du laut „EINSPRUCH – ich bin die Gastgeberin!“ rufen. Dann muss eine Person deiner Wahl eine Frage ehrlich beantworten. (Täter*innen dürfen natürlich trotzdem lügen. Rollenspiel bleibt Rollenspiel.)</li>
        <li><strong>Die Glocke:</strong> Im Host-Bereich kannst du auf allen Handys gleichzeitig Ansagen machen. Missbrauch ist ausdrücklich erwünscht.</li>
        <li><strong>Hausrecht:</strong> Wer dich beim Vorlesen unterbricht, macht dir das nächste Raclette-Pfännchen.</li>
      </ul>
      <a className="btn sm ghost" href="/host">Zum Host-Bereich →</a>
    </div>
  );
}

export default function Dossier({ params }) {
  const { token } = use(params);
  const [d, setD] = useState(null);
  const [err, setErr] = useState("");
  const [tab, setTab] = useState("runde");
  const [toast, setToast] = useState("");
  const [voting, setVoting] = useState(false);
  const lastPhase = useRef(null);
  const lastBell = useRef(null);
  const [bell, setBell] = useState(null);

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/me?t=${encodeURIComponent(token)}`, { cache: "no-store" });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setErr("");
      if (lastPhase.current !== null && j.phase > lastPhase.current) {
        setToast(`Neu freigeschaltet: ${j.phases[j.phase].title}`);
        setTab("runde");
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
        setTimeout(() => setToast(""), 5000);
      }
      lastPhase.current = j.phase;
      const bts = j.bell?.ts ?? 0;
      if (bts && bts !== lastBell.current && (lastBell.current !== null || Date.now() - bts < 60000)) {
        setBell(j.bell.msg);
        if (navigator.vibrate) navigator.vibrate([200, 80, 200, 80, 200]);
        setTimeout(() => setBell(null), 9000);
      }
      lastBell.current = bts;
      setD(j);
    } catch (e) {
      setErr(e.message || "Verbindung fehlgeschlagen");
    }
  }, [token]);

  useEffect(() => {
    try { localStorage.setItem("krimi-token", token); } catch {}
    load();
    const id = setInterval(load, 6000);
    const vis = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", vis);
    return () => (clearInterval(id), document.removeEventListener("visibilitychange", vis));
  }, [load, token]);

  async function castVote(roleId) {
    setVoting(true);
    const r = await fetch("/api/vote", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token, roleId }),
    });
    const j = await r.json();
    if (!r.ok) setErr(j.error);
    await load();
    setVoting(false);
  }

  if (!d) {
    return (
      <div className="card center">
        {err ? (
          <>
            <p className="error">{err}</p>
            <a href="/" className="btn">Zur Startseite</a>
          </>
        ) : (
          <p className="muted">Dossier wird geöffnet…</p>
        )}
      </div>
    );
  }

  const { role, phase, phases } = d;
  const current = role.rounds?.find((r) => r.phase === phase);
  const hasEvidence = d.evidence.length > 0;

  const tabs =
    phase === 0
      ? []
      : [
          ["runde", phase >= 5 ? "Auflösung" : phase === 4 ? "Abstimmung" : "Aktuelle Runde"],
          ["geheimnis", "Meine Rolle"],
          ["figuren", "Figuren"],
          ...(hasEvidence ? [["beweise", "Beweise"]] : []),
          ["fall", "Der Fall"],
        ];

  return (
    <>
      <div style={{ paddingTop: 8 }}>
        <div className="kicker">Dossier · gespielt von {d.player.name}</div>
        <h1 style={{ fontSize: "clamp(2rem, 8vw, 2.8rem)", marginTop: 6 }}>{role.name}</h1>
        <p className="muted" style={{ marginTop: -4 }}>
          {role.age} Jahre · {role.teaser}
        </p>
        <div className="phasebar">
          {phases.map((p) => (
            <div key={p.id} className={p.id <= phase ? "on" : ""} title={p.short} />
          ))}
        </div>
        <p className="small muted">Stand: <strong style={{ color: "var(--gold2)" }}>{phases[phase].title}</strong></p>
      </div>

      {err && <div className="error">{err}</div>}

      {phase === 0 && (
        <>
          <div className="card">
            <Paras items={d.teaser} />
          </div>
          {d.player.isHost && <HostJoker name={d.player.name} />}
          <div className="card gold">
            <h2>Das wissen alle über dich</h2>
            <Paras items={role.publicInfo} />
            <Speech text={role.speech} />
            <p className="muted small">Damit stellst du dich am Abend vor. Gern frei improvisieren!</p>
          </div>
          <div className="card">
            <h2>🎄 Dein Kostüm</h2>
            <p>{role.costume}</p>
            <p className="muted small">Für alle gilt: Zieh deinen hässlichsten Weihnachtspulli an. Je schlimmer, desto besser. Und bring Hunger mit – es gibt Raclette und Tiramisu.</p>
          </div>
          <h2 style={{ marginTop: 28 }}>Die Figuren</h2>
          <p className="muted">So lernt ihr euch kennen. Das hier wissen alle – die Geheimnisse kommen am Abend.</p>
          <Figuren d={d} />
          <div className="card">
            <h3>Wie es weitergeht</h3>
            <p className="muted">
              Deine Geheimnisse und alles, was du über die Mordnacht weißt, werden am Abend freigeschaltet. Lass diese Seite einfach offen oder öffne sie am Abend wieder – sie aktualisiert sich von selbst.
            </p>
          </div>
        </>
      )}

      {phase > 0 && (
        <div className="tabs" role="tablist">
          {tabs.map(([id, label]) => (
            <button key={id} role="tab" className={`tab ${tab === id ? "on" : ""}`} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>
      )}

      {phase > 0 && tab === "runde" && (
        <>
          {phase <= 3 && current && (
            <>
              {d.player.isHost && phase === 1 && <HostJoker name={d.player.name} />}
              {role.killer && phase === 1 && (
                <div className="card red">
                  <h2 style={{ color: "var(--red2)" }}>🔪 Du bist die Mörderin.</h2>
                  <p>Lies dein Geheimnis unter „Meine Rolle“ besonders gründlich. Du darfst den ganzen Abend lügen.</p>
                </div>
              )}
              <IntroCard d={d} />
              {phase === 1 && (
                <div className="card gold">
                  <h3>Zum Start: Stell dich vor</h3>
                  <Speech text={role.speech} />
                  <p className="muted small">Was alle über dich wissen: {role.publicInfo.join(" ")}</p>
                </div>
              )}
              <RoundBlock r={current} />
              {d.evidence.find((g) => g.phase === phase) && (
                <EvidenceBlock group={{ ...d.evidence.find((g) => g.phase === phase), title: "Neue Beweise in dieser Runde" }} />
              )}
            </>
          )}

          {phase >= 4 && <IntroCard d={d} />}
          {phase === 4 && (
            <div className="card gold">
              <h2>Wer hat Leopold Engelhardt getötet?</h2>
              <Script items={role.finalSay} title="Dein Schlussplädoyer (Vorlage)" />
              <p className="muted">Stimm geheim ab. Du kannst deine Stimme ändern, bis der Host die Auflösung startet.</p>
              {role.finale && <List items={role.finale} />}
              <div className="roles" style={{ marginTop: 14 }}>
                {(d.cast ?? []).map((c) => (
                  <button key={c.id} disabled={voting} className={`role-opt ${d.myVote === c.id ? "sel" : ""}`} onClick={() => castVote(c.id)}>
                    <strong>{c.name}</strong>
                    <span className="meta">gespielt von {c.playedBy}</span>
                  </button>
                ))}
              </div>
              {d.myVote && <p className="center">✓ Deine Stimme ist gespeichert.</p>}
            </div>
          )}

          {phase >= 5 && d.solution && (
            <>
              <div className="card red">
                <div className="kicker" style={{ color: "var(--red2)" }}>Die Auflösung</div>
                <h2 style={{ color: "var(--text)" }}>{d.solution.headline}</h2>
                {(() => {
                  const k = d.cast?.find((c) => c.id === d.solution.killer);
                  if (!k?.playedBy) return null;
                  const hostDidIt = k.playedBy.toLowerCase() === d.host.toLowerCase();
                  return (
                    <p className="notice">
                      Gespielt von <strong>{k.playedBy}</strong>.{" "}
                      {hostDidIt
                        ? "Die Gastgeberin war’s! Ihr habt den ganzen Abend bei der Mörderin Raclette gegessen. Respekt, Alice."
                        : `${d.host} ist unschuldig. Diesmal.`}
                    </p>
                  );
                })()}
                <Paras items={d.solution.story} className="letter" />
              </div>
              {d.tally && (
                <div className="card">
                  <h3>So habt ihr abgestimmt</h3>
                  {(d.cast ?? [])
                    .map((c) => ({ ...c, n: d.tally[c.id] || 0 }))
                    .sort((a, b) => b.n - a.n)
                    .map((c) => (
                      <div key={c.id} style={{ margin: "8px 0" }}>
                        <div className="row" style={{ justifyContent: "space-between" }}>
                          <span>{c.name} {c.id === d.solution.killer ? "🔪" : ""}</span>
                          <span className="muted">{c.n}</span>
                        </div>
                        <div className="bar" style={{ width: `${Math.max(2, (c.n / Math.max(1, ...Object.values(d.tally))) * 100)}%`, opacity: c.n ? 1 : 0.2 }} />
                      </div>
                    ))}
                </div>
              )}
              <div className="card">
                <h3>Die Beweiskette</h3>
                <List items={d.solution.evidence} />
              </div>
              <div className="card">
                <h3>Und die anderen Geheimnisse?</h3>
                <List items={d.solution.herrings} />
              </div>
              <div className="card gold center">
                <h2>{d.solution.confession}</h2>
                <Script items={role.confessionSay} title="Dein Geständnis" />
                {role.finale && <List items={role.finale} />}
                <p className="muted">Frohe Weihnachten! 🎄</p>
              </div>
            </>
          )}
        </>
      )}

      {phase > 0 && tab === "geheimnis" && (
        <>
          {d.player.isHost && <HostJoker name={d.player.name} />}
          <div className={`card ${role.killer ? "red" : "gold"}`}>
            <h2>Dein Geheimnis</h2>
            <Paras items={role.secret} />
          </div>
          <div className="card">
            <h3>Das wissen alle über dich</h3>
            <Paras items={role.publicInfo} />
            <p className="muted small"><strong>Kostüm:</strong> {role.costume}</p>
          </div>
          {role.rounds
            .slice()
            .reverse()
            .map((r) => (
              <RoundBlock key={r.phase} r={r} />
            ))}
        </>
      )}

      {phase > 0 && tab === "figuren" && <Figuren d={d} />}

      {phase > 0 && tab === "beweise" &&
        d.evidence.slice().reverse().map((g) => <EvidenceBlock key={g.phase} group={g} />)}

      {phase > 0 && tab === "fall" && (
        <>
          <div className="card">
            <h2>Was geschah</h2>
            <Paras items={d.prolog} />
          </div>
          {d.cast && (
            <div className="card">
              <h3>Wer sitzt am Tisch</h3>
              <table className="cast">
                <tbody>
                  {d.cast.map((c) => (
                    <tr key={c.id}>
                      <td>{c.name}</td>
                      <td className="muted">{c.playedBy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="card">
            <h3>Spielregeln</h3>
            <List items={d.rules} />
          </div>
        </>
      )}

      {toast && <div className="toast">{toast}</div>}
      {bell && (
        <div className="bell" onClick={() => setBell(null)} role="alert">
          <div>
            <div className="bell-icon">🔔</div>
            <div className="bell-msg">{bell}</div>
            <div className="muted small">– {d.host}, Gastgeberin · Tippen zum Schließen</div>
          </div>
        </div>
      )}
    </>
  );
}
