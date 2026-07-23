import { createClient } from "@supabase/supabase-js";
import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

export default defineTool({
  name: "list_reviews",
  title: "List client reviews",
  description:
    "List client reviews. Owner sees all (including pending); public callers see only approved reviews (RLS).",
  inputSchema: {
    limit: z.number().int().min(1).max(100).optional(),
    status: z.enum(["approved", "pending", "all"]).optional().describe("Filter by moderation status."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ limit, status }, ctx) => {
    if (!ctx.isAuthenticated()) return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    const supabase = createClient<Database>(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
      global: { headers: { Authorization: `Bearer ${ctx.getToken()}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    let q = supabase.from("reviews").select("*").order("created_at", { ascending: false }).limit(limit ?? 50);
    if (status === "approved") q = q.eq("is_approved", true);
    else if (status === "pending") q = q.eq("is_approved", false);
    const { data, error } = await q;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: { reviews: data } };
  },
});
