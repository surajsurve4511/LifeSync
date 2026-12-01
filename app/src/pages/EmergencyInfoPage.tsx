import { useState } from "react";
import { Shield, Phone, Stethoscope } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useEmergencyInfo, useUpdateEmergencyInfo } from "@/hooks/api/useEmergency";

export default function EmergencyInfoPage() {
  const { data, isLoading } = useEmergencyInfo();
  const update = useUpdateEmergencyInfo();
  const info = (data as any) || {};
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<any>({});

  const startEdit = () => { setForm({ ...info }); setEditing(true); };
  const save = () => { update.mutate(form); setEditing(false); };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center"><Shield className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Emergency Info</h1><p className="text-sm text-muted-foreground">Critical information when it matters most</p></div>
      </div>
      <Card className="pillar-card"><CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="font-display text-lg">🚨 Emergency Contacts & Info</CardTitle>
        {!editing ? <button className="px-3 py-1.5 rounded-xl bg-primary text-primary-foreground text-sm" onClick={startEdit}>Edit</button> :
          <button className="px-3 py-1.5 rounded-xl bg-primary text-primary-foreground text-sm" onClick={save} disabled={update.isPending}>Save</button>}
      </CardHeader><CardContent>
        {isLoading ? <SkeletonLoader className="h-32" /> : editing ? (
          <div className="grid grid-cols-2 gap-4">
            {['primaryContact', 'primaryPhone', 'secondaryContact', 'secondaryPhone', 'bloodType', 'allergies', 'medications', 'conditions', 'insuranceProvider', 'insuranceNumber', 'doctorName', 'doctorPhone'].map(field => (
              <div key={field} className="space-y-1">
                <label className="text-xs text-muted-foreground capitalize">{field.replace(/([A-Z])/g, ' $1')}</label>
                <input className="w-full p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" value={form[field] || ''} onChange={e => setForm((p: any) => ({...p, [field]: e.target.value}))} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: <Phone className="w-4 h-4" />, label: "Primary Contact", value: `${info.primaryContact || 'Not set'} ${info.primaryPhone || ''}` },
              { icon: <Phone className="w-4 h-4" />, label: "Secondary Contact", value: `${info.secondaryContact || 'Not set'} ${info.secondaryPhone || ''}` },
              { icon: <Stethoscope className="w-4 h-4" />, label: "Blood Type", value: info.bloodType || 'Not set' },
              { icon: <Shield className="w-4 h-4" />, label: "Allergies", value: info.allergies || 'None' },
              { icon: <Stethoscope className="w-4 h-4" />, label: "Medications", value: info.medications || 'None' },
              { icon: <Shield className="w-4 h-4" />, label: "Insurance", value: `${info.insuranceProvider || 'Not set'} ${info.insuranceNumber || ''}` },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-muted/30">
                <div className="text-red-500 shrink-0 mt-0.5">{item.icon}</div>
                <div><p className="text-xs text-muted-foreground">{item.label}</p><p className="text-sm font-medium">{item.value}</p></div>
              </div>
            ))}
          </div>
        )}
      </CardContent></Card>
    </div>
  );
}
