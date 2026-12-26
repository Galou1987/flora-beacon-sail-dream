import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  addPractice,
  todayKey,
  type Brief,
  type ChatMsg,
  type CheckIn,
  type Commitment,
  type Mood,
  type Practice,
  type Profile,
  type SensorDay,
  type Tab,
  type Tone,
} from "@/lib/boss/model";

type Data = {
  profile: Profile;
  tab: Tab;
  checkins: CheckIn[];
  commitments: Commitment[];
  messages: ChatMsg[];
  practices: Record<string, Practice[]>;
  sensors: SensorDay[];
  briefs: Record<string, Brief>;
};

type Actions = {
  setTab: (tab: Tab) => void;
  finishOnboarding: (input: {
    name: string;
    northStar: string;
    tone: Tone;
    motionOk: boolean;
    rhythmOk: boolean;
  }) => void;
  checkIn: (input: Omit<CheckIn, "date" | "lesson"> & { lesson?: string }) => void;
  setLesson: (lesson: string) => void;
  setTone: (tone: Tone) => void;
  setNorthStar: (northStar: string) => void;
  togglePractice: (id: Practice) => void;
  addCommitment: (text: string) => void;
  toggleCommitment: (id: string) => void;
  pushMessage: (msg: ChatMsg) => void;
  setBrief: (date: string, brief: Brief) => void;
  setMotion: (score: number) => void;
  setSleep: (hours: number) => void;
  confirmReading: (mood: Mood, reading: string) => void;
  addMinutes: (n: number) => void;
  clearSensors: () => void;
  reset: () => void;
};

const blankProfile: Profile = {
  onboarded: false,
  name: "",
  northStar: "",
  tone: "direct",
  motionOk: false,
  rhythmOk: false,
};

const blank: Data = {
  profile: blankProfile,
  tab: "today",
  checkins: [],
  commitments: [],
  messages: [],
  practices: {},
  sensors: [],
  briefs: {},
};

function emptySensor(date: string): SensorDay {
  return {
    date,
    motion: null,
    sleepHours: null,
    minutes: 0,
    confirmedMood: null,
    reading: "",
  };
}

function upsert(
  rows: SensorDay[],
  date: string,
  fn: (row: SensorDay) => SensorDay,
): SensorDay[] {
  const i = rows.findIndex((r) => r.date === date);
  const base = i >= 0 ? rows[i]! : emptySensor(date);
  const next = fn(base);
  const copy = i >= 0 ? rows.map((r, idx) => (idx === i ? next : r)) : [...rows, next];
  return copy.slice(-30);
}

export const useBoss = create<Data & Actions>()(
  persist(
    (set) => ({
      ...blank,
      setTab: (tab) => set({ tab }),
      finishOnboarding: (input) =>
        set({
          profile: {
            onboarded: true,
            name: input.name.trim().slice(0, 40),
            northStar: input.northStar.trim().slice(0, 180),
            tone: input.tone,
            motionOk: input.motionOk,
            rhythmOk: input.rhythmOk,
          },
          tab: "today",
        }),
      checkIn: (input) =>
        set((s) => {
          const date = todayKey();
          const prev = s.checkins.find((c) => c.date === date);
          const row: CheckIn = {
            date,
            mood: input.mood,
            energy: input.energy,
            obstacle: input.obstacle.trim().slice(0, 180),
            gratitude: input.gratitude.trim().slice(0, 180),
            lesson: input.lesson?.trim().slice(0, 240) ?? prev?.lesson ?? "",
          };
          const checkins = [...s.checkins.filter((c) => c.date !== date), row].slice(-90);
          const practices = row.gratitude
            ? addPractice(s.practices, date, "gratitude")
            : s.practices;
          return { checkins, practices };
        }),
      setLesson: (lesson) =>
        set((s) => {
          const date = todayKey();
          return {
            checkins: s.checkins.map((c) =>
              c.date === date ? { ...c, lesson: lesson.slice(0, 240) } : c,
            ),
          };
        }),
      setTone: (tone) => set((s) => ({ profile: { ...s.profile, tone } })),
      setNorthStar: (northStar) =>
        set((s) => ({ profile: { ...s.profile, northStar: northStar.slice(0, 180) } })),
      togglePractice: (id) =>
        set((s) => {
          const date = todayKey();
          const cur = s.practices[date] ?? [];
          const next = cur.includes(id) ? cur.filter((p) => p !== id) : [...cur, id];
          return { practices: { ...s.practices, [date]: next } };
        }),
      addCommitment: (text) =>
        set((s) => {
          const clean = text.trim().slice(0, 140);
          if (!clean) return s;
          if (s.commitments.some((c) => !c.done && c.text === clean)) return s;
          const row: Commitment = {
            id: crypto.randomUUID(),
            text: clean,
            date: todayKey(),
            done: false,
          };
          return { commitments: [row, ...s.commitments].slice(0, 40) };
        }),
      toggleCommitment: (id) =>
        set((s) => {
          const hit = s.commitments.find((c) => c.id === id);
          const commitments = s.commitments.map((c) =>
            c.id === id ? { ...c, done: !c.done } : c,
          );
          const practices =
            hit && !hit.done ? addPractice(s.practices, todayKey(), "action") : s.practices;
          return { commitments, practices };
        }),
      pushMessage: (msg) =>
        set((s) => ({ messages: [...s.messages, msg].slice(-40) })),
      setBrief: (date, brief) => set((s) => ({ briefs: { ...s.briefs, [date]: brief } })),
      setMotion: (score) =>
        set((s) => {
          const date = todayKey();
          const sensors = upsert(s.sensors, date, (row) => ({
            ...row,
            motion: Math.max(0, Math.min(100, Math.round(score))),
          }));
          const practices =
            score >= 15 ? addPractice(s.practices, date, "mouvement") : s.practices;
          return { sensors, practices };
        }),
      setSleep: (hours) =>
        set((s) => {
          const date = todayKey();
          const sleepHours = Math.max(0, Math.min(14, hours));
          const sensors = upsert(s.sensors, date, (row) => ({ ...row, sleepHours }));
          const practices =
            sleepHours > 0 ? addPractice(s.practices, date, "sommeil") : s.practices;
          return { sensors, practices };
        }),
      confirmReading: (mood, reading) =>
        set((s) => ({
          sensors: upsert(s.sensors, todayKey(), (row) => ({
            ...row,
            confirmedMood: mood,
            reading,
          })),
        })),
      addMinutes: (n) =>
        set((s) => ({
          sensors: upsert(s.sensors, todayKey(), (row) => ({
            ...row,
            minutes: row.minutes + n,
          })),
        })),
      clearSensors: () => set({ sensors: [] }),
      reset: () => set({ ...blank }),
    }),
    { name: "the-boss-v1", skipHydration: true },
  ),
);

if (typeof window !== "undefined") {
  void useBoss.persist.rehydrate();
}

export function sensorToday(sensors: SensorDay[]) {
  return sensors.find((s) => s.date === todayKey());
}
