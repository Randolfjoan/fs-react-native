import AsyncStorage from '@react-native-async-storage/async-storage';

import AuthStorage from '../authStorage';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
}));

describe('AuthStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('stores and retrieves an access token', async () => {
    const storage = new AuthStorage('test');
    AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify('secret-token'));

    await storage.setAccessToken('secret-token');
    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      'test:token',
      JSON.stringify('secret-token')
    );

    const token = await storage.getAccessToken();
    expect(AsyncStorage.getItem).toHaveBeenCalledWith('test:token');
    expect(token).toBe('secret-token');
  });

  it('returns null when stored token JSON is corrupted', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const storage = new AuthStorage('test');
    AsyncStorage.getItem.mockResolvedValueOnce('{invalid-json');

    const token = await storage.getAccessToken();
    expect(token).toBeNull();
    expect(warnSpy).toHaveBeenCalled();

    warnSpy.mockRestore();
  });

  it('returns null when AsyncStorage.getItem rejects', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const storage = new AuthStorage('test');
    AsyncStorage.getItem.mockRejectedValueOnce(new Error('storage failure'));

    const token = await storage.getAccessToken();
    expect(token).toBeNull();
    expect(warnSpy).toHaveBeenCalled();

    warnSpy.mockRestore();
  });

  it('removes an access token', async () => {
    const storage = new AuthStorage('test');
    await storage.removeAccessToken();
    expect(AsyncStorage.removeItem).toHaveBeenCalledWith('test:token');
  });
});
