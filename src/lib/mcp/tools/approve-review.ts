import { createClient } from "@supabase/supabase-js";
import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

export default defineTool({
  name: "approve_review",
  title: "Approve or unapprove a review",
  description:
    "Owner-only. Set is_approved on a review by id. Non-owner callers are blocked by RLS.",
  inputSchema: {
    id: z.string().uuid().describe("Review id."),
    approved: z.boolean().describe("True to publish the review, false to unpublish."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true },
  handler: async ({ id, approved }, ctx) => {
    if (!ctx.isAuthenticated()) return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    const supabase = createClient<Database>(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
      global: { headers: { Authorization: `Bearer ${ctx.getToken()}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await supabase.from("reviews").update({ is_approved: approved }).eq("id", id).select().maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    if (!data) return { content: [{ type: "text", text: "Not found or not permitted" }], isError: true };
    return { content: [{ type: "text", text: `Review ${id} → is_approved=${approved}` }], structuredContent: { review: data } };
  },
});
