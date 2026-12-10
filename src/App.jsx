
import VideoPlayer from "./components/VideoPlayer";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import Navbar from "./components/navbar";
import MovieList from "./components/MovieList";
import Login from "./pages/login";
import Register from "./pages/register";
import Hero from "./components/hero";

function HomePage() {
  const { user } = useAuth();
  const [playerAberto, setPlayerAberto] = useState(false);

  // CATÁLOGO
  const filmes = [
    {
      id: 1,
      titulo: "Underverse",
      tipo: "serie",
      ano: 2016,
      genero: "Animação / Aventura",
      duração: "Episódios",
      classificacao: "13+",
      destaque: "Uma história que atravessa universos.",
      descrição:
        "O multiverso de Undertale está longe de ser um lugar tranquilo. Diferentes versões de personagens e universos alternativos se cruzam em uma história marcada por conflitos, alianças inesperadas e ameaças que podem colocar diversas realidades em risco. Criada por Jakei, Underverse expande o universo de suas animações e de XTale.",
      imagem: "https://media.discordapp.net/attachments/1133404898910806027/1579927675215159427/IMG_0fd67aae-2380-4138-8a6e-10eeef160049.webp?ex=6b199dcf&is=6b184c4f&hm=179042c841e39cce11739f32c5c7383c556d4b1e5bf4f1153b1e58192ea07636&format=webp",
      video: "https://www.youtube.com/watch?v=dPAPmzV_qAE&list=RDdPAPmzV_qAE&start_radio=1",
      estudio: "Jakei",
      episodios: [
        {
          numero: "T1 - Prólogo",
          titulo: "Truce",
          video: "https://youtu.be/KN_HV31bSGs"
        },
        {
          numero: "T1 - 0.0",
          titulo: "0.0",
          video: "https://youtu.be/CrtVUIpFol4"
        },
        {
          numero: "T1 - 0.1",
          titulo: "0.1",
          video: "https://youtu.be/gmepZP0070U"
        },
        {
          numero: "T1 - 0.2",
          titulo: "0.2",
          video: "https://youtu.be/q0VFZpEYgkE"
        },
        {
          numero: "T1 - Extra 1",
          titulo: "Xtra Scene 1",
          video: "https://youtu.be/Rf8MtX0vsCo"
        },
        {
          numero: "T1 - 0.3",
          titulo: "0.3 - Parte 1",
          video: "https://youtu.be/QRBOCpuT2r4"
        },
        {
          numero: "T1 - 0.3",
          titulo: "0.3 - Parte 2",
          video: "https://youtu.be/MA_o7lEs6cc"
        },
        {
          numero: "T1 - Extra 2",
          titulo: "Xtra Scene 2",
          video: "https://youtu.be/swlSB020gyE"
        },
        {
          numero: "T1 - 0.4",
          titulo: "0.4",
          video: "https://youtu.be/__T7CqkYKTE"
        },
        {
          numero: "T1 - Epílogo",
          titulo: "0.4 - Epílogo",
          video: "https://youtu.be/2ZCnXiB6X-M"
        },
        {
          numero: "T2 - Prólogo",
          titulo: "OWNERS",
          video: "https://youtu.be/LFDIF-JFQEo"
        },
        {
          numero: "T2 - 0.5",
          titulo: "0.5",
          video: "https://youtu.be/FygB1WMEzQQ"
        },
        {
          numero: "T2 - 0.6",
          titulo: "0.6",
          video: "https://youtu.be/y3Hs_Cvaneo"
        },
        {
          numero: "T2 - 0.7",
          titulo: "0.7 - Parte 1",
          video: "https://youtu.be/vRpQBcXX2oc"
        },
        {
          numero: "T2 - 0.7",
          titulo: "0.7 - Parte 2",
          video: "https://youtu.be/c_jqIZhACKM"
        },
        {
          numero: "T2 - 0.8",
          titulo: "0.8 - Parte 1",
          video: "https://youtu.be/tpvYmYL-cko"
        }
      ]
    },
    {
      id: 2,
      titulo: "XTale",
      tipo: "serie",
      ano: 2016,
      genero: "Animação / Aventura",
      duração: "Episódios",
      classificacao: "13+",
      destaque: "Nem todas as histórias seguem o roteiro.",
      descrição:
        "Em um universo alternativo de Undertale, XGaster busca criar uma realidade perfeita de acordo com seus próprios ideais. Entretanto, seus experimentos e o controle sobre os personagens acabam desencadeando acontecimentos que ameaçam mudar o destino daquele mundo. XTale apresenta a história que serve de base para vários acontecimentos de Underverse.",
      imagem: "https://m.media-amazon.com/images/M/MV5BZTQyNDRiMzEtYWZjNy00YzcwLWJjM2ItY2UxNDRlOGNlYjNkXkEyXkFqcGc@._V1_.jpg",
      video: "https://www.youtube.com/watch?v=bURhrqG_-gc",
      estudio: "Jakei",
      episodios: [
        {
          numero: "Timeline 0",
          titulo: "New Friend",
          video: "https://youtu.be/2fy8iWRqxGk"
        },
        {
          numero: "Timeline I",
          titulo: "Asriel",
          video: "https://youtu.be/KwjT6j2_Jko"
        },
        {
          numero: "Timeline II",
          titulo: "Asgore",
          video: "https://youtu.be/CJs71RXtty4"
        },
        {
          numero: "Timeline III",
          titulo: "Toriel",
          video: "https://youtu.be/Q4Fnbfaitq8"
        },
        {
          numero: "Timeline IV",
          titulo: "Muffet",
          video: "https://youtu.be/8oxA40O0_pU"
        },
        {
          numero: "Timeline V",
          titulo: "Undyne",
          video: "https://youtu.be/-0E-Sp6Abzs"
        },
        {
          numero: "Timeline VI",
          titulo: "Chara",
          video: "https://youtu.be/Qt8kN0fsKu0"
        },
        {
          numero: "Timeline VII",
          titulo: "Frisk",
          video: "https://youtu.be/_vzxQoy_ng8"
        },
        {
          numero: "Timeline VIII",
          titulo: "Mettaton",
          video: "https://youtu.be/aVnzAtQfDCA"
        },
        {
          numero: "Timeline IX",
          titulo: "Papyrus",
          video: "https://youtu.be/LbbvNipzY_w"
        },
        {
          numero: "Timeline X",
          titulo: "Cross",
          video: "https://youtu.be/9mjfqm3oYv0"
        }
      ]
    },
    {
      id: 3,
      titulo: "The Amazing Digital Circus",
      tipo: "serie",
      ano: 2023,
      genero: "Animação / Comédia",
      duração: "Episódios",
      classificacao: "14+",
      destaque: "Bem-vindo ao circo digital.",
      descrição:
        "Após entrar inesperadamente em um mundo de realidade virtual, uma mulher chamada Pomni se vê presa em um circo digital ao lado de outras cinco pessoas. Sob o comando de Caine, uma inteligência artificial excêntrica, o grupo precisa enfrentar aventuras absurdas enquanto tenta encontrar uma maneira de escapar daquele lugar.",
      imagem: "https://m.media-amazon.com/images/M/MV5BNDdhMTJmNDQtNTcxMC00NWVmLTg0NjMtZjVjNjU3MjVhOGEzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      video: "https://www.youtube.com/watch?v=iuaRQ5NQFq8&list=PLHovnlOusNLh54L845akohrin_sTOMfnA",
      estudio: "Glitch Productions",
      episodios: [
        {
          numero: 1,
          titulo: "Pilot",
          video: "https://youtu.be/HwAPLk_sQ3w"
        },
        {
          numero: 2,
          titulo: "Candy Carrier Chaos!",
          video: "https://youtu.be/4ofJpOEXrZs"
        },
        {
          numero: 3,
          titulo: "The Mystery of Mildenhall Manor",
          video: "https://youtu.be/bKjfw77cxeQ"
        },
        {
          numero: 4,
          titulo: "Fast Food Masquerade",
          video: "https://youtu.be/Q9KWcWKo2T8"
        },
        {
          numero: 5,
          titulo: "Untitled",
          video: "https://youtu.be/L4p2gN2CzsA"
        },
        {
          numero: 6,
          titulo: "They All Get Guns",
          video: "https://youtu.be/mOvhHim78YA"
        },
        {
          numero: 7,
          titulo: "Beach Episode",
          video: "https://youtu.be/oaOG1xOk7XY"
        },
        {
          numero: 8,
          titulo: "hjsakldfhl",
          video: "https://youtu.be/DMNlzf8PiEM"
        },
        {
          numero: 9,
          titulo: "Remember",
          video: "https://youtu.be/PVy-bcTsO8A"
        }
      ]
    },
    {
      id: 4,
      titulo: "Murder Drones",
      tipo: "serie",
      ano: 2021,
      genero: "Animação / Ficção científica",
      duração: "Episódios",
      classificacao: "14+",
      destaque: "Nem todos os drones são tão inofensivos.",
      descrição:
        "Após a extinção da humanidade em Copper 9, os drones operários tentam sobreviver em um planeta congelado. Porém, sua existência é ameaçada pelos drones de desmontagem, máquinas enviadas para eliminar todos os sobreviventes. Quando Uzi, uma jovem drone rebelde, conhece N, um dos drones enviados para destruí-la, os dois acabam envolvidos em acontecimentos que podem revelar segredos muito maiores sobre seu mundo.",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9pXrfKPyAR5y8XvNRuYmuFoj5JmSU-je89m9pDxiCBapgEZCLJninz36u&s=10",
      video: "https://www.youtube.com/watch?v=xIebUcOxkMg",
      estudio: "Glitch Productions",
      episodios: [
        {
          numero: 1,
          titulo: "Pilot",
          video: "https://youtu.be/mImFz8mkaHo"
        },
        {
          numero: 2,
          titulo: "Heartbeat",
          video: "https://youtu.be/7z8DO1KhPFo"
        },
        {
          numero: 3,
          titulo: "The Promening",
          video: "https://youtu.be/djsJqNAGMuY"
        },
        {
          numero: 4,
          titulo: "Cabin Fever",
          video: "https://youtu.be/63bUBEIhpNk"
        },
        {
          numero: 5,
          titulo: "Home",
          video: "https://youtu.be/rk0HBqSqpgg"
        },
        {
          numero: 6,
          titulo: "Dead End",
          video: "https://youtu.be/U7i6fi3z9Nk"
        },
        {
          numero: 7,
          titulo: "Mass Destruction",
          video: "https://youtu.be/EOqw86OGIB0"
        },
        {
          numero: 8,
          titulo: "Absolute End",
          video: "https://youtu.be/caR9ouipm8o"
        }
      ]
    },
    {
      id: 5,
      titulo: "The Gaslight District",
      tipo: "serie",
      ano: 2025,
      genero: "Comédia criminal sobrenatural",
      duração: "Episódios",
      classificacao: "14+",
      destaque: "Neste lugar, a morte é apenas o começo.",
      descrição:
        "Em uma cidade habitada por criminosos mortos-vivos, uma família de mafiosos tenta sobreviver em meio a conflitos, segredos e perigos. Em um mundo onde ninguém permanece morto, as consequências são tão imprevisíveis quanto seus habitantes.",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsYYB121zBv5B6iWUI9zpA-x2ZrdoIncCP6FD7owS4nHcnORx9Hb3qcHQ&s=10",
      video: "https://www.youtube.com/watch?v=07JmdlRkQmE",
      estudio: "Glitch Productions",
      episodios: [
        {
          numero: 1,
          titulo: "Pilot",
          video: "https://youtu.be/IC8KsZniulw"
        }
      ]
    },
    {
      id: 6,
      titulo: "Knights of Guinevere",
      tipo: "serie",
      ano: 2025,
      genero: "Ficção científica / Suspense psicológico",
      duração: "Episódios",
      classificacao: "14+",
      destaque: "No parque dos sonhos, nem tudo é o que parece.",
      descrição:
        "Em um futuro distante, Park Planet abriga um gigantesco parque de diversões que promete transformar sonhos em realidade. Nas regiões esquecidas abaixo de suas atrações, Frankie e Andi tentam encontrar uma oportunidade para mudar de vida. Quando Frankie encontra Guinevere, uma princesa androide danificada que serve como mascote do parque, os dois decidem levá-la aos laboratórios secretos para consertá-la. Porém, o que começa como uma oportunidade de escapar de suas vidas difíceis logo os aproxima de segredos sombrios escondidos por trás da fachada perfeita de Park Planet.",
      imagem: "https://m.media-amazon.com/images/M/MV5BNGU4MzQ3M2UtNjhiOS00MDg2LWJlMDktNGNhZjZlMjIyYWQ2XkEyXkFqcGc@._V1_.jpg",
      video: "https://www.youtube.com/watch?v=G4Df2vAnKZo",
      estudio: "Glitch Productions",
      episodios: [
        {
          numero: 1,
          titulo: "Pilot",
          video: "https://youtu.be/MCAdbUaMlAE"
        },
        {
          numero: 2,
          titulo: "Wolves Around the Corner",
          video: "https://youtu.be/vluX-LA1Vc8"
        }
      ]
    },
    {
      id: 7,
      titulo: "GAMEOVERSE",
      tipo: "serie",
      ano: 2026,
      genero: "Ação / Aventura / Drama",
      duração: "Episódios",
      classificacao: "14+",
      destaque: "Às vezes, salvar o mundo significa impedir o herói.",
      descrição:
        "Em um universo formado por mundos de videogame, a vitória de um herói pode significar a destruição completa de seu próprio mundo. Kit e seus aliados precisam ajudar os vilões a impedirem que os heróis vençam, antes que todo o Gameoverse desapareça.",
      imagem: "https://cdn.displate.com/artwork/857x1200/2026-05-03/7222cd59-bcd6-48c4-acf8-affd0207095b.jpg",
      video: "https://www.youtube.com/watch?v=V2Gx9icNQiA",
      estudio: "Glitch Productions",
      episodios: [
        {
          numero: 1,
          titulo: "Piloto",
          video: "https://www.youtube.com/watch?v=1jNk5tmjhpc"
        }
      ]
    },
    {
      id: 8,
      titulo: "Indie Cross",
      tipo: "serie",
      ano: 2022,
      genero: "Animação / Ação",
      duração: "Episódios",
      classificacao: "14+",
      destaque: "Três mundos colidem.",
      descrição:
        "Portais misteriosos começam a transportar personagens de diferentes jogos independentes para mundos desconhecidos. Longe de suas realidades originais, heróis como Cuphead, Shovel Knight, Madeline e Frisk precisam encontrar uma maneira de voltar para casa. Entretanto, uma misteriosa força robótica ameaça seus caminhos, fazendo com que antigos desconhecidos precisem unir forças para enfrentar perigos que vão muito além de seus próprios universos.",
      imagem: "https://i.scdn.co/image/ab67616d00001e0210ff068ad77d5be5066167c9",
      video: "https://www.youtube.com/watch?v=ODHqXhFD0kE",
      estudio: "MORO Productions",
      episodios: [
        {
          numero: 1,
          titulo: "Episódio 1",
          video: "https://youtu.be/6MTdM4Q9NXg"
        },
        {
          numero: 2,
          titulo: "Episódio 2",
          video: "https://youtu.be/q38QckV8NDA"
        }
      ]
    },
    {
      id: 9,
      titulo: "Calling All Villains",
      tipo: "serie",
      ano: 2026,
      genero: "Ação / Ficção científica / Comédia",
      duração: "Episódios",
      classificacao: "13+",
      destaque: "Nem todo vilão nasceu para ser o próximo grande vilão.",
      descrição:
        "Após perder seu antigo império de entretenimento, Mr. Puzzles recebe uma oportunidade inesperada: competir para se tornar o sucessor do maior vilão da galáxia. Ao lado de outros vilões, ele embarca em uma aventura cheia de disputas e situações inesperadas.",
      imagem: "https://m.media-amazon.com/images/M/MV5BYTViN2Y3MGYtMGY5MC00NjNkLWIxMWItMmE3NjRiMmY5OWRlXkEyXkFqcGc@._V1_.jpg",
      video: "https://www.youtube.com/watch?v=3lEUqM5ondI",
      estudio: "Zam!",
      episodios: [
        {
          numero: 1,
          titulo: "Pilot",
          video: "https://youtu.be/3AFJtcP2cp0"
        }
      ]
    }
  ];

  // CONTEÚDO SELECIONADO
  const [filmesSelecionado, setFilmeSelecionado] = useState(filmes[0]);

  // HISTÓRICO DE CONTINUAÇÃO
  const historicoKey = `continuar-assistindo-${user?.email}`;

  const [historico, setHistorico] = useState(() => {
    try {
      const dados = JSON.parse(
        localStorage.getItem(historicoKey) || "[]"
      );

      return Array.isArray(dados) ? dados : [];
    } catch {
      return [];
    }
  });

  // PROGRESSO INICIAL DO PLAYER
  // Mantém o progresso inicial estável enquanto o vídeo está aberto.
  const [progressoInicialPlayer, setProgressoInicialPlayer] = useState(null);

  // SALVAR HISTÓRICO NO NAVEGADOR
  useEffect(() => {
    localStorage.setItem(
      historicoKey,
      JSON.stringify(historico)
    );
  }, [historicoKey, historico]);

  // SALVAR PROGRESSO DE UM EPISÓDIO
  function salvarProgresso(progresso) {
    setHistorico((historicoAtual) => {
      const historicoAtualizado = historicoAtual.filter(
        (item) => item.filmeId !== progresso.filmeId
      );

      return [
        ...historicoAtualizado,
        progresso
      ].sort(
        (a, b) => (b.atualizadoEm || 0) - (a.atualizadoEm || 0)
      );
    });
  }

  // ABRIR PLAYER COM O PROGRESSO SALVO
  function abrirPlayer(filme) {
    const progressoSalvo = historico.find(
      (item) => item.filmeId === filme.id
    );

    setFilmeSelecionado(filme);
    setProgressoInicialPlayer(progressoSalvo || null);
    setPlayerAberto(true);
  }

  // SEÇÃO ATUAL
  const [secao, setSecao] = useState("inicio");

  // ESTÚDIO SELECIONADO
  const [estudioSelecionado, setEstudioSelecionado] = useState("Todos");

  // PESQUISA
  const [busca, setBusca] = useState("");

  // CHAVE DA LISTA INDIVIDUAL DE CADA USUÁRIO
  const storageKey = `minha-lista-${user?.email}`;

  // FAVORITOS
  const [minhaListaIds, setMinhaListaIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "[]");
    } catch {
      return [];
    }
  });

  // ADICIONAR OU REMOVER DA MINHA LISTA
  function alternarFavorito(filme) {
    setMinhaListaIds((listaAtual) => {
      const jaExiste = listaAtual.includes(filme.id);

      const novaLista = jaExiste
        ? listaAtual.filter((id) => id !== filme.id)
        : [...listaAtual, filme.id];

      localStorage.setItem(storageKey, JSON.stringify(novaLista));

      return novaLista;
    });
  }

  // FILTRAR CATÁLOGO
  const filmesFiltrados = filmes.filter((filme) => {
    if (secao === "serie" && filme.tipo !== "serie") {
      return false;
    }

    if (
      secao === "estudio" &&
      estudioSelecionado !== "Todos" &&
      filme.estudio !== estudioSelecionado
    ) {
      return false;
    }

    if (
      secao === "lista" &&
      !minhaListaIds.includes(filme.id)
    ) {
      return false;
    }

    if (
      busca.trim() &&
      !filme.titulo
        .toLowerCase()
        .includes(busca.trim().toLowerCase())
    ) {
      return false;
    }

    return true;
  });

  // FILMES PRESENTES NO HISTÓRICO
  const filmesContinuarAssistindo = historico
    .map((item) =>
      filmes.find((filme) => filme.id === item.filmeId)
    )
    .filter(Boolean);

  // NOME DA SEÇÃO
  const tituloSecao =
    secao === "serie"
      ? "Séries"
      : secao === "estudio"
        ? "Criadores e Estúdios"
        : secao === "lista"
          ? "Minha Lista"
          : busca
            ? "Resultados da pesquisa"
            : "Em Alta";

  return (
    <>
      <Navbar
        onNavigate={(novaSecao) => {
          setSecao(novaSecao);
          setBusca("");
          setEstudioSelecionado("Todos");
        }}
        onSearch={setBusca}
      />

      {/* FILTROS DE ESTÚDIOS */}
      {secao === "estudio" && (
        <div className="estudios-filtros">
          {[
            "Todos",
            "Glitch Productions",
            "Jakei",
            "MORO Productions",
            "Zam!",
          ].map((estudio) => (
            <button
              key={estudio}
              className={
                estudioSelecionado === estudio
                  ? "estudio-ativo"
                  : ""
              }
              onClick={() => setEstudioSelecionado(estudio)}
            >
              {estudio}
            </button>
          ))}
        </div>
      )}

      <Hero
        filme={filmesSelecionado}
        isFavorite={minhaListaIds.includes(filmesSelecionado.id)}
        onToggleFavorite={alternarFavorito}
        onPlay={() => abrirPlayer(filmesSelecionado)}
      />

      {playerAberto && (
        <VideoPlayer
          filme={filmesSelecionado}
          progressoInicial={progressoInicialPlayer}
          onSalvarProgresso={salvarProgresso}
          onClose={() => setPlayerAberto(false)}
        />
      )}

      {/* CONTINUAR ASSISTINDO */}
      {historico.length > 0 && (
        <MovieList
          filmes={filmesContinuarAssistindo}
          onSelectMovie={abrirPlayer}
          titulo="Continuar Assistindo"
        />
      )}

      <MovieList
        filmes={filmesFiltrados}
        onSelectMovie={setFilmeSelecionado}
        titulo={tituloSecao}
      />
    </>
  );
}

// PROTEÇÃO DE ROTAS
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}

// APLICAÇÃO PRINCIPAL
function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/cadastro" element={<Register />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;
