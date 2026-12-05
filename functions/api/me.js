// GET /api/me  → مين أنا وشو خطتي (الألعاب بتسأل هون)
import { json, getUser, planOf } from '../_lib.js';

export async function onRequestGet({ request, env }) {
  const u = await getUser(env, request);
  if (!u) return json({ loggedIn: false, plan: 'free' });
  return json({
    loggedIn: true,
    email: u.email,
    uid: u.id,
    hasPortal: !!u.paddle_customer,
    ...planOf(u),
  });
}
