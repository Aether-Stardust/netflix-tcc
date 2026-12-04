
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
      titulo: "Interestelar",
      tipo: "filme",
      ano: 2014,
      genero: "Ficção científica",
      duração: "2h 49min",
      classificacao: "10+",
      destaque: "O fim da Terra não será o fim da humanidade.",
      descrição:
        "Em um futuro em que a Terra está se tornando inabitável, um grupo de exploradores parte em uma missão espacial para encontrar um novo lar para a humanidade.",
      imagem:
        "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      video: "/videos/interestelar.mp4",
    },
    {
      id: 2,
      titulo: "Homem-Aranha: Através do Aranhaverso",
      tipo: "filme",
      ano: 2023,
      genero: "Animação / Ação",
      duração: "2h 20min",
      classificacao: "10+",
      destaque: "Um universo de possibilidades.",
      descrição:
        "Miles Morales embarca em uma aventura pelo multiverso e encontra diferentes versões do Homem-Aranha.",
      imagem:
        "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
      video: "/videos/aranhaverso.mp4",
    },
    {
      id: 3,
      titulo: "The Batman",
      tipo: "filme",
      ano: 2022,
      genero: "Drama",
      duração: "2h 56min",
      classificacao: "14+",
      destaque: "A vingança começa à noite.",
      descrição:
        "Batman investiga uma série de crimes em Gotham City e descobre uma conspiração que ameaça toda a cidade.",
      imagem:
        "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
      video: "/videos/the-batman.mp4",
    },
    {
      id: 4,
      titulo: "Duna",
      tipo: "filme",
      ano: 2021,
      genero: "Ficção científica",
      duração: "2h 35min",
      classificacao: "14+",
      destaque: "O destino nas areias.",
      descrição:
        "Paul Atreides precisa enfrentar desafios em um planeta desértico que guarda o recurso mais valioso do universo.",
      imagem:
        "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
      video: "/videos/duna.mp4",
    },
    {
      id: 5,
      titulo: "Psicopata Americano",
      tipo: "filme",
      ano: 2000,
      genero: "Terror psicológico",
      duração: "1h 42min",
      classificacao: "18+",
      destaque: "Por trás da perfeição existe um segredo.",
      descrição:
        "Patrick Bateman é um executivo bem-sucedido de Nova York que esconde uma personalidade violenta por trás de sua aparência impecável.",
      imagem:
        "https://image.tmdb.org/t/p/w500/9uGHEgsiUXjCNq8wdq4r49YL8A1.jpg",
      video: "/videos/psicopata-americano.mp4",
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

    // FILTRO DE FILMES
    if (secao === "filme" && filme.tipo !== "filme") {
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
      : secao === "filme"
        ? "Filmes"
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
