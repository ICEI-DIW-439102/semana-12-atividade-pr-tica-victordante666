# Atividade Prática 12 - Catálogo de Filmes com TMDB

## Informações do trabalho

- Nome: Victor Dante Fonseca Oliveira
- Matrícula: 909385
- Proposta de projeto escolhida: Catálogo de filmes
- Breve descrição sobre o projeto: A aplicação faz uma requisição via Fetch API ao endpoint de filmes populares do TMDB, recebendo os dados em formato JSON. Em seguida, esses dados são tratados e convertidos em objetos com as informações de cada filme (título, ano, nota e sinopse). Por fim, os filmes são renderizados dinamicamente na tela como cards, dentro do container `movie-list`.

## Endpoint utilizado

Filmes populares (`/movie/popular`)

## Fluxo da aplicação

requisição → tratamento → renderização

A aplicação faz uma requisição com Fetch API para o endpoint de filmes populares do TMDB. A resposta é convertida em JSON e o array de resultados é percorrido para gerar um card para cada filme, contendo poster, título, ano de lançamento, nota média e uma breve sinopse. Os cards são inseridos dinamicamente no container `movie-list`. Também é possível pesquisar filmes pelo nome, o que refaz a requisição para o endpoint de busca da API e atualiza a lista exibida.

## Registros do trabalho

### Print - Lista de filmes carregada



![Lista de filmes carregada](public/assets/Prints/print-lista.jpeg)



### Print - Resultado após usar a pesquisa/filtro



![Resultado da busca](public/assets/Prints/print-pesquisa.jpeg)



## Ferramentas empregadas

- Visual Studio Code
- Navegador da Internet (Console/DevTools)
- Git e GitHub / GitHub Classroom
- The Movie DB API