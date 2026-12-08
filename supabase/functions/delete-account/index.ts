/**
 * Supabase Edge Function: delete-account
 *
 * Permanently deletes the signed-in user (required by Apple and Google for
 * apps with accounts). Called from the app by `useAuth().deleteAccount()`.
 *
 * Deploy:  npx supabase functions deploy delete-account --project-ref <your-project-ref>
 *
 * How it works:
 *  1. Reads the user's access token from the Authorization header.
 *  2. Verifies it with Supabase to find out WHO is asking (a user can only delete themselves).
 *  3. Deletes that user with the service-role key (never exposed to the app).
 *
 * Rows in your own tables are removed automatically if they reference
 * auth.users(id) with ON DELETE CASCADE, e.g.:
 *   user_id uuid not null references auth.users(id) on delete cascade
 * Files in Supabase Storage are NOT removed automatically: add cleanup below.
 *
 * SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically by
 * Supabase in every edge function. Do not hard-code them.
 */
import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  try {
    return await handle(req);
  } catch (e) {
    console.error('delete-account crashed', e);
    return json({ error: 'Could not delete account' }, 500);
  }
});

async function handle(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const token = req.headers.get('Authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return json({ error: 'Not signed in' }, 401);

  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );

  // 1. Who is calling? (verifies the token with Supabase Auth)
  const { data: userData, error: userError } = await admin.auth.getUser(token);
  if (userError || !userData.user) return json({ error: 'Invalid session' }, 401);
  const userId = userData.user.id;

  // 2. Optional app-specific cleanup goes here, e.g. Storage files:
  //    const { data: files } = await admin.storage.from('avatars').list(userId);
  //    if (files?.length) await admin.storage.from('avatars').remove(files.map((f) => `${userId}/${f.name}`));

  // 3. Delete the user. Rows with ON DELETE CASCADE are removed with it.
  const { error: deleteError } = await admin.auth.admin.deleteUser(userId);
  if (deleteError) {
    console.error('delete-account failed', userId, deleteError);
    return json({ error: 'Could not delete account' }, 500);
  }

  return json({ success: true });
}
