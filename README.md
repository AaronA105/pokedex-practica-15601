# Pokédex y componentes en React

Proyecto de práctica creado con React. Incluye varios botones para mostrar componentes, una galería de imágenes, una Pokédex con los primeros 151 Pokémon y una sección de alumnos conectada a Supabase.

## Requisitos

- Node.js y npm

## Ejecutar en local

```bash
npm install
```

Copia `.env.example` como `.env.local` y agrega las credenciales de tu proyecto de Supabase. La aplicación necesita estas variables para inicializar el cliente; la sección de alumnos requiere credenciales válidas y la configuración correspondiente en Supabase.

```bash
npm start
```

Abre [http://localhost:3000](http://localhost:3000).

La Pokédex obtiene sus datos e imágenes de [PokéAPI](https://pokeapi.co/) y necesita conexión a Internet.
