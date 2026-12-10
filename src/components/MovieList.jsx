
import { useRef } from "react";
import MovieCard from "./MovieCard";
import "./Movielist.css";

function MovieList({ filmes = [], onSelectMovie, titulo = "Em Alta" }) {
  const listaRef = useRef(null);

  // Repete os conteúdos sem modificar seus IDs originais
  const filmesVisiveis = (
  titulo === "Minha Lista" || titulo === "Resultados da pesquisa" || titulo === "Criadores e Estúdios" || titulo === "Continuar Assistindo"
    ? filmes
    : [...filmes, ...filmes, ...filmes]
).map((filme, index) => ({
  filme,
  chave: `${filme.id}-${index}`,
}));

  function moverLista(direcao) {
    const lista = listaRef.current;

    if (lista) {
      const larguraItem = 180 + 16;

      lista.scrollBy({
        left: direcao * larguraItem,
        behavior: "smooth",
      });
    }
  }

  return (
    <div className="movie-list">
      <h2>{titulo}</h2>

      {filmes.length === 0 ? (
        <p>Nenhum conteúdo encontrado nesta seção.</p>
      ) : (
        <div className="movie-carousel">
          <button
            className="seta seta-esquerda"
            onClick={() => moverLista(-1)}
            aria-label="Conteúdos anteriores"
          >
            &#10094;
          </button>

          <div className="movies" ref={listaRef}>
            {filmesVisiveis.map((item) => (
              <MovieCard
                key={item.chave}
                filme={item.filme}
                onSelectMovie={onSelectMovie}
              />
            ))}
          </div>

          <button
            className="seta seta-direita"
            onClick={() => moverLista(1)}
            aria-label="Próximos conteúdos"
          >
            &#10095;
          </button>
        </div>
      )}
    </div>
  );
}

export default MovieList;