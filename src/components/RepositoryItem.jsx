import { View, StyleSheet, Image, Pressable } from 'react-native';
import * as Linking from 'expo-linking';

import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 12,
  },
  top: {
    flexDirection: 'row',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  languageTag: {
    backgroundColor: theme.colors.primary,
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 6,
  },
  languageText: {
    color: 'white',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  stat: {
    alignItems: 'center',
  },
  githubButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  githubButtonText: {
    color: 'white',
  },
});

const formatCount = (count) => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return `${count}`;
};

const Stat = ({ label, value }) => (
  <View style={styles.stat}>
    <Text fontWeight="bold">{value}</Text>
    <Text color="textSecondary">{label}</Text>
  </View>
);

const RepositoryItem = ({ repository, includeUrl = false }) => {
  if (!repository) {
    return null;
  }

  return (
    <View testID="repositoryItem" style={styles.container}>
      <View style={styles.top}>
        <Image source={{ uri: repository.ownerAvatarUrl }} style={styles.avatar} />
        <View style={styles.info}>
          <Text fontWeight="bold" fontSize="subheading">
            {repository.fullName}
          </Text>
          <Text color="textSecondary">{repository.description}</Text>
          <View style={styles.languageTag}>
            <Text style={styles.languageText}>{repository.language}</Text>
          </View>
        </View>
      </View>
      <View style={styles.stats}>
        <Stat value={formatCount(repository.stargazersCount)} label="Stars" />
        <Stat value={formatCount(repository.forksCount)} label="Forks" />
        <Stat value={formatCount(repository.reviewCount)} label="Reviews" />
        <Stat value={formatCount(repository.ratingAverage)} label="Rating" />
      </View>
      {includeUrl && repository.url && (
        <Pressable
          style={styles.githubButton}
          onPress={() => Linking.openURL(repository.url)}
        >
          <Text fontWeight="bold" style={styles.githubButtonText}>
            Open in GitHub
          </Text>
        </Pressable>
      )}
    </View>
  );
};

export default RepositoryItem;
