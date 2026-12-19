import { View, StyleSheet, Image, Pressable, Alert } from 'react-native';
import * as Linking from 'expo-linking';

import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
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
    backgroundColor: theme.colors.mainBackground,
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
    color: theme.colors.textOnPrimary,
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
    color: theme.colors.textOnPrimary,
  },
});

const formatCount = (count) => {
  if (typeof count !== 'number' || Number.isNaN(count)) {
    return '0';
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return `${count}`;
};

const Stat = ({ label, value }) => (
  <View style={styles.stat} accessible accessibilityLabel={`${label}: ${value}`}>
    <Text fontWeight="bold">{value}</Text>
    <Text color="textSecondary">{label}</Text>
  </View>
);

const RepositoryItem = ({ repository, includeUrl = false }) => {
  if (!repository) {
    return null;
  }

  const handleOpenGithub = async () => {
    try {
      await Linking.openURL(repository.url);
    } catch (error) {
      console.warn('Failed to open repository URL:', error);
      Alert.alert('Unable to open link', 'Could not open the repository URL.');
    }
  };

  return (
    <View testID="repositoryItem" style={styles.container}>
      <View style={styles.top}>
        {repository.ownerAvatarUrl ? (
          <Image
            source={{ uri: repository.ownerAvatarUrl }}
            style={styles.avatar}
            accessibilityLabel={`${repository.fullName} avatar`}
          />
        ) : (
          <View style={styles.avatar} />
        )}
        <View style={styles.info}>
          <Text fontWeight="bold" fontSize="subheading">
            {repository.fullName}
          </Text>
          {Boolean(repository.description) && (
            <Text color="textSecondary">{repository.description}</Text>
          )}
          {Boolean(repository.language) && (
            <View style={styles.languageTag}>
              <Text style={styles.languageText}>{repository.language}</Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.stats}>
        <Stat value={formatCount(repository.stargazersCount)} label="Stars" />
        <Stat value={formatCount(repository.forksCount)} label="Forks" />
        <Stat value={formatCount(repository.reviewCount)} label="Reviews" />
        <Stat value={formatCount(repository.ratingAverage)} label="Rating" />
      </View>
      {includeUrl && Boolean(repository.url) && (
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`Open ${repository.fullName} in GitHub`}
          style={styles.githubButton}
          onPress={handleOpenGithub}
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
