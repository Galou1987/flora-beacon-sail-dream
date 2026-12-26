import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Frame, Mark, Primary } from "@/components/boss/bits";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/boss/model";
import { useBoss } from "@/lib/boss/store";

export function Onboarding() {
  const finish = useBoss((s) => s.finishOnboarding);
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [northStar, setNorthStar] = useState("");
  const [tone, setTone] = useState<Tone>("ferme");
  const [motionOk, setMotionOk] = useState(false);
  const [rhythmOk, setRhythmOk] = useState(false);

  const canNext =
    (step === 0 && name.trim().length > 0) ||
    (step === 1 && northStar.trim().length > 2) ||
    step >= 2;

  return (
    <Frame>
      <div className="flex min-h-0 flex-1 flex-col px-5 pt-8 pb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-brass">
            <Mark className="size-6" />
            <span className="text-xs font-medium tracking-[0.22em]">THE BOSS</span>
          </div>
          <div className="flex gap-1.5" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={cn("h-1 w-6 rounded-full", i <= step ? "bg-brass" : "bg-line")}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 flex-1">
          {step === 0 && (
            <Step
              title="Comment tu t'appelles."
              body="Pas un pseudo. Le nom que tu veux entendre quand la journée serre."
            >
              <input
                id="boss-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ton prénom"
                autoComplete="given-name"
                maxLength={40}
                className="boss-field mt-8 h-14 w-full rounded-2xl bg-surface px-4 text-lg shadow-ring outline-none placeholder:text-faint"
              />
            </Step>
          )}
          {step === 1 && (
            <Step
              title="Qu'est-ce que tu construis."
              body="Une phrase. Le cap, pas la liste. Tu pourras la changer."
            >
              <textarea
                id="boss-star"
                value={northStar}
                onChange={(e) => setNorthStar(e.target.value)}
                placeholder="Tenir une direction claire, même les jours rudes."
                maxLength={180}
                rows={4}
                className="boss-field mt-8 w-full resize-none rounded-2xl bg-surface px-4 py-3 text-base leading-relaxed shadow-ring outline-none placeholder:text-faint"
              />
            </Step>
          )}
          {step === 2 && (
            <Step
              title="Jusqu'où je pousse."
              body="Je peux être sec. Je ne serai pas cruel. Ta dignité reste."
            >
              <div className="mt-6 flex flex-col gap-3">
                <ToneCard
                  selected={tone === "direct"}
                  title="Direct"
                  body="Je te parle vrai. Je ne crie pas."
                  onClick={() => setTone("direct")}
                />
                <ToneCard
                  selected={tone === "ferme"}
                  title="Cash"
                  body="Sec quand tu te racontes des histoires. Jamais pour t'humilier."
                  onClick={() => setTone("ferme")}
                />
              </div>
            </Step>
          )}
          {step === 3 && (
            <Step
              title="Ce que je peux sentir."
              body="Rien en secret. Pas de micro, pas de caméra. Le mouvement et le temps passé ici, seulement si tu dis oui. Tu effaces quand tu veux."
            >
              <div className="mt-6 flex flex-col gap-3">
                <SwitchRow
                  on={motionOk}
                  title="Mouvement du téléphone"
                  body="Quelques secondes, pour estimer si le corps a bougé."
                  onClick={() => setMotionOk((v) => !v)}
                />
                <SwitchRow
                  on={rhythmOk}
                  title="Temps passé ici"
                  body="Seulement dans The Boss. Pas le reste du téléphone."
                  onClick={() => setRhythmOk((v) => !v)}
                />
              </div>
            </Step>
          )}
        </div>

        <div className="mt-6 flex items-center gap-3">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="flex size-12 items-center justify-center rounded-2xl bg-surface text-fg shadow-ring"
              aria-label="Retour"
            >
              <ArrowLeft className="size-5" />
            </button>
          ) : null}
          <Primary
            className="flex-1"
            disabled={!canNext}
            onClick={() => {
              if (step < 3) {
                setStep((s) => s + 1);
                return;
              }
              finish({ name, northStar, tone, motionOk, rhythmOk });
            }}
          >
            {step < 3 ? "Continuer" : "Entrer"}
          </Primary>
        </div>
      </div>
    </Frame>
  );
}

function Step({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1 className="font-display text-4xl leading-tight text-fg">{title}</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">{body}</p>
      {children}
    </div>
  );
}

function ToneCard({
  selected,
  title,
  body,
  onClick,
}: {
  selected: boolean;
  title: string;
  body: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "rounded-2xl px-4 py-4 text-left shadow-ring",
        selected ? "bg-brass text-bg" : "bg-surface text-fg",
      )}
    >
      <span className="block text-base font-medium">{title}</span>
      <span className={cn("mt-1 block text-sm leading-relaxed", selected ? "text-bg/80" : "text-muted")}>
        {body}
      </span>
    </button>
  );
}

function SwitchRow({
  on,
  title,
  body,
  onClick,
}: {
  on: boolean;
  title: string;
  body: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className="flex items-center gap-4 rounded-2xl bg-surface px-4 py-4 text-left shadow-ring"
    >
      <span className="min-w-0 flex-1">
        <span className="block text-base font-medium">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-muted">{body}</span>
      </span>
      <span
        className={cn(
          "flex h-7 w-12 shrink-0 items-center rounded-full px-1",
          on ? "bg-brass" : "bg-line",
        )}
      >
        <span className={cn("size-5 rounded-full bg-fg transition-transform", on && "translate-x-5")} />
      </span>
    </button>
  );
}
