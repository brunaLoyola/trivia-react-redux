import { combineReducers } from 'redux';
import userReducer from './userReducer';
import player from './player';
import gravatar from './gravatar';

const rootReducer = combineReducers({ userReducer, player, gravatar });

export default rootReducer;
