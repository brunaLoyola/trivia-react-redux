import { GRAVATAR_URL_GLOBAL } from '../actions/playerActions';

const INITIAL_STATE = ({
  gravatarEmail: '',
});

const gravatar = (state = INITIAL_STATE, { type, payload }) => {
  switch (type) {
  case GRAVATAR_URL_GLOBAL:
    return {
      gravatarEmail: payload.gravatarGlobal,
    };
  default:
    return state;
  }
};

export default gravatar;
