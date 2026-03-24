/**
 * Index.tsx
 * Página de redireccionamiento.
 * Redirige automáticamente a la página principal de obras ("/").
 */

import { Navigate } from 'react-router-dom';
// Componente que redirige a la página de obras
export default function Index() { return <Navigate to="/" replace />; }
