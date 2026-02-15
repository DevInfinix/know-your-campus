/* eslint-env node */
import { createClient } from '@supabase/supabase-js';
import admin from 'firebase-admin';

// Initialize Firebase Admin
if (!admin.apps.length) {
    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
        // Handle double-escaped newlines in private key if present
        let serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
        });
    }
}

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { idToken, fileBase64, fileName, contentType } = req.body;

  if (!idToken || !fileBase64 || !fileName) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // 1. Verify User
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const userId = decodedToken.uid;

    // Check if user is admin (optional, depending on requirements)
    // const { data: user } = await supabase.from('users').select('role').eq('id', userId).single();
    // if (user?.role !== 'admin') return res.status(403).json({ error: 'Unauthorized' });

    // 2. Upload to Supabase Storage
    const buffer = Buffer.from(fileBase64, 'base64');
    const filePath = `maps/${userId}/${Date.now()}_${fileName}`;
    
    const { data: storageData, error: storageError } = await supabase
      .storage
      .from('maps')
      .upload(filePath, buffer, {
        contentType: contentType || 'image/jpeg',
        upsert: false
      });

    if (storageError) throw storageError;

    // 3. Generate Public URL (ImageKit logic could go here, but strictly we store raw path or Supabase URL)
    // For now, let's store the storage path or the Supabase public URL.
    // If using ImageKit, we usually store the path and construct URL on client, 
    // OR store the absolute ImageKit URL if we want it hardcoded.
    // Let's store the relative path for flexibility.
    
    // 4. Insert into Maps table
    // Get image dimensions if possible? (Simpler to do on client)
    
    const { data: mapData, error: dbError } = await supabase
      .from('maps')
      .insert({
        name: fileName.split('.')[0], // Default name
        image_url: filePath, // Storing path relative to bucket, or we could store full URL
        created_by: userId,
        status: 'draft',
        college_id: null // To be updated later
      })
      .select()
      .single();

    if (dbError) throw dbError;

    return res.status(200).json({ map: mapData });

  } catch (error) {
    console.error('Upload error:', error);
    return res.status(500).json({ error: error.message });
  }
}
