import { useState, useRef } from "react";
import { Shield, FileText, Upload, Plus, Trash2, Download } from "lucide-react";
import { useIceVault } from "@/hooks/api/useIceVault";
import { BettermentWidget } from "@/components/features/BettermentWidget";

export default function EmergencyVaultPage() {
  const {
    documents,
    isLoadingDocs,
    uploadDocument,
    deleteDocument,
    getDownloadUrl,
    isUploadingDoc,
    insurancePolicies,
    isLoadingInsurance,
    addInsurancePolicy,
    deleteInsurancePolicy,
  } = useIceVault();

  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Doc Upload State
  const [docTitle, setDocTitle] = useState("");
  const [docCategory, setDocCategory] = useState("Living Will");

  // Insurance State
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const [insProvider, setInsProvider] = useState("");
  const [insType, setInsType] = useState("Health");
  const [insPolicyNumber, setInsPolicyNumber] = useState("");

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !docTitle) return;

    try {
      await uploadDocument({ file, title: docTitle, category: docCategory });
      setDocTitle("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.error("Upload failed", error);
      alert("Failed to upload document");
    }
  };

  const handleDownload = async (filePath: string) => {
    try {
      const url = await getDownloadUrl(filePath);
      window.open(url, '_blank');
    } catch (error) {
      console.error("Download failed", error);
      alert("Failed to generate download link");
    }
  };

  const handleAddInsurance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!insProvider) return;
    try {
      await addInsurancePolicy({
        provider: insProvider,
        type: insType,
        policy_number: insPolicyNumber,
        coverage_amount: null,
        premium_amount: null,
        premium_frequency: null,
        start_date: null,
        end_date: null,
        notes: null
      });
      setShowInsuranceForm(false);
      setInsProvider("");
      setInsPolicyNumber("");
    } catch (error) {
      console.error("Failed to add insurance", error);
      alert("Failed to add insurance policy");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-red-900/20 p-6 rounded-2xl border border-red-500/30">
        <div>
          <h1 className="text-3xl font-bold text-red-400 flex items-center gap-3">
            <Shield className="h-8 w-8" />
            In Case of Emergency (ICE) Vault
          </h1>
          <p className="text-slate-300 mt-2">
            Securely aggregate critical life documents, living wills, and insurance policies for immediate access during a crisis.
          </p>
        </div>
      </div>

      {/* AI Preparedness Auditor */}
      <BettermentWidget />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Col: Insurance Policies */}
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Shield className="h-5 w-5 text-red-400" />
              Insurance Policies
            </h2>
            <button
              onClick={() => setShowInsuranceForm(!showInsuranceForm)}
              className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>

          {showInsuranceForm && (
            <form onSubmit={handleAddInsurance} className="bg-slate-900/50 p-4 rounded-xl border border-slate-700 space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Provider Name</label>
                <input 
                  type="text" 
                  value={insProvider}
                  onChange={(e) => setInsProvider(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  placeholder="e.g. BlueCross, StateFarm"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Type</label>
                  <select 
                    value={insType}
                    onChange={(e) => setInsType(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  >
                    <option>Health</option>
                    <option>Life</option>
                    <option>Home/Renters</option>
                    <option>Auto</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Policy Number</label>
                  <input 
                    type="text" 
                    value={insPolicyNumber}
                    onChange={(e) => setInsPolicyNumber(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                    placeholder="Optional"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowInsuranceForm(false)} className="px-3 py-1.5 text-sm text-slate-400 hover:text-white">Cancel</button>
                <button type="submit" className="px-3 py-1.5 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg">Save Policy</button>
              </div>
            </form>
          )}

          {isLoadingInsurance ? (
            <div className="animate-pulse flex space-x-4">
              <div className="flex-1 space-y-4 py-1">
                <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                <div className="h-4 bg-slate-700 rounded w-1/2"></div>
              </div>
            </div>
          ) : insurancePolicies.length === 0 ? (
            <div className="text-center py-8 text-slate-500 border-2 border-dashed border-slate-700 rounded-xl">
              No insurance policies logged yet.
            </div>
          ) : (
            <div className="space-y-3">
              {insurancePolicies.map(policy => (
                <div key={policy.id} className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700 rounded-xl group">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{policy.provider}</h3>
                      <span className="text-xs bg-slate-800 px-2 py-0.5 rounded-full text-red-400 border border-slate-700">{policy.type}</span>
                    </div>
                    {policy.policy_number && (
                      <p className="text-sm text-slate-400 mt-1 font-mono">Policy: {policy.policy_number}</p>
                    )}
                  </div>
                  <button 
                    onClick={() => deleteInsurancePolicy(policy.id)}
                    className="p-2 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete Policy"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Col: Vital Documents */}
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6 space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FileText className="h-5 w-5 text-red-400" />
            Vital Documents
          </h2>

          {/* Upload Form */}
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Document Title</label>
                <input 
                  type="text" 
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  placeholder="e.g. John's Passport"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Category</label>
                <select 
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                >
                  <option>Living Will / Proxy</option>
                  <option>Passport / ID</option>
                  <option>Property Deed / Title</option>
                  <option>Deep Storage Passwords</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            
            <div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
                disabled={!docTitle || isUploadingDoc}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={!docTitle || isUploadingDoc}
                className="w-full py-3 border-2 border-dashed border-slate-600 rounded-xl text-slate-400 hover:border-red-500 hover:text-red-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploadingDoc ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-500"></div>
                ) : (
                  <>
                    <Upload className="h-5 w-5" />
                    {docTitle ? 'Select File to Upload' : 'Enter a title first'}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Document List */}
          {isLoadingDocs ? (
            <div className="animate-pulse space-y-4 py-1">
               <div className="h-12 bg-slate-700 rounded-xl w-full"></div>
            </div>
          ) : documents.length === 0 ? (
            <div className="text-center py-8 text-slate-500 border-2 border-dashed border-slate-700 rounded-xl">
              No vital documents uploaded yet.
            </div>
          ) : (
            <div className="space-y-3">
              {documents.map(doc => (
                <div key={doc.id} className="flex items-center justify-between p-3 bg-slate-900/50 border border-slate-700 rounded-xl group">
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-800 p-2 rounded-lg">
                      <FileText className="h-5 w-5 text-red-400" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{doc.title}</p>
                      <p className="text-xs text-slate-400">{doc.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleDownload(doc.file_path)}
                      className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg"
                      title="Download"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => deleteDocument(doc)}
                      className="p-1.5 text-slate-400 hover:text-red-400 bg-slate-800 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
