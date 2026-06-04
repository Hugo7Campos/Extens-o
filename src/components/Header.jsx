import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Menu, X } from 'lucide-react';

/**
 * Componente Header (Cabeçalho) — Responsivo
 * Exibe logo e navegação. Em mobile, o menu se transforma em um menu hambúrguer.
 * O Dashboard Administrativo continua oculto do menu público,
 * acessível apenas via '/#/extensao' na barra de endereços.
 */
const Header = () => {
  // Estado que controla a abertura/fechamento do menu mobile
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    // 'sticky top-0 z-50' garante que o menu fique fixo no topo ao rolar a página
    <header className="bg-cyber-card border-b border-cyber-border py-3 sm:py-4 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">

        {/* Logo Defesa Digital - Link que volta para a Home */}
        <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu}>
          <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8 text-primary-400 group-hover:text-cyber-neon transition-colors duration-300" />
          <span className="text-xl sm:text-2xl font-bold font-display tracking-wide glow-text text-white">
            Defesa Digital
          </span>
        </Link>

        {/* Navegação Desktop — visível apenas em telas médias ou maiores */}
        <nav className="hidden sm:block">
          <ul className="flex items-center space-x-6">
            <li>
              <Link
                to="/"
                className="text-slate-300 hover:text-cyber-neon transition-colors font-medium"
                onClick={closeMenu}
              >
                Início
              </Link>
            </li>
          </ul>
        </nav>

        {/* Botão Hambúrguer — visível apenas em mobile */}
        <button
          className="sm:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile Dropdown — aparece abaixo do header quando hambúrguer está aberto */}
      {menuOpen && (
        <div className="sm:hidden bg-cyber-card border-t border-cyber-border px-4 py-3 shadow-lg">
          <nav>
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  to="/"
                  className="block py-3 px-3 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors font-medium"
                  onClick={closeMenu}
                >
                  Início
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
