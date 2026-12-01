import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth";

export interface AdvisorDocument {
  id: string;
  couple_id: string;
  advisor_id: string;
  file_name: string;
  file_path: string;
  file_type: string | null;
  file_size: number | null;
  uploaded_by: string | null;
  created_at: string;
}

export function useAdvisorDocs(advisorId: string | undefined) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const coupleId = user?.coupleId;

  const queryKey = ["advisor_docs", coupleId, advisorId];

  const fetchDocs = async (): Promise<AdvisorDocument[]> => {
    if (!coupleId || !advisorId) return [];
    const { data, error } = await supabase
      .from("advisor_documents")
      .select("*")
      .eq("advisor_id", advisorId)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data || [];
  };

  const uploadDoc = async (file: File) => {
    if (!coupleId || !advisorId || !user?.id) throw new Error("Missing required info");

    // 1. Upload to Supabase Storage
    const fileExt = file.name.split('.').pop();
    const filePath = `${coupleId}/${advisorId}/${Math.random()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("advisor_documents")
      .upload(filePath, file);

    if (uploadError) throw new Error(uploadError.message);

    // 2. Insert metadata into database
    const { data, error: dbError } = await supabase
      .from("advisor_documents")
      .insert({
        couple_id: coupleId,
        advisor_id: advisorId,
        file_name: file.name,
        file_path: filePath,
        file_type: file.type,
        file_size: file.size,
        uploaded_by: user.id,
      })
      .select()
      .single();

    if (dbError) throw new Error(dbError.message);
    return data;
  };

  const deleteDoc = async (doc: AdvisorDocument) => {
    if (!coupleId) throw new Error("No couple ID");

    // 1. Remove from Storage
    const { error: storageError } = await supabase.storage
      .from("advisor_documents")
      .remove([doc.file_path]);

    if (storageError) throw new Error(storageError.message);

    // 2. Remove metadata from Database
    const { error: dbError } = await supabase
      .from("advisor_documents")
      .delete()
      .eq("id", doc.id);

    if (dbError) throw new Error(dbError.message);
  };

  const downloadDocUrl = async (filePath: string) => {
    const { data, error } = await supabase.storage
      .from("advisor_documents")
      .createSignedUrl(filePath, 3600); // 1 hour expiry

    if (error) throw new Error(error.message);
    return data.signedUrl;
  };

  const docsQuery = useQuery({
    queryKey,
    queryFn: fetchDocs,
    enabled: !!coupleId && !!advisorId,
  });

  const uploadMutation = useMutation({
    mutationFn: uploadDoc,
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteDoc,
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });

  return {
    documents: docsQuery.data || [],
    isLoading: docsQuery.isLoading,
    error: docsQuery.error,
    uploadDocument: uploadMutation.mutateAsync,
    deleteDocument: deleteMutation.mutateAsync,
    getDownloadUrl: downloadDocUrl,
    isUploading: uploadMutation.isPending,
  };
}
