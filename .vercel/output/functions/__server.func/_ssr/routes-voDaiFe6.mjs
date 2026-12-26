import { i as __toESM } from "../_runtime.mjs";
import { d as require_jsx_runtime, f as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Plus, c as Compass, i as Send, l as Check, o as Minus, r as Sun, s as MessageCircle, t as Waves, u as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { i as ResponsiveContainer, n as XAxis, r as Bar, t as BarChart } from "../_libs/recharts+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-voDaiFe6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className,
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16",
				cy: "16",
				r: "12.25",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M16 8.2v15.6",
				stroke: "currentColor",
				strokeWidth: "1.4",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16",
				cy: "11.2",
				r: "1.7",
				fill: "currentColor"
			})
		]
	});
}
function Frame({ children, footer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-bg-deep text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-dvh w-full max-w-md flex-col bg-bg shadow-frame",
			children: [children, footer]
		})
	});
}
function Boot() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col items-center justify-center gap-4 bg-bg text-brass",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-3xl text-fg",
			children: "The Boss"
		})]
	});
}
function Primary({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...props,
		className: cn("inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-brass px-5 text-base font-medium text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40", className)
	});
}
function Ghost({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		...props,
		className: cn("inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-surface px-4 text-sm font-medium text-fg shadow-ring transition-colors hover:bg-surface-2 disabled:opacity-40", className)
	});
}
function Ring({ value }) {
	const r = 26;
	const c = 2 * Math.PI * r;
	const off = c * (1 - Math.max(0, Math.min(1, value)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 68 68",
		className: "size-16 text-brass",
		"aria-hidden": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "34",
			cy: "34",
			r,
			fill: "none",
			stroke: "currentColor",
			strokeOpacity: "0.18",
			strokeWidth: "3"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "34",
			cy: "34",
			r,
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "3",
			strokeLinecap: "round",
			strokeDasharray: c,
			strokeDashoffset: off,
			transform: "rotate(-90 34 34)"
		})]
	});
}
var MOODS = [
	{
		id: "bas",
		label: "Bas"
	},
	{
		id: "lourd",
		label: "Lourd"
	},
	{
		id: "stable",
		label: "Stable"
	},
	{
		id: "clair",
		label: "Clair"
	},
	{
		id: "feu",
		label: "Feu"
	}
];
var PRACTICES = [
	{
		id: "sommeil",
		label: "Sommeil",
		hint: "La nuit compte."
	},
	{
		id: "mouvement",
		label: "Mouvement",
		hint: "Le corps d'abord."
	},
	{
		id: "gratitude",
		label: "Gratitude",
		hint: "Une chose encore vraie."
	},
	{
		id: "lien",
		label: "Lien",
		hint: "Quelqu'un, pas un écran."
	},
	{
		id: "action",
		label: "Action",
		hint: "Une preuve, pas un discours."
	}
];
function todayKey(d = /* @__PURE__ */ new Date()) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function prevKey(key) {
	const [y, m, d] = key.split("-").map(Number);
	const date = new Date(y, (m ?? 1) - 1, d ?? 1);
	date.setDate(date.getDate() - 1);
	return todayKey(date);
}
function formatDay(key) {
	const [y, m, d] = key.split("-").map(Number);
	return new Intl.DateTimeFormat("fr-CA", {
		weekday: "short",
		day: "numeric",
		month: "short"
	}).format(new Date(y, (m ?? 1) - 1, d ?? 1));
}
function formatTodayLabel(d = /* @__PURE__ */ new Date()) {
	return new Intl.DateTimeFormat("fr-CA", {
		weekday: "short",
		day: "numeric",
		month: "short"
	}).format(d);
}
function greeting(d = /* @__PURE__ */ new Date()) {
	const h = d.getHours();
	if (h < 5) return "Encore debout";
	if (h < 12) return "Ce matin";
	if (h < 18) return "Cet après-midi";
	return "Ce soir";
}
function clip(text, max = 90) {
	const t = text.trim();
	if (t.length <= max) return t;
	return `${t.slice(0, max - 1).trim()}…`;
}
function streak(checkins, today = todayKey()) {
	const set = new Set(checkins.map((c) => c.date));
	let cursor = set.has(today) ? today : prevKey(today);
	let n = 0;
	while (set.has(cursor)) {
		n += 1;
		cursor = prevKey(cursor);
	}
	return n;
}
function addPractice(map, date, id) {
	const cur = map[date] ?? [];
	if (cur.includes(id)) return map;
	return {
		...map,
		[date]: [...cur, id]
	};
}
function localOrder(input) {
	const who = input.name.trim() || "Toi";
	const obs = input.obstacle.trim();
	const grat = input.gratitude.trim();
	const cap = clip(input.northStar.trim() || "tenir debout", 80);
	const knot = obs ? `« ${clip(obs, 70)} »` : "ce qui coince";
	const thanks = grat ? ` Tu as déjà nommé quelque chose de vrai : ${clip(grat, 80)}. Ça compte.` : "";
	if (input.mood === "bas" || input.energy <= 2) return {
		kicker: "Journée lourde",
		text: `${who}, on ne fait pas semblant. C'est dur, et c'est vrai. On ne tire pas de leçon avant d'avoir bougé le corps. Dix minutes dehors, sans écran. Ensuite une seule chose, petite, liée à ${knot}.${thanks} Le cap — ${cap} — veut une preuve, pas un discours.`
	};
	if (input.mood === "feu" || input.energy >= 5) return {
		kicker: "Le feu est là",
		text: `${who}, l'énergie est haute. Ne la disperse pas en dix directions. Une action qui sert ${cap}, maintenant, avant que le feu parte en fumée. Commence par ${knot}.${thanks}`
	};
	if (input.mood === "lourd") return {
		kicker: "On allège",
		text: `${who}, la journée pèse. Ce n'est pas ta valeur qui est en cause, c'est la charge. Coupe ce qui n'est pas ${knot}. Vingt minutes propres sur cette seule chose, puis tu t'arrêtes.${thanks} Le reste peut attendre.`
	};
	if (input.mood === "clair") return {
		kicker: "C'est net",
		text: `${who}, tu vois clair. Profites-en sans te raconter que ça durera tout seul. Avance le morceau que tu repousses autour de ${knot}. Ça rapproche de ${cap}.${thanks}`
	};
	return {
		kicker: "Stable, donc utile",
		text: `${who}, stable n'est pas fade. C'est l'endroit où on construit. Le premier quart d'heure va à ${knot} — la chose évitée, pas la chose facile. ${cap} se tient comme ça, un quart d'heure à la fois.${thanks}`
	};
}
function readSignal(input) {
	let score = input.energy ?? 3;
	if (input.mood === "bas") score -= 1.5;
	if (input.mood === "lourd") score -= .8;
	if (input.mood === "clair") score += .6;
	if (input.mood === "feu") score += 1.2;
	if (input.sleepHours != null) {
		if (input.sleepHours < 5) score -= 1.2;
		else if (input.sleepHours >= 7) score += .6;
	}
	if (input.motion != null) {
		if (input.motion < 12) score -= .5;
		else if (input.motion > 40) score += .7;
	}
	if (input.minutes > 40) score -= .3;
	let mood = "stable";
	if (score <= 1.6) mood = "bas";
	else if (score <= 2.6) mood = "lourd";
	else if (score >= 5) mood = "feu";
	else if (score >= 4) mood = "clair";
	const bits = [];
	if (input.sleepHours != null) bits.push(input.sleepHours < 6 ? "nuit courte" : "nuit correcte");
	else bits.push("sommeil non dit");
	if (input.motion != null) bits.push(input.motion < 15 ? "peu de mouvement" : "du mouvement");
	else bits.push("mouvement non mesuré");
	if (input.energy != null) bits.push(`énergie ${input.energy}/5`);
	const label = MOODS.find((m) => m.id === mood)?.label.toLowerCase() ?? mood;
	return {
		mood,
		text: `Lecture : journée ${label}. ${bits.join(", ")}. Ce n'est pas un diagnostic — c'est un miroir. Ta parole passe avant le signal.`
	};
}
function weekEnergy(checkins, today = /* @__PURE__ */ new Date()) {
	const labels = [
		"D",
		"L",
		"M",
		"M",
		"J",
		"V",
		"S"
	];
	const rows = [];
	for (let i = 6; i >= 0; i -= 1) {
		const d = new Date(today);
		d.setDate(today.getDate() - i);
		const key = todayKey(d);
		const hit = checkins.find((c) => c.date === key);
		rows.push({
			label: labels[d.getDay()] ?? "",
			energy: hit?.energy ?? 0,
			key
		});
	}
	return rows;
}
function buildContext(input) {
	const today = todayKey();
	const check = input.checkins.find((c) => c.date === today);
	const open = input.commitments.filter((c) => !c.done).slice(0, 4);
	const done = PRACTICES.filter((p) => (input.practices[today] ?? []).includes(p.id)).map((p) => p.label);
	const recent = [...input.checkins].sort((a, b) => a.date < b.date ? 1 : -1).slice(0, 3).map((c) => `${c.date} ${c.mood} e${c.energy} obstacle:${clip(c.obstacle, 60)}`).join(" | ");
	const sensor = input.sensor ? `mouvement ${input.sensor.motion ?? "—"}; sommeil ${input.sensor.sleepHours ?? "—"}h; minutes ici ${input.sensor.minutes}; lecture confirmée ${input.sensor.confirmedMood ?? "non"}` : "aucun signal aujourd'hui";
	return [
		`Prénom: ${input.name || "inconnu"}`,
		`Cap: ${clip(input.northStar, 160)}`,
		`Ton demandé: ${input.tone === "ferme" ? "cash, sec, jamais humiliant" : "direct et calme"}`,
		`Série de présences: ${input.streak}`,
		check ? `Aujourd'hui: humeur ${check.mood}, énergie ${check.energy}/5, obstacle: ${clip(check.obstacle, 120)}, gratitude: ${clip(check.gratitude, 120)}, leçon: ${clip(check.lesson, 120)}` : "Aujourd'hui: pas encore de check-in",
		`Pratiques cochées: ${done.join(", ") || "aucune"}`,
		`Engagements ouverts (${open.length}): ${open.map((c) => c.text).join(" · ") || "aucun"}`,
		`Capteurs consentis, estimation seulement: ${sensor}`,
		recent ? `Jours récents: ${recent}` : ""
	].filter(Boolean).join("\n").slice(0, 1500);
}
function hostname(url) {
	try {
		return new URL(url).hostname.replace(/^www\./, "");
	} catch {
		return url;
	}
}
var blank = {
	profile: {
		onboarded: false,
		name: "",
		northStar: "",
		tone: "direct",
		motionOk: false,
		rhythmOk: false
	},
	tab: "today",
	checkins: [],
	commitments: [],
	messages: [],
	practices: {},
	sensors: [],
	briefs: {}
};
function emptySensor(date) {
	return {
		date,
		motion: null,
		sleepHours: null,
		minutes: 0,
		confirmedMood: null,
		reading: ""
	};
}
function upsert(rows, date, fn) {
	const i = rows.findIndex((r) => r.date === date);
	const next = fn(i >= 0 ? rows[i] : emptySensor(date));
	return (i >= 0 ? rows.map((r, idx) => idx === i ? next : r) : [...rows, next]).slice(-30);
}
var useBoss = create()(persist((set) => ({
	...blank,
	setTab: (tab) => set({ tab }),
	finishOnboarding: (input) => set({
		profile: {
			onboarded: true,
			name: input.name.trim().slice(0, 40),
			northStar: input.northStar.trim().slice(0, 180),
			tone: input.tone,
			motionOk: input.motionOk,
			rhythmOk: input.rhythmOk
		},
		tab: "today"
	}),
	checkIn: (input) => set((s) => {
		const date = todayKey();
		const prev = s.checkins.find((c) => c.date === date);
		const row = {
			date,
			mood: input.mood,
			energy: input.energy,
			obstacle: input.obstacle.trim().slice(0, 180),
			gratitude: input.gratitude.trim().slice(0, 180),
			lesson: input.lesson?.trim().slice(0, 240) ?? prev?.lesson ?? ""
		};
		return {
			checkins: [...s.checkins.filter((c) => c.date !== date), row].slice(-90),
			practices: row.gratitude ? addPractice(s.practices, date, "gratitude") : s.practices
		};
	}),
	setLesson: (lesson) => set((s) => {
		const date = todayKey();
		return { checkins: s.checkins.map((c) => c.date === date ? {
			...c,
			lesson: lesson.slice(0, 240)
		} : c) };
	}),
	setTone: (tone) => set((s) => ({ profile: {
		...s.profile,
		tone
	} })),
	setNorthStar: (northStar) => set((s) => ({ profile: {
		...s.profile,
		northStar: northStar.slice(0, 180)
	} })),
	togglePractice: (id) => set((s) => {
		const date = todayKey();
		const cur = s.practices[date] ?? [];
		const next = cur.includes(id) ? cur.filter((p) => p !== id) : [...cur, id];
		return { practices: {
			...s.practices,
			[date]: next
		} };
	}),
	addCommitment: (text) => set((s) => {
		const clean = text.trim().slice(0, 140);
		if (!clean) return s;
		if (s.commitments.some((c) => !c.done && c.text === clean)) return s;
		return { commitments: [{
			id: crypto.randomUUID(),
			text: clean,
			date: todayKey(),
			done: false
		}, ...s.commitments].slice(0, 40) };
	}),
	toggleCommitment: (id) => set((s) => {
		const hit = s.commitments.find((c) => c.id === id);
		return {
			commitments: s.commitments.map((c) => c.id === id ? {
				...c,
				done: !c.done
			} : c),
			practices: hit && !hit.done ? addPractice(s.practices, todayKey(), "action") : s.practices
		};
	}),
	pushMessage: (msg) => set((s) => ({ messages: [...s.messages, msg].slice(-40) })),
	setBrief: (date, brief) => set((s) => ({ briefs: {
		...s.briefs,
		[date]: brief
	} })),
	setMotion: (score) => set((s) => {
		const date = todayKey();
		return {
			sensors: upsert(s.sensors, date, (row) => ({
				...row,
				motion: Math.max(0, Math.min(100, Math.round(score)))
			})),
			practices: score >= 15 ? addPractice(s.practices, date, "mouvement") : s.practices
		};
	}),
	setSleep: (hours) => set((s) => {
		const date = todayKey();
		const sleepHours = Math.max(0, Math.min(14, hours));
		return {
			sensors: upsert(s.sensors, date, (row) => ({
				...row,
				sleepHours
			})),
			practices: sleepHours > 0 ? addPractice(s.practices, date, "sommeil") : s.practices
		};
	}),
	confirmReading: (mood, reading) => set((s) => ({ sensors: upsert(s.sensors, todayKey(), (row) => ({
		...row,
		confirmedMood: mood,
		reading
	})) })),
	addMinutes: (n) => set((s) => ({ sensors: upsert(s.sensors, todayKey(), (row) => ({
		...row,
		minutes: row.minutes + n
	})) })),
	clearSensors: () => set({ sensors: [] }),
	reset: () => set({ ...blank })
}), {
	name: "the-boss-v1",
	skipHydration: true
}));
function sensorToday(sensors) {
	return sensors.find((s) => s.date === todayKey());
}
function Onboarding() {
	const finish = useBoss((s) => s.finishOnboarding);
	const [step, setStep] = (0, import_react.useState)(0);
	const [name, setName] = (0, import_react.useState)("");
	const [northStar, setNorthStar] = (0, import_react.useState)("");
	const [tone, setTone] = (0, import_react.useState)("ferme");
	const [motionOk, setMotionOk] = (0, import_react.useState)(false);
	const [rhythmOk, setRhythmOk] = (0, import_react.useState)(false);
	const canNext = step === 0 && name.trim().length > 0 || step === 1 && northStar.trim().length > 2 || step >= 2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col px-5 pt-8 pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-brass",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium tracking-[0.22em]",
						children: "THE BOSS"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1.5",
					"aria-hidden": true,
					children: [
						0,
						1,
						2,
						3
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-1 w-6 rounded-full", i <= step ? "bg-brass" : "bg-line") }, i))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex-1",
				children: [
					step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
						title: "Comment tu t'appelles.",
						body: "Pas un pseudo. Le nom que tu veux entendre quand la journée serre.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "boss-name",
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: "Ton prénom",
							autoComplete: "given-name",
							maxLength: 40,
							className: "boss-field mt-8 h-14 w-full rounded-2xl bg-surface px-4 text-lg shadow-ring outline-none placeholder:text-faint"
						})
					}),
					step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
						title: "Qu'est-ce que tu construis.",
						body: "Une phrase. Le cap, pas la liste. Tu pourras la changer.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "boss-star",
							value: northStar,
							onChange: (e) => setNorthStar(e.target.value),
							placeholder: "Tenir une direction claire, même les jours rudes.",
							maxLength: 180,
							rows: 4,
							className: "boss-field mt-8 w-full resize-none rounded-2xl bg-surface px-4 py-3 text-base leading-relaxed shadow-ring outline-none placeholder:text-faint"
						})
					}),
					step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
						title: "Jusqu'où je pousse.",
						body: "Je peux être sec. Je ne serai pas cruel. Ta dignité reste.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-col gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToneCard, {
								selected: tone === "direct",
								title: "Direct",
								body: "Je te parle vrai. Je ne crie pas.",
								onClick: () => setTone("direct")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToneCard, {
								selected: tone === "ferme",
								title: "Cash",
								body: "Sec quand tu te racontes des histoires. Jamais pour t'humilier.",
								onClick: () => setTone("ferme")
							})]
						})
					}),
					step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
						title: "Ce que je peux sentir.",
						body: "Rien en secret. Pas de micro, pas de caméra. Le mouvement et le temps passé ici, seulement si tu dis oui. Tu effaces quand tu veux.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-col gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
								on: motionOk,
								title: "Mouvement du téléphone",
								body: "Quelques secondes, pour estimer si le corps a bougé.",
								onClick: () => setMotionOk((v) => !v)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
								on: rhythmOk,
								title: "Temps passé ici",
								body: "Seulement dans The Boss. Pas le reste du téléphone.",
								onClick: () => setRhythmOk((v) => !v)
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex items-center gap-3",
				children: [step > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setStep((s) => s - 1),
					className: "flex size-12 items-center justify-center rounded-2xl bg-surface text-fg shadow-ring",
					"aria-label": "Retour",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primary, {
					className: "flex-1",
					disabled: !canNext,
					onClick: () => {
						if (step < 3) {
							setStep((s) => s + 1);
							return;
						}
						finish({
							name,
							northStar,
							tone,
							motionOk,
							rhythmOk
						});
					},
					children: step < 3 ? "Continuer" : "Entrer"
				})]
			})
		]
	}) });
}
function Step({ title, body, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl leading-tight text-fg",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-base leading-relaxed text-muted",
			children: body
		}),
		children
	] });
}
function ToneCard({ selected, title, body, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		"aria-pressed": selected,
		className: cn("rounded-2xl px-4 py-4 text-left shadow-ring", selected ? "bg-brass text-bg" : "bg-surface text-fg"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-base font-medium",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("mt-1 block text-sm leading-relaxed", selected ? "text-bg/80" : "text-muted"),
			children: body
		})]
	});
}
function SwitchRow({ on, title, body, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		"aria-pressed": on,
		className: "flex items-center gap-4 rounded-2xl bg-surface px-4 py-4 text-left shadow-ring",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-base font-medium",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-sm leading-relaxed text-muted",
				children: body
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("flex h-7 w-12 shrink-0 items-center rounded-full px-1", on ? "bg-brass" : "bg-line"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-5 rounded-full bg-fg transition-transform", on && "translate-x-5") })
		})]
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var askBoss = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("cc65cca2cc82e458cbe84fedf2027d8ecacf127a0349409232dd5a827142ad99"));
var CHIPS = [
	"J'ai foiré ma journée",
	"Aide-moi à décider",
	"Remets-moi sur ma fréquence",
	"Je veux voir le positif"
];
function Chat() {
	const profile = useBoss((s) => s.profile);
	const messages = useBoss((s) => s.messages);
	const checkins = useBoss((s) => s.checkins);
	const commitments = useBoss((s) => s.commitments);
	const practices = useBoss((s) => s.practices);
	const sensors = useBoss((s) => s.sensors);
	const pushMessage = useBoss((s) => s.pushMessage);
	const addCommitment = useBoss((s) => s.addCommitment);
	const [text, setText] = (0, import_react.useState)("");
	const [search, setSearch] = (0, import_react.useState)(false);
	const [pending, setPending] = (0, import_react.useState)(false);
	const scroller = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = scroller.current;
		if (!el) return;
		el.scrollTop = el.scrollHeight;
	}, [messages, pending]);
	async function send(raw) {
		const message = (raw ?? text).trim();
		if (!message || pending) return;
		setText("");
		const history = messages.filter((m) => m.role === "user" || m.role === "boss").slice(-8).map((m) => ({
			role: m.role,
			text: m.text
		}));
		pushMessage({
			id: crypto.randomUUID(),
			role: "user",
			text: message,
			at: (/* @__PURE__ */ new Date()).toISOString()
		});
		setPending(true);
		try {
			const res = await askBoss({ data: {
				tone: profile.tone,
				name: profile.name,
				northStar: profile.northStar,
				message,
				history,
				context: buildContext({
					name: profile.name,
					northStar: profile.northStar,
					tone: profile.tone,
					checkins,
					commitments,
					practices,
					sensor: sensorToday(sensors),
					streak: streak(checkins, todayKey())
				}),
				search
			} });
			if (!res.ok) {
				pushMessage({
					id: crypto.randomUUID(),
					role: "note",
					text: res.error,
					at: (/* @__PURE__ */ new Date()).toISOString()
				});
				return;
			}
			pushMessage({
				id: crypto.randomUUID(),
				role: "boss",
				text: res.text,
				at: (/* @__PURE__ */ new Date()).toISOString(),
				commitment: res.commitment ?? void 0,
				citations: res.citations,
				serious: res.serious
			});
		} catch {
			pushMessage({
				id: crypto.randomUUID(),
				role: "note",
				text: "Le lien a coupé. Réessaie.",
				at: (/* @__PURE__ */ new Date()).toISOString()
			});
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: scroller,
			className: "min-h-0 flex-1 overflow-y-auto px-5 pb-4",
			children: [messages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "font-display text-4xl leading-none",
					children: [profile.name || "Toi", "."]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-sm text-base leading-relaxed text-muted",
					children: "Je ne suis pas là pour te dorloter, ni pour t'écraser. Dis où tu en es. Surtout si la journée a dérapé."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "flex flex-col gap-4 pt-2",
				children: [messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: cn("flex", m.role === "user" ? "justify-end" : "justify-start"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("max-w-xs rounded-2xl px-4 py-3 text-sm leading-relaxed", m.role === "user" && "bg-brass text-bg", m.role === "boss" && "bg-surface text-fg shadow-ring", m.role === "note" && "bg-transparent text-ember", m.serious && "boss-serious"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "whitespace-pre-wrap",
								children: m.text
							}),
							m.commitment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => addCommitment(m.commitment),
								className: "mt-3 block text-left text-sm font-medium text-brass",
								children: ["Je prends ça — ", m.commitment]
							}),
							m.citations && m.citations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 flex flex-col gap-1",
								children: m.citations.map((url) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: url,
									target: "_blank",
									rel: "noreferrer",
									className: "text-xs text-brass underline-offset-2 hover:underline",
									title: url,
									children: hostname(url)
								}) }, url))
							})
						]
					})
				}, m.id)), pending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "boss-pulse text-sm text-brass",
					children: "The Boss réfléchit"
				}) })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-5 pb-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-2 flex gap-2 overflow-x-auto",
					children: CHIPS.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: pending,
						onClick: () => void send(chip),
						className: "h-10 shrink-0 rounded-full bg-surface px-3 text-xs text-muted shadow-ring disabled:opacity-40",
						children: chip
					}, chip))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex items-end gap-2",
					onSubmit: (e) => {
						e.preventDefault();
						send();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "sr-only",
							htmlFor: "boss-say",
							children: "Message"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "boss-say",
							rows: 2,
							value: text,
							maxLength: 800,
							placeholder: "Dis-le net.",
							onChange: (e) => setText(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter" && !e.shiftKey) {
									e.preventDefault();
									send();
								}
							},
							className: "boss-field max-h-28 min-h-12 flex-1 resize-none rounded-2xl bg-surface px-4 py-3 text-sm shadow-ring outline-none placeholder:text-faint"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: pending || !text.trim(),
							"aria-label": "Envoyer",
							className: "flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brass text-bg disabled:opacity-40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": search,
						onClick: () => setSearch((v) => !v),
						className: cn("text-xs", search ? "text-brass" : "text-faint"),
						children: search ? "Web public activé" : "Web public"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-right text-xs text-faint",
						children: "Pas un thérapeute. Crise : 9-8-8"
					})]
				})
			]
		})]
	});
}
function Frequency() {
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
	const [sleep, setSleepLocal] = (0, import_react.useState)(sensor?.sleepHours ?? 7);
	const [sampling, setSampling] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [manual, setManual] = (0, import_react.useState)(sensor?.motion ?? 30);
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)("");
	async function measure() {
		if (!profile.motionOk) {
			setNote("Active d'abord le mouvement, ou note-le à la main.");
			return;
		}
		setNote("");
		setSampling(true);
		setProgress(0);
		const score = await sampleMotion(8e3, setProgress);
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
			minutes: sensor?.minutes ?? 0
		});
		setDraft(reading);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-7",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-brass",
					children: "La fréquence"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-4xl leading-none",
					children: "Tenir bon."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-muted",
					children: "Pas une formule magique. Sommeil, mouvement, gratitude, lien, action. C'est comme ça qu'on attire une vie qu'on est capable de tenir."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: PRACTICES.map((p) => {
					const on = done.includes(p.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": on,
						onClick: () => togglePractice(p.id),
						className: "flex w-full items-center justify-between rounded-2xl bg-surface px-4 py-3 text-left shadow-ring",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium",
							children: p.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 block text-xs text-muted",
							children: p.hint
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("h-7 rounded-full px-3 text-xs leading-7", on ? "bg-brass text-bg" : "bg-surface-2 text-faint"),
							children: on ? "Fait" : "À faire"
						})]
					}) }, p.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card bg-surface px-4 py-4 shadow-ring",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "Sommeil"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: "C'est toi qui le dis. Rien n'est lu dans ta santé."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Moins une heure",
								onClick: () => setSleepLocal((n) => Math.max(0, n - 1)),
								className: "flex size-11 items-center justify-center rounded-full bg-surface-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-4xl tabular-nums",
								children: [sleep, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-1 text-base text-muted",
									children: "h"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Plus une heure",
								onClick: () => setSleepLocal((n) => Math.min(14, n + 1)),
								className: "flex size-11 items-center justify-center rounded-full bg-surface-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ghost, {
						className: "mt-4 w-full",
						onClick: () => setSleep(sleep),
						children: "Noter cette nuit"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card bg-surface px-4 py-4 shadow-ring",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "Mouvement"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs leading-relaxed text-muted",
						children: profile.motionOk ? "Huit secondes avec le téléphone en main. On mesure l'agitation, pas qui tu es." : "Tu n'as pas autorisé le capteur. Tu peux quand même noter ton mouvement."
					}),
					sampling && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 h-1.5 overflow-hidden rounded-full bg-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-brass",
							style: { width: `${Math.round(progress * 100)}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primary, {
							className: "flex-1",
							disabled: sampling,
							onClick: () => void measure(),
							children: sampling ? "Écoute…" : "Mesurer"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: "manual-motion",
						className: "mt-4 block text-xs text-faint",
						children: ["À la main — ", manual]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "manual-motion",
						type: "range",
						min: 0,
						max: 100,
						value: manual,
						onChange: (e) => setManual(Number(e.target.value)),
						className: "mt-2 w-full accent-brass"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Ghost, {
						className: "mt-3 w-full",
						onClick: () => setMotion(manual),
						children: ["Enregistrer ", manual]
					}),
					note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-ember",
						children: note
					}),
					sensor?.motion != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-xs text-muted tabular-nums",
						children: [
							"Dernière lecture : ",
							sensor.motion,
							"/100"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium",
					children: "Lecture du jour"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs leading-relaxed text-muted",
					children: ["Estimation seulement. Tu confirmes ou tu jettes. Jamais un diagnostic.", profile.rhythmOk && sensor ? ` Temps ici aujourd'hui : ${sensor.minutes} min.` : ""]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ghost, {
					className: "mt-3 w-full",
					onClick: compute,
					children: "Lire le signal"
				}),
				draft && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 rounded-2xl bg-bg-deep px-4 py-4 shadow-ring",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed",
						children: draft.text
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								confirmReading(draft.mood, draft.text);
								setDraft(null);
							},
							className: "h-11 flex-1 rounded-xl bg-brass text-sm font-medium text-bg",
							children: "C'est juste"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDraft(null),
							className: "h-11 flex-1 rounded-xl bg-surface-2 text-sm",
							children: "Pas ça"
						})]
					})]
				}),
				sensor?.confirmedMood && !draft && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-fg",
					children: [
						"Confirmé : ",
						MOODS.find((m) => m.id === sensor.confirmedMood)?.label,
						"."
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card border border-line px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "Confiance"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-2 flex flex-col gap-2 text-sm leading-relaxed text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Pas de micro. Pas de caméra. Pas d'écoute en secret." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Pas de dark web. Pas de données volées. Le web public, seulement si tu le demandes dans le chat." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Les lectures restent sur cet appareil. Tu les effaces quand tu veux." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => clearSensors(),
						className: "mt-4 text-sm text-faint",
						children: "Effacer les lectures"
					})
				]
			})
		]
	});
}
function sampleMotion(ms, onProgress) {
	return new Promise((resolve) => {
		let samples = 0;
		let vary = 0;
		let last = 0;
		const start = performance.now();
		const handler = (event) => {
			const a = event.accelerationIncludingGravity;
			if (!a) return;
			const mag = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0);
			if (last) vary += Math.abs(mag - last);
			last = mag;
			samples += 1;
		};
		const Motion = DeviceMotionEvent;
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
				resolve(Math.max(0, Math.min(100, Math.round(vary / samples * 18))));
			}, ms);
		};
		if (typeof Motion.requestPermission === "function") {
			Motion.requestPermission().then((result) => {
				if (result !== "granted") {
					resolve(null);
					return;
				}
				begin();
			}).catch(() => resolve(null));
			return;
		}
		if (typeof window.DeviceMotionEvent === "undefined") {
			resolve(null);
			return;
		}
		begin();
	});
}
function Journey() {
	const profile = useBoss((s) => s.profile);
	const checkins = useBoss((s) => s.checkins);
	const commitments = useBoss((s) => s.commitments);
	const setNorthStar = useBoss((s) => s.setNorthStar);
	const setTone = useBoss((s) => s.setTone);
	const setLesson = useBoss((s) => s.setLesson);
	const toggleCommitment = useBoss((s) => s.toggleCommitment);
	const reset = useBoss((s) => s.reset);
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	const [star, setStar] = (0, import_react.useState)(profile.northStar);
	const today = checkins.find((c) => c.date === todayKey());
	const days = [...checkins].sort((a, b) => a.date < b.date ? 1 : -1).slice(0, 12);
	const chart = weekEnergy(checkins);
	const run = streak(checkins);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-7",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-brass",
					children: "Le cap"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-4xl leading-none",
					children: "Où tu vas."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted tabular-nums",
					children: [
						run,
						" jour",
						run > 1 ? "s" : "",
						" de présence"
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: "star",
				className: "text-xs text-faint",
				children: "Ce que tu construis"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				id: "star",
				value: star,
				maxLength: 180,
				rows: 3,
				onChange: (e) => setStar(e.target.value),
				onBlur: () => {
					if (star.trim() && star !== profile.northStar) setNorthStar(star.trim());
				},
				className: "boss-field mt-2 w-full resize-none rounded-2xl bg-surface px-4 py-3 text-base leading-relaxed shadow-ring outline-none"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card bg-surface px-3 pt-4 pb-2 shadow-ring",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "px-1 text-sm font-medium",
					children: "Énergie, sept jours"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 h-28",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: chart,
							barCategoryGap: "28%",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "label",
								axisLine: false,
								tickLine: false,
								tick: {
									fill: "var(--color-faint)",
									fontSize: 12
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								dataKey: "energy",
								fill: "var(--color-brass)",
								radius: [
									6,
									6,
									0,
									0
								],
								isAnimationActive: false
							})]
						})
					})
				})]
			}),
			today && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: "lesson",
				className: "text-sm font-medium",
				children: "Ce que la journée t'apprend"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				id: "lesson",
				defaultValue: today.lesson,
				maxLength: 240,
				rows: 3,
				placeholder: "Pas une morale. Un constat.",
				onBlur: (e) => setLesson(e.target.value),
				className: "boss-field mt-2 w-full resize-none rounded-2xl bg-surface px-4 py-3 text-sm leading-relaxed shadow-ring outline-none placeholder:text-faint"
			}, today.date + today.lesson)] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium",
				children: "Engagements"
			}), commitments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Aucun encore. The Boss peut t'en proposer un."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-2",
				children: commitments.slice(0, 8).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => toggleCommitment(c.id),
					className: "flex w-full items-start gap-3 rounded-2xl bg-surface px-3 py-3 text-left shadow-ring",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full", c.done ? "bg-brass text-bg" : "shadow-ring"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("text-sm leading-snug", c.done && "text-faint line-through"),
						children: c.text
					})]
				}) }, c.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium",
				children: "Les jours"
			}), days.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Le journal commence au premier check-in."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-3 flex flex-col",
				children: days.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-t border-line py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: formatDay(d.date)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-brass",
								children: [
									MOODS.find((m) => m.id === d.mood)?.label,
									" · ",
									d.energy,
									"/5"
								]
							})]
						}),
						d.obstacle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: d.obstacle
						}),
						d.gratitude && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-fg",
							children: ["Encore vrai : ", d.gratitude]
						})
					]
				}, d.date))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "pb-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "La voix"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-2 gap-2",
						children: [["direct", "Direct"], ["ferme", "Cash"]].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": profile.tone === id,
							onClick: () => setTone(id),
							className: cn("h-11 rounded-xl text-sm", profile.tone === id ? "bg-brass text-bg" : "bg-surface text-muted shadow-ring"),
							children: label
						}, id))
					}),
					!confirm ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setConfirm(true),
						className: "mt-6 text-sm text-faint",
						children: "Tout effacer sur cet appareil"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 rounded-2xl bg-surface px-4 py-4 shadow-ring",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed",
							children: "Ça enlève le prénom, le cap, les jours et la conversation. Irréversible ici."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirm(false),
								className: "h-11 flex-1 rounded-xl bg-surface-2 text-sm",
								children: "Garder"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => reset(),
								className: "h-11 flex-1 rounded-xl bg-ember text-fg text-sm",
								children: "Effacer"
							})]
						})]
					})
				]
			})
		]
	});
}
function Today() {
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
	const [mood, setMood] = (0, import_react.useState)(today?.mood ?? null);
	const [energy, setEnergy] = (0, import_react.useState)(today?.energy ?? 3);
	const [obstacle, setObstacle] = (0, import_react.useState)(today?.obstacle ?? "");
	const [gratitude, setGratitude] = (0, import_react.useState)(today?.gratitude ?? "");
	const [editing, setEditing] = (0, import_react.useState)(!today);
	const [digging, setDigging] = (0, import_react.useState)(false);
	const [digError, setDigError] = (0, import_react.useState)("");
	const order = today && localOrder({
		name: profile.name,
		mood: today.mood,
		energy: today.energy,
		obstacle: today.obstacle,
		gratitude: today.gratitude,
		northStar: profile.northStar
	});
	async function dig() {
		if (!today || digging) return;
		setDigging(true);
		setDigError("");
		const message = "Donne-moi l'ordre du jour. Une action précise, pourquoi elle, et comment elle sert mon cap. Sois bref.";
		try {
			const res = await askBoss({ data: {
				tone: profile.tone,
				name: profile.name,
				northStar: profile.northStar,
				message,
				history: messages.filter((m) => m.role === "user" || m.role === "boss").slice(-6).map((m) => ({
					role: m.role,
					text: m.text
				})),
				context: buildContext({
					name: profile.name,
					northStar: profile.northStar,
					tone: profile.tone,
					checkins,
					commitments,
					practices,
					sensor,
					streak: run
				}),
				search: false
			} });
			if (!res.ok) {
				setDigError(res.error);
				return;
			}
			setBrief(date, {
				text: res.text,
				commitment: res.commitment
			});
		} catch {
			setDigError("Le lien a coupé. Réessaie.");
		} finally {
			setDigging(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-brass",
						children: greeting()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-1 font-display text-4xl leading-none text-fg",
						children: [profile.name || "Toi", "."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 line-clamp-3 text-sm leading-relaxed text-muted",
						children: profile.northStar
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ring, { value: done.length / PRACTICES.length }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-faint tabular-nums",
						children: [
							run,
							" jour",
							run > 1 ? "s" : ""
						]
					})]
				})]
			}),
			editing || !today ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card bg-surface px-4 py-4 shadow-ring",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium text-fg",
						children: "Comment tu te tiens"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-5 gap-2",
						children: MOODS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": mood === m.id,
							onClick: () => setMood(m.id),
							className: cn("h-11 rounded-xl text-xs font-medium", mood === m.id ? "bg-brass text-bg" : "bg-surface-2 text-muted"),
							children: m.label
						}, m.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-xs text-faint",
						children: "Énergie"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex gap-2",
						children: [
							1,
							2,
							3,
							4,
							5
						].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": `Énergie ${n} sur 5`,
							"aria-pressed": energy === n,
							onClick: () => setEnergy(n),
							className: cn("size-11 rounded-full text-sm tabular-nums", n <= energy ? "bg-brass text-bg" : "bg-surface-2 text-faint"),
							children: n
						}, n))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "mt-4 block text-xs text-faint",
						htmlFor: "obstacle",
						children: "Ce qui coince"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "obstacle",
						value: obstacle,
						onChange: (e) => setObstacle(e.target.value),
						maxLength: 180,
						placeholder: "Une phrase, pas un roman.",
						className: "boss-field mt-2 h-12 w-full rounded-xl bg-surface-2 px-3 text-sm outline-none placeholder:text-faint"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "mt-3 block text-xs text-faint",
						htmlFor: "gratitude",
						children: "Une chose encore vraie"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "gratitude",
						value: gratitude,
						onChange: (e) => setGratitude(e.target.value),
						maxLength: 180,
						placeholder: "Même minuscule.",
						className: "boss-field mt-2 h-12 w-full rounded-xl bg-surface-2 px-3 text-sm outline-none placeholder:text-faint"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primary, {
						className: "mt-4 w-full",
						disabled: !mood,
						onClick: () => {
							if (!mood) return;
							checkIn({
								mood,
								energy,
								obstacle,
								gratitude
							});
							setEditing(false);
						},
						children: "Dire la vérité"
					})
				]
			}) : order && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card bg-surface px-4 py-5 shadow-ring",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium tracking-wide text-brass",
							children: order.kicker
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setEditing(true),
							className: "text-xs text-faint underline-offset-2 hover:underline",
							children: "Corriger"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-base leading-relaxed text-fg",
						children: order.text
					}),
					sensor?.confirmedMood && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs leading-relaxed text-muted",
						children: [
							"Signal confirmé : ",
							MOODS.find((m) => m.id === sensor.confirmedMood)?.label,
							". Ta parole reste celle du check-in."
						]
					})
				]
			}),
			today && !editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "Approfondir"
					}), brief ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void dig(),
						className: "text-xs text-faint",
						children: digging ? "…" : "Réécrire"
					}) : null]
				}),
				brief ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 rounded-card bg-bg-deep px-4 py-4 shadow-ring",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg italic leading-snug text-fg",
						children: brief.text
					}), brief.commitment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Ghost, {
						className: "mt-4 h-auto whitespace-normal py-3 text-left",
						onClick: () => addCommitment(brief.commitment),
						children: ["Je prends : ", brief.commitment]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ghost, {
					className: "mt-3 w-full",
					disabled: digging,
					onClick: () => void dig(),
					children: digging ? "The Boss réfléchit" : "Creuser avec The Boss"
				}),
				digError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-ember",
					children: digError
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium",
				children: "La fréquence"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: PRACTICES.map((p) => {
					const on = done.includes(p.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": on,
						onClick: () => togglePractice(p.id),
						className: cn("h-11 rounded-full px-4 text-sm", on ? "bg-brass text-bg" : "bg-surface text-muted shadow-ring"),
						children: p.label
					}, p.id);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium",
					children: "Engagements"
				}),
				open.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Rien en cours. Parle au Boss si tu veux qu'il t'en donne un."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-2",
					children: open.slice(0, 3).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => toggleCommitment(c.id),
						className: "flex w-full items-center gap-3 rounded-2xl bg-surface px-3 py-3 text-left shadow-ring",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-6 shrink-0 items-center justify-center rounded-full shadow-ring",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 text-transparent" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm leading-snug",
							children: c.text
						})]
					}) }, c.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab("chat"),
					className: "mt-4 text-sm font-medium text-brass",
					children: "Parler au Boss"
				})
			] })
		]
	});
}
var TABS = [
	{
		id: "today",
		label: "Jour",
		icon: Sun
	},
	{
		id: "chat",
		label: "Boss",
		icon: MessageCircle
	},
	{
		id: "path",
		label: "Cap",
		icon: Compass
	},
	{
		id: "freq",
		label: "Fréquence",
		icon: Waves
	}
];
function Shell() {
	const tab = useBoss((s) => s.tab);
	const setTab = useBoss((s) => s.setTab);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "safe-bottom grid grid-cols-4 border-t border-line bg-bg",
			"aria-label": "Sections",
			children: TABS.map((item) => {
				const Icon = item.icon;
				const on = tab === item.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setTab(item.id),
					className: cn("flex h-16 flex-col items-center justify-center gap-1 text-xs", on ? "text-brass" : "text-faint"),
					"aria-current": on ? "page" : void 0,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "size-5",
						strokeWidth: 1.75
					}), item.label]
				}, item.id);
			})
		}),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-center justify-between px-5 pt-4 pb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-brass",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-medium tracking-[0.22em]",
					children: "THE BOSS"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-faint tabular-nums",
				children: formatTodayLabel()
			})]
		}), tab === "chat" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chat, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-0 flex-1 overflow-y-auto px-5 pb-8",
			children: [
				tab === "today" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Today, {}),
				tab === "path" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Journey, {}),
				tab === "freq" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frequency, {})
			]
		})]
	});
}
function useRhythm(on) {
	const addMinutes = useBoss((s) => s.addMinutes);
	(0, import_react.useEffect)(() => {
		if (!on) return;
		let acc = 0;
		const id = window.setInterval(() => {
			if (document.visibilityState !== "visible") return;
			acc += .5;
			if (acc >= 1) {
				addMinutes(1);
				acc = 0;
			}
		}, 3e4);
		return () => window.clearInterval(id);
	}, [on, addMinutes]);
}
function App() {
	const onboarded = useBoss((s) => s.profile.onboarded);
	const rhythmOk = useBoss((s) => s.profile.rhythmOk);
	useRhythm(onboarded && rhythmOk);
	if (!onboarded) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Onboarding, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {});
}
function Home() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let live = true;
		(async () => {
			await useBoss.persist.rehydrate();
			if (live) setReady(true);
		})();
		return () => {
			live = false;
		};
	}, []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Boot, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {});
}
export { Home as component };
