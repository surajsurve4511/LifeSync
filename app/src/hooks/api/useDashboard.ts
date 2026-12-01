import { useQuery } from '@tanstack/react-query';
import { selectAll } from '@/lib/db';

const KEY = 'dashboard';

export interface MorningBrief { greeting: string; priorities: string[]; pendingTasks: number; todaysEvents: number; goals: any[]; }
export interface LifeBalance { pillar: string; score: number; }
export interface DashboardAlert { id: string; type: string; message: string; severity: string; }

export function useMorningBrief() {
    return useQuery({ queryKey: [KEY, 'brief'], queryFn: async (): Promise<MorningBrief> => {
        const tasks = await selectAll('household_tasks').catch(() => []);
        const events = await selectAll('shared_calendar').catch(() => []);
        const goals = await selectAll('financial_goals').catch(() => []);
        
        const today = new Date().toISOString().split('T')[0];
        const pendingTasks = tasks.filter((t: any) => !t.completed).length;
        const todaysEvents = events.filter((e: any) => e.date === today).length;
        
        return {
            greeting: 'Ready to sync your life?',
            priorities: ['Review daily tasks', 'Check financial health'],
            pendingTasks,
            todaysEvents,
            goals: goals.slice(0, 3)
        };
    } });
}

export function useLifeBalance() {
    return useQuery({ queryKey: [KEY, 'balance'], queryFn: async (): Promise<LifeBalance[]> => {
        const tasks = await selectAll('household_tasks').catch(() => []);
        const goals = await selectAll('financial_goals').catch(() => []);
        const healthScores = await selectAll('relationship_health_scores').catch(() => []);
        
        const taskScore = tasks.length > 0 ? Math.round((tasks.filter((t: any) => t.completed).length / tasks.length) * 100) : 50;
        const goalScore = goals.length > 0 ? Math.round((goals.filter((g: any) => g.current_amount >= g.target_amount).length / goals.length) * 100) : 50;
        const relScore = healthScores.length > 0 ? healthScores[0].overall_score || 50 : 50;

        return [
            { pillar: 'Relationship', score: relScore },
            { pillar: 'Household', score: taskScore },
            { pillar: 'Finances', score: goalScore },
            { pillar: 'Health', score: 50 },
            { pillar: 'Career', score: 50 },
            { pillar: 'Social', score: 50 },
            { pillar: 'Family', score: 50 },
            { pillar: 'Future', score: 50 },
        ];
    } });
}

export function useDashboardPriorities() {
    return useQuery({ queryKey: [KEY, 'priorities'], queryFn: async () => {
        const tasks = await selectAll('household_tasks').catch(() => []);
        return tasks.filter((t: any) => !t.completed).slice(0, 5);
    } });
}

export function useDashboardAlerts() {
    return useQuery({ queryKey: [KEY, 'alerts'], queryFn: async () => {
        const alerts: DashboardAlert[] = [];
        const accounts = await selectAll('financial_accounts').catch(() => []);
        const debts = await selectAll('debts').catch(() => []);
        
        const liquid = accounts.filter((a: any) => ['Checking', 'Savings'].includes(a.type)).reduce((acc, a) => acc + Number(a.balance), 0);
        if (liquid < 1000) {
            alerts.push({ id: '1', type: 'urgent', message: 'Low liquid reserves detected.', severity: 'high' });
        }
        
        return alerts;
    } });
}

export function useUpcomingMilestones() {
    return useQuery({ queryKey: [KEY, 'milestones'], queryFn: async () => {
        const milestones = await selectAll('relationship_milestones').catch(() => []);
        return milestones.slice(0, 5);
    } });
}
