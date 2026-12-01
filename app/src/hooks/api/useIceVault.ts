import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth";

export interface EmergencyDocument {
  id: string;
  couple_id: string;
  title: string;
  category: string;
  file_path: string;
  file_type: string | null;
  uploaded_by: string | null;
  created_at: string;
}

export interface InsurancePolicy {
  id: string;
  couple_id: string;
  policy_number: string | null;
  provider: string;
  type: string;
  coverage_amount: number | null;
  premium_amount: number | null;
  premium_frequency: string | null;
  start_date: string | null;
  end_date: string | null;
  notes: string | null;
}

export function useIceVault() {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const coupleId = user?.coupleId;

  const docsQueryKey = ["ice_docs", coupleId];
  const insuranceQueryKey = ["insurance_policies", coupleId];

  // ==========================================
  // EMERGENCY DOCUMENTS (STORAGE & DB)
  // ==========================================

  const fetchDocs = async (): Promise<EmergencyDocument[]> => {
    if (!coupleId) return [];
    const { data, error } = await supabase
      .from("emergency_vault_documents")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data || [];
  };

  const uploadDoc = async ({ file, title, category }: { file: File; title: string; category: string }) => {
    if (!coupleId || !user?.id) throw new Error("Missing required info");

    const fileExt = file.name.split('.').pop();
    const filePath = `${coupleId}/${category.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_${Math.random()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("ice_vault")
      .upload(filePath, file);

    if (uploadError) throw new Error(uploadError.message);

    const { data, error: dbError } = await supabase
      .from("emergency_vault_documents")
      .insert({
        couple_id: coupleId,
        title,
        category,
        file_path: filePath,
        file_type: file.type,
        uploaded_by: user.id,
      })
      .select()
      .single();

    if (dbError) throw new Error(dbError.message);
    return data;
  };

  const deleteDoc = async (doc: EmergencyDocument) => {
    if (!coupleId) throw new Error("No couple ID");

    const { error: storageError } = await supabase.storage
      .from("ice_vault")
      .remove([doc.file_path]);

    if (storageError) throw new Error(storageError.message);

    const { error: dbError } = await supabase
      .from("emergency_vault_documents")
      .delete()
      .eq("id", doc.id);

    if (dbError) throw new Error(dbError.message);
  };

  const downloadDocUrl = async (filePath: string) => {
    const { data, error } = await supabase.storage
      .from("ice_vault")
      .createSignedUrl(filePath, 3600); 

    if (error) throw new Error(error.message);
    return data.signedUrl;
  };

  // ==========================================
  // INSURANCE POLICIES
  // ==========================================

  const fetchInsurance = async (): Promise<InsurancePolicy[]> => {
    if (!coupleId) return [];
    const { data, error } = await supabase
      .from("insurance_policies")
      .select("*")
      .order("provider", { ascending: true });

    if (error) throw new Error(error.message);
    return data || [];
  };

  const addInsurance = async (policy: Omit<InsurancePolicy, "id" | "couple_id">) => {
    if (!coupleId) throw new Error("Missing couple ID");
    const { data, error } = await supabase
      .from("insurance_policies")
      .insert({ ...policy, couple_id: coupleId })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  };

  const deleteInsurance = async (id: string) => {
    const { error } = await supabase.from("insurance_policies").delete().eq("id", id);
    if (error) throw new Error(error.message);
  };

  // ==========================================
  // MUTATIONS & QUERIES
  // ==========================================

  const docsQuery = useQuery({
    queryKey: docsQueryKey,
    queryFn: fetchDocs,
    enabled: !!coupleId,
  });

  const insuranceQuery = useQuery({
    queryKey: insuranceQueryKey,
    queryFn: fetchInsurance,
    enabled: !!coupleId,
  });

  const uploadMutation = useMutation({
    mutationFn: uploadDoc,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: docsQueryKey }),
  });

  const deleteDocMutation = useMutation({
    mutationFn: deleteDoc,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: docsQueryKey }),
  });

  const addInsuranceMutation = useMutation({
    mutationFn: addInsurance,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: insuranceQueryKey }),
  });

  const deleteInsuranceMutation = useMutation({
    mutationFn: deleteInsurance,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: insuranceQueryKey }),
  });

  return {
    documents: docsQuery.data || [],
    isLoadingDocs: docsQuery.isLoading,
    uploadDocument: uploadMutation.mutateAsync,
    deleteDocument: deleteDocMutation.mutateAsync,
    getDownloadUrl: downloadDocUrl,
    isUploadingDoc: uploadMutation.isPending,

    insurancePolicies: insuranceQuery.data || [],
    isLoadingInsurance: insuranceQuery.isLoading,
    addInsurancePolicy: addInsuranceMutation.mutateAsync,
    deleteInsurancePolicy: deleteInsuranceMutation.mutateAsync,
  };
}
