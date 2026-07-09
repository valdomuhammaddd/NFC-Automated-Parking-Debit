/**
 * MARKIR Application
 */

import { initSentry } from './src/lib/sentry';

initSentry();

import 'react-native-reanimated';
import './src/i18n';
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import RootNavigator from './src/navigation/RootNavigator';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { ThemeProvider } from './src/theme/ThemeContext';
import { AppQueryProvider } from './src/providers/AppQueryProvider';
import { ToastProvider } from './src/providers/ToastProvider';

export default function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <ThemeProvider>
          <AppQueryProvider>
            <ToastProvider>
              <RootNavigator />
            </ToastProvider>
          </AppQueryProvider>
        </ThemeProvider>
      </Provider>
    </ErrorBoundary>
  );
}
