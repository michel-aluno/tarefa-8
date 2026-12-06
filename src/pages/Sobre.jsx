import React from 'react';
import Card from '../components/Card.jsx';

export default function Sobre() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold">Sobre o projeto</h1>
      <Card>
        <h2 className="text-xl font-bold">Catálogo Pokémon</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Aplicação acadêmica para praticar React, rotas, componentes, estilos responsivos e consumo de API pública.</p>
      </Card>
      <Card>
        <h2 className="text-xl font-bold">Como funciona</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">A página Buscar consulta a PokéAPI pelo nome ou número informado. A interface informa quando está carregando, quando não encontra um resultado ou quando ocorre um erro de conexão.</p>
      </Card>
    </div>
  );
}
