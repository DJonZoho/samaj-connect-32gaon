// ============================================================================
// SAMAJ CONNECT — SHREE GOUD EK PARIWAR
// LIVE SUPABASE BACKEND BRIDGE (Connects HTML/JS UI to Live PostgreSQL)
// ============================================================================

const SUPABASE_URL = 'https://lwfywfyopndtucinmdif.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Jvjlg8twGMGStHtoPLQ_XQ_JaoJW14a';

let supabaseClient = null;
if (window.supabase && SUPABASE_PUBLISHABLE_KEY) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  console.log('✅ Samaj Connect connected to Live Supabase Database');
} else {
  console.warn('⚠️ Samaj Connect running in Demo Mode.');
}

const SamajAuthService = {
  async fetchAll32Villages() {
    if (!supabaseClient) return null;
    const { data, error } = await supabaseClient.from('villages').select('*').order('village_no', { ascending: true });
    if (error) throw error;
    return data;
  },
  async submitMemberRegistration(profilePayload) {
    if (!supabaseClient) return null;
    const { data, error } = await supabaseClient.from('profiles').insert([profilePayload]).select().single();
    if (error) throw error;
    return data;
  }
};

const SamajFinanceService = {
  async getLiveAuditSummaries() {
    if (!supabaseClient) return null;
    const { data, error } = await supabaseClient.from('initiative_audit_summary').select('*');
    if (error) throw error;
    return data;
  },
  async submitContribution(contributionPayload) {
    if (!supabaseClient) return null;
    const { data, error } = await supabaseClient.from('financial_contributions').insert([{ ...contributionPayload, status: 'PENDING_VERIFICATION' }]).select().single();
    if (error) throw error;
    return data;
  }
};

const SamajGovernanceService = {
  async triggerEmergencySOS(memberId, villagePrefix, category, lat, lng) {
    if (!supabaseClient) return null;
    const { data, error } = await supabaseClient.from('sos_emergency_alerts').insert([{
      member_id: memberId, village_prefix: villagePrefix, category: category, latitude: lat, longitude: lng, status: 'ACTIVE'
    }]).select().single();
    if (error) throw error;
    return data;
  }
};

window.SamajBackend = {
  auth: SamajAuthService,
  finance: SamajFinanceService,
  governance: SamajGovernanceService
};