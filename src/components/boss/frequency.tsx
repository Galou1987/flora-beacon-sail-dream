import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Ghost, Primary } from "@/components/boss/bits";
import { MOODS, PRACTICES, readSignal, todayKey } from "@/lib/boss/model";
import { sensorToday, useBoss } from "@/lib/boss/store";
import { cn } from "@/lib/cn";

export function Frequency() {
  const profile = useBoss((s) => s.profile);
  const practices = useBoss((s) => s.practices);
  const sensors = useBoss((s) => s.sensors);
  const checkins = useBoss((s) => s.checkins);
  const setMotion = useBoss((s) => s.setMotion);
  const setSleep = useBoss((s) => s.setSleep);
  const confirmReading = useBoss((s) => s.confirmReading);
  const clearSensors = useBoss((s) => s.clearSensors);
  const togglePractice = useBoss((s) => s.togglePractice);

  const sensor = sensorToday(sensors);
  const today = checkins.find((c) => c.date === todayKey());
  const done = practices[todayKey()] ?? [];
  const [sleep, setSleepLocal] = useState(sensor?.sleepHours ?? 7);
  const [sampling, setSampling] = useState(false);
  const [progress, setProgress] = useState(0);
  const [manual, setManual] = useState(sensor?.motion ?? 30);
  const [draft, setDraft] = useState<{ mood: (typeof MOODS)[number]["id"]; text: string } | null>(
    null,
  );
  const [note, setNote] = useState("");

  async function measure() {
    if (!profile.motionOk) {
      setNote("Active d'abord le mouvement, ou note-le à la main.");
      return;
    }
    setNote("");
    setSampling(true);
    setProgress(0);
    const score = await sampleMotion(8000, setProgress);
    setSampling(false);
    if (score == null) {
      setNote("Ce navigateur ne donne pas le mouvement. Note-le à la main.");
      return;
    }
    setMotion(score);
    setManual(score);
  }

  function compute() {
    const reading = readSignal({
      energy: today?.energy,
      mood: today?.mood,
      motion: sensor?.motion ?? null,
      sleepHours: sensor?.sleepHours ?? null,
      minutes: sensor?.minutes ?? 0,
    });
    setDraft(reading);
  }

  return (
    <div className="flex flex-col gap-7">
      <div>
        <p className="text-sm text-brass">La fréquence</p>
        <h1 className="mt-1 font-display text-4xl leading-none">Tenir bon.</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Pas une formule magique. Sommeil, mouvement, gratitude, lien, action. C'est comme ça
          qu'on attire une vie qu'on est capable de tenir.
        </p>
      </div>

      <ul className="flex flex-col gap-2">
        {PRACTICES.map((p) => {
          const on = done.includes(p.id);
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => togglePractice(p.id)}
                className="flex w-full items-center justify-between rounded-2xl bg-surface px-4 py-3 text-left shadow-ring"
              >
                <span>
                  <span className="block text-sm font-medium">{p.label}</span>
                  <span className="mt-0.5 block text-xs text-muted">{p.hint}</span>
                </span>
                <span
                  className={cn(
                    "h-7 rounded-full px-3 text-xs leading-7",
                    on ? "bg-brass text-bg" : "bg-surface-2 text-faint",
                  )}
                >
                  {on ? "Fait" : "À faire"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <section className="rounded-card bg-surface px-4 py-4 shadow-ring">
        <h2 className="text-sm font-medium">Sommeil</h2>
        <p className="mt-1 text-xs text-muted">C'est toi qui le dis. Rien n'est lu dans ta santé.</p>
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            aria-label="Moins une heure"
            onClick={() => setSleepLocal((n) => Math.max(0, n - 1))}
            className="flex size-11 items-center justify-center rounded-full bg-surface-2"
          >
            <Minus className="size-4" />
          </button>
          <p className="font-display text-4xl tabular-nums">
            {sleep}
            <span className="ml-1 text-base text-muted">h</span>
          </p>
          <button
            type="button"
            aria-label="Plus une heure"
            onClick={() => setSleepLocal((n) => Math.min(14, n + 1))}
            className="flex size-11 items-center justify-center rounded-full bg-surface-2"
          >
            <Plus className="size-4" />
          </button>
        </div>
        <Ghost className="mt-4 w-full" onClick={() => setSleep(sleep)}>
          Noter cette nuit
        </Ghost>
      </section>

      <section className="rounded-card bg-surface px-4 py-4 shadow-ring">
        <h2 className="text-sm font-medium">Mouvement</h2>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          {profile.motionOk
            ? "Huit secondes avec le téléphone en main. On mesure l'agitation, pas qui tu es."
            : "Tu n'as pas autorisé le capteur. Tu peux quand même noter ton mouvement."}
        </p>
        {sampling && (
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-line">
            <div className="h-full bg-brass" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
        )}
        <div className="mt-4 flex gap-2">
          <Primary className="flex-1" disabled={sampling} onClick={() => void measure()}>
            {sampling ? "Écoute…" : "Mesurer"}
          </Primary>
        </div>
        <label htmlFor="manual-motion" className="mt-4 block text-xs text-faint">
          À la main — {manual}
        </label>
        <input
          id="manual-motion"
          type="range"
          min={0}
          max={100}
          value={manual}
          onChange={(e) => setManual(Number(e.target.value))}
          className="mt-2 w-full accent-brass"
        />
        <Ghost className="mt-3 w-full" onClick={() => setMotion(manual)}>
          Enregistrer {manual}
        </Ghost>
        {note && <p className="mt-2 text-xs text-ember">{note}</p>}
        {sensor?.motion != null && (
          <p className="mt-2 text-xs text-muted tabular-nums">Dernière lecture : {sensor.motion}/100</p>
        )}
      </section>

      <section>
        <h2 className="text-sm font-medium">Lecture du jour</h2>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          Estimation seulement. Tu confirmes ou tu jettes. Jamais un diagnostic.
          {profile.rhythmOk && sensor ? ` Temps ici aujourd'hui : ${sensor.minutes} min.` : ""}
        </p>
        <Ghost className="mt-3 w-full" onClick={compute}>
          Lire le signal
        </Ghost>
        {draft && (
          <div className="mt-3 rounded-2xl bg-bg-deep px-4 py-4 shadow-ring">
            <p className="text-sm leading-relaxed">{draft.text}</p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  confirmReading(draft.mood, draft.text);
                  setDraft(null);
                }}
                className="h-11 flex-1 rounded-xl bg-brass text-sm font-medium text-bg"
              >
                C'est juste
              </button>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="h-11 flex-1 rounded-xl bg-surface-2 text-sm"
              >
                Pas ça
              </button>
            </div>
          </div>
        )}
        {sensor?.confirmedMood && !draft && (
          <p className="mt-3 text-sm text-fg">
            Confirmé : {MOODS.find((m) => m.id === sensor.confirmedMood)?.label}.
          </p>
        )}
      </section>

      <section className="rounded-card border border-line px-4 py-4">
        <h2 className="text-sm font-medium">Confiance</h2>
        <ul className="mt-2 flex flex-col gap-2 text-sm leading-relaxed text-muted">
          <li>Pas de micro. Pas de caméra. Pas d'écoute en secret.</li>
          <li>Pas de dark web. Pas de données volées. Le web public, seulement si tu le demandes dans le chat.</li>
          <li>Les lectures restent sur cet appareil. Tu les effaces quand tu veux.</li>
        </ul>
        <button type="button" onClick={() => clearSensors()} className="mt-4 text-sm text-faint">
          Effacer les lectures
        </button>
      </section>
    </div>
  );
}

function sampleMotion(ms: number, onProgress: (n: number) => void) {
  return new Promise<number | null>((resolve) => {
    let samples = 0;
    let vary = 0;
    let last = 0;
    const start = performance.now();
    const handler = (event: DeviceMotionEvent) => {
      const a = event.accelerationIncludingGravity;
      if (!a) return;
      const mag = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0);
      if (last) vary += Math.abs(mag - last);
      last = mag;
      samples += 1;
    };

    const Motion = DeviceMotionEvent as typeof DeviceMotionEvent & {
      requestPermission?: () => Promise<"granted" | "denied">;
    };

    const begin = () => {
      window.addEventListener("devicemotion", handler);
      const timer = window.setInterval(() => {
        onProgress(Math.min(1, (performance.now() - start) / ms));
      }, 120);
      window.setTimeout(() => {
        window.removeEventListener("devicemotion", handler);
        window.clearInterval(timer);
        if (samples < 4) {
          resolve(null);
          return;
        }
        const score = Math.max(0, Math.min(100, Math.round(vary / samples * 18)));
        resolve(score);
      }, ms);
    };

    if (typeof Motion.requestPermission === "function") {
      void Motion.requestPermission()
        .then((result) => {
          if (result !== "granted") {
            resolve(null);
            return;
          }
          begin();
        })
        .catch(() => resolve(null));
      return;
    }
    if (typeof window.DeviceMotionEvent === "undefined") {
      resolve(null);
      return;
    }
    begin();
  });
}
