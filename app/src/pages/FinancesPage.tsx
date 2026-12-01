import { useState } from "react";
import { Wallet, TrendingUp, DollarSign, PiggyBank, Receipt, CreditCard, Activity, Vault, Plane, LineChart, Target, ShieldAlert, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { Badge } from "@/components/ui/badge";
import {
  useAccounts, useAddAccount,
  useTransactions, useAddTransaction,
  useBudgets, useAddBudget,
  useFinancialGoals, useAddGoal,
  useDebts, useAddDebt,
  useSubscriptions, useAddSubscription,
  useSlushFunds, useAddSlushFund
} from "@/hooks/api/useFinances";

export default function FinancesPage() {
  const [activeTab, setActiveTab] = useState("treasury");

  const [slush, setSlush] = useState({ person_name: "", monthly_allowance: 0 });
  const { data: accounts, isLoading: la } = useAccounts();
  const { data: slushFunds, isLoading: lsf } = useSlushFunds();
  const { data: debts } = useDebts();
  const addSlush = useAddSlushFund();

  const accountList = (accounts as any[]) || [];
  const slushList = (slushFunds as any[]) || [];

  const { data: transactions } = useTransactions();
  const { data: subscriptions } = useSubscriptions();
  const { data: budgets } = useBudgets();

  const transactionList = (transactions as any[]) || [];
  const subscriptionList = (subscriptions as any[]) || [];
  const budgetList = (budgets as any[]) || [];

  // Calculate Emergency Runway
  const totalLiquid = accountList.filter(a => ['Checking', 'Savings'].includes(a.type)).reduce((acc, a) => acc + Number(a.balance), 0);
  
  // Calculate dynamic monthly burn
  let monthlyBurn = 0;
  
  // 1. Add all active subscriptions
  const subCost = subscriptionList.filter(s => s.status === 'Active').reduce((acc, s) => acc + Number(s.cost || 0), 0);
  
  // 2. Average last 30 days of expenses (fallback to budgets if no transactions)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const recentExpenses = transactionList.filter(t => t.type === 'expense' && new Date(t.date) >= thirtyDaysAgo);
  const recentExpenseTotal = recentExpenses.reduce((acc, t) => acc + Number(t.amount || 0), 0);
  
  const totalBudget = budgetList.reduce((acc, b) => acc + Number(b.limit_amount || 0), 0);
  
  // Use actual expenses if they exist, otherwise fallback to budgeted amount
  const variableBurn = recentExpenseTotal > 0 ? recentExpenseTotal : totalBudget;
  
  monthlyBurn = subCost + variableBurn;
  
  // Fallback to a baseline if literally nothing is configured yet to avoid Infinity/NaN
  if (monthlyBurn <= 0) monthlyBurn = 4000; 
  
  const runwayMonths = (totalLiquid / monthlyBurn).toFixed(1);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Financial Ops</h1>
            <p className="text-sm text-muted-foreground">Master your wealth, solve financial anxiety.</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-4 h-auto overflow-hidden">
          <TabsTrigger value="treasury" className="py-3 text-xs sm:text-sm"><Vault className="w-4 h-4 mr-2 hidden sm:block" />The Treasury</TabsTrigger>
          <TabsTrigger value="runway" className="py-3 text-xs sm:text-sm"><ShieldAlert className="w-4 h-4 mr-2 hidden sm:block" />Runway</TabsTrigger>
          <TabsTrigger value="slush" className="py-3 text-xs sm:text-sm"><Sparkles className="w-4 h-4 mr-2 hidden sm:block" />Slush Funds</TabsTrigger>
          <TabsTrigger value="cashflow" className="py-3 text-xs sm:text-sm"><LineChart className="w-4 h-4 mr-2 hidden sm:block" />Cash Flow</TabsTrigger>
        </TabsList>

        {/* --- EMERGENCY RUNWAY --- */}
        <TabsContent value="runway" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative bg-slate-900 text-white">
            <div className="absolute top-0 right-0 p-3 opacity-10"><ShieldAlert className="w-64 h-64 text-white" /></div>
            <CardContent className="p-8 relative z-10 text-center">
              <h3 className="font-display font-semibold text-lg text-slate-300 mb-2">Emergency Survival Runway</h3>
              <p className="text-sm text-slate-400 mb-6 max-w-lg mx-auto">Based on your total liquid assets (${totalLiquid.toLocaleString()}) and an estimated monthly burn rate of ${monthlyBurn.toLocaleString()}.</p>
              
              <div className="text-7xl font-bold font-display text-emerald-400 mb-2">
                {runwayMonths} <span className="text-2xl text-emerald-600">Months</span>
              </div>
              <p className="text-sm font-medium text-emerald-500 bg-emerald-950/50 py-2 px-4 rounded-xl w-fit mx-auto border border-emerald-900">
                You can survive for {runwayMonths} months if all income stopped today.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- SLUSH FUNDS --- */}
        <TabsContent value="slush" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-pink-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Sparkles className="w-5 h-5 text-pink-500" />
              <h3 className="font-display font-semibold">"No-Questions-Asked" Funds</h3>
            </div>
            <CardContent className="p-4 relative z-10">
               <div className="flex flex-col sm:flex-row gap-2 mb-6 bg-muted/30 p-3 rounded-2xl border border-border/50">
                <input className="flex-[2] p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Partner Name" 
                  value={slush.person_name} onChange={e => setSlush(p=>({...p, person_name: e.target.value}))} />
                <input type="number" className="flex-1 p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Monthly Allowance ($)" 
                  value={slush.monthly_allowance} onChange={e => setSlush(p=>({...p, monthly_allowance: Number(e.target.value)}))} />
                <button className="px-6 py-2 rounded-xl bg-pink-600 text-white text-sm font-medium hover:bg-pink-700 transition" 
                  onClick={() => { if (slush.person_name.trim()) { addSlush.mutate(slush); setSlush({ person_name: "", monthly_allowance: 0 }); }}}>Create Fund</button>
              </div>

              {lsf ? <SkeletonLoader className="h-40" /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {slushList.length === 0 ? <p className="text-sm text-muted-foreground p-4 col-span-3 text-center">No slush funds created. Avoid financial friction by giving each partner a guilt-free allowance!</p> :
                    slushList.map(s => (
                      <div key={s.id} className="p-5 rounded-2xl bg-gradient-to-br from-pink-50 to-white dark:from-pink-950/20 dark:to-background border border-pink-100 dark:border-pink-900/50 shadow-sm flex flex-col">
                         <h4 className="font-semibold font-display text-lg">{s.person_name}'s Fund</h4>
                         <p className="text-xs text-muted-foreground mb-4">No questions asked.</p>
                         <div className="mt-auto">
                            <p className="text-3xl font-bold text-pink-600">${s.current_balance || 0}</p>
                            <p className="text-xs font-medium text-pink-500">Refills ${s.monthly_allowance}/mo</p>
                         </div>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="treasury" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-emerald-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Vault className="w-5 h-5 text-emerald-500" />
              <h3 className="font-display font-semibold">The Treasury (Accounts)</h3>
            </div>
            <CardContent className="p-4 relative z-10">
              {la ? <SkeletonLoader className="h-40" /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {accountList.map((a: any) => (
                    <div key={a.id} className="p-4 rounded-2xl bg-background border border-border/50 shadow-sm">
                      <div className="flex justify-between items-center mb-2">
                         <h4 className="font-semibold">{a.name}</h4>
                         <Badge variant="outline">{a.type}</Badge>
                      </div>
                      <p className="text-2xl font-bold font-display text-emerald-600">${a.balance}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="cashflow" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-teal-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <LineChart className="w-5 h-5 text-teal-500" />
              <h3 className="font-display font-semibold">Cash Flow (Transactions)</h3>
            </div>
            <CardContent className="p-4 relative z-10">
               <div className="space-y-2">
                 {transactionList.slice(0, 10).map((t: any) => (
                    <div key={t.id} className="p-3 rounded-xl bg-background border border-border/50 flex justify-between items-center text-sm">
                       <div>
                         <p className="font-medium">{t.description}</p>
                         <p className="text-xs text-muted-foreground">{new Date(t.date).toLocaleDateString()}</p>
                       </div>
                       <span className={`font-bold ${t.type === 'expense' ? 'text-rose-500' : 'text-emerald-500'}`}>
                         {t.type === 'expense' ? '-' : '+'}${t.amount}
                       </span>
                    </div>
                 ))}
               </div>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
