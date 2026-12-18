import { FlatList, View, StyleSheet, ActivityIndicator } from 'react-native';
import { useParams } from 'react-router-native';

import RepositoryItem from './RepositoryItem';
import ReviewItem from './ReviewItem';
import useRepository from '../hooks/useRepository';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  loading: {
    marginTop: 20,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const SingleRepository = () => {
  const { id } = useParams();
  const { repository, loading } = useRepository(id);

  if (loading && !repository) {
    return <ActivityIndicator style={styles.loading} />;
  }

  if (!repository) {
    return null;
  }

  const reviews = repository.reviews
    ? repository.reviews.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={reviews}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={<RepositoryItem repository={repository} includeUrl />}
      renderItem={({ item }) => <ReviewItem review={item} />}
    />
  );
};

export default SingleRepository;
