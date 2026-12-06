import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card.jsx';

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-900 px-6 py-12 text-white sm:px-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">Projeto final React</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold sm:text-5xl">Explore o mundo Pokémon</h1>
        <p className="mt-4 max-w-xl text-blue-100">Encontre um Pokémon pelo nome ou número e descubra seus tipos, altura e peso com dados da PokéAPI.</p>
        <Link to="/buscar" className="mt-7 inline-block rounded-lg bg-white px-5 py-3 font-semibold text-blue-800 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white">Começar a busca</Link>
      </section>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <h2 className="text-xl font-bold">Busca rápida</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Digite o nome em inglês ou o número de um Pokémon. Os dados são carregados diretamente da API pública.</p>
        </Card>
        <Card>
          <h2 className="text-xl font-bold">Seu tema, sua escolha</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Alterne entre claro e escuro. A preferência fica salva neste navegador.</p>
        </Card>
      </div>
    </div>
  );
}
