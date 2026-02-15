/* eslint-disable no-undef */
import { createClient } from '@supabase/supabase-js';
import admin from 'firebase-admin';

// Initialize Firebase Admin (Server-side only)
if (!admin.apps.length) {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } else {
    console.error('FIREBASE_SERVICE_ACCOUNT environment variable is missing.');
  }
}

// Initialize Supabase Admin (Server-side only)
const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { idToken } = req.body;

  if (!idToken) {
    return res.status(400).json({ error: 'Missing idToken' });
  }

  try {
    // 1. Verify Firebase Token
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const { uid, email, name, picture } = decodedToken;

    // 2. Upsert User to Supabase
    const { data, error } = await supabaseAdmin
      .from('users')
      .upsert({
        id: uid,
        email: email,
        full_name: name || '',
        avatar_url: picture || '',
        updated_at: new Date().toISOString(),
      }, { onConflict: 'id' })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return res.status(200).json({ user: data });
  } catch (error) {
    console.error('Error syncing user:', error);
    return res.status(401).json({ error: 'Unauthorized', details: error.message });
  }
}
