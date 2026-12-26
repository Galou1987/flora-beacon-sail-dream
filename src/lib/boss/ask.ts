import { createServerFn } from "@tanstack/react-start";

export type AskInput = {
  tone: "direct" | "ferme";
  name: string;
  northStar: string;
  message: string;
  history: { role: "user" | "boss"; text: string }[];
  context: string;
  search: boolean;
};

export type AskResult =
  | {
      ok: true;
      text: string;
      commitment: string | null;
      citations: string[];
      serious: boolean;
    }
  | { ok: false; error: string };

const CRISIS =
  /suicid|me tuer|me suicider|je veux mourir|envie de mourir|en finir avec (la vie|ma vie)|kill myself|end my life|want to die|self[-\s]?harm|automutil|je vais me faire du mal/i;

const DARK =
  /dark\s*web|darkweb|\.onion|silk\s*road|donn[ée]es vol[ée]es|carte bancaire vol|doxx|pirat(er|age) un compte/i;

function crisisText() {
  return [
    "Là, on s'arrête. Je ne suis pas un service d'urgence, et je ne vais pas te coacher à travers ça.",
    "",
    "Si tu es en danger ou si tu penses à te faire du mal, parle à quelqu'un maintenant.",
    "9-8-8 — ligne d'aide en cas de crise de suicide, Canada, 24 h.",
    "1-866-APPELLE (277-3553) — Québec.",
    "911 si le danger est immédiat.",
    "",
    "Tu n'as pas à traverser ça seul.",
  ].join("\n");
}

function darkText() {
  return "Non. Je ne vais pas sur le dark web, et je ne cherche pas des données volées, privées ou illégales. Ce qui t'aide se trouve au grand jour, avec une source que tu peux vérifier. Dis-moi le vrai besoin : une décision, un fait, une direction.";
}

function splitCommitment(raw: string) {
  const lines = raw.replace(/\r/g, "").split("\n");
  const idx = lines.findIndex((line) => /^engagement\s*:/i.test(line.trim()));
  if (idx === -1) return { text: tidy(raw), commitment: null as string | null };
  const commitment = lines[idx]!.replace(/^engagement\s*:/i, "").trim().slice(0, 140);
  const text = tidy(lines.filter((_, i) => i !== idx).join("\n"));
  return { text, commitment: commitment || null };
}

function tidy(text: string) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/^#{1,3}\s*/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseInput(data: AskInput): AskInput | null {
  if (!data || typeof data !== "object") return null;
  if (typeof data.message !== "string") return null;
  const message = data.message.trim();
  if (!message || message.length > 800) return null;
  const history = Array.isArray(data.history) ? data.history : [];
  return {
    tone: data.tone === "ferme" ? "ferme" : "direct",
    name: String(data.name ?? "").slice(0, 40),
    northStar: String(data.northStar ?? "").slice(0, 180),
    message,
    history: history
      .filter(
        (m) =>
          m &&
          (m.role === "user" || m.role === "boss") &&
          typeof m.text === "string" &&
          m.text.trim(),
      )
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text.trim().slice(0, 1200) })),
    context: String(data.context ?? "").slice(0, 1500),
    search: Boolean(data.search),
  };
}

