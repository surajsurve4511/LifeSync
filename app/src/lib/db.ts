/**
 * Supabase Direct DB — official supabase-js client.
 * Auto-converts between camelCase (frontend) ⟷ snake_case (database).
 */
import { supabase } from '@/lib/supabase';

// ── Case conversion utilities ──

function snakeToCamel(s: string): string {
    return s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
}

function camelToSnake(s: string): string {
    return s.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
}

/** Convert all keys in an object from snake_case to camelCase */
function toCamel(obj: any): any {
    if (Array.isArray(obj)) return obj.map(toCamel);
    if (obj !== null && typeof obj === 'object' && !(obj instanceof Date)) {
        return Object.fromEntries(
            Object.entries(obj).map(([k, v]) => [snakeToCamel(k), v])
        );
    }
    return obj;
}

/** Convert all keys in an object from camelCase to snake_case */
function toSnake(obj: Record<string, any>): Record<string, any> {
    return Object.fromEntries(
        Object.entries(obj).map(([k, v]) => [camelToSnake(k), v])
    );
}

// ── Auth helpers ──

function uuid(): string {
    return crypto.randomUUID();
}

export async function getCoupleId(): Promise<string> {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error('Not authenticated');
    const userId = session.user.id;

    const { data } = await supabase
        .from('couples')
        .select('id')
        .or(`partner1_id.eq.${userId},partner2_id.eq.${userId}`)
        .maybeSingle();

    if (data) return data.id;

    // Auto-create couple for new user
    const newId = uuid();
    const { data: created, error } = await supabase
        .from('couples')
        .insert({ id: newId, partner1_id: userId, created_at: new Date().toISOString() })
        .select('id')
        .single();
    if (error) throw error;
    return created!.id;
}

export async function getUserId(): Promise<string> {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error('Not authenticated');
    return session.user.id;
}

// ── Couple-scoped CRUD ──

export async function selectAll(table: string, orderBy?: string) {
    const coupleId = await getCoupleId();
    const { data, error } = await supabase
        .from(table)
        .select('*')
        .eq('couple_id', coupleId)
        .order(orderBy || 'created_at', { ascending: false });
    if (error) { console.error(`selectAll(${table}):`, error); return []; }
    return toCamel(data || []);
}

export async function selectSingle(table: string) {
    const coupleId = await getCoupleId();
    const { data, error } = await supabase
        .from(table)
        .select('*')
        .eq('couple_id', coupleId)
        .maybeSingle();
    if (error) { console.error(`selectSingle(${table}):`, error); return null; }
    return data ? toCamel(data) : null;
}

export async function insertRow(table: string, row: Record<string, any>) {
    const coupleId = await getCoupleId();
    const now = new Date().toISOString();
    const snakeRow = toSnake(row);
    const { data, error } = await supabase
        .from(table)
        .insert({
            id: uuid(),
            created_at: now,
            ...snakeRow,
            couple_id: coupleId,
        })
        .select()
        .single();
    if (error) { console.error(`insertRow(${table}):`, error); throw error; }
    return toCamel(data);
}

export async function updateRow(table: string, id: string, row: Record<string, any>) {
    const snakeRow = toSnake(row);
    // If the table schema has updated_at, the frontend can pass it, or we rely on DB triggers
    // We shouldn't blindly inject it.
    const { data, error } = await supabase
        .from(table)
        .update(snakeRow)
        .eq('id', id)
        .select()
        .single();
    if (error) { console.error(`updateRow(${table}):`, error); throw error; }
    return toCamel(data);
}

export async function deleteRow(table: string, id: string) {
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) { console.error(`deleteRow(${table}):`, error); throw error; }
}

// ── User-scoped CRUD ──

export async function selectAllUser(table: string) {
    const userId = await getUserId();
    const { data, error } = await supabase
        .from(table)
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
    if (error) { console.error(`selectAllUser(${table}):`, error); return []; }
    return toCamel(data || []);
}

export async function selectSingleUser(table: string) {
    const userId = await getUserId();
    const { data, error } = await supabase
        .from(table)
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();
    if (error) { console.error(`selectSingleUser(${table}):`, error); return null; }
    return data ? toCamel(data) : null;
}

export async function insertRowUser(table: string, row: Record<string, any>) {
    const userId = await getUserId();
    const now = new Date().toISOString();
    const snakeRow = toSnake(row);
    const { data, error } = await supabase
        .from(table)
        .insert({
            id: uuid(),
            created_at: now,
            ...snakeRow,
            user_id: userId,
        })
        .select()
        .single();
    if (error) { console.error(`insertRowUser(${table}):`, error); throw error; }
    return toCamel(data);
}
