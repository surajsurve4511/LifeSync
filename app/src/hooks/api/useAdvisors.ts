import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth";

export interface Advisor {
  id: string;
  couple_id: string;
  name: string;
  role: string;
  email: string | null;
  phone: string | null;
  granted_pillars: string[];
  created_at: string;
  updated_at: string;
}

export function useAdvisors() {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const coupleId = user?.coupleId;

  const queryKey = ["advisors", coupleId];

  const fetchAdvisors = async (): Promise<Advisor[]> => {
    if (!coupleId) return [];
    const { data, error } = await supabase
      .from("couple_advisors")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data || [];
  };

  const addAdvisor = async (advisor: Omit<Advisor, "id" | "couple_id" | "created_at" | "updated_at">) => {
    if (!coupleId) throw new Error("No couple ID");
    const { data, error } = await supabase
      .from("couple_advisors")
      .insert({ ...advisor, couple_id: coupleId })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  };

  const updateAdvisor = async (params: { id: string; updates: Partial<Advisor> }) => {
    if (!coupleId) throw new Error("No couple ID");
    const { data, error } = await supabase
      .from("couple_advisors")
      .update(params.updates)
      .eq("id", params.id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  };

  const deleteAdvisor = async (id: string) => {
    if (!coupleId) throw new Error("No couple ID");
    const { error } = await supabase.from("couple_advisors").delete().eq("id", id);
    if (error) throw new Error(error.message);
  };

  const advisorsQuery = useQuery({
    queryKey,
    queryFn: fetchAdvisors,
    enabled: !!coupleId,
  });

  const addMutation = useMutation({
    mutationFn: addAdvisor,
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });

  const updateMutation = useMutation({
    mutationFn: updateAdvisor,
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAdvisor,
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });

  return {
    advisors: advisorsQuery.data || [],
    isLoading: advisorsQuery.isLoading,
    error: advisorsQuery.error,
    addAdvisor: addMutation.mutateAsync,
    updateAdvisor: updateMutation.mutateAsync,
    deleteAdvisor: deleteMutation.mutateAsync,
    isAdding: addMutation.isPending,
  };
}
