
import React, { useState, useEffect } from 'react';
import './PokemonGallery.css';

// === COMPONENTE DE LA POKEDEX ===

const PokemonGallery = () => {

  // === ESTADOS ===

  // Arreglo para guardar los Pokemon
  const [pokemons, setPokemons] = useState([]);

  // Posicion del Pokemon actual
  const [currentIndex, setCurrentIndex] = useState(0);

  // Estado de carga
  const [loading, setLoading] = useState(true);

  // Estado para detectar errores
  const [error, setError] = useState(null);


  // === CONEXION CON LA API ===

  useEffect(() => {

    const fetchPokemons = async () => {

      try {

        // Obtener los 151 Pokémon de Kanto
        const response = await fetch(
          'https://pokeapi.co/api/v2/pokemon?limit=151&offset=0'
        );

        if (!response.ok) {
          throw new Error('Error al conectar con PokeAPI');
        }

        const data = await response.json();
        const results = data.results;

        // Obtener los detalles de cada Pokemon
        const detailedPokemons = await Promise.all(
          results.map(async (pokemon) => {

            const res = await fetch(pokemon.url);

            if (!res.ok) {
              throw new Error('Error al cargar un Pokemon');
            }

            return await res.json();

          })
        );

        // Guardar los Pokemon obtenidos
        setPokemons(detailedPokemons);

      } catch (error) {

        console.error('Error al obtener Pokemon:', error);
        setError('No se pudieron cargar los Pokemon.');

      } finally {

        setLoading(false);

      }

    };

    fetchPokemons();

  }, []);


  // === FUNCIONES DE NAVEGACION ===

  // Avanzar al siguiente Pokemon
  const nextPokemon = () => {

    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % pokemons.length
    );

  };

  // Retroceder al Pokemon anterior
  const prevPokemon = () => {

    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + pokemons.length) % pokemons.length
    );

  };


  // === PANTALLAS DE CARGA ===

  if (loading) {
    return (
      <div className="pokemon-loader">
        Cargando Pokédex...
      </div>
    );
  }

  if (error) {
    return (
      <div className="pokemon-loader">
        {error}
      </div>
    );
  }

  if (pokemons.length === 0) {
    return (
      <div className="pokemon-loader">
        No se encontraron Pokémon.
      </div>
    );
  }


  // === POKEMON ACTUAL ===

  const currentPokemon = pokemons[currentIndex];

  // Obtener imagen oficial del Pokemon
  const imagen =
    currentPokemon.sprites.other['official-artwork'].front_default
    || currentPokemon.sprites.front_default;


  // === INTERFAZ JSX ===

  return (
    <div className="pokemon-gallery-container">

      <h2>Pokédex - Primera Generación</h2>

      {/* === CARTA POKEMON === */}

      <div className="pokemon-card">

        {/* Nombre del Pokemon */}
        <h3 className="pokemon-name">
          {currentPokemon.name.toUpperCase()}
        </h3>

        {/* Imagen del Pokemon */}
        <img
          src={imagen}
          alt={currentPokemon.name}
          className="pokemon-image"
        />

        {/* Estadisticas del Pokemon */}
        <div className="pokemon-details">

          <p>
            Tipo: {currentPokemon.types
              .map(t => t.type.name)
              .join(' / ')}
          </p>

          <p>
            Experiencia base: {currentPokemon.base_experience}
          </p>

          <p>
            Altura: {currentPokemon.height / 10} m
          </p>

          <p>
            Peso: {currentPokemon.weight / 10} kg
          </p>

          <p>
            HP: {currentPokemon.stats[0].base_stat}
          </p>

          <p>
            Ataque: {currentPokemon.stats[1].base_stat}
          </p>

          <p>
            Defensa: {currentPokemon.stats[2].base_stat}
          </p>

        </div>

      </div>


      {/* === BOTONES DE NAVEGACION === */}

      <div className="pokemon-navigation">

        {/* Pokemon anterior */}
        <button
          onClick={prevPokemon}
          aria-label="Pokémon anterior"
        >
          &#10094;
        </button>

        {/* Contador */}
        <span>
          {currentIndex + 1} / {pokemons.length}
        </span>

        {/* Siguiente Pokemon */}
        <button
          onClick={nextPokemon}
          aria-label="Siguiente Pokémon"
        >
          &#10095;
        </button>

      </div>

    </div>
  );

};

export default PokemonGallery;
