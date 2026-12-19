import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import Constants from 'expo-constants';
import { useNavigate } from 'react-router-native';
import { useApolloClient, useQuery } from '@apollo/client/react';

import Text from './Text';
import theme from '../theme';
import { ME } from '../graphql/queries';
import useAuthStorage from '../hooks/useAuthStorage';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: theme.colors.appBarBackground,
  },
  tabs: {
    flexDirection: 'row',
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  tabText: {
    color: theme.colors.textOnPrimary,
  },
});

const AppBarTab = ({ to, label, onPress }) => {
  const navigate = useNavigate();

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      style={styles.tab}
      onPress={onPress ?? (() => navigate(to))}
    >
      <Text fontWeight="bold" fontSize="subheading" style={styles.tabText}>
        {label}
      </Text>
    </Pressable>
  );
};

const AppBar = () => {
  const authStorage = useAuthStorage();
  const apolloClient = useApolloClient();
  const { data } = useQuery(ME);
  const isSignedIn = Boolean(data && data.me);

  const onSignOut = async () => {
    try {
      await authStorage.removeAccessToken();
      await apolloClient.resetStore();
    } catch (error) {
      console.warn('Failed to sign out cleanly:', error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabs}
      >
        <AppBarTab to="/" label="Repositories" />
        {isSignedIn ? (
          <>
            <AppBarTab to="/create-review" label="Create a review" />
            <AppBarTab to="/my-reviews" label="My reviews" />
            <AppBarTab label="Sign out" onPress={onSignOut} />
          </>
        ) : (
          <>
            <AppBarTab to="/signin" label="Sign in" />
            <AppBarTab to="/signup" label="Sign up" />
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;
