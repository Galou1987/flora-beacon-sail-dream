import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { askBoss } from "@/lib/boss/ask";
import { buildContext, hostname, streak, todayKey } from "@/lib/boss/model";
import { sensorToday, useBoss } from "@/lib/boss/store";
import { cn } from "@/lib/cn";

const CHIPS = [
  "J'ai foiré ma journée",
  "Aide-moi à décider",
  "Remets-moi sur ma fréquence",
  "Je veux voir le positif",
];

export function Chat() {
  const profile = useBoss((s) => s.profile);
  const messages = useBoss((s) => s.messages);
  const checkins = useBoss((s) => s.checkins);
  const commitments = useBoss((s) => s.commitments);
  const practices = useBoss((s) => s.practices);
  const sensors = useBoss((s) => s.sensors);
  const pushMessage = useBoss((s) => s.pushMessage);
  const addCommitment = useBoss((s) => s.addCommitment);

  const [text, setText] = useState("");
  const [search, setSearch] = useState(false);
  const [pending, setPending] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, pending]);

  async function send(raw?: string) {
    const message = (raw ?? text).trim();
    if (!message || pending) return;
    setText("");
    const history = messages
      .filter((m) => m.role === "user" || m.role === "boss")
      .slice(-8)
      .map((m) => ({ role: m.role as "user" | "boss", text: m.text }));
    pushMessage({
      id: crypto.randomUUID(),
      role: "user",
      text: message,
      at: new Date().toISOString(),
    });
    setPending(true);
    try {
      const res = await askBoss({
        data: {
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
            streak: streak(checkins, todayKey()),
          }),
          search,
        },
      });
      if (!res.ok) {
        pushMessage({
          id: crypto.randomUUID(),
          role: "note",
          text: res.error,
          at: new Date().toISOString(),
        });
        return;
      }
      pushMessage({
        id: crypto.randomUUID(),
        role: "boss",
        text: res.text,
        at: new Date().toISOString(),
        commitment: res.commitment ?? undefined,
        citations: res.citations,
        serious: res.serious,
      });
    } catch {
      pushMessage({
        id: crypto.randomUUID(),
        role: "note",
        text: "Le lien a coupé. Réessaie.",
        at: new Date().toISOString(),
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto px-5 pb-4">
        {messages.length === 0 && (
          <div className="pt-6">
            <h1 className="font-display text-4xl leading-none">{profile.name || "Toi"}.</h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
              Je ne suis pas là pour te dorloter, ni pour t'écraser. Dis où tu en es. Surtout si la
              journée a dérapé.
            </p>
          </div>
        )}
        <ul className="flex flex-col gap-4 pt-2">
          {messages.map((m) => (
            <li key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-xs rounded-2xl px-4 py-3 text-sm leading-relaxed",
                  m.role === "user" && "bg-brass text-bg",
                  m.role === "boss" && "bg-surface text-fg shadow-ring",
                  m.role === "note" && "bg-transparent text-ember",
                  m.serious && "boss-serious",
                )}
              >
                <p className="whitespace-pre-wrap">{m.text}</p>
                {m.commitment && (
                  <button
                    type="button"
                    onClick={() => addCommitment(m.commitment!)}
                    className="mt-3 block text-left text-sm font-medium text-brass"
                  >
                    Je prends ça — {m.commitment}
                  </button>
                )}
                {m.citations && m.citations.length > 0 && (
                  <ul className="mt-3 flex flex-col gap-1">
                    {m.citations.map((url) => (
                      <li key={url}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-brass underline-offset-2 hover:underline"
                          title={url}
                        >
                          {hostname(url)}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
          {pending && (
            <li>
              <p className="boss-pulse text-sm text-brass">The Boss réfléchit</p>
            </li>
          )}
        </ul>
      </div>

      <div className="px-5 pb-3">
        <div className="mb-2 flex gap-2 overflow-x-auto">
          {CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              disabled={pending}
              onClick={() => void send(chip)}
              className="h-10 shrink-0 rounded-full bg-surface px-3 text-xs text-muted shadow-ring disabled:opacity-40"
            >
              {chip}
            </button>
          ))}
        </div>
        <form
          className="flex items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <label className="sr-only" htmlFor="boss-say">
            Message
          </label>
          <textarea
            id="boss-say"
            rows={2}
            value={text}
            maxLength={800}
            placeholder="Dis-le net."
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send();
              }
            }}
            className="boss-field max-h-28 min-h-12 flex-1 resize-none rounded-2xl bg-surface px-4 py-3 text-sm shadow-ring outline-none placeholder:text-faint"
          />
          <button
            type="submit"
            disabled={pending || !text.trim()}
            aria-label="Envoyer"
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brass text-bg disabled:opacity-40"
          >
            <Send className="size-4" />
          </button>
        </form>
        <div className="mt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            aria-pressed={search}
            onClick={() => setSearch((v) => !v)}
            className={cn("text-xs", search ? "text-brass" : "text-faint")}
          >
            {search ? "Web public activé" : "Web public"}
          </button>
          <p className="text-right text-xs text-faint">Pas un thérapeute. Crise : 9-8-8</p>
        </div>
      </div>
    </div>
  );
}
