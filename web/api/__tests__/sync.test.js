// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from 'vitest';
import handler from '../auth/sync'; // Fixed path
import admin from 'firebase-admin';

// Mock Firebase Admin
vi.mock('firebase-admin', () => {
  const verifyIdToken = vi.fn();
  return {
    default: {
      apps: [],
      initializeApp: vi.fn(),
      credential: {
        cert: vi.fn(),
      },
      auth: () => ({
        verifyIdToken,
      }),
    },
  };
});

// Mock Supabase Client
const upsertMock = vi.fn().mockReturnThis();
const selectMock = vi.fn().mockReturnThis();
const singleMock = vi.fn();

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    from: () => ({
      upsert: upsertMock,
      select: selectMock,
      single: singleMock,
    }),
  }),
}));

describe('Auth Sync API', () => {
  let req, res;

  beforeEach(() => {
    vi.clearAllMocks();
    req = { method: 'POST', body: {} };
    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };
  });

  it('returns 405 if method is not POST', async () => {
    req.method = 'GET';
    await handler(req, res);
    expect(res.status).toHaveBeenCalledWith(405);
  });

  it('returns 400 if idToken is missing', async () => {
    req.body = {};
    await handler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('returns 401 if token verification fails', async () => {
    req.body.idToken = 'bad-token';
    const verifyMock = admin.auth().verifyIdToken;
    verifyMock.mockRejectedValue(new Error('Invalid token'));

    await handler(req, res);
    expect(res.status).toHaveBeenCalledWith(401);
  });

  it('returns 200 and user data on success', async () => {
    req.body.idToken = 'valid-token';
    const mockUser = { uid: '123', email: 'test@example.com', name: 'Test User' };
    
    // Mock Firebase verification success
    admin.auth().verifyIdToken.mockResolvedValue(mockUser);

    // Mock Supabase upsert success
    singleMock.mockResolvedValue({ data: { id: '123', email: 'test@example.com' }, error: null });

    await handler(req, res);

    expect(admin.auth().verifyIdToken).toHaveBeenCalledWith('valid-token');
    expect(upsertMock).toHaveBeenCalledWith(
      expect.objectContaining({
        id: '123',
        email: 'test@example.com',
      }),
      { onConflict: 'id' }
    );
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ user: { id: '123', email: 'test@example.com' } });
  });
});
