import { useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile,
} from 'firebase/auth';
import { auth, emailsAdmin, MENSAJE_SIN_FIREBASE } from '../firebase/config';
import { AuthContext } from './AuthContext';

const ERRORES = {
  'auth/invalid-email': 'El email no es válido.',
  'auth/invalid-credential': 'Email o contraseña incorrectos.',
  'auth/user-not-found': 'Email o contraseña incorrectos.',
  'auth/wrong-password': 'Email o contraseña incorrectos.',
  'auth/email-already-in-use': 'Ya existe una cuenta con ese email.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/too-many-requests': 'Demasiados intentos. Probá de nuevo en unos minutos.',
  'auth/network-request-failed': 'No hay conexión con el servidor. Revisá tu internet.',
};

const traducirError = (error) => ERRORES[error.code] || error.message || 'Ocurrió un error inesperado.';

const verificarAuth = () => {
  if (!auth) throw new Error(MENSAJE_SIN_FIREBASE);
};

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(Boolean(auth));

  useEffect(() => {
    if (!auth) return undefined;
    return onAuthStateChanged(auth, (usuarioFirebase) => {
      setUsuario(usuarioFirebase);
      setCargando(false);
    });
  }, []);

  const valor = useMemo(() => {
    const login = async (email, password) => {
      verificarAuth();
      try {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } catch (error) {
        throw new Error(traducirError(error), { cause: error });
      }
    };

    const registro = async (nombre, email, password) => {
      verificarAuth();
      try {
        const credencial = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(credencial.user, { displayName: nombre.trim() });
        setUsuario({ ...credencial.user, displayName: nombre.trim() });
      } catch (error) {
        throw new Error(traducirError(error), { cause: error });
      }
    };

    const logout = () => (auth ? signOut(auth) : Promise.resolve());

    return {
      usuario,
      cargando,
      estaLogueado: Boolean(usuario),
      esAdmin: Boolean(usuario?.email && emailsAdmin.includes(usuario.email.toLowerCase())),
      login,
      registro,
      logout,
    };
  }, [usuario, cargando]);

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
