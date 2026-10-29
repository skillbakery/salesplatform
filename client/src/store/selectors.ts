import type { RootState } from './index.ts';

// Selectors read exactly one slice of store state. Derived values (filtered,
// sorted or paged rows) are computed in components from these - never stored.
export const selectFilters = (state: RootState) => state.ui.filters;
export const selectTable = (state: RootState) => state.ui.table;
export const selectSelectedRowId = (state: RootState) => state.ui.selectedRowId;
export const selectNotifications = (state: RootState) => state.ui.notifications;
