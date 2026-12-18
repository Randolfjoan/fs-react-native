import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import Constants from 'expo-constants';
import { useNavigate } from 'react-router-native';

import Text from './Text';
import theme from '../theme';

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
    color: 'white',
  },
});

const AppBarTab = ({ to, label }) => {
  const navigate = useNavigate();

  return (
    <Pressable style={styles.tab} onPress={() => navigate(to)}>
      <Text fontWeight="bold" fontSize="subheading" style={styles.tabText}>
        {label}
      </Text>
    </Pressable>
  );
};

const AppBar = () => {
  return (
    <View style={styles.container}>
      <ScrollView horizontal contentContainerStyle={styles.tabs}>
        <AppBarTab to="/" label="Repositories" />
        <AppBarTab to="/signin" label="Sign in" />
      </ScrollView>
    </View>
  );
};

export default AppBar;
