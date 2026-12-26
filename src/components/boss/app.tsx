import { useEffect } from "react";
import { Onboarding } from "@/components/boss/onboarding";
import { Shell } from "@/components/boss/shell";
import { useBoss } from "@/lib/boss/store";

function useRhythm(on: boolean) {
  const addMinutes = useBoss((s) => s.addMinutes);
  useEffect(() => {
    if (!on) return;
    let acc = 0;
    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      acc += 0.5;
      if (acc >= 1) {
        addMinutes(1);
        acc = 0;
      }
    }, 30_000);
    return () => window.clearInterval(id);
  }, [on, addMinutes]);
}

export function App() {
  const onboarded = useBoss((s) => s.profile.onboarded);
  const rhythmOk = useBoss((s) => s.profile.rhythmOk);
  useRhythm(onboarded && rhythmOk);
  if (!onboarded) return <Onboarding />;
  return <Shell />;
}
