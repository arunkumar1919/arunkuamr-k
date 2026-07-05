import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type EngineeringProject = Tables<"engineering_projects">;
export type GraphicProject = Tables<"graphic_projects">;
export type Review = Tables<"reviews">;
export type EducationItem = Tables<"education_items">;
export type Achievement = Tables<"achievements">;

export function useEducationItems(publishedOnly = true) {
  return useQuery({
    queryKey: ["education_items", publishedOnly],
    queryFn: async () => {
      let q = supabase.from("education_items").select("*").order("sort_order").order("created_at", { ascending: false });
      if (publishedOnly) q = q.eq("is_published", true);
      const { data, error } = await q;
      if (error) throw error;
      return data as EducationItem[];
    },
  });
}

export function useAchievements(publishedOnly = true) {
  return useQuery({
    queryKey: ["achievements", publishedOnly],
    queryFn: async () => {
      let q = supabase.from("achievements").select("*").order("sort_order").order("created_at", { ascending: false });
      if (publishedOnly) q = q.eq("is_published", true);
      const { data, error } = await q;
      if (error) throw error;
      return data as Achievement[];
    },
  });
}

export function useEngineeringProjects(publishedOnly = true) {
  return useQuery({
    queryKey: ["engineering_projects", publishedOnly],
    queryFn: async () => {
      let q = supabase
        .from("engineering_projects")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (publishedOnly) q = q.eq("is_published", true);
      const { data, error } = await q;
      if (error) throw error;
      return data as EngineeringProject[];
    },
  });
}

export function useGraphicProjects(publishedOnly = true) {
  return useQuery({
    queryKey: ["graphic_projects", publishedOnly],
    queryFn: async () => {
      let q = supabase
        .from("graphic_projects")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (publishedOnly) q = q.eq("is_published", true);
      const { data, error } = await q;
      if (error) throw error;
      return data as GraphicProject[];
    },
  });
}

export function useApprovedReviews() {
  return useQuery({
    queryKey: ["reviews", "approved"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .eq("is_approved", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Review[];
    },
  });
}

export function useAllReviews() {
  return useQuery({
    queryKey: ["reviews", "all"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Review[];
    },
  });
}

export function useContactMessages() {
  return useQuery({
    queryKey: ["contact_messages"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}
