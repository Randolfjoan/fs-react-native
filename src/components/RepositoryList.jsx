import { useState } from 'react';
import { useNavigate } from 'react-router-native';
import { useDebounce } from 'use-debounce';

import RepositoryListContainer, { ORDER_OPTIONS } from './RepositoryListContainer';
import useRepositories from '../hooks/useRepositories';

const RepositoryList = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState(ORDER_OPTIONS[0]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedSearchKeyword] = useDebounce(searchKeyword, 500);

  const { repositories, loading, error, refetch } = useRepositories({
    orderBy: order.orderBy,
    orderDirection: order.orderDirection,
    searchKeyword: debouncedSearchKeyword,
  });

  return (
    <RepositoryListContainer
      repositories={repositories}
      loading={loading}
      error={error}
      onRefresh={refetch}
      order={order}
      onChangeOrder={setOrder}
      searchKeyword={searchKeyword}
      onChangeSearchKeyword={setSearchKeyword}
      onOpenRepository={(id) => navigate(`/repository/${id}`)}
    />
  );
};

export default RepositoryList;
