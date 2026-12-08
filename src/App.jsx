
import { useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import Navbar from "./components/navbar";
import MovieList from "./components/MovieList";
import Login from "./pages/login";
import Register from "./pages/register";
import Hero from "./components/hero";

function HomePage() {
  const { user } = useAuth();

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
      descrição: "Em uma cidade habitada por criminosos mortos-vivos, uma família de mafiosos tenta sobreviver em meio a conflitos, segredos e perigos. Em um mundo onde ninguém permanece morto, as consequências são tão imprevisíveis quanto seus habitantes.",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsYYB121zBv5B6iWUI9zpA-x2ZrdoIncCP6FD7owS4nHcnORx9Hb3qcHQ&s=10",
      video: "https://www.youtube.com/watch?v=07JmdlRkQmE",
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
        descrição: "Em um universo formado por mundos de videogame, a vitória de um herói pode significar a destruição completa de seu próprio mundo. Kit e seus aliados precisam ajudar os vilões a impedirem que os heróis vençam, antes que todo o Gameoverse desapareça.",
        imagem: "https://cdn.displate.com/artwork/857x1200/2026-05-03/7222cd59-bcd6-48c4-acf8-affd0207095b.jpg",
        video: "https://www.youtube.com/watch?v=V2Gx9icNQiA",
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
        descrição: "Após perder seu antigo império de entretenimento, Mr. Puzzles recebe uma oportunidade inesperada: competir para se tornar o sucessor do maior vilão da galáxia. Ao lado de outros vilões, ele embarca em uma aventura cheia de disputas e situações inesperadas.",
        imagem: "https://m.media-amazon.com/images/M/MV5BYTViN2Y3MGYtMGY5MC00NjNkLWIxMWItMmE3NjRiMmY5OWRlXkEyXkFqcGc@._V1_.jpg",
        video: "https://www.youtube.com/watch?v=3lEUqM5ondI",
      },

  ];

  // CONTEÚDO SELECIONADO
  const [filmesSelecionado, setFilmeSelecionado] = useState(filmes[0]);

  // SEÇÃO ATUAL
  const [secao, setSecao] = useState("inicio");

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
    // FILTRO DE SÉRIES
    if (secao === "serie" && filme.tipo !== "serie") {
      return false;
    }

    // FILTRO DE CURTAS
    if (secao === "curta" && filme.tipo !== "curta") {
      return false;
    }

    // FILTRO DA MINHA LISTA
    if (
      secao === "lista" &&
      !minhaListaIds.includes(filme.id)
    ) {
      return false;
    }

    // PESQUISA PELO TÍTULO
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

  // NOME DA SEÇÃO
  const tituloSecao =
    secao === "serie"
      ? "Séries"
      : secao === "curta"
        ? "Curtas"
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
        }}
        onSearch={setBusca}
      />

      <Hero
        filme={filmesSelecionado}
        isFavorite={minhaListaIds.includes(filmesSelecionado.id)}
        onToggleFavorite={alternarFavorito}
      />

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
