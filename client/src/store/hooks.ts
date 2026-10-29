import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './index.ts';

// Typed versions of the react-redux hooks. Components import these, never the raw ones.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
