import React from 'react';
import { NavLink } from 'react-router-dom';
import Button from './Button.jsx';
import { useTheme } from '../hooks/useTheme.js';

const estiloLink = ({ isActive }) =>
  'rounded px-3 py-2 text-sm font-medium ' +
  (isActive ? 'bg-blue-700 text-white' : 'text-blue-100 hover:bg-blue-800 hover:text-white');

export default function Header() {
  const { tema, alternarTema } = useTheme();

  return (
    <header className="bg-blue-900">
      <nav aria-label="Navegação principal" className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-bold text-white">Catálogo Pokémon</span>
        <div className="flex flex-wrap items-center gap-1">
          <NavLink to="/" end className={estiloLink}>Home</NavLink>
          <NavLink to="/buscar" className={estiloLink}>Buscar</NavLink>
          <NavLink to="/sobre" className={estiloLink}>Sobre</NavLink>
          <Button variant="secondary" onClick={alternarTema}>
            {tema === 'light' ? 'Tema escuro' : 'Tema claro'}
          </Button>
        </div>
      </nav>
    </header>
  );
}
