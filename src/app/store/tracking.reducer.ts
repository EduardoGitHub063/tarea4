import { createReducer, on } from '@ngrx/store';
import { incrementTag } from './tracking.actions';

export interface TrackingState {
  tags: { [key: string]: number };
}

export const initialState: TrackingState = {
  tags: {}
};

export const trackingReducer = createReducer(
  initialState,
  on(incrementTag, (state, { tag }) => ({
    ...state,
    tags: { ...state.tags, [tag]: (state.tags[tag] || 0) + 1 }
  }))
);

