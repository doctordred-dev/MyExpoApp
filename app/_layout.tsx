import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { Stack } from 'expo-router';
import { Text, View } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { queryClient } from '@/src/api/queryClient';
import { asyncStoragePersister } from '@/src/api/queryPersister';
import '@/src/i18n';
import { persistor, store } from '@/src/store/store';


export default function RootLayout() {

  return (
      <Provider store={store}>
        <PersistGate
            loading={
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading...</Text>
              </View>
            }
            persistor={persistor}
        >
          <PersistQueryClientProvider
              client={queryClient}
              persistOptions={{ persister: asyncStoragePersister }}
          >
            <Stack screenOptions={{ headerShown: false }} />
          </PersistQueryClientProvider>
        </PersistGate>
      </Provider>
  );
}