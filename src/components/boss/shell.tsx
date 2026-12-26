import { Compass, MessageCircle, Sun, Waves } from "lucide-react";
import { Frame, Mark } from "@/components/boss/bits";
import { Chat } from "@/components/boss/chat";
import { Frequency } from "@/components/boss/frequency";
import { Journey } from "@/components/boss/journey";
import { Today } from "@/components/boss/today";
import { cn } from "@/lib/cn";
import { formatTodayLabel, type Tab } from "@/lib/boss/model";
import { useBoss } from "@/lib/boss/store";

const TABS: { id: Tab; label: string; icon: typeof Sun }[] = [
  { id: "today", label: "Jour", icon: Sun },
  { id: "chat", label: "Boss", icon: MessageCircle },
  { id: "path", label: "Cap", icon: Compass },
  { id: "freq", label: "Fréquence", icon: Waves },
];

export function Shell() {
  const tab = useBoss((s) => s.tab);
  const setTab = useBoss((s) => s.setTab);

  return (
    <Frame
      footer={
        <nav className="safe-bottom grid grid-cols-4 border-t border-line bg-bg" aria-label="Sections">
          {TABS.map((item) => {
            const Icon = item.icon;
            const on = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-xs",
                  on ? "text-brass" : "text-faint",
                )}
                aria-current={on ? "page" : undefined}
              >
                <Icon className="size-5" strokeWidth={1.75} />
                {item.label}
              </button>
            );
          })}
        </nav>
      }
    >
      <header className="flex items-center justify-between px-5 pt-4 pb-3">
        <div className="flex items-center gap-2 text-brass">
          <Mark className="size-5" />
          <span className="text-xs font-medium tracking-[0.22em]">THE BOSS</span>
        </div>
        <p className="text-xs text-faint tabular-nums">{formatTodayLabel()}</p>
      </header>
      {tab === "chat" ? (
        <Chat />
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-8">
          {tab === "today" && <Today />}
          {tab === "path" && <Journey />}
          {tab === "freq" && <Frequency />}
        </div>
      )}
    </Frame>
  );
}
