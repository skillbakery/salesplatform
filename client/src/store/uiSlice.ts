import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { Period } from '../types/models.ts';

// ---------------------------------------------------------------------------
// WHERE EACH KIND OF DATA LIVES
// Server state - customer records, products, sales - is owned by the QUERY
// CACHE (Lab 8). The server is its source of truth; the cache fetches, shares
// and refreshes it. Copying it into this store would create a second, stale copy.
// Client state - values that exist only in this browser tab, such as filters,
// table sort and page, the selected row and the notification queue - is owned
// by THIS STORE. No server knows about it, so nothing needs to be refetched.
// ---------------------------------------------------------------------------

export type NotificationType = 'success' | 'error' | 'info';
export type SortDirection = 'asc' | 'desc';

export interface AppNotification {
  id: string;
  message: string;
  type: NotificationType;
}

export interface UiState {
  filters: { period: Period; search: string };
  table: { sortBy: string; sortDir: SortDirection; page: number; pageSize: number };
  selectedRowId: number | null;
  notifications: AppNotification[];
}

const initialState: UiState = {
  filters: { period: 'month', search: '' },
  table: { sortBy: 'name', sortDir: 'asc', page: 1, pageSize: 5 },
  selectedRowId: null,
  notifications: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Immer lets reducers "mutate" a draft; the store still receives a new object.
    setPeriod(state, action: PayloadAction<Period>) {
      state.filters.period = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.filters.search = action.payload;
      state.table.page = 1;
    },
    setSort(state, action: PayloadAction<string>) {
      const column = action.payload;
      if (state.table.sortBy === column) {
        state.table.sortDir = state.table.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.table.sortBy = column;
        state.table.sortDir = 'asc';
      }
    },
    setPage(state, action: PayloadAction<number>) {
      state.table.page = Math.max(1, action.payload);
    },
    selectRow(state, action: PayloadAction<number | null>) {
      state.selectedRowId = action.payload;
    },
    enqueueNotification: {
      reducer(state, action: PayloadAction<AppNotification>) {
        state.notifications.push(action.payload);
      },
      prepare(message: string, type: NotificationType = 'success') {
        return { payload: { id: nanoid(), message, type } };
      },
    },
    dismissNotification(state, action: PayloadAction<string>) {
      state.notifications = state.notifications.filter((n) => n.id !== action.payload);
    },
  },
});

export const {
  setPeriod,
  setSearch,
  setSort,
  setPage,
  selectRow,
  enqueueNotification,
  dismissNotification,
} = uiSlice.actions;

export default uiSlice.reducer;
