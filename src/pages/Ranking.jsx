import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';

class Ranking extends Component {
  constructor() {
    super();
    this.state = {
      ranking: [],
    };
  }

  componentDidMount() {
    this.pullLocalStorage();
  }

  pullLocalStorage = () => {
    const retorno = JSON.parse(localStorage.getItem('ranking'));
    console.log(retorno);
    const ranking = retorno.sort((a, b) => b.score - a.score);
    this.setState({ ranking });
  };

  render() {
    const { history } = this.props;
    const { ranking } = this.state;
    console.log(ranking);
    return (
      <div>
        <h1 data-testid="ranking-title">Ranking</h1>
        {
          ranking.map((elemento, index) => (
            <div key={ index }>
              <img
                src={ elemento.picture }
                alt={ `Foto do perfil de ${elemento.name}` }
              />
              <p data-testid={ `player-name-${index}` }>{elemento.name}</p>
              <p data-testid={ `player-score-${index}` }>{elemento.score}</p>
            </div>
          ))
        }
        <button
          data-testid="btn-go-home"
          onClick={ () => history.push('/') }
        >
          Ir para a tela de Login
        </button>
      </div>
    );
  }
}

Ranking.propTypes = {
  history: PropTypes.shape({
    push: PropTypes.func.isRequired,
  }).isRequired,
};

const mapStateToProps = (state) => ({
  ...state.ranking,
});

export default connect(mapStateToProps)(Ranking);