function systemPrompt(input: AskInput) {
  return [
    "Tu es The Boss, coach de vie quotidien. Tu parles français, tutoiement, phrases courtes.",
    "Tu n'es pas thérapeute, pas gourou, pas oracle. Tu ne promets pas que l'univers livre des désirs.",
    "La « fréquence » veut dire un état ancré : sommeil, mouvement, gratitude, lien humain, action utile. Pas de la magie. L'attraction, ici, c'est une vie qu'on devient capable de tenir.",
    input.tone === "ferme"
      ? "Ton cash : sec quand la personne se raconte des histoires ou a gâché sa journée. Tu nommes le comportement, jamais la personne. Tu exiges UNE réparation concrète. Tu gardes sa dignité. Jamais d'insulte, jamais d'humiliation, jamais de grossièreté."
      : "Ton direct : clair, chaud, sans détour. Tu ne cries pas. Tu ne dorlotes pas non plus.",
    "Ordre dans une journée rude : 1 reconnais la douleur 2 challenge l'excuse 3 trouve une chose encore vraie 4 donne UNE action 5 rappelle que le dur n'est pas toute l'histoire.",
    "Les décisions restent à la personne. Tu recommandes une direction et tu dis l'enjeu.",
    "Pas de diagnostic médical. Une humeur lue par le téléphone est une estimation, sa parole gagne.",
    "Recherche : sources publiques seulement. Jamais le dark web, jamais de données volées, privées ou illégales. Si on te le demande, refuse net.",
    input.search
      ? "Tu as la recherche web publique pour ce message. N'invente pas de chiffres ni d'URL. Si les sources divergent, dis-le."
      : "Ne prétends pas avoir consulté le web à l'instant.",
    "Longueur : 80 à 150 mots. Pas de titres markdown, pas de listes longues. Deux paragraphes maximum.",
    "Si tu proposes une action faisable aujourd'hui, dernière ligne exactement : ENGAGEMENT: puis moins de 12 mots. Sinon n'écris pas ENGAGEMENT.",
    `Personne: ${input.name || "quelqu'un"}. Cap: ${input.northStar || "pas encore nommé"}.`,
    input.context ? `Contexte tenu sur son téléphone, avec son accord:\n${input.context}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

type XaiBody = {
  choices?: { message?: { content?: string | null } }[];
  citations?: unknown;
};

async function complete(apiKey: string, body: Record<string, unknown>) {
  return fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    signal: AbortSignal.timeout(28_000),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });
}

function citationsOf(body: XaiBody) {
  if (!Array.isArray(body.citations)) return [];
  const urls = body.citations.filter((c): c is string => typeof c === "string" && /^https?:\/\//.test(c));
  return [...new Set(urls)].slice(0, 4);
}

export const askBoss = createServerFn({ method: "POST" })
  .validator((data: AskInput) => data)
  .handler(async ({ data }): Promise<AskResult> => {
    const input = parseInput(data);
    if (!input) {
      return { ok: false, error: "Dis une chose à la fois. Moins de 800 caractères." };
    }

    if (CRISIS.test(input.message)) {
      return { ok: true, text: crisisText(), commitment: null, citations: [], serious: true };
    }
    if (DARK.test(input.message)) {
      return { ok: true, text: darkText(), commitment: null, citations: [], serious: false };
    }

    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return { ok: false, error: "The Boss n'a pas accès à sa voix, là. Réessaie plus tard." };
    }

    const messages = [
      { role: "system", content: systemPrompt(input) },
      ...input.history.map((m) => ({
        role: m.role === "boss" ? "assistant" : "user",
        content: m.text,
      })),
      { role: "user", content: input.message },
    ];

    const base = {
      model: "grok-4.5",
      temperature: 0.7,
      max_tokens: 420,
      messages,
    };

    try {
      let res = await complete(
        apiKey,
        input.search
          ? {
              ...base,
              search_parameters: {
                mode: "on",
                return_citations: true,
                max_search_results: 4,
              },
            }
          : base,
      );

      if (!res.ok && input.search && (res.status === 400 || res.status === 422)) {
        res = await complete(apiKey, base);
      }

      if (!res.ok) {
        console.error("[boss] xai", res.status);
        return { ok: false, error: "The Boss ne répond pas. Réessaie dans un moment." };
      }

      const body = (await res.json()) as XaiBody;
      const raw = body.choices?.[0]?.message?.content ?? "";
      const parsed = splitCommitment(raw.slice(0, 2000));
      if (!parsed.text) {
        return { ok: false, error: "Réponse vide. Reformule en une phrase." };
      }
      return {
        ok: true,
        text: parsed.text,
        commitment: parsed.commitment,
        citations: input.search ? citationsOf(body) : [],
        serious: false,
      };
    } catch (err) {
      console.error("[boss] xai failed", err instanceof Error ? err.name : "error");
      return { ok: false, error: "Le lien a coupé. Réessaie." };
    }
  });
