import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listEngineeringProjects from "./tools/list-engineering-projects";
import listGraphicProjects from "./tools/list-graphic-projects";
import listContactMessages from "./tools/list-contact-messages";
import listReviews from "./tools/list-reviews";
import approveReview from "./tools/approve-review";

// Build the OAuth issuer from the Supabase project ref. VITE_SUPABASE_PROJECT_ID
// is inlined at build time; the fallback keeps the value well-formed during the
// throwaway manifest-extract eval.
const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "arunkumar-portfolio-mcp",
  title: "ARUNKUMAR K Portfolio",
  version: "0.1.0",
  instructions:
    "Tools for the ARUNKUMAR K portfolio: browse engineering & graphic design projects, read client reviews and contact messages, and moderate reviews. Access is scoped by the signed-in user via Supabase RLS.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listEngineeringProjects, listGraphicProjects, listContactMessages, listReviews, approveReview],
});
