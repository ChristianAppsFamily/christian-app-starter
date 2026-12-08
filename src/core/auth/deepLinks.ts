import { supabase } from './supabase';

/** Reads `key=value` pairs from both the query string and the #fragment of a URL. */
function getParams(url: string): Record<string, string> {
  const params: Record<string, string> = {};
  const parts = [url.split('?')[1]?.split('#')[0], url.split('#')[1]];
  for (const part of parts) {
    if (!part) continue;
    for (const pair of part.split('&')) {
      const [key, value = ''] = pair.split('=');
      if (key) params[decodeURIComponent(key)] = decodeURIComponent(value.replace(/\+/g, ' '));
    }
  }
  return params;
}

/**
 * Signs the user in from an email link (sign-up confirmation or password
 * reset). Returns true if the URL contained a Supabase session.
 */
export async function createSessionFromUrl(url: string): Promise<boolean> {
  if (!supabase) return false;
  const params = getParams(url);

  if (params.error_description) throw new Error(params.error_description);

  if (params.code) {
    const { error } = await supabase.auth.exchangeCodeForSession(params.code);
    if (error) throw error;
    return true;
  }

  if (params.access_token && params.refresh_token) {
    const { error } = await supabase.auth.setSession({
      access_token: params.access_token,
      refresh_token: params.refresh_token,
    });
    if (error) throw error;
    return true;
  }

  return false;
}
