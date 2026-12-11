
import { useEffect, useRef, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Menu
} from "lucide-react";

import "./VideoPlayer.css";

let youtubeApiPromise = null;

function carregarYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }

  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve, reject) => {
      const callbackAnterior = window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = () => {
        try {
          if (callbackAnterior) callbackAnterior();
        } finally {
          resolve(window.YT);
        }
      };

      let script = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );

      if (!script) {
        script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";

        script.onerror = () => {
          youtubeApiPromise = null;
          reject(
            new Error("Não foi possível carregar a API do YouTube.")
          );
        };

        document.body.appendChild(script);
      }
    });
  }

  return youtubeApiPromise;
}

function obterYoutubeId(link) {
  try {
    const url = new URL(link);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.slice(1);
    }

    return url.searchParams.get("v");
  } catch {
    return null;
  }
}

function VideoPlayer({
  filme,
  onClose,
  progressoInicial,
  onSalvarProgresso,
}) {
  const episodios = filme.episodios || [];

  const [episodioAtual, setEpisodioAtual] = useState(
    progressoInicial?.episodioIndex ?? 0
  );

  const [menuAberto, setMenuAberto] = useState(false);

  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const salvarRef = useRef(onSalvarProgresso);

  salvarRef.current = onSalvarProgresso;

  // Atualiza o episódio quando o filme muda
  useEffect(() => {
    const indiceInicial = progressoInicial?.episodioIndex ?? 0;

    setEpisodioAtual(
      Math.min(
        Math.max(indiceInicial, 0),
        Math.max(episodios.length - 1, 0)
      )
    );

    setMenuAberto(false);
  }, [filme.id]);

  // Fechar player ou menu com ESC
  useEffect(() => {
    function fecharComEscape(event) {
      if (event.key === "Escape") {
        if (menuAberto) {
          setMenuAberto(false);
        } else {
          onClose();
        }
      }
    }

    window.addEventListener("keydown", fecharComEscape);

    return () => {
      window.removeEventListener("keydown", fecharComEscape);
    };
  }, [onClose, menuAberto]);

  const episodio = episodios[episodioAtual];

  const videoId = episodio
    ? obterYoutubeId(episodio.video)
    : null;

  const tempoParaRetomar =
    progressoInicial?.episodioIndex === episodioAtual
      ? progressoInicial.tempo || 0
      : 0;

  // Inicialização e controle do YouTube
  useEffect(() => {
    if (!videoId || !containerRef.current) return;

    let ativo = true;
    let playerInstance = null;
    let intervalo = null;

    function salvarTempo(player) {
      if (!player || !salvarRef.current) return;

      try {
        const tempo = player.getCurrentTime();
        const duracao = player.getDuration();

        if (!Number.isFinite(tempo) || !Number.isFinite(duracao)) {
          return;
        }

        salvarRef.current({
          filmeId: filme.id,
          titulo: filme.titulo,
          imagem: filme.imagem,
          episodioIndex: episodioAtual,
          episodioNumero: episodio.numero,
          episodioTitulo: episodio.titulo,
          tempo,
          duracao,
          atualizadoEm: Date.now(),
        });
      } catch {
        // O player pode ainda não estar pronto.
      }
    }

    carregarYouTubeAPI()
      .then((YT) => {
        if (!ativo || !containerRef.current) return;

        playerInstance = new YT.Player(containerRef.current, {
          videoId,

          playerVars: {
            autoplay: 1,
            controls: 1,
            rel: 0,
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },

          events: {
            onReady: (event) => {
              if (!ativo) return;

              if (tempoParaRetomar > 0) {
                event.target.seekTo(tempoParaRetomar, true);
              }

              event.target.playVideo();
            },

            onStateChange: (event) => {
              if (!ativo) return;

              if (event.data === YT.PlayerState.PLAYING) {
                if (!intervalo) {
                  intervalo = setInterval(() => {
                    salvarTempo(playerInstance);
                  }, 5000);
                }
              } else {
                if (intervalo) {
                  clearInterval(intervalo);
                  intervalo = null;
                }

                salvarTempo(playerInstance);
              }
            },
          },
        });

        playerRef.current = playerInstance;
      })
      .catch((erro) => {
        if (ativo) {
          console.error("Erro ao carregar o player:", erro);
        }
      });

    return () => {
      ativo = false;

      if (intervalo) {
        clearInterval(intervalo);
      }

      salvarTempo(playerInstance);

      if (playerInstance && playerInstance.destroy) {
        playerInstance.destroy();
      }

      playerRef.current = null;
    };
  }, [
    videoId,
    filme.id,
    filme.titulo,
    filme.imagem,
    episodioAtual,
    episodio?.numero,
    episodio?.titulo,
    tempoParaRetomar,
  ]);

  // Episódio anterior
  function episodioAnterior() {
    setEpisodioAtual((atual) => Math.max(0, atual - 1));
  }

  // Próximo episódio
  function proximoEpisodio() {
    setEpisodioAtual((atual) =>
      Math.min(episodios.length - 1, atual + 1)
    );
  }

  // Selecionar episódio pelo menu
  function selecionarEpisodio(index) {
    setEpisodioAtual(index);
    setMenuAberto(false);
  }

  return (
    <div className="player-overlay">
      <div className="player-container">

        {/* Botão fechar player */}
        <button
          className="player-close"
          onClick={onClose}
          aria-label="Fechar player"
        >
          <X size={26} />
        </button>

        {/* Cabeçalho */}
        <div className="player-header">

          <div className="player-header-info">
            <span className="player-series">
              {filme.titulo}
            </span>

            {episodio && (
              <h2>
                Episódio {episodio.numero}: {episodio.titulo}
              </h2>
            )}
          </div>

          {/* Botão hamburger */}
          {episodios.length > 0 && (
            <button
              className="episodes-menu-button"
              onClick={() => setMenuAberto(true)}
              aria-label="Abrir lista de episódios"
              aria-expanded={menuAberto}
            >
              <Menu size={22} />
              <span>Episódios</span>
            </button>
          )}

        </div>

        {/* Vídeo */}
        {videoId ? (
          <div className="player-video">
            <div
              ref={containerRef}
              className="youtube-player"
            />
          </div>
        ) : (
          <div className="player-empty">
            <p>
              {episodios.length === 0
                ? "Nenhum episódio cadastrado ainda."
                : "Não foi possível carregar este vídeo."}
            </p>
          </div>
        )}

        {/* Menu lateral de episódios */}
        {episodios.length > 0 && (
          <>

            {/* Fundo escuro */}
            {menuAberto && (
              <div
                className="episodes-sidebar-backdrop"
                onClick={() => setMenuAberto(false)}
              />
            )}

            {/* Menu */}
            <div
              className={`episodes-sidebar ${
                menuAberto ? "episodes-sidebar-open" : ""
              }`}
              aria-hidden={!menuAberto}
            >

              {/* Cabeçalho do menu */}
              <div className="episodes-sidebar-header">

                <div>
                  <h3>Episódios</h3>

                  <span>
                    {episodios.length} episódios disponíveis
                  </span>
                </div>

                <button
                  onClick={() => setMenuAberto(false)}
                  aria-label="Fechar episódios"
                  tabIndex={menuAberto ? 0 : -1}
                >
                  <X size={23} />
                </button>

              </div>

              {/* Navegação */}
              <div className="episodes-sidebar-navigation">

                <button
                  onClick={episodioAnterior}
                  disabled={episodioAtual === 0}
                  tabIndex={menuAberto ? 0 : -1}
                >
                  <ChevronLeft size={18} />
                  Anterior
                </button>

                <span>
                  {episodioAtual + 1} / {episodios.length}
                </span>

                <button
                  onClick={proximoEpisodio}
                  disabled={
                    episodioAtual === episodios.length - 1
                  }
                  tabIndex={menuAberto ? 0 : -1}
                >
                  Próximo
                  <ChevronRight size={18} />
                </button>

              </div>

              {/* Lista de episódios */}
              <div className="episodes-sidebar-list">

                {episodios.map((item, index) => (
                  <button
                    key={`${item.numero}-${index}`}
                    className={
                      index === episodioAtual
                        ? "episode-item episode-active"
                        : "episode-item"
                    }
                    onClick={() => selecionarEpisodio(index)}
                    tabIndex={menuAberto ? 0 : -1}
                  >

                    <span className="episode-number">
                      EP. {item.numero}
                    </span>

                    <span className="episode-title">
                      {item.titulo}
                    </span>

                    {index === episodioAtual && (
                      <span className="episode-playing">
                        <span />
                        Assistindo
                      </span>
                    )}

                  </button>
                ))}

              </div>

            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default VideoPlayer;
