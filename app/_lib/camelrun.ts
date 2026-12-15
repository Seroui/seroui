import Anthropic from "@anthropic-ai/sdk";

export const CAMELRUN_BASE_URL = "https://run.camelai.com/anthropic";

const CAMELRUN_BETA = "managed-agents-2026-04-01";
const AGENT_MODEL = "azure/gpt-6-luna";
const TURN_TIMEOUT_MS = 120_000;

export type CamelRunTurn = {
  reply: string;
  stopReason: string;
};

export type CamelRunSmokeResult = {
  environmentId: string;
  agentId: string;
  sessionId: string;
  firstReply: string;
  followUpReply: string;
};

function getCamelRunApiKey(): string {
  const apiKey = process.env.CAMELRUN_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("CAMELRUN_API_KEY is not set. Add it to .env.local.");
  }
  return apiKey;
}

export function createCamelRunClient(): Anthropic {
  return new Anthropic({
    baseURL: CAMELRUN_BASE_URL,
    apiKey: getCamelRunApiKey(),
  });
}

export async function sendCamelRunTurn(
  client: Anthropic,
  sessionId: string,
  text: string,
): Promise<CamelRunTurn> {
  const stream = await client.beta.sessions.events.stream(sessionId, {
    betas: [CAMELRUN_BETA],
  });

  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    stream.controller.abort();
  }, TURN_TIMEOUT_MS);

  const replies: string[] = [];
  let stopReason: string | null = null;

  try {
    await client.beta.sessions.events.send(sessionId, {
      events: [
        {
          type: "user.message",
          content: [{ type: "text", text }],
        },
      ],
      betas: [CAMELRUN_BETA],
    });

    for await (const event of stream) {
      if (event.type === "session.error") {
        throw new Error(`camelRun session error: ${event.error.type}`);
      }

      if (event.type === "agent.message") {
        const reply = event.content
          .map((block) => (block.type === "text" ? block.text : ""))
          .join("")
          .trim();
        if (reply) replies.push(reply);
      }

      if (event.type === "session.status_idle") {
        stopReason = event.stop_reason.type;
        if (stopReason !== "end_turn") {
          throw new Error(`camelRun session stopped without finishing: ${stopReason}`);
        }
        break;
      }
    }
  } catch (error) {
    if (timedOut) {
      throw new Error("camelRun turn timed out before the session went idle.");
    }
    throw error;
  } finally {
    clearTimeout(timer);
    stream.controller.abort();
  }

  if (!stopReason) {
    throw new Error("camelRun stream ended before the session went idle.");
  }
  if (replies.length === 0) {
    throw new Error("camelRun session went idle without an agent.message.");
  }

  return { reply: replies.join("\n"), stopReason };
}

export async function runCamelRunSmoke(): Promise<CamelRunSmokeResult> {
  const client = createCamelRunClient();

  const environment = await client.beta.environments.create({
    name: "sero-ui-camelrun-check",
    config: { type: "cloud" },
    betas: [CAMELRUN_BETA],
  });

  const agent = await client.beta.agents.create({
    name: "Sero UI Docs Helper",
    model: AGENT_MODEL,
    tools: [{ type: "agent_toolset_20260401" }],
    betas: [CAMELRUN_BETA],
  });

  const session = await client.beta.sessions.create({
    agent: agent.id,
    environment_id: environment.id,
    betas: [CAMELRUN_BETA],
  });

  const first = await sendCamelRunTurn(
    client,
    session.id,
    "Remember the codeword saffron. Reply with OK.",
  );
  const followUp = await sendCamelRunTurn(
    client,
    session.id,
    "What was the codeword? Reply with only the codeword.",
  );

  return {
    environmentId: environment.id,
    agentId: agent.id,
    sessionId: session.id,
    firstReply: first.reply,
    followUpReply: followUp.reply,
  };
}