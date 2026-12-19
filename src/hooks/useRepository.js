import { useQuery } from '@apollo/client/react';

import { GET_REPOSITORY } from '../graphql/queries';

const useRepository = (id) => {
  const { data, error, loading, refetch } = useQuery(GET_REPOSITORY, {
    fetchPolicy: 'cache-and-network',
    variables: { id },
    skip: !id,
  });

  const repository = data ? data.repository : undefined;

  return { repository, loading, error, refetch };
};

export default useRepository;
