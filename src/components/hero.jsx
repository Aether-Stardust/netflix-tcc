
import { useState } from "react";
import { Play, Info, Plus, Check } from "lucide-react";
import "./hero.css";

function obterYoutubeId(link) {
  try {
    const url = new URL(link);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.slice(1).split("/")[0];
    }

    if (
      url.hostname.includes("youtube.com") ||
      url.hostname.includes("youtube-nocookie.com")
    ) {
      if (url.pathname.includes("/embed/")) {
        return url.pathname.split("/embed/")[1].split("/")[0];
      }

      if (url.pathname.includes("/shorts/")) {
        return url.pathname.split("/shorts/")[1].split("/")[0];
      }

      return url.searchParams.get("v");
    }

    return null;
  } catch {
    return null;
  }
}

function Hero({ filme, isFavorite, onToggleFavorite }) {
  const [failedVideoId, setFailedVideoId] = useState(null);

  if (!filme) return null;

  const videoDisponivel = filme.video && failedVideoId !== filme.id;

  const youtubeId = videoDisponivel
    ? obterYoutubeId(filme.video)
    : null;

  const isYoutube = Boolean(youtubeId);

  const youtubeSrc = isYoutube
  ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3`
  : "";

  return (
    <section className="hero">
      {videoDisponivel && isYoutube ? (
        <iframe
          key={filme.id}
          className="hero-youtube-backdrop"
          src={youtubeSrc}
          title={`Vídeo de ${filme.titulo}`}
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex="-1"
        />
      ) : videoDisponivel && !isYoutube ? (
        <video
          key={`${filme.id}-${filme.video}`}
          className="hero-backdrop"
          src={filme.video}
          poster={filme.imagem}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setFailedVideoId(filme.id)}
          aria-hidden="true"
        />
      ) : (
        <img
          className="hero-backdrop"
          src={filme.imagem}
          alt=""
          aria-hidden="true"
        />
      )}

      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <h1 id="movie-title" className="hero-title">
          {filme.titulo}
          <span className="play-triangle">▶</span>
        </h1>

        <div className="hero-metadata">
          <span id="movie-match" className="match">97% Match</span>
          <span id="movie-year">{filme.ano}</span>
          <span className="tvma">{filme.classificacao}</span>
          <span id="movie-duration">{filme.duração}</span>
          <span id="movie-genre">{filme.genero}</span>
          <span className="hd">HD</span>
          <span className="hd">5.1</span>
        </div>

        <h2 id="movie-subtitle" className="hero-subtitle">
          {filme.destaque}
        </h2>

        <p id="movie-description" className="hero-description">
          {filme.descrição}
        </p>

        <div className="hero-actions">
          <button className="play-button">
            <Play size={19} fill="currentColor" />
            Reproduzir
          </button>

          <button className="more-button">
            <Info size={20} />
            Mais informações
          </button>

          <button
            className="favorite-button"
            onClick={() => onToggleFavorite(filme)}
            aria-label={
              isFavorite
                ? "Remover da Minha Lista"
                : "Adicionar à Minha Lista"
            }
            title={
              isFavorite
                ? "Remover da Minha Lista"
                : "Adicionar à Minha Lista"
            }
          >
            {isFavorite ? <Check size={22} /> : <Plus size={22} />}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
