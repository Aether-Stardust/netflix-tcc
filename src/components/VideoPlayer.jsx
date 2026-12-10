
import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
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
          reject(new Error("Não foi possível carregar a API do YouTube."));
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

  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const salvarRef = useRef(onSalvarProgresso);

  salvarRef.current = onSalvarProgresso;

  useEffect(() => {
    const indiceInicial = progressoInicial?.episodioIndex ?? 0;

    setEpisodioAtual(
      Math.min(Math.max(indiceInicial, 0), episodios.length - 1)
    );
  }, [filme.id]);

  useEffect(() => {
    function fecharComEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", fecharComEscape);

    return () => {
      window.removeEventListener("keydown", fecharComEscape);
    };
  }, [onClose]);

  const episodio = episodios[episodioAtual];
  const videoId = episodio ? obterYoutubeId(episodio.video) : null;

  const tempoParaRetomar =
    progressoInicial?.episodioIndex === episodioAtual
      ? progressoInicial.tempo || 0
      : 0;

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

  function episodioAnterior() {
    setEpisodioAtual((atual) => Math.max(0, atual - 1));
  }

  function proximoEpisodio() {
    setEpisodioAtual((atual) =>
      Math.min(episodios.length - 1, atual + 1)
    );
  }

  return (
    <div className="player-overlay">
      <div className="player-container">
        <button
          className="player-close"
          onClick={onClose}
          aria-label="Fechar player"
        >
          <X size={26} />
        </button>

        <div className="player-header">
          <span className="player-series">{filme.titulo}</span>

          {episodio && (
            <h2>
              Episódio {episodio.numero}: {episodio.titulo}
            </h2>
          )}
        </div>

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

        {episodios.length > 0 && (
          <div className="player-episodes">
            <div className="player-navigation">
              <button
                onClick={episodioAnterior}
                disabled={episodioAtual === 0}
              >
                <ChevronLeft size={18} />
                Anterior
              </button>

              <span>
                {episodioAtual + 1} / {episodios.length}
              </span>

              <button
                onClick={proximoEpisodio}
                disabled={episodioAtual === episodios.length - 1}
              >
                Próximo
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="episode-list">
              {episodios.map((item, index) => (
                <button
                  key={`${item.numero}-${index}`}
                  className={
                    index === episodioAtual ? "episode-active" : ""
                  }
                  onClick={() => setEpisodioAtual(index)}
                >
                  <span>EP. {item.numero}</span>
                  {item.titulo}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default VideoPlayer;
