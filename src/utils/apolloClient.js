import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { SetContextLink } from '@apollo/client/link/context';
import Constants from 'expo-constants';

const DEFAULT_APOLLO_URI = 'http://localhost:5000/graphql';

export const getApolloUri = () => {
  const configuredUri =
    process.env.EXPO_PUBLIC_APOLLO_URI ??
    Constants.expoConfig?.extra?.apolloUri;

  if (!configuredUri && typeof __DEV__ !== 'undefined' && __DEV__) {
    console.warn(
      `EXPO_PUBLIC_APOLLO_URI is not set; falling back to ${DEFAULT_APOLLO_URI}`
    );
  }

  return configuredUri || DEFAULT_APOLLO_URI;
};

const httpLink = new HttpLink({
  uri: getApolloUri(),
});

const createApolloClient = (authStorage) => {
  const authLink = new SetContextLink(async ({ headers }) => {
    try {
      const accessToken = authStorage
        ? await authStorage.getAccessToken()
        : null;

      return {
        headers: {
          ...headers,
          ...(accessToken ? { authorization: `Bearer ${accessToken}` } : {}),
        },
      };
    } catch (error) {
      console.warn('Failed to attach authorization header:', error);
      return { headers };
    }
  });

  return new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
  });
};

export default createApolloClient;
