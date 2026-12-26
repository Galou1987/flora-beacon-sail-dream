export type Mood = "bas" | "lourd" | "stable" | "clair" | "feu";
export type Tone = "direct" | "ferme";
export type Tab = "today" | "chat" | "path" | "freq";
export type Practice = "sommeil" | "mouvement" | "gratitude" | "lien" | "action";

export type CheckIn = {
  date: string;
  mood: Mood;
  energy: number;
  obstacle: string;
  gratitude: string;
  lesson: string;
};

export type Commitment = {
  id: string;
  text: string;
  date: string;
  done: boolean;
};

export type ChatRole = "user" | "boss" | "note";

export type ChatMsg = {
  id: string;
  role: ChatRole;
  text: string;
  at: string;
  commitment?: string;
  citations?: string[];
  serious?: boolean;
};

export type SensorDay = {
  date: string;
  motion: number | null;
  sleepHours: number | null;
  minutes: number;
  confirmedMood: Mood | null;
  reading: string;
};

export type Brief = {
  text: string;
  commitment: string | null;
};

export type Profile = {
  onboarded: boolean;
  name: string;
  northStar: string;
  tone: Tone;
  motionOk: boolean;
  rhythmOk: boolean;
};

export const MOODS: { id: Mood; label: string }[] = [
  { id: "bas", label: "Bas" },
  { id: "lourd", label: "Lourd" },
  { id: "stable", label: "Stable" },
  { id: "clair", label: "Clair" },
  { id: "feu", label: "Feu" },
];

export const PRACTICES: { id: Practice; label: string; hint: string }[] = [
  { id: "sommeil", label: "Sommeil", hint: "La nuit compte." },
  { id: "mouvement", label: "Mouvement", hint: "Le corps d'abord." },
  { id: "gratitude", label: "Gratitude", hint: "Une chose encore vraie." },
  { id: "lien", label: "Lien", hint: "Quelqu'un, pas un écran." },
  { id: "action", label: "Action", hint: "Une preuve, pas un discours." },
];

export function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function prevKey(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y, (m ?? 1) - 1, d ?? 1);
  date.setDate(date.getDate() - 1);
  return todayKey(date);
}

export function formatDay(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Intl.DateTimeFormat("fr-CA", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(y, (m ?? 1) - 1, d ?? 1));
}

export function formatTodayLabel(d = new Date()) {
  return new Intl.DateTimeFormat("fr-CA", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(d);
}

export function greeting(d = new Date()) {
  const h = d.getHours();
  if (h < 5) return "Encore debout";
  if (h < 12) return "Ce matin";
  if (h < 18) return "Cet après-midi";
  return "Ce soir";
}

export function clip(text: string, max = 90) {
  const t = text.trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).trim()}…`;
}

export function phrase(text: string, max = 90) {
  return clip(text, max).replace(/[.!?…]+$/g, "");
}

export function streak(checkins: CheckIn[], today = todayKey()) {
  const set = new Set(checkins.map((c) => c.date));
  let cursor = set.has(today) ? today : prevKey(today);
  let n = 0;
  while (set.has(cursor)) {
    n += 1;
    cursor = prevKey(cursor);
  }
  return n;
}

export function addPractice(
  map: Record<string, Practice[]>,
  date: string,
  id: Practice,
): Record<string, Practice[]> {
  const cur = map[date] ?? [];
  if (cur.includes(id)) return map;
  return { ...map, [date]: [...cur, id] };
}

export function localOrder(input: {
  name: string;
  mood: Mood;
  energy: number;
  obstacle: string;
  gratitude: string;
  northStar: string;
}) {
  const who = input.name.trim() || "Toi";
  const obs = input.obstacle.trim();
  const grat = input.gratitude.trim();
  const cap = clip(input.northStar.trim() || "tenir debout", 80);
  const knot = obs ? `« ${phrase(obs, 70)} »` : "ce qui coince";
  const thanks = grat
    ? ` Tu as déjà nommé quelque chose de vrai : ${phrase(grat, 80)}. Ça compte.`
    : "";

  if (input.mood === "bas" || input.energy <= 2) {
    return {
      kicker: "Journée lourde",
      text: `${who}, on ne fait pas semblant. C'est dur, et c'est vrai. On ne tire pas de leçon avant d'avoir bougé le corps. Dix minutes dehors, sans écran. Ensuite une seule chose, petite, liée à ${knot}.${thanks} Le cap — ${cap} — veut une preuve, pas un discours.`,
    };
  }

  if (input.mood === "feu" || input.energy >= 5) {
    return {
      kicker: "Le feu est là",
      text: `${who}, l'énergie est haute. Ne la disperse pas en dix directions. Une action qui sert ${cap}, maintenant, avant que le feu parte en fumée. Commence par ${knot}.${thanks}`,
    };
  }

  if (input.mood === "lourd") {
    return {
      kicker: "On allège",
      text: `${who}, la journée pèse. Ce n'est pas ta valeur qui est en cause, c'est la charge. Coupe ce qui n'est pas ${knot}. Vingt minutes propres sur cette seule chose, puis tu t'arrêtes.${thanks} Le reste peut attendre.`,
    };
  }

  if (input.mood === "clair") {
    return {
      kicker: "C'est net",
      text: `${who}, tu vois clair. Profites-en sans te raconter que ça durera tout seul. Avance le morceau que tu repousses autour de ${knot}. Ça rapproche de ${cap}.${thanks}`,
    };
  }

  return {
    kicker: "Stable, donc utile",
    text: `${who}, stable n'est pas fade. C'est l'endroit où on construit. Le premier quart d'heure va à ${knot} — la chose évitée, pas la chose facile. ${cap} se tient comme ça, un quart d'heure à la fois.${thanks}`,
  };
}

