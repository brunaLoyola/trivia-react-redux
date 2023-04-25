import React, { Component } from 'react';
import { connect } from 'react-redux';
import md5 from 'crypto-js/md5';
import PropTypes from 'prop-types';
import { createGravatarUrlGlobal } from '../redux/actions/playerActions';

class Header extends Component {
  constructor() {
    super();
    this.state = {
      gravatarUrl: '',
    };
  }

  componentDidMount() {
    this.gravatarUrlPush();
  }

  gravatarUrlPush = () => {
    const { email, dispatch } = this.props;
    const hash = md5(email).toString();
    const gravatarUrl = `https://www.gravatar.com/avatar/${hash}`;

    this.setState({
      gravatarUrl,
    });
    dispatch(createGravatarUrlGlobal(gravatarUrl));
  };

  render() {
    const { name, score } = this.props;
    const { gravatarUrl } = this.state;

    return (
      <header>
        <img
          src={ gravatarUrl }
          alt={ `Foto do perfil de ${name}` }
          data-testid="header-profile-picture"
        />
        <h1 data-testid="header-player-name">{name}</h1>
        <p data-testid="header-score">{score}</p>
      </header>
    );
  }
}

const mapStateToProps = (state) => ({
  ...state.userReducer,
  score: state.player.score,
});

Header.propTypes = {
  name: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  email: PropTypes.string.isRequired,
  score: PropTypes.number.isRequired,
};

export default connect(mapStateToProps)(Header);
