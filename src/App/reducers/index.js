import { combineReducers } from 'redux';
import sessionReducer from './session';
import appshelReducer from './appshel';
import lyricsReducer from './lyrics';

const rootReducer = combineReducers({
  session: sessionReducer,
  appshel: appshelReducer,
  lyrics: lyricsReducer
});

export default rootReducer;
