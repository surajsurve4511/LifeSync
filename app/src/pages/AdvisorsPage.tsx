import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdvisors } from "@/hooks/api/useAdvisors";
import { BettermentWidget } from "@/components/features/BettermentWidget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Briefcase, Mail, Phone, Plus, Shield, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const advisorSchema = z.object({
  name: z.string().min(2, "Name is required"),
  role: z.string().min(2, "Role/Profession is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  granted_pillars: z.array(z.string()).min(1, "Select at least one pillar"),
});

const PILLARS = [
  { id: "finances", label: "Finances & Assets" },
  { id: "health", label: "Health & Medical" },
  { id: "household", label: "Household & Property" },
  { id: "family", label: "Family & Dependents" },
  { id: "documents", label: "Legal & Documents" },
  { id: "vehicles", label: "Vehicles & Maintenance" },
  { id: "career", label: "Career & Goals" },
  { id: "relationship", label: "Relationship" },
];

export default function AdvisorsPage() {
  const { advisors, isLoading, addAdvisor, deleteAdvisor } = useAdvisors();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof advisorSchema>>({
    resolver: zodResolver(advisorSchema),
    defaultValues: {
      name: "",
      role: "",
      email: "",
      phone: "",
      granted_pillars: [],
    },
  });

  const onSubmit = async (values: z.infer<typeof advisorSchema>) => {
    try {
      await addAdvisor(values);
      setIsDialogOpen(false);
      form.reset();
      toast({
        title: "Advisor Added",
        description: `${values.name} has been added to your Professional Network.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add advisor.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading advisors...</div>;

  return (
    <div className="container max-w-6xl py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-4 md:items-end justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold">Professional Advisors</h1>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            Manage your network of trusted professionals (CAs, Doctors, Lawyers). 
            Grant them restricted access to specific pillars of your life for seamless collaboration.
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 shrink-0">
              <Plus className="w-4 h-4" /> Add Advisor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add Professional Advisor</DialogTitle>
              <DialogDescription>
                Invite a professional and configure their access permissions.
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Jane Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Profession / Role</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Chartered Accountant" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email (Optional)</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="jane@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 234 567 890" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="pt-4 border-t border-border mt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Shield className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-sm">Access Permissions (RBAC)</h3>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">
                    Select which pillars this advisor can view and interact with.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {PILLARS.map((pillar) => (
                      <FormField
                        key={pillar.id}
                        control={form.control}
                        name="granted_pillars"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={pillar.id}
                              className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-3 shadow-sm hover:bg-muted/50 transition-colors"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(pillar.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, pillar.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== pillar.id
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-medium text-xs cursor-pointer">
                                {pillar.label}
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                  </div>
                  {form.formState.errors.granted_pillars && (
                    <p className="text-sm font-medium text-destructive mt-2">
                      {form.formState.errors.granted_pillars.message}
                    </p>
                  )}
                </div>

                <div className="flex justify-end gap-3 pt-6">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? "Adding..." : "Add Advisor"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-8">
        <BettermentWidget />
      </div>

      {advisors.length === 0 ? (
        <Card className="bg-muted/50 border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">No Advisors Yet</h3>
            <p className="text-muted-foreground mt-1 max-w-sm">
              Build your professional network by adding your accountant, doctor, lawyer, or mechanic.
            </p>
            <Button variant="outline" className="mt-6" onClick={() => setIsDialogOpen(true)}>
              Add Your First Advisor
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {advisors.map((advisor) => (
            <Card key={advisor.id} className="group hover:shadow-md transition-all">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{advisor.name}</CardTitle>
                      <CardDescription className="font-medium text-primary/80">{advisor.role}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm text-muted-foreground">
                  {advisor.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5" />
                      <span>{advisor.email}</span>
                    </div>
                  )}
                  {advisor.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5" />
                      <span>{advisor.phone}</span>
                    </div>
                  )}
                </div>
                
                <div className="pt-3 border-t border-border/50">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Shield className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Access Rights</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {advisor.granted_pillars.map((pillar) => (
                      <Badge key={pillar} variant="secondary" className="text-[10px] capitalize bg-primary/5 hover:bg-primary/10 border-primary/10">
                        {pillar}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex justify-between items-center mt-2">
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="text-xs h-7 gap-1.5"
                    onClick={() => navigate(`/advisors/${advisor.id}`)}
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    Manage Portal
                  </Button>

                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive text-xs h-7"
                    onClick={async () => {
                      if(confirm("Are you sure you want to remove this advisor? They will lose all access.")) {
                        await deleteAdvisor(advisor.id);
                      }
                    }}
                  >
                    Remove Access
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
