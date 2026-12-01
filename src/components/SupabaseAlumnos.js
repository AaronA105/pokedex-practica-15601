

import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import './SupabaseAlumnos.css';


const SupabaseAlumnos = () => {

  // === ESTADOS ===

  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');

  const [session, setSession] = useState(null);
  const [verificandoSesion, setVerificandoSesion] = useState(true);

  const [alumnos, setAlumnos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [ingresando, setIngresando] = useState(false);
  const [error, setError] = useState('');


  // === REVISAR LA SESION ===

  useEffect(() => {

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((event, nuevaSesion) => {

        setSession(nuevaSesion);
        setVerificandoSesion(false);

        if (!nuevaSesion) {
          setAlumnos([]);
        }

      });

    return () => {
      subscription.unsubscribe();
    };

  }, []);


  // === CONSULTAR ALUMNOS ===

  const usuarioId = session?.user?.id;

  useEffect(() => {

    if (!usuarioId) return;

    let activo = true;

    const obtenerAlumnos = async () => {

      setCargando(true);
      setError('');

      const { data, error: consultaError } = await supabase
        .from('alumnos')
        .select('id, nombre, matricula, grupo')
        .order('id', { ascending: true });

      if (!activo) return;

      if (consultaError) {
        setError(consultaError.message);
      } else {
        setAlumnos(data || []);
      }

      setCargando(false);

    };

    obtenerAlumnos();

    return () => {
      activo = false;
    };

  }, [usuarioId]);


  // === INICIAR SESION ===

  const iniciarSesion = async (e) => {

    e.preventDefault();

    setIngresando(true);
    setError('');

    const { error: loginError } =
      await supabase.auth.signInWithPassword({
        email: correo,
        password: contrasena
      });

    if (loginError) {
      setError(loginError.message);
    } else {
      setContrasena('');
    }

    setIngresando(false);

  };


  // === CERRAR SESION ===

  const cerrarSesion = async () => {

    const { error: logoutError } =
      await supabase.auth.signOut();

    if (logoutError) {
      setError(logoutError.message);
    }

  };


  // === INTERFAZ ===

  return (
    <div className="supabase-container">

      <h2>Registro de Alumnos</h2>

      {error && (
        <p role="alert">{error}</p>
      )}

      {verificandoSesion ? (

        <p>Verificando sesión...</p>

      ) : !session ? (

        // === FORMULARIO DE INICIO DE SESION ===

        <form onSubmit={iniciarSesion}>

          <h3>Iniciar sesión</h3>

          <div>
            <label htmlFor="correo">Correo electrónico</label>
            <input
              id="correo"
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="Correo electrónico"
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label htmlFor="contrasena">Contraseña</label>
            <input
              id="contrasena"
              type="password"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              placeholder="Contraseña"
              autoComplete="current-password"
              required
            />
          </div>

          <button type="submit" disabled={ingresando}>
            {ingresando ? 'Ingresando...' : 'Iniciar sesión'}
          </button>

        </form>

      ) : (

        // === MOSTRAR ALUMNOS ===

        <div className="supabase-datos">

          <p>Sesión iniciada correctamente</p>

          <button onClick={cerrarSesion}>
            Cerrar sesión
          </button>

          <h3>Alumnos registrados</h3>

          {cargando ? (

            <p>Cargando alumnos...</p>

          ) : (

            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Matrícula</th>
                  <th>Grupo</th>
                </tr>
              </thead>

              <tbody>
                {alumnos.length > 0 ? (

                  alumnos.map((alumno) => (
                    <tr key={alumno.id}>
                      <td>{alumno.nombre}</td>
                      <td>{alumno.matricula}</td>
                      <td>{alumno.grupo}</td>
                    </tr>
                  ))

                ) : (

                  <tr>
                    <td colSpan="3">
                      No hay alumnos disponibles.
                    </td>
                  </tr>

                )}
              </tbody>
            </table>

          )}

        </div>

      )}

    </div>
  );

};

export default SupabaseAlumnos;
