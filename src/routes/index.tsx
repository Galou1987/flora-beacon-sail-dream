import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { App } from "@/components/boss/app";
import { Boot } from "@/components/boss/bits";
import { useBoss } from "@/lib/boss/store";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    const unsub = useBoss.persist.onFinishHydration(() => {
      if (live) setReady(true);
    });
    if (useBoss.persist.hasHydrated()) setReady(true);
    else void useBoss.persist.rehydrate();
    return () => {
      live = false;
      unsub();
    };
  }, []);
  if (!ready) return <Boot />;
  return <App />;
}
