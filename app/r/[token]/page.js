"use client";
import { use, useCallback, useEffect, useRef, useState } from "react";

// ---------------------------------------------------------------- Bausteine

function Section({ icon, title, children, tone = "" }) {
  return (
    <section className={`sec ${tone}`}>
      <h3 className="sec-title">
        <span className="sec-icon">{icon}</span> {title}
      </h3>
      {children}
    </section>
  );
}

function Bullets({ items }) {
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

function Lines({ items }) {
  if (!items?.length) return null;
  return items.map((s, i) => (
    <div key={i} className="say">
      <div className="say-cue">{s.cue}</div>
      <div className="say-line">{s.line}</div>
    </div>
  ));
}

function Improv({ im, say, styleOf }) {
  return (
    <>
      {im?.must?.length > 0 && (
        <div className="must">
          <div className="must-label">❗ Muss raus (in deinen Worten)</div>
          <Bullets items={im.must} />
        </div>
      )}
      {im?.push?.length > 0 && (
        <div className="idea">
          <div className="idea-label">💡 Ideen zum Improvisieren</div>
          <Bullets items={im.push} />
        </div>
      )}
      {im?.dodge?.length > 0 && (
        <div className="idea">
          <div className="idea-label">🛡️ Wenn man dich angreift</div>
          <Bullets items={im.dodge} />
        </div>
      )}
      {say?.length > 0 && (
        <Fold title="📝 Beispielsätze (falls dir nichts einfällt)">
          <Lines items={say} />
        </Fold>
      )}
    </>
  );
}

function StyleCard({ style }) {
  if (!style) return null;
  return (
    <div className="idea">
      <div className="idea-label">🎭 So spielst du die Figur</div>
      <p style={{ margin: "4px 0 6px" }}>{style.vibe}</p>
      <Bullets items={style.gags} />
    </div>
  );
}

function Fold({ title, children, open = false }) {
  return (
    <details className="fold" open={open}>
      <summary>{title}</summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}

function Evidence({ e }) {
  return (
    <div className={`ev ${e.highlight ? "ev-hot" : ""}`}>
      <div className="ev-title">🔎 {e.title}</div>
      <p className="ev-short">{e.short}</p>
      <Fold title="Ganzen Text lesen">
        <Paras items={e.text} className={e.highlight ? "letter" : ""} />
      </Fold>
    </div>
  );
}

function IntroFold({ d }) {
  if (!d.intro?.length) return null;
  const label = d.player.isHost ? "📜 Deine Einleitung zum Vorlesen" : `📜 Das liest ${d.host} vor`;
  return (
    <Fold title={label} open={d.player.isHost}>
      {d.recap?.length > 0 && (
        <>
          <p><strong>🧾 Was wir bisher wissen</strong></p>
          <Bullets items={d.recap} />
        </>
      )}
      <Paras items={d.intro} className="letter" />
    </Fold>
  );
}

function HostPerks({ d }) {
  if (!d.player.isHost) return null;
  return (
    <div className="card gold slim">
      <strong>👑 Nur für dich, {d.player.name}:</strong>
      <ul className="clean small">
        <li><strong>Joker:</strong> Einmal am Abend „EINSPRUCH – ich bin die Gastgeberin!“ rufen. Dann muss jemand eine Frage ehrlich beantworten. (Die Täterfigur darf trotzdem lügen.)</li>
        <li><strong>Glocke:</strong> Im <a href="/host">Host-Bereich</a> Ansagen auf alle Handys schicken.</li>
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------- Tabs

function NowRound({ d, r }) {
  const { role, phase } = d;
  const newEvidence = d.evidence.find((g) => g.phase === phase)?.items ?? [];
  return (
    <>
      {role.killer && (
        <div className="card red slim">
          <strong>🔪 Du bist {role.gender === "m" ? "der Täter" : "die Täterin"}.</strong> Du darfst immer lügen.
        </div>
      )}

      {phase === 1 && (
        <Section icon="👋" title="Zuerst: Stell dich vor (ca. 1 Minute)">
          <div className="idea">
            <div className="idea-label">Diese Punkte, in deinen Worten</div>
            <Bullets items={role.speechPoints} />
          </div>
          <StyleCard style={role.style} />
          <Fold title="📝 Beispiel-Vorstellung">
            <div className="say"><div className="say-line">{role.speech}</div></div>
          </Fold>
        </Section>
      )}

      <div className="task">
        <div className="task-label">🎯 Deine Aufgabe in dieser Runde</div>
        <div className="task-text">{r.task}</div>
        {r.reveal?.length > 0 && (
          <Fold title="Genau: Was darfst du sagen, was nicht?">
            <Bullets items={r.reveal} />
          </Fold>
        )}
      </div>

      <Section icon="🗣️" title="Dein Spickzettel">
        <Improv im={r.improv} say={r.say} />
      </Section>

      {r.ask?.length > 0 && (
        <Section icon="❓" title="Das fragst du die anderen">
          <Bullets items={r.ask} />
        </Section>
      )}

      {newEvidence.length > 0 && (
        <Section icon="🔎" title={`Neue Beweise (${newEvidence.length})`}>
          <p className="muted small">Diese Beweise sehen alle. Lest sie gemeinsam vor.</p>
          {newEvidence.map((e, i) => (
            <Evidence key={i} e={e} />
          ))}
        </Section>
      )}

      {r.know?.length > 0 && (
        <Section icon="🧠" title="Hintergrund für dich">
          <Fold title={`Was du in dieser Runde weißt (${r.know.length} Punkte)`}>
            <Bullets items={r.know} />
          </Fold>
        </Section>
      )}

      <div style={{ marginTop: 14 }}>
        <IntroFold d={d} />
      </div>
      {phase === 1 && <HostPerks d={d} />}
    </>
  );
}

function Vote({ d, castVote, voting }) {
  const { role } = d;
  return (
    <>
      <div className="task">
        <div className="task-label">🎯 Deine Aufgabe</div>
        <div className="task-text">Halte dein Schlussplädoyer (ca. 1 Minute). Dann stimm geheim ab: Wer war es?</div>
      </div>
      <Section icon="🗣️" title="Dein Plädoyer">
        <div className="idea">
          <div className="idea-label">Aufbau (1 Minute, frei gesprochen)</div>
          <Bullets items={["Wen verdächtigst du?", "Welche 2–3 Beweise sprechen dafür?", "Warum waren es die anderen nicht?", "Großer Schlusssatz: „Ich klage an: …“"]} />
        </div>
        <Improv im={role.finalImprov} say={role.finalSay} />
        {role.finale && <Fold title="Deine Notizen zum Fall"><Bullets items={role.finale} /></Fold>}
      </Section>
      <Section icon="🗳️" title="Deine Stimme">
        <div className="roles">
          {(d.cast ?? []).map((c) => (
            <button key={c.id} disabled={voting} className={`role-opt ${d.myVote === c.id ? "sel" : ""}`} onClick={() => castVote(c.id)}>
              <strong>{c.name}</strong>
              <span className="meta">gespielt von {c.playedBy}</span>
            </button>
          ))}
        </div>
        <p className="center small">{d.myVote ? "✓ Gespeichert. Du kannst bis zur Auflösung noch wechseln." : "Noch nicht abgestimmt."}</p>
      </Section>
      <IntroFold d={d} />
    </>
  );
}

function Solution({ d }) {
  const s = d.solution;
  const k = d.cast?.find((c) => c.id === s.killer);
  const hostDidIt = k?.playedBy && k.playedBy.toLowerCase() === d.host.toLowerCase();
  const max = Math.max(1, ...Object.values(d.tally || {}));
  return (
    <>
      <div className="card red">
        <div className="kicker" style={{ color: "var(--red2)" }}>Die Auflösung</div>
        <h2 style={{ color: "var(--text)" }}>{s.headline}</h2>
        {k?.playedBy && (
          <p className="notice">
            Gespielt von <strong>{k.playedBy}</strong>.{" "}
            {hostDidIt ? "Die Gastgeberin war’s! Ihr habt den ganzen Abend bei der Mörderin Raclette gegessen. Respekt, Alice." : `${d.host} ist unschuldig. Diesmal.`}
          </p>
        )}
        <Paras items={s.story} className="letter" />
      </div>
      {d.role.confessionSay?.length > 0 && (
        <Section icon="🎤" title="Dein Geständnis – jetzt aufstehen">
          <Improv im={d.role.confessionImprov} say={d.role.confessionSay} />
        </Section>
      )}
      {d.tally && (
        <Section icon="🗳️" title="So habt ihr abgestimmt">
          {(d.cast ?? [])
            .map((c) => ({ ...c, n: d.tally[c.id] || 0 }))
            .sort((a, b) => b.n - a.n)
            .map((c) => (
              <div key={c.id} style={{ margin: "8px 0" }}>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <span>{c.name} {c.id === s.killer ? "🔪" : ""}</span>
                  <span className="muted">{c.n}</span>
                </div>
                <div className="bar" style={{ width: `${Math.max(2, (c.n / max) * 100)}%`, opacity: c.n ? 1 : 0.2 }} />
              </div>
            ))}
        </Section>
      )}
      <Fold title="🔗 Die Beweiskette">
        <Bullets items={s.evidence} />
      </Fold>
      <Fold title="🤫 Und die anderen Geheimnisse?">
        <Bullets items={s.herrings} />
      </Fold>
      <div className="card gold center">
        <h2>{s.confession}</h2>
        <p className="muted">Frohe Weihnachten! 🎄</p>
      </div>
    </>
  );
}

function MyRole({ d }) {
  const { role, phase } = d;
  return (
    <>
      {phase >= 1 && (
        <div className={`card ${role.killer ? "red" : "gold"}`}>
          <h2>🤫 Dein Geheimnis – kurz</h2>
          <Bullets items={role.secretShort} />
          <Fold title="Die ganze Geschichte lesen">
            <Paras items={role.secret} />
          </Fold>
        </div>
      )}
      <div className="card">
        <h3>👋 So stellst du dich vor</h3>
        <Bullets items={role.speechPoints} />
        <StyleCard style={role.style} />
        <Fold title="📝 Beispiel-Vorstellung">
          <div className="say"><div className="say-line">{role.speech}</div></div>
        </Fold>
        <Fold title="Was alle über dich wissen">
          <Paras items={role.publicInfo} />
        </Fold>
      </div>
      <div className="card">
        <h3>✨ Dein Look</h3>
        <p>{role.costume}</p>
        <p className="muted small">Dresscode für alle: schick – es ist die Weihnachtsfeier der Villa Avenarius. Dazu ein, zwei Accessoires deiner Figur.</p>
      </div>
      {phase >= 1 && <HostPerks d={d} />}
      {role.rounds?.filter((r) => r.phase < Math.min(phase, 4)).length > 0 && (
        <Section icon="⏪" title="Frühere Runden">
          {role.rounds
            .filter((r) => r.phase < Math.min(phase, 4))
            .map((r) => (
              <Fold key={r.phase} title={r.title}>
                <p><strong>{r.task}</strong></p>
                <Improv im={r.improv} say={r.say} />
              </Fold>
            ))}
        </Section>
      )}
    </>
  );
}

function AllEvidence({ d }) {
  return d.evidence
    .slice()
    .reverse()
    .map((g) => (
      <Section key={g.phase} icon="🔎" title={d.phases[g.phase].title}>
        {g.items.map((e, i) => (
          <Evidence key={i} e={e} />
        ))}
      </Section>
    ));
}

function Cast({ d }) {
  return (
    <>
      <div className="card red slim">
        <strong>✝ {d.victim.name}</strong>, {d.victim.age} – {d.victim.teaser}
        <Fold title="Mehr über das Opfer">
          <Paras items={d.victim.publicInfo} />
        </Fold>
      </div>
      {(d.cast ?? []).map((c) => (
        <div key={c.id} className={`fig ${c.id === d.role.id ? "me" : ""}`}>
          <div className="fig-head">
            <strong>{c.name}</strong>
            <span className="fig-by">{c.playedBy}{c.id === d.role.id ? " (du)" : ""}</span>
          </div>
          <div className="small">{c.teaser}</div>
          <Fold title="Was alle wissen">
            <Paras items={c.publicInfo} />
          </Fold>
        </div>
      ))}
    </>
  );
}

function Rules({ d }) {
  return (
    <>
      <Section icon="📋" title="Spielregeln">
        <Bullets items={d.rules} />
      </Section>
      <Section icon="🎭" title="Improvisieren – so geht’s">
        <Bullets items={d.improRules} />
      </Section>
      {d.prolog && (
        <Fold title="📖 Was in der Mordnacht geschah">
          <Paras items={d.prolog} />
        </Fold>
      )}
    </>
  );
}

// ---------------------------------------------------------------- Seite

export default function Dossier({ params }) {
  const { token } = use(params);
  const [d, setD] = useState(null);
  const [err, setErr] = useState("");
  const [tab, setTab] = useState("jetzt");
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
        setTab("jetzt");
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
  const evCount = d.evidence.reduce((n, g) => n + g.items.length, 0);
  const nowLabel = phase >= 5 ? "Auflösung" : phase === 4 ? "Abstimmung" : "Jetzt";

  const tabs =
    phase === 0
      ? [["rolle", "Meine Rolle"], ["figuren", "Figuren"], ["regeln", "Regeln"]]
      : [
          ["jetzt", nowLabel],
          ["rolle", "Meine Rolle"],
          ["beweise", `Beweise (${evCount})`],
          ["figuren", "Figuren"],
          ["regeln", "Regeln"],
        ];
  const active = tabs.some(([id]) => id === tab) ? tab : tabs[0][0];
  const roundNo = phase >= 1 && phase <= 3 ? `Runde ${phase} von 3 · ` : "";

  return (
    <>
      <header className="dhead">
        <div className="kicker">Du bist</div>
        <h1 className="dname">{role.name}</h1>
        <p className="muted small" style={{ margin: 0 }}>
          {role.age} Jahre · gespielt von <strong>{d.player.name}</strong>
        </p>
        <div className="phasebar">
          {phases.map((p) => (
            <div key={p.id} className={p.id <= phase ? "on" : ""} title={p.short} />
          ))}
        </div>
        <div className="pill">{roundNo}{phases[phase].short}</div>
      </header>

      {err && <div className="error">{err}</div>}

      {phase === 0 && (
        <div className="card slim">
          <strong>Noch ist Einladungsphase.</strong> Hier siehst du deine Rolle und dein Kostüm. Die Geheimnisse und alles, was du sagen sollst, erscheinen am Abend automatisch.
        </div>
      )}

      <nav className="tabs" role="tablist">
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" className={`tab ${active === id ? "on" : ""}`} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </nav>

      {active === "jetzt" && phase >= 1 && phase <= 3 && current && <NowRound d={d} r={current} />}
      {active === "jetzt" && phase === 4 && <Vote d={d} castVote={castVote} voting={voting} />}
      {active === "jetzt" && phase >= 5 && d.solution && <Solution d={d} />}
      {active === "rolle" && (
        <>
          {phase === 0 && <HostPerks d={d} />}
          <MyRole d={d} />
        </>
      )}
      {active === "beweise" && <AllEvidence d={d} />}
      {active === "figuren" && <Cast d={d} />}
      {active === "regeln" && <Rules d={d} />}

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
