import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice.ts';

// makeStore builds a fresh store - the app creates one, each test creates its own.
export function makeStore() {
  return configureStore({
    reducer: {
      ui: uiReducer,
    },
  });
}

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
