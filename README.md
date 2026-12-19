# Rate Repository App (Full Stack Open Part 10)

React Native mobile application built with **Expo**, **Apollo Client**, **React Router Native**, **Formik**, and **Yup** for browsing, searching, sorting, and reviewing GitHub repositories.

## Architecture

- **Entry & Providers** ([App.js](./App.js), [index.js](./index.js)): Sets up `NativeRouter`, `ApolloProvider`, `AuthStorageContext`, and `StatusBar`.
- **Navigation** ([src/components/Main.jsx](./src/components/Main.jsx), [src/components/AppBar.jsx](./src/components/AppBar.jsx)): Client-side routes (`/`, `/repository/:id`, `/signin`, `/signup`, `/create-review`, `/my-reviews`) driven by `react-router-native`.
- **GraphQL & Auth** ([src/utils/apolloClient.js](./src/utils/apolloClient.js), [src/utils/authStorage.js](./src/utils/authStorage.js), `src/graphql/`, `src/hooks/`): Apollo Client configured with `SetContextLink` reading JWT tokens from `@react-native-async-storage/async-storage`.
- **UI & Forms** (`src/components/`, [src/theme.js](./src/theme.js), [src/styles/formStyles.js](./src/styles/formStyles.js)): Centralized theme tokens, `FlatList`-based views with loading/error/empty states, and Formik + Yup validated forms.

## Environment Variables

Copy `.env.example` to `.env` and configure your GraphQL endpoint:

```env
EXPO_PUBLIC_APOLLO_URI=http://localhost:5000/graphql
```

If `EXPO_PUBLIC_APOLLO_URI` is omitted, `src/utils/apolloClient.js` falls back to `Constants.expoConfig?.extra?.apolloUri` or `http://localhost:5000/graphql`.

## Scripts

```bash
npm install        # Install dependencies
npm start          # Start Expo dev server
npm run android    # Launch on Android emulator/device
npm run ios        # Launch on iOS simulator
npm run web        # Launch web build
npm run lint       # Run Expo ESLint checks
npm test           # Run Jest unit & component tests
npx expo-doctor    # Validate Expo SDK & project configuration
```
