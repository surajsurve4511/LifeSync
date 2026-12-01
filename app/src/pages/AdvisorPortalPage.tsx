import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAdvisors } from "@/hooks/api/useAdvisors";
import { useAdvisorDocs } from "@/hooks/api/useAdvisorDocs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, FileText, Upload, Trash2, Download, Shield, Mail, Phone, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

export default function AdvisorPortalPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const { advisors, isLoading: advisorsLoading } = useAdvisors();
  const advisor = advisors.find((a) => a.id === id);

  const { documents, isLoading: docsLoading, uploadDocument, deleteDocument, getDownloadUrl, isUploading } = useAdvisorDocs(id);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  if (advisorsLoading) return <div className="p-8 text-center">Loading...</div>;
  if (!advisor) return <div className="p-8 text-center text-destructive">Advisor not found</div>;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    try {
      await uploadDocument(selectedFile);
      setSelectedFile(null);
      // Reset input
      const fileInput = document.getElementById("file-upload") as HTMLInputElement;
      if (fileInput) fileInput.value = "";
      
      toast({ title: "Document Uploaded", description: "Successfully shared with your advisor." });
    } catch (error) {
      toast({ title: "Upload Failed", description: "There was an error uploading the document.", variant: "destructive" });
    }
  };

  const handleDownload = async (filePath: string, fileName: string) => {
    try {
      const url = await getDownloadUrl(filePath);
      // Create a temporary link to trigger download
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      toast({ title: "Download Failed", description: "Could not generate download link.", variant: "destructive" });
    }
  };

  return (
    <div className="container max-w-6xl py-8 space-y-8 animate-fade-in">
      <Button variant="ghost" onClick={() => navigate("/advisors")} className="gap-2 -ml-4 text-muted-foreground">
        <ArrowLeft className="w-4 h-4" /> Back to Network
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column: Profile Info */}
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">{advisor.name}</CardTitle>
              <CardDescription className="text-primary font-medium">{advisor.role}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {advisor.email && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4" /> <span>{advisor.email}</span>
                </div>
              )}
              {advisor.phone && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4" /> <span>{advisor.phone}</span>
                </div>
              )}
              
              <div className="pt-4 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-sm">Granted Access</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {advisor.granted_pillars.map((pillar) => (
                    <Badge key={pillar} variant="secondary" className="capitalize bg-primary/10">
                      {pillar}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Secure Document Vault */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" /> Secure Document Vault
                  </CardTitle>
                  <CardDescription>
                    Upload and manage files securely shared with {advisor.name}.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Upload Area */}
              <div className="p-4 border border-dashed border-border rounded-xl bg-muted/30">
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="file-upload">Select Document</Label>
                    <Input id="file-upload" type="file" onChange={handleFileChange} />
                  </div>
                  <Button 
                    onClick={handleUpload} 
                    disabled={!selectedFile || isUploading} 
                    className="gap-2 sm:mt-5"
                  >
                    <Upload className="w-4 h-4" /> 
                    {isUploading ? "Uploading..." : "Upload File"}
                  </Button>
                </div>
              </div>

              {/* Document List */}
              <div>
                <h3 className="text-sm font-semibold mb-4">Shared Documents</h3>
                {docsLoading ? (
                  <p className="text-sm text-muted-foreground">Loading documents...</p>
                ) : documents.length === 0 ? (
                  <div className="text-center py-8 bg-muted/20 rounded-xl border border-border/50">
                    <p className="text-sm text-muted-foreground">No documents uploaded yet.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <FileText className="w-5 h-5 text-primary" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{doc.file_name}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {format(new Date(doc.created_at), 'MMM d, yyyy')}</span>
                              {doc.file_size && <span>• {(doc.file_size / 1024 / 1024).toFixed(2)} MB</span>}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Button variant="ghost" size="icon" onClick={() => handleDownload(doc.file_path, doc.file_name)}>
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={async () => {
                            if(confirm("Are you sure you want to delete this document?")) {
                              await deleteDocument(doc);
                            }
                          }}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
