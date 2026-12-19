import { fireEvent, render, screen, within } from '@testing-library/react-native';

import RepositoryListContainer from '../RepositoryListContainer';

describe('RepositoryList', () => {
  describe('RepositoryListContainer', () => {
    it('renders repository information correctly', async () => {
      const repositories = {
        totalCount: 8,
        pageInfo: {
          hasNextPage: true,
          endCursor:
            'WyJhc3luYy1saWJyYXJ5LnJlYWN0LWFzeW5jIiwxNjg4NjU2NzkwMDc2XQ==',
          startCursor:
            'WyJqYXJlZHBhbG1lci5mb3JtaWsiLDE2ODg2NjAzNTAwNzZd',
        },
        edges: [
          {
            node: {
              id: 'jaredpalmer.formik',
              fullName: 'jaredpalmer/formik',
              description: 'Build forms in React, without the tears',
              language: 'TypeScript',
              forksCount: 1619,
              stargazersCount: 21856,
              ratingAverage: 88,
              reviewCount: 3,
              ownerAvatarUrl:
                'https://avatars2.githubusercontent.com/u/4060187?v=4',
            },
            cursor:
              'WyJqYXJlZHBhbG1lci5mb3JtaWsiLDE2ODg2NjAzNTAwNzZd',
          },
          {
            node: {
              id: 'async-library.react-async',
              fullName: 'async-library/react-async',
              description: 'Flexible promise-based React data loader',
              language: 'JavaScript',
              forksCount: 69,
              stargazersCount: 1760,
              ratingAverage: 72,
              reviewCount: 3,
              ownerAvatarUrl:
                'https://avatars1.githubusercontent.com/u/54310907?v=4',
            },
            cursor:
              'WyJhc3luYy1saWJyYXJ5LnJlYWN0LWFzeW5jIiwxNjg4NjU2NzkwMDc2XQ==',
          },
        ],
      };

      await render(<RepositoryListContainer repositories={repositories} />);

      const repositoryItems = screen.getAllByTestId('repositoryItem');
      const [firstRepositoryItem, secondRepositoryItem] = repositoryItems;

      expect(within(firstRepositoryItem).getByText('jaredpalmer/formik')).toBeTruthy();
      expect(
        within(firstRepositoryItem).getByText('Build forms in React, without the tears')
      ).toBeTruthy();
      expect(within(firstRepositoryItem).getByText('TypeScript')).toBeTruthy();
      expect(within(firstRepositoryItem).getByText('1.6k')).toBeTruthy();
      expect(within(firstRepositoryItem).getByText('21.9k')).toBeTruthy();
      expect(within(firstRepositoryItem).getByText('88')).toBeTruthy();
      expect(within(firstRepositoryItem).getByText('3')).toBeTruthy();

      expect(
        within(secondRepositoryItem).getByText('async-library/react-async')
      ).toBeTruthy();
      expect(
        within(secondRepositoryItem).getByText('Flexible promise-based React data loader')
      ).toBeTruthy();
      expect(within(secondRepositoryItem).getByText('JavaScript')).toBeTruthy();
      expect(within(secondRepositoryItem).getByText('69')).toBeTruthy();
      expect(within(secondRepositoryItem).getByText('1.8k')).toBeTruthy();
      expect(within(secondRepositoryItem).getByText('72')).toBeTruthy();
      expect(within(secondRepositoryItem).getByText('3')).toBeTruthy();
    });

    it('renders loading, empty, and error states with retry', async () => {
      const onRefresh = jest.fn();

      const { rerender } = await render(
        <RepositoryListContainer loading onRefresh={onRefresh} />
      );
      expect(screen.getByLabelText('Loading repositories')).toBeTruthy();

      await rerender(
        <RepositoryListContainer
          error={new Error('Network error')}
          onRefresh={onRefresh}
        />
      );
      expect(screen.getByText('Unable to load repositories.')).toBeTruthy();
      await fireEvent.press(screen.getByText('Retry'));
      expect(onRefresh).toHaveBeenCalledTimes(1);

      await rerender(<RepositoryListContainer />);
      expect(screen.getByText('No repositories found.')).toBeTruthy();
    });
  });
});
