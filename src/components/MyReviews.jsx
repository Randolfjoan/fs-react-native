import { FlatList, View, StyleSheet, Pressable, Alert } from 'react-native';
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
    backgroundColor: 'white',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 12,
    backgroundColor: 'white',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  deleteText: {
    color: '#d73a4a',
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const MyReviews = () => {
  const navigate = useNavigate();
  const [deleteReview] = useDeleteReview();
  const { data, refetch } = useQuery(ME, {
    fetchPolicy: 'cache-and-network',
    variables: { includeReviews: true },
  });

  const reviews = data?.me?.reviews
    ? data.me.reviews.edges.map((edge) => edge.node)
    : [];

  const onDelete = (review) => {
    Alert.alert(
      'Delete review',
      `Are you sure you want to delete the review of ${review.repository.fullName}?`,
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
              console.log(e);
            }
          },
        },
      ]
    );
  };

  return (
    <FlatList
      data={reviews}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => (
        <View style={styles.reviewContainer}>
          <ReviewItem review={item} />
          <View style={styles.actions}>
            <Pressable
              style={styles.actionButton}
              onPress={() => navigate(`/repository/${item.repository.id}`)}
            >
              <Text color="primary" fontWeight="bold">
                View repository
              </Text>
            </Pressable>
            <Pressable style={styles.actionButton} onPress={() => onDelete(item)}>
              <Text fontWeight="bold" style={styles.deleteText}>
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
