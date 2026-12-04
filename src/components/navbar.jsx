
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./navbar.css";

function Navbar({ onNavigate, onSearch }) {
  const [aberto, setAberto] = useState(false);
  const [pesquisaAberta, setPesquisaAberta] = useState(false);
  const [termo, setTermo] = useState("");

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const perfil = {
    nome: user?.name || "Usuário",
    imagem:
      "https://i.pinimg.com/564x/5b/50/e7/5b50e75d07c726d36f397f6359098f58.jpg",
  };

  function selecionarSecao(secao) {
    onNavigate(secao);
    setAberto(false);
  }

  function alternarPesquisa() {
    const novoEstado = !pesquisaAberta;
    setPesquisaAberta(novoEstado);

    if (novoEstado) {
      selecionarSecao("pesquisa");
    } else {
      setTermo("");
      onSearch("");
      selecionarSecao("inicio");
    }
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  function handleSearchChange(event) {
    const valor = event.target.value;
    setTermo(valor);
    onSearch(valor);
  }

  return (
    <div className="container">
      {/* LOGO */}
      <img
        className="img-logo"
        src="https://www.pngarts.com/files/1/Netflix-Logo-PNG-Transparent-Image.png"
        alt="Netflix"
      />

      {/* BOTÕES DA NAVBAR */}
      <div className="box-btn">
        <button
          className="btn-icone"
          onClick={alternarPesquisa}
          aria-label="Pesquisar"
        >
          🔍︎
        </button>

        {pesquisaAberta && (
          <input
            className="campo-pesquisa"
            type="search"
            placeholder="Buscar títulos..."
            value={termo}
            onChange={handleSearchChange}
            autoFocus
          />
        )}

        <button onClick={() => selecionarSecao("inicio")}>
          Início
        </button>

        <button onClick={() => selecionarSecao("serie")}>
          Séries
        </button>

        <button onClick={() => selecionarSecao("filme")}>
          Filmes
        </button>

        <button onClick={() => selecionarSecao("lista")}>
          Minha Lista
        </button>
      </div>

      {/* PERFIL */}
      <div className="perfil-container">
        <button
          className="perfil-button"
          onClick={() => setAberto(!aberto)}
          aria-label="Abrir menu do perfil"
          aria-expanded={aberto}
        >
          <img
            className="img-perfil"
            src={perfil.imagem}
            alt={perfil.nome}
          />

          <span className="seta">▼</span>
        </button>

        {aberto && (
          <div className="menu-perfis">
            <div className="perfil-opcao">
              <img src={perfil.imagem} alt={perfil.nome} />
              <span>{perfil.nome}</span>
            </div>

            <button className="logout-button" onClick={handleLogout}>
              Sair
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
