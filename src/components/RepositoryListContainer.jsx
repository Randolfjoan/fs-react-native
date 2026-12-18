import { useState } from 'react';
import { FlatList, View, StyleSheet, Pressable, TextInput } from 'react-native';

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
    backgroundColor: 'white',
    padding: 12,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: theme.colors.textSecondary,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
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
    backgroundColor: 'white',
  },
  menuItem: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryListContainer = ({
  repositories,
  order = ORDER_OPTIONS[0],
  onChangeOrder,
  searchKeyword = '',
  onChangeSearchKeyword,
  onOpenRepository,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const repositoryNodes = repositories
    ? repositories.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={repositoryNodes}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={
        <View style={styles.header}>
          <TextInput
            placeholder="Search repositories..."
            value={searchKeyword}
            onChangeText={onChangeSearchKeyword}
            style={styles.searchInput}
          />
          <Pressable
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
                  style={styles.menuItem}
                  onPress={() => {
                    if (onChangeOrder) {
                      onChangeOrder(option);
                    }
                    setMenuOpen(false);
                  }}
                >
                  <Text>{option.label}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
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
