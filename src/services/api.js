export async function buscarPokemon(nome) {
  const resposta = await fetch(
    'https://pokeapi.co/api/v2/pokemon/' + encodeURIComponent(nome.toLowerCase()) + '/'
  );

  if (resposta.status === 404) return null;
  if (!resposta.ok) throw new Error('Falha ao consultar a API.');

  return resposta.json();
}
