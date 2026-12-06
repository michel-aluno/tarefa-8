import React, { useEffect, useState } from 'react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { buscarPokemon } from '../services/api.js';

export default function Buscar() {
  const [texto, setTexto] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [estado, setEstado] = useState('loading');

  useEffect(() => {
    let ativo = true;

    async function carregarInicial() {
      try {
        const dados = await buscarPokemon('pikachu');
        if (ativo) {
          setPokemon(dados);
          setEstado('success');
        }
      } catch {
        if (ativo) setEstado('error');
      }
    }

    carregarInicial();
    return () => { ativo = false; };
  }, []);

  async function enviar(evento) {
    evento.preventDefault();
    const nome = texto.trim();
    if (!nome) return;

    setEstado('loading');
    setPokemon(null);
    try {
      const dados = await buscarPokemon(nome);
      setPokemon(dados);
      setEstado(dados ? 'success' : 'notfound');
    } catch {
      setEstado('error');
    }
  }

  function limpar() {
    setTexto('');
    setPokemon(null);
    setEstado('idle');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Buscar Pokémon</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Digite um nome em inglês ou número.</p>
      </div>
      <Card>
        <form onSubmit={enviar} className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="nome" className="sr-only">Nome ou número</label>
          <input id="nome" value={texto} onChange={(evento) => setTexto(evento.target.value)} placeholder="Ex.: pikachu ou 25" className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:ring-2 focus:ring-blue-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          <Button type="submit" disabled={estado === 'loading'}>Buscar</Button>
        </form>
      </Card>
      {estado === 'loading' && <Card><p role="status">Carregando dados...</p></Card>}
      {estado === 'error' && <Card><p role="alert" className="text-red-700 dark:text-red-300">Não foi possível consultar a API. Tente novamente.</p></Card>}
      {estado === 'notfound' && <Card><p>Pokémon não encontrado. Confira o nome ou número.</p><div className="mt-4"><Button variant="secondary" onClick={limpar}>Limpar busca</Button></div></Card>}
      {estado === 'success' && pokemon && (
        <Card>
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            {pokemon.sprites?.front_default && <img src={pokemon.sprites.front_default} alt={'Imagem de ' + pokemon.name} width="160" height="160" className="h-40 w-40 object-contain" />}
            <div className="w-full min-w-0">
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">Nº {pokemon.id}</p>
              <h2 className="mt-1 text-3xl font-bold capitalize">{pokemon.name}</h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Tipo: {pokemon.types.map((entrada) => entrada.type.name).join(', ')}</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300">Altura: {pokemon.height / 10} m · Peso: {pokemon.weight / 10} kg</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
