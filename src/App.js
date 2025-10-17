import React, { Component } from 'react'
import Buscador from './components/Buscador';
import Resultados from './components/Resultados';

class App extends Component {

  // SE DEFINEN LOS ESTADOS POR DEFECTO
  state = {
    termino: '',
    imagenes: [],
    pagina: ''
  }

  // AÑADIMOS UN METODO PARA HACER SCROLL HACIA ARRIBA
  scroll = () => {
    // Se selecciona el elemento al que queremos hacer scroll
    const elemento = document.querySelector('.jumbotron');
    // Hacemos scroll al elemento
    elemento.scrollIntoView('smooth', 'start');
  }

  paginaAnterior = () => {
    // Leer el state de la pagina actual
    let pagina = this.state.pagina;
    // Si la pagina es 1 no ir hacia atras
    if (pagina === 1) return null;
    // restar uno a la pagina actual
    pagina -= 1;
    // agregar el cambio al state
    this.setState({
      pagina
    }, () => {
      this.consultarApi();
    }, () => {
      this.consultarApi();
      this.scroll();
    });
  }
  paginaSiguiente = () => {
    // Leer el state de la pagina actual
    let pagina = this.state.pagina;
    // sumar uno a la pagina actual
    pagina += 1;
    // agregar el cambio al state
    this.setState({
      pagina
    }, () => {
      this.consultarApi();
      this.scroll();
    });
  }

  // CONSULTAR LA API DE PIXABAY
  consultarApi = () => {
    const URL = 'https://pixabay.com/api/';
    const API_KEY = '52801339-ed16f520e039413743f18feaf';
    const perPage = 30;
    const termino = this.state.termino;
    const pagina = this.state.pagina;
    const url = `${URL}?key=${API_KEY}&q=${termino}&per_page=${perPage}&page=${pagina}`;
    // console.log(url);
    fetch(url)
      .then(respuesta => respuesta.json())
      .then(resultado => this.setState({ imagenes: resultado.hits }))
  }

  datosBusqueda = (termino) => {
    this.setState({
      termino: termino,
      pagina: 1
    }, () => {
      this.consultarApi();
    })
  }
  render() {
    return (
      <div className="app container">
        <div className="jumbotron">
          <p className="lead text-center">Buscador de Imagenes</p>
          <Buscador 
            datosBusqueda={this.datosBusqueda}
          />
        </div>
          <div className='row justify-content-center'>
            <Resultados 
              imagenes={this.state.imagenes}
              paginaAnterior={this.paginaAnterior}
              paginaSiguiente={this.paginaSiguiente}
            />
          </div>
      </div>
    );
  }
}

export default App;
