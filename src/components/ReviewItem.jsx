import { View, StyleSheet } from 'react-native';
import { format } from 'date-fns';

import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    padding: 12,
  },
  ratingBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  text: {
    marginTop: 6,
  },
});

const formatReviewDate = (value) => {
  if (!value) {
    return '';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return format(date, 'dd MMM yyyy');
};

const ReviewItem = ({ review }) => {
  if (!review) {
    return null;
  }

  const name = review.user
    ? review.user.username
    : (review.repository?.fullName ?? 'Unknown');
  const formattedDate = formatReviewDate(review.createdAt);

  return (
    <View style={styles.container}>
      <View
        style={styles.ratingBox}
        accessible
        accessibilityLabel={`Rating ${review.rating} out of 100`}
      >
        <Text fontWeight="bold" color="primary">
          {review.rating}
        </Text>
      </View>
      <View style={styles.content}>
        <Text fontWeight="bold">{name}</Text>
        {Boolean(formattedDate) && (
          <Text color="textSecondary">{formattedDate}</Text>
        )}
        {Boolean(review.text) && <Text style={styles.text}>{review.text}</Text>}
      </View>
    </View>
  );
};

export default ReviewItem;
