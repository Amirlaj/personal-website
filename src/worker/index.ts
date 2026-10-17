import handler from "vinext/server/app-router-entry";
import { handleAssistant, type AssistantEnv } from "./assistant";

type SiteEnv = NonNullable<Parameters<typeof handler.fetch>[1]> & AssistantEnv;

export default {
  fetch(request: Request, env?: SiteEnv, ctx?: Parameters<typeof handler.fetch>[2]) {
    if (new URL(request.url).pathname === "/api/assistant") return handleAssistant(request, env);
    return handler.fetch(request, env, ctx);
  },
};
