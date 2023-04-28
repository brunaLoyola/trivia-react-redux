import { CREATE_PLAYER, RESTART } from '../actions/playerActions';

const INITIAL_STATE = ({
  name: '',
  assertions: 0,
  score: 0,
  gravatarEmail: '',
});

const player = (state = INITIAL_STATE, { type, payload }) => {
  switch (type) {
  case CREATE_PLAYER:
    return {
      ...state,
      name: payload.name,
      assertions: state.assertions + payload.assertions,
      score: state.score + payload.score,
      gravatarEmail: payload.gravatarEmail,
    };
  case RESTART:
    return {
      ...state,
      assertions: 0,
      score: 0,
    };
  default:
    return state;
  }
};

export default player;