export function readSignal(input: {
  energy?: number;
  mood?: Mood;
  motion: number | null;
  sleepHours: number | null;
  minutes: number;
}): { mood: Mood; text: string } {
  let score = input.energy ?? 3;
  if (input.mood === "bas") score -= 1.5;
  if (input.mood === "lourd") score -= 0.8;
  if (input.mood === "clair") score += 0.6;
  if (input.mood === "feu") score += 1.2;
  if (input.sleepHours != null) {
    if (input.sleepHours < 5) score -= 1.2;
    else if (input.sleepHours >= 7) score += 0.6;
  }
  if (input.motion != null) {
    if (input.motion < 12) score -= 0.5;
    else if (input.motion > 40) score += 0.7;
  }
  if (input.minutes > 40) score -= 0.3;

  let mood: Mood = "stable";
  if (score <= 1.6) mood = "bas";
  else if (score <= 2.6) mood = "lourd";
  else if (score >= 5) mood = "feu";
  else if (score >= 4) mood = "clair";

  const bits: string[] = [];
  if (input.sleepHours != null) {
    bits.push(input.sleepHours < 6 ? "nuit courte" : "nuit correcte");
  } else bits.push("sommeil non dit");
  if (input.motion != null) {
    bits.push(input.motion < 15 ? "peu de mouvement" : "du mouvement");
  } else bits.push("mouvement non mesuré");
  if (input.energy != null) bits.push(`énergie ${input.energy}/5`);

  const label = MOODS.find((m) => m.id === mood)?.label.toLowerCase() ?? mood;
  return {
    mood,
    text: `Lecture : journée ${label}. ${bits.join(", ")}. Ce n'est pas un diagnostic — c'est un miroir. Ta parole passe avant le signal.`,
  };
}

export function weekEnergy(checkins: CheckIn[], today = new Date()) {
  const labels = ["D", "L", "M", "M", "J", "V", "S"];
  const rows: { label: string; energy: number; key: string }[] = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = todayKey(d);
    const hit = checkins.find((c) => c.date === key);
    rows.push({ label: labels[d.getDay()] ?? "", energy: hit?.energy ?? 0, key });
  }
  return rows;
}

export function buildContext(input: {
  name: string;
  northStar: string;
  tone: Tone;
  checkins: CheckIn[];
  commitments: Commitment[];
  practices: Record<string, Practice[]>;
  sensor?: SensorDay;
  streak: number;
}) {
  const today = todayKey();
  const check = input.checkins.find((c) => c.date === today);
  const open = input.commitments.filter((c) => !c.done).slice(0, 4);
  const done = PRACTICES.filter((p) => (input.practices[today] ?? []).includes(p.id)).map(
    (p) => p.label,
  );
  const recent = [...input.checkins]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3)
    .map((c) => `${c.date} ${c.mood} e${c.energy} obstacle:${clip(c.obstacle, 60)}`)
    .join(" | ");
  const sensor = input.sensor
    ? `mouvement ${input.sensor.motion ?? "—"}; sommeil ${input.sensor.sleepHours ?? "—"}h; minutes ici ${input.sensor.minutes}; lecture confirmée ${input.sensor.confirmedMood ?? "non"}`
    : "aucun signal aujourd'hui";

  return [
    `Prénom: ${input.name || "inconnu"}`,
    `Cap: ${clip(input.northStar, 160)}`,
    `Ton demandé: ${input.tone === "ferme" ? "cash, sec, jamais humiliant" : "direct et calme"}`,
    `Série de présences: ${input.streak}`,
    check
      ? `Aujourd'hui: humeur ${check.mood}, énergie ${check.energy}/5, obstacle: ${clip(check.obstacle, 120)}, gratitude: ${clip(check.gratitude, 120)}, leçon: ${clip(check.lesson, 120)}`
      : "Aujourd'hui: pas encore de check-in",
    `Pratiques cochées: ${done.join(", ") || "aucune"}`,
    `Engagements ouverts (${open.length}): ${open.map((c) => c.text).join(" · ") || "aucun"}`,
    `Capteurs consentis, estimation seulement: ${sensor}`,
    recent ? `Jours récents: ${recent}` : "",
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, 1500);
}

export function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
