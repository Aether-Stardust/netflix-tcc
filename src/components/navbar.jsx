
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
        src="public/Logotipo neon pixelado PROJECT.NULL_.png"
        alt="PROJECT.NULL_"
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

        <button onClick={() => selecionarSecao("estudio")}>
          Estúdios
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
          <span className="seta">▼</span>
        </button>

        {aberto && (
          <div className="menu-perfis">
            <div className="perfil-opcao">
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
