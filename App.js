import { StatusBar } from 'expo-status-bar';
import { NativeRouter } from 'react-router-native';

import Main from './src/components/Main';

const App = () => {
  return (
    <NativeRouter>
      <StatusBar style="light" />
      <Main />
    </NativeRouter>
  );
};

export default App;
