import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useParams } from 'react-router-native';

import RepositoryItem from './RepositoryItem';
import ReviewItem from './ReviewItem';
import Text from './Text';
import theme from '../theme';
import useRepository from '../hooks/useRepository';

const styles = StyleSheet.create({
  separator: {
    height: 10,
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

const SingleRepository = () => {
  const { id } = useParams();
  const { repository, loading, error, refetch } = useRepository(id);

  if (loading && !repository) {
    return (
      <View style={styles.stateContainer}>
        <ActivityIndicator
          size="large"
          color={theme.colors.primary}
          accessibilityLabel="Loading repository"
        />
      </View>
    );
  }

  if (error && !repository) {
    return (
      <View style={styles.stateContainer}>
        <Text color="error" accessibilityRole="alert">
          Unable to load repository details.
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retry loading repository"
          style={styles.retryButton}
          onPress={() => refetch()}
        >
          <Text color="onPrimary" fontWeight="bold">
            Retry
          </Text>
        </Pressable>
      </View>
    );
  }

  if (!repository) {
    return (
      <View style={styles.stateContainer}>
        <Text color="textSecondary">Repository not found.</Text>
      </View>
    );
  }

  const reviews = repository.reviews?.edges
    ? repository.reviews.edges.map((edge) => edge?.node).filter(Boolean)
    : [];

  return (
    <FlatList
      data={reviews}
      keyExtractor={(item, index) => item?.id ?? `review-${index}`}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={<RepositoryItem repository={repository} includeUrl />}
      ListEmptyComponent={
        <View style={styles.stateContainer}>
          <Text color="textSecondary">No reviews yet.</Text>
        </View>
      }
      refreshing={Boolean(loading && repository)}
      onRefresh={refetch}
      renderItem={({ item }) => <ReviewItem review={item} />}
    />
  );
};

export default SingleRepository;
