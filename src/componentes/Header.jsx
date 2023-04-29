import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { gravatarUrlPush } from '../service/fetchGravatar';

class Header extends Component {
  render() {
    const { name, score, email } = this.props;

    const gravatarUrl = gravatarUrlPush(email);

    return (
      <header className="header">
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
  email: PropTypes.string.isRequired,
  score: PropTypes.number.isRequired,
};

export default connect(mapStateToProps)(Header);
