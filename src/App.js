
import React, { useState } from 'react';

// Importamos nuestros componentes
import ComponenteMsg from './components/ComponenteMsg';
import ComponenteFrm from './components/ComponenteFrm';
import PokemonGallery from './components/PokemonGallery';
import SupabaseAlumnos from './components/SupabaseAlumnos';

// Importamos estilos
import './App.css';

function App() {

  // === ESTADOS ===

  const [showComponenteMsg, setShowComponenteMsg] = useState(false);

  const [showComponenteFrm, setShowComponenteFrm] = useState(false);

  const [showPokemonGallery, setShowPokemonGallery] = useState(false);

  const [showSupabase, setShowSupabase] = useState(false);


  // === FUNCIONES ===

  // Primer boton
  const handleClick = () => {
    setShowComponenteMsg(prevState => !prevState);
  };

  // Segundo boton
  const handleToggleFrm = () => {
    setShowComponenteFrm(prevState => !prevState);
  };

  // Tercer boton
  const handleTogglePokemon = () => {
    setShowPokemonGallery(prevState => !prevState);
  };

  // Cuarto boton
  const handleToggleSupabase = () => {
    setShowSupabase(prevState => !prevState);
  };


  // === INTERFAZ JSX ===

  return (
    <div className="App">

      <h1>Ejemplo de invocación de componentes</h1>

      {/* === PRIMER BOTON === */}

      <button onClick={handleClick}>
        {showComponenteMsg
          ? 'Ocultar Componente'
          : 'Mostrar Componente'}
      </button>

      {showComponenteMsg && <ComponenteMsg />}


      {/* === SEGUNDO BOTON === */}

      <div style={{ marginTop: '45px' }}>

        <button onClick={handleToggleFrm}>
          {showComponenteFrm
            ? 'Ocultar Galería'
            : 'Mostrar Galería'}
        </button>

        {showComponenteFrm && <ComponenteFrm />}

      </div>


      {/* === TERCER BOTON === */}

      <div style={{ marginTop: '45px' }}>

        <button onClick={handleTogglePokemon}>
          {showPokemonGallery
            ? 'Ocultar Pokémon'
            : 'Mostrar Pokémon'}
        </button>

        {showPokemonGallery && <PokemonGallery />}

      </div>


      {/* === CUARTO BOTON: SUPABASE === */}

      <div style={{ marginTop: '45px' }}>

        <button onClick={handleToggleSupabase}>
          {showSupabase
            ? 'Ocultar Supabase'
            : 'Mostrar Supabase'}
        </button>

        {showSupabase && <SupabaseAlumnos />}

      </div>

    </div>
  );
}

export default App;
