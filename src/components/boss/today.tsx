import { useState } from "react";
import { Check } from "lucide-react";
import { Ghost, Primary, Ring } from "@/components/boss/bits";
import { askBoss } from "@/lib/boss/ask";
import {
  MOODS,
  PRACTICES,
  buildContext,
  greeting,
  localOrder,
  streak,
  todayKey,
  type Mood,
} from "@/lib/boss/model";
import { sensorToday, useBoss } from "@/lib/boss/store";
import { cn } from "@/lib/cn";

export function Today() {
  const profile = useBoss((s) => s.profile);
  const checkins = useBoss((s) => s.checkins);
  const commitments = useBoss((s) => s.commitments);
  const practices = useBoss((s) => s.practices);
  const sensors = useBoss((s) => s.sensors);
  const briefs = useBoss((s) => s.briefs);
  const messages = useBoss((s) => s.messages);
  const checkIn = useBoss((s) => s.checkIn);
  const togglePractice = useBoss((s) => s.togglePractice);
  const toggleCommitment = useBoss((s) => s.toggleCommitment);
  const addCommitment = useBoss((s) => s.addCommitment);
  const setBrief = useBoss((s) => s.setBrief);
  const setTab = useBoss((s) => s.setTab);

  const date = todayKey();
  const today = checkins.find((c) => c.date === date);
  const done = practices[date] ?? [];
  const open = commitments.filter((c) => !c.done);
  const run = streak(checkins, date);
  const sensor = sensorToday(sensors);
  const brief = briefs[date];

  const [mood, setMood] = useState<Mood | null>(today?.mood ?? null);
  const [energy, setEnergy] = useState(today?.energy ?? 3);
  const [obstacle, setObstacle] = useState(today?.obstacle ?? "");
  const [gratitude, setGratitude] = useState(today?.gratitude ?? "");
  const [editing, setEditing] = useState(!today);
  const [digging, setDigging] = useState(false);
  const [digError, setDigError] = useState("");

  const order =
    today &&
    localOrder({
      name: profile.name,
      mood: today.mood,
      energy: today.energy,
      obstacle: today.obstacle,
      gratitude: today.gratitude,
      northStar: profile.northStar,
    });

  async function dig() {
    if (!today || digging) return;
    setDigging(true);
    setDigError("");
    const message =
      "Donne-moi l'ordre du jour. Une action précise, pourquoi elle, et comment elle sert mon cap. Sois bref.";
    try {
      const res = await askBoss({
        data: {
          tone: profile.tone,
          name: profile.name,
          northStar: profile.northStar,
          message,
          history: messages
            .filter((m) => m.role === "user" || m.role === "boss")
            .slice(-6)
            .map((m) => ({ role: m.role as "user" | "boss", text: m.text })),
          context: buildContext({
            name: profile.name,
            northStar: profile.northStar,
            tone: profile.tone,
            checkins,
            commitments,
            practices,
            sensor,
            streak: run,
          }),
          search: false,
        },
      });
      if (!res.ok) {
        setDigError(res.error);
        return;
      }
      setBrief(date, { text: res.text, commitment: res.commitment });
    } catch {
      setDigError("Le lien a coupé. Réessaie.");
    } finally {
      setDigging(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-brass">{greeting()}</p>
          <h1 className="mt-1 font-display text-4xl leading-none text-fg">
            {profile.name || "Toi"}.
          </h1>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{profile.northStar}</p>
        </div>
        <div className="flex flex-col items-center">
          <Ring value={done.length / PRACTICES.length} />
          <p className="text-xs text-faint tabular-nums">
            {run} jour{run > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {editing || !today ? (
        <section className="rounded-card bg-surface px-4 py-4 shadow-ring">
          <h2 className="text-sm font-medium text-fg">Comment tu te tiens</h2>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={mood === m.id}
                onClick={() => setMood(m.id)}
                className={cn(
                  "h-11 rounded-xl text-xs font-medium",
                  mood === m.id ? "bg-brass text-bg" : "bg-surface-2 text-muted",
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-faint">Énergie</p>
          <div className="mt-2 flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`Énergie ${n} sur 5`}
                aria-pressed={energy === n}
                onClick={() => setEnergy(n)}
                className={cn(
                  "size-11 rounded-full text-sm tabular-nums",
                  n <= energy ? "bg-brass text-bg" : "bg-surface-2 text-faint",
                )}
              >
                {n}
              </button>
            ))}
          </div>
          <label className="mt-4 block text-xs text-faint" htmlFor="obstacle">
            Ce qui coince
          </label>
          <input
            id="obstacle"
            value={obstacle}
            onChange={(e) => setObstacle(e.target.value)}
            maxLength={180}
            placeholder="Une phrase, pas un roman."
            className="boss-field mt-2 h-12 w-full rounded-xl bg-surface-2 px-3 text-sm outline-none placeholder:text-faint"
          />
          <label className="mt-3 block text-xs text-faint" htmlFor="gratitude">
            Une chose encore vraie
          </label>
          <input
            id="gratitude"
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
            maxLength={180}
            placeholder="Même minuscule."
            className="boss-field mt-2 h-12 w-full rounded-xl bg-surface-2 px-3 text-sm outline-none placeholder:text-faint"
          />
          <Primary
            className="mt-4 w-full"
            disabled={!mood}
            onClick={() => {
              if (!mood) return;
              checkIn({ mood, energy, obstacle, gratitude });
              setEditing(false);
            }}
          >
            Dire la vérité
          </Primary>
        </section>
      ) : (
        order && (
          <section className="rounded-card bg-surface px-4 py-5 shadow-ring">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium tracking-wide text-brass">{order.kicker}</p>
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="text-xs text-faint underline-offset-2 hover:underline"
              >
                Corriger
              </button>
            </div>
            <p className="mt-3 text-base leading-relaxed text-fg">{order.text}</p>
            {sensor?.confirmedMood && (
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Signal confirmé : {MOODS.find((m) => m.id === sensor.confirmedMood)?.label}. Ta parole
                reste celle du check-in.
              </p>
            )}
          </section>
        )
      )}

      {today && !editing && (
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium">Approfondir</h2>
            {brief ? (
              <button type="button" onClick={() => void dig()} className="text-xs text-faint">
                {digging ? "…" : "Réécrire"}
              </button>
            ) : null}
          </div>
          {brief ? (
            <div className="mt-3 rounded-card bg-bg-deep px-4 py-4 shadow-ring">
              <p className="font-display text-lg italic leading-snug text-fg">{brief.text}</p>
              {brief.commitment && (
                <Ghost className="mt-4 h-auto whitespace-normal py-3 text-left" onClick={() => addCommitment(brief.commitment!)}>
                  Je prends : {brief.commitment}
                </Ghost>
              )}
            </div>
          ) : (
            <Ghost className="mt-3 w-full" disabled={digging} onClick={() => void dig()}>
              {digging ? "The Boss réfléchit" : "Creuser avec The Boss"}
            </Ghost>
          )}
          {digError && <p className="mt-2 text-sm text-ember">{digError}</p>}
        </section>
      )}

      <section>
        <h2 className="text-sm font-medium">La fréquence</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {PRACTICES.map((p) => {
            const on = done.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                onClick={() => togglePractice(p.id)}
                className={cn(
                  "h-11 rounded-full px-4 text-sm",
                  on ? "bg-brass text-bg" : "bg-surface text-muted shadow-ring",
                )}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-medium">Engagements</h2>
        {open.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Rien en cours. Parle au Boss si tu veux qu'il t'en donne un.</p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2">
            {open.slice(0, 3).map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => toggleCommitment(c.id)}
                  className="flex w-full items-center gap-3 rounded-2xl bg-surface px-3 py-3 text-left shadow-ring"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full shadow-ring">
                    <Check className="size-3.5 text-transparent" />
                  </span>
                  <span className="text-sm leading-snug">{c.text}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <button
          type="button"
          onClick={() => setTab("chat")}
          className="mt-4 text-sm font-medium text-brass"
        >
          Parler au Boss
        </button>
      </section>
    </div>
  );
}
