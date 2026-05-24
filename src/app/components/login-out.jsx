
'use client'; // Asegúrate de que esté arriba si usas Next.js App Router

import { createClient } from '../utils/supabase/client';
import { useRouter } from 'next/navigation';

export default function LogoutButton({ className }) {
  const supabase = createClient();
  const router = useRouter();

  const handleLogout = async () => {
    // 1. Le decimos a Supabase que destruya la sesión actual
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Error al cerrar sesión:', error.message);
      return;
    }

    // 2. ¡El paso clave que a veces le falta a los clientes! 
    // Forzamos un refresco para limpiar cookies/caché y mandamos al usuario al login
    router.refresh();
    router.push('/login'); 
  };

  return (
    <button
      onClick={handleLogout}
      className={`px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition ${className || ''}`}
    >
      Cerrar Sesión
    </button>
  );
}