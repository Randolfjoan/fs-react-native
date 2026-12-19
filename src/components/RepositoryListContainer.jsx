import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import RepositoryItem from './RepositoryItem';
import Text from './Text';
import theme from '../theme';

export const ORDER_OPTIONS = [
  {
    label: 'Latest repositories',
    orderBy: 'CREATED_AT',
    orderDirection: 'DESC',
  },
  {
    label: 'Highest rated repositories',
    orderBy: 'RATING_AVERAGE',
    orderDirection: 'DESC',
  },
  {
    label: 'Lowest rated repositories',
    orderBy: 'RATING_AVERAGE',
    orderDirection: 'ASC',
  },
];

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  header: {
    backgroundColor: theme.colors.surface,
    padding: 12,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: theme.colors.textSecondary,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
    color: theme.colors.textPrimary,
  },
  orderButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  menu: {
    borderWidth: 1,
    borderColor: theme.colors.textSecondary,
    borderRadius: 4,
    marginTop: 4,
    backgroundColor: theme.colors.surface,
  },
  menuItem: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  stateContainer: {
    padding: 24,
    alignItems: 'center',
  },
  retryButton: {
    marginTop: 12,
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryListContainer = ({
  repositories,
  loading = false,
  error = null,
  onRefresh,
  order = ORDER_OPTIONS[0],
  onChangeOrder,
  searchKeyword = '',
  onChangeSearchKeyword,
  onOpenRepository,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const repositoryNodes = repositories?.edges
    ? repositories.edges.map((edge) => edge?.node).filter(Boolean)
    : [];

  const renderEmptyState = () => {
    if (loading) {
      return (
        <View style={styles.stateContainer}>
          <ActivityIndicator
            size="large"
            color={theme.colors.primary}
            accessibilityLabel="Loading repositories"
          />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.stateContainer}>
          <Text color="error" accessibilityRole="alert">
            Unable to load repositories.
          </Text>
          {Boolean(onRefresh) && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Retry loading repositories"
              style={styles.retryButton}
              onPress={() => onRefresh()}
            >
              <Text color="onPrimary" fontWeight="bold">
                Retry
              </Text>
            </Pressable>
          )}
        </View>
      );
    }

    return (
      <View style={styles.stateContainer}>
        <Text color="textSecondary">No repositories found.</Text>
      </View>
    );
  };

  return (
    <FlatList
      data={repositoryNodes}
      keyExtractor={(item, index) => item?.id ?? `repo-${index}`}
      ItemSeparatorComponent={ItemSeparator}
      ListEmptyComponent={renderEmptyState}
      refreshing={Boolean(onRefresh && loading && repositoryNodes.length > 0)}
      onRefresh={onRefresh}
      ListHeaderComponent={
        <View style={styles.header}>
          <TextInput
            accessibilityLabel="Search repositories"
            placeholder="Search repositories..."
            value={searchKeyword}
            onChangeText={onChangeSearchKeyword}
            autoCapitalize="none"
            autoCorrect={false}
            clearButtonMode="while-editing"
            returnKeyType="search"
            style={styles.searchInput}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Sort repositories: ${order.label}`}
            accessibilityState={{ expanded: menuOpen }}
            style={styles.orderButton}
            onPress={() => setMenuOpen((open) => !open)}
          >
            <Text fontWeight="bold">{order.label}</Text>
          </Pressable>
          {menuOpen && (
            <View style={styles.menu}>
              {ORDER_OPTIONS.map((option) => (
                <Pressable
                  key={option.label}
                  accessibilityRole="button"
                  accessibilityLabel={option.label}
                  accessibilityState={{ selected: option.label === order.label }}
                  style={styles.menuItem}
                  onPress={() => {
                    if (onChangeOrder) {
                      onChangeOrder(option);
                    }
                    setMenuOpen(false);
                  }}
                >
                  <Text
                    fontWeight={
                      option.label === order.label ? 'bold' : 'normal'
                    }
                  >
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Open repository ${item.fullName}`}
          onPress={() => {
            if (onOpenRepository) {
              onOpenRepository(item.id);
            }
          }}
        >
          <RepositoryItem repository={item} />
        </Pressable>
      )}
    />
  );
};

export default RepositoryListContainer;
