// Store Setup: store.js
import { configureStore } from '@reduxjs/toolkit';
import newSubscriberReducer from '../Redux/newSubscriberSlice.js';

export const store = configureStore({
  reducer: {
    newSubscriber: newSubscriberReducer,
  },
});
