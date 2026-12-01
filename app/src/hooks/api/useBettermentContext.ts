import { useAdvisors } from "./useAdvisors";
import { useIceVault } from "./useIceVault";
import { useHealthProfiles, useMedications } from "./useHealthHub";

export function useBettermentContext() {
  const { advisors, isLoading: advisorsLoading } = useAdvisors();
  const { documents, insurancePolicies, isLoadingDocs, isLoadingInsurance } = useIceVault();
  const { data: healthProfilesData, isLoading: isProfilesLoading } = useHealthProfiles();
  const { data: medicationsData, isLoading: isMedsLoading } = useMedications();

  const healthProfiles = (healthProfilesData as any[]) || [];
  const medications = (medicationsData as any[]) || [];

  const isLoading = advisorsLoading || isLoadingDocs || isLoadingInsurance || isProfilesLoading || isMedsLoading;

  const generateContextString = () => {
    if (isLoading) return "Loading context...";

    let context = "User Profile:\n";
    context += "- Currently managing a shared couple life setup.\n\n";

    context += "Proactive Health Profile:\n";
    if (healthProfiles.length > 0) {
      healthProfiles.forEach(p => {
        context += `- Partner Profile:\n`;
        context += `  * Blood Type: ${p.blood_type || 'Unknown'}\n`;
        context += `  * Conditions: ${p.conditions?.length > 0 ? p.conditions.join(', ') : 'None logged'}\n`;
        context += `  * Allergies: ${p.allergies?.length > 0 ? p.allergies.join(', ') : 'None logged'}\n`;
      });
    } else {
      context += "- No health profiles logged.\n";
    }

    if (medications.length > 0) {
      context += "- Active Medications:\n";
      medications.forEach(m => {
        context += `  * ${m.name} (${m.dosage || 'No dosage'}) - ${m.frequency || 'No frequency'}\n`;
      });
    } else {
      context += "- No active medications logged.\n";
    }
    context += "\n";

    context += "Emergency (ICE) Vault Status:\n";
    if (insurancePolicies.length === 0) {
      context += "- No insurance policies logged.\n";
    } else {
      context += "- Logged Insurance Policies:\n";
      insurancePolicies.forEach(p => {
        context += `  * ${p.type} via ${p.provider}\n`;
      });
    }

    if (documents.length === 0) {
      context += "- No critical ICE documents uploaded.\n";
    } else {
      context += "- Uploaded Critical Documents:\n";
      documents.forEach(d => {
        context += `  * [${d.category}] ${d.title}\n`;
      });
    }
    context += "\n";

    context += "Professional Advisor Network:\n";
    if (advisors.length === 0) {
      context += "- No professional advisors added yet.\n";
    } else {
      advisors.forEach(a => {
        context += `- ${a.name} (${a.role}). Access granted to: ${a.granted_pillars.join(', ')}\n`;
      });
    }
    
    return context;
  };

  return {
    contextString: generateContextString(),
    isLoading
  };
}
