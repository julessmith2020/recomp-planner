import { supabase } from './supabaseClient';

/** Utilities */
const dayKey = (who, day) => `plan_${who}_${day}`;
const ls = {
  get(k, def) { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } },
  set(k, v)  { localStorage.setItem(k, JSON.stringify(v)); },
};

/** Current user id (for RLS) */
async function currentUserId() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data?.user?.id || null;
}

/** -------- InBody -------- */
export async function listScans(who) {
  if (supabase) {
    const { data, error } = await supabase
      .from('inbody_scans')
      .select('*').eq('who', who)
      .order('scanned_at', { ascending: false });
    if (error) throw error;
    return data || [];
  }
  return ls.get(`scans_${who}`, []);
}

export async function upsertScan({ id, who, scanned_at, weight_kg, bodyfat_pct, skeletal_muscle_kg, notes }) {
  if (supabase) {
    const user_id = await currentUserId();
    if (!user_id) throw new Error('Not signed in');
    const { data, error } = await supabase.from('inbody_scans')
      .upsert({ id, user_id, who, scanned_at, weight_kg, bodyfat_pct, skeletal_muscle_kg, notes })
      .select();
    if (error) throw error;
    return data?.[0];
  }
  const all = await listScans(who);
  const row = { id: id || crypto.randomUUID(), who, scanned_at, weight_kg, bodyfat_pct, skeletal_muscle_kg, notes };
  const i = all.findIndex(s => s.id === row.id);
  if (i >= 0) all[i] = row; else all.unshift(row);
  ls.set(`scans_${who}`, all);
  return row;
}

/** -------- Recipes -------- */
export async function listRecipes(who) {
  if (supabase) {
    const { data, error } = await supabase
      .from('recipes')
      .select('*').eq('who', who)
      .order('inserted_at', { ascending: false });
    if (error) throw error;
    return data || [];
  }
  return ls.get(`recipes_${who}`, []);
}

export async function upsertRecipe({ id, who, title, servings, items }) {
  if (supabase) {
    const user_id = await currentUserId();
    if (!user_id) throw new Error('Not signed in');
    const { data, error } = await supabase.from('recipes')
      .upsert({ id, user_id, who, title, servings, items })
      .select();
    if (error) throw error;
    return data?.[0];
  }
  const all = await listRecipes(who);
  const row = { id: id || crypto.randomUUID(), who, title, servings, items };
  const i = all.findIndex(r => r.id === row.id);
  if (i >= 0) all[i] = row; else all.unshift(row);
  ls.set(`recipes_${who}`, all);
  return row;
}

/** -------- Meal Plans -------- */
export async function getMealPlan(who, day) {
  if (supabase) {
    const { data, error } = await supabase
      .from('meal_plans')
      .select('*').eq('who', who).eq('day', day).maybeSingle();
    if (error && error.code !== 'PGRST116') throw error;
    return data || { who, day, entries: [] };
  }
  return ls.get(dayKey(who, day), { who, day, entries: [] });
}

export async function upsertMealPlan({ who, day, entries }) {
  if (supabase) {
    const user_id = await currentUserId();
    if (!user_id) throw new Error('Not signed in');
    const { data, error } = await supabase.from('meal_plans')
      .upsert({ user_id, who, day, entries })
      .select();
    if (error) throw error;
    return data?.[0];
  }
  const plan = { who, day, entries };
  ls.set(dayKey(who, day), plan);
  return plan;
}

export async function listMealPlans(who, startDay, endDay) {
  if (supabase) {
    const { data, error } = await supabase
      .from('meal_plans')
      .select('*')
      .eq('who', who)
      .gte('day', startDay)
      .lte('day', endDay)
      .order('day', { ascending: true });
    if (error) throw error;
    return data || [];
  }
  // local fallback — iterate range
  const days = [];
  const s = new Date(startDay), e = new Date(endDay);
  for (let d = new Date(s); d <= e; d.setDate(d.getDate()+1)) {
    days.push(d.toISOString().slice(0,10));
  }
  const out = [];
  for (const day of days) {
    const p = await getMealPlan(who, day);
    if (p.entries?.length) out.push(p);
  }
  return out;
}
