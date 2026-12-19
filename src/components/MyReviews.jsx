import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useNavigate } from 'react-router-native';
import { useQuery } from '@apollo/client/react';

import Text from './Text';
import ReviewItem from './ReviewItem';
import theme from '../theme';
import { ME } from '../graphql/queries';
import useDeleteReview from '../hooks/useDeleteReview';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  reviewContainer: {
    backgroundColor: theme.colors.surface,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 12,
    backgroundColor: theme.colors.surface,
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  deleteButton: {
    borderColor: theme.colors.error,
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

const MyReviews = () => {
  const navigate = useNavigate();
  const [deleteReview, { loading: deleting }] = useDeleteReview();
  const { data, loading, error, refetch } = useQuery(ME, {
    fetchPolicy: 'cache-and-network',
    variables: { includeReviews: true },
  });

  const reviews = data?.me?.reviews?.edges
    ? data.me.reviews.edges.map((edge) => edge?.node).filter(Boolean)
    : [];

  const onDelete = (review) => {
    const repoName = review.repository?.fullName ?? 'this repository';
    Alert.alert(
      'Delete review',
      `Are you sure you want to delete the review of ${repoName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteReview(review.id);
              await refetch();
            } catch (e) {
              console.warn('Failed to delete review:', e);
              Alert.alert(
                'Delete failed',
                e?.message || 'Unable to delete review. Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  if (loading && !data) {
    return (
      <View style={styles.stateContainer}>
        <ActivityIndicator
          size="large"
          color={theme.colors.primary}
          accessibilityLabel="Loading your reviews"
        />
      </View>
    );
  }

  if (error && !data) {
    return (
      <View style={styles.stateContainer}>
        <Text color="error" accessibilityRole="alert">
          Unable to load your reviews.
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retry loading your reviews"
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

  return (
    <FlatList
      data={reviews}
      keyExtractor={(item, index) => item?.id ?? `my-review-${index}`}
      ItemSeparatorComponent={ItemSeparator}
      ListEmptyComponent={
        <View style={styles.stateContainer}>
          <Text color="textSecondary">You have not written any reviews yet.</Text>
        </View>
      }
      refreshing={Boolean(loading && data)}
      onRefresh={refetch}
      renderItem={({ item }) => (
        <View style={styles.reviewContainer}>
          <ReviewItem review={item} />
          <View style={styles.actions}>
            {Boolean(item.repository?.id) && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`View repository ${item.repository.fullName}`}
                style={styles.actionButton}
                onPress={() => navigate(`/repository/${item.repository.id}`)}
              >
                <Text color="primary" fontWeight="bold">
                  View repository
                </Text>
              </Pressable>
            )}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Delete review for ${item.repository?.fullName ?? 'repository'}`}
              disabled={deleting}
              style={[styles.actionButton, styles.deleteButton]}
              onPress={() => onDelete(item)}
            >
              <Text fontWeight="bold" color="error">
                Delete review
              </Text>
            </Pressable>
          </View>
        </View>
      )}
    />
  );
};

export default MyReviews;
