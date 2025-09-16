import React, { Component } from 'react';

class Contador extends Component {
  // Inicializa o state com a variável numero igual a 0
  constructor(props) {
    super(props);
    this.state = {
      numero: 0
    };
  }

  // Método para incrementar o número
  incrementar = () => {
    this.setState({
      numero: this.state.numero + 1
    });
  }

  // Método para decrementar o número
  decrementar = () => {
    this.setState({
      numero: this.state.numero - 1
    });
  }

  render() {
    return (
      <div style={styles.container}>
        <h2 style={styles.titulo}>Contador React Native</h2>
        
        {/* Exibe o valor do state numero */}
        <div style={styles.numero}>{this.state.numero}</div>
        
        <div style={styles.botoesContainer}>
          {/* Botão para incrementar */}
          <button
            style={{...styles.botao, ...styles.botaoIncrementar}}
            onClick={this.incrementar}
          >
            Incrementar
          </button>
          
          {/* Botão para decrementar */}
          <button
            style={{...styles.botao, ...styles.botaoDecrementar}}
            onClick={this.decrementar}
          >
            Decrementar
          </button>
        </div>

        <div style={styles.info}>
          <p><strong>Estado atual:</strong> {this.state.numero}</p>
          <p><small>Clique nos botões para alterar o valor!</small></p>
        </div>
      </div>
    );
  }
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '400px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif',
  },
  titulo: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '30px',
    color: '#333',
    textAlign: 'center',
  },
  numero: {
    fontSize: '64px',
    fontWeight: 'bold',
    marginBottom: '30px',
    color: '#2196F3',
    textAlign: 'center',
    padding: '20px',
    backgroundColor: 'white',
    borderRadius: '50%',
    width: '120px',
    height: '120px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
  },
  botoesContainer: {
    display: 'flex',
    gap: '20px',
    marginBottom: '30px',
  },
  botao: {
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    color: 'white',
    minWidth: '120px',
  },
  botaoIncrementar: {
    backgroundColor: '#4CAF50',
  },
  botaoDecrementar: {
    backgroundColor: '#f44336',
  },
  info: {
    textAlign: 'center',
    color: '#666',
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '8px',
    border: '1px solid #ddd',
  }
};

export default function App() {
  return <Contador />;
}