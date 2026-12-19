import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthStorage {
  constructor(namespace = 'auth') {
    this.namespace = namespace;
    this.tokenKey = `${this.namespace}:token`;
  }

  async getAccessToken() {
    try {
      const rawAccessToken = await AsyncStorage.getItem(this.tokenKey);
      return rawAccessToken ? JSON.parse(rawAccessToken) : null;
    } catch (error) {
      console.warn('Failed to read access token from storage:', error);
      return null;
    }
  }

  async setAccessToken(accessToken) {
    try {
      await AsyncStorage.setItem(this.tokenKey, JSON.stringify(accessToken));
    } catch (error) {
      console.warn('Failed to save access token to storage:', error);
      throw error;
    }
  }

  async removeAccessToken() {
    try {
      await AsyncStorage.removeItem(this.tokenKey);
    } catch (error) {
      console.warn('Failed to remove access token from storage:', error);
      throw error;
    }
  }
}

export default AuthStorage;
