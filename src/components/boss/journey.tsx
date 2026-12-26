import { useState } from "react";
import { Check } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis } from "recharts";
import {
  MOODS,
  formatDay,
  streak,
  todayKey,
  weekEnergy,
} from "@/lib/boss/model";
import { useBoss } from "@/lib/boss/store";
import { cn } from "@/lib/cn";

export function Journey() {
  const profile = useBoss((s) => s.profile);
  const checkins = useBoss((s) => s.checkins);
  const commitments = useBoss((s) => s.commitments);
  const setNorthStar = useBoss((s) => s.setNorthStar);
  const setTone = useBoss((s) => s.setTone);
  const setLesson = useBoss((s) => s.setLesson);
  const toggleCommitment = useBoss((s) => s.toggleCommitment);
  const reset = useBoss((s) => s.reset);
  const [confirm, setConfirm] = useState(false);
  const [star, setStar] = useState(profile.northStar);

  const today = checkins.find((c) => c.date === todayKey());
  const days = [...checkins].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 12);
  const chart = weekEnergy(checkins);
  const run = streak(checkins);

  return (
    <div className="flex flex-col gap-7">
      <div>
        <p className="text-sm text-brass">Le cap</p>
        <h1 className="mt-1 font-display text-4xl leading-none">Où tu vas.</h1>
        <p className="mt-2 text-sm text-muted tabular-nums">
          {run} jour{run > 1 ? "s" : ""} de présence
        </p>
      </div>

      <section>
        <label htmlFor="star" className="text-xs text-faint">
          Ce que tu construis
        </label>
        <textarea
          id="star"
          value={star}
          maxLength={180}
          rows={3}
          onChange={(e) => setStar(e.target.value)}
          onBlur={() => {
            if (star.trim() && star !== profile.northStar) setNorthStar(star.trim());
          }}
          className="boss-field mt-2 w-full resize-none rounded-2xl bg-surface px-4 py-3 text-base leading-relaxed shadow-ring outline-none"
        />
      </section>

      <section className="rounded-card bg-surface px-3 pt-4 pb-2 shadow-ring">
        <h2 className="px-1 text-sm font-medium">Énergie, sept jours</h2>
        <div className="mt-2 h-28">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart} barCategoryGap="28%">
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--color-faint)", fontSize: 12 }}
              />
              <Bar dataKey="energy" fill="var(--color-brass)" radius={[6, 6, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {today && (
        <section>
          <label htmlFor="lesson" className="text-sm font-medium">
            Ce que la journée t'apprend
          </label>
          <textarea
            id="lesson"
            defaultValue={today.lesson}
            key={today.date + today.lesson}
            maxLength={240}
            rows={3}
            placeholder="Pas une morale. Un constat."
            onBlur={(e) => setLesson(e.target.value)}
            className="boss-field mt-2 w-full resize-none rounded-2xl bg-surface px-4 py-3 text-sm leading-relaxed shadow-ring outline-none placeholder:text-faint"
          />
        </section>
      )}

      <section>
        <h2 className="text-sm font-medium">Engagements</h2>
        {commitments.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Aucun encore. The Boss peut t'en proposer un.</p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2">
            {commitments.slice(0, 8).map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => toggleCommitment(c.id)}
                  className="flex w-full items-start gap-3 rounded-2xl bg-surface px-3 py-3 text-left shadow-ring"
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full",
                      c.done ? "bg-brass text-bg" : "shadow-ring",
                    )}
                  >
                    <Check className="size-3.5" />
                  </span>
                  <span className={cn("text-sm leading-snug", c.done && "text-faint line-through")}>
                    {c.text}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="text-sm font-medium">Les jours</h2>
        {days.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Le journal commence au premier check-in.</p>
        ) : (
          <ol className="mt-3 flex flex-col">
            {days.map((d) => (
              <li key={d.date} className="border-t border-line py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-medium">{formatDay(d.date)}</p>
                  <p className="text-xs text-brass">
                    {MOODS.find((m) => m.id === d.mood)?.label} · {d.energy}/5
                  </p>
                </div>
                {d.obstacle && <p className="mt-1 text-sm text-muted">{d.obstacle}</p>}
                {d.gratitude && (
                  <p className="mt-1 text-sm text-fg">Encore vrai : {d.gratitude}</p>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="pb-2">
        <h2 className="text-sm font-medium">La voix</h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {(
            [
              ["direct", "Direct"],
              ["ferme", "Cash"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={profile.tone === id}
              onClick={() => setTone(id)}
              className={cn(
                "h-11 rounded-xl text-sm",
                profile.tone === id ? "bg-brass text-bg" : "bg-surface text-muted shadow-ring",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {!confirm ? (
          <button
            type="button"
            onClick={() => setConfirm(true)}
            className="mt-6 text-sm text-faint"
          >
            Tout effacer sur cet appareil
          </button>
        ) : (
          <div className="mt-4 rounded-2xl bg-surface px-4 py-4 shadow-ring">
            <p className="text-sm leading-relaxed">
              Ça enlève le prénom, le cap, les jours et la conversation. Irréversible ici.
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => setConfirm(false)}
                className="h-11 flex-1 rounded-xl bg-surface-2 text-sm"
              >
                Garder
              </button>
              <button
                type="button"
                onClick={() => reset()}
                className="h-11 flex-1 rounded-xl bg-ember text-fg text-sm"
              >
                Effacer
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
