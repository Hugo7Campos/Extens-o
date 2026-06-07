import React from 'react';

/**
 * Footer — Responsivo
 * Rodapé simples exibido em todas as páginas.
 * Padding adaptado para mobile.
 */
const Footer = () => {
  return (
    <footer className="bg-cyber-card border-t border-cyber-border py-5 sm:py-6 mt-8 sm:mt-12">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <p className="text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} Defesa Digital. Plataforma de conscientização sobre golpes online.
        </p>
        <p className="text-slate-300 text-sm mt-1 font-medium">
          Trabalho criado por Hugo Gabriel Souza Campos
        </p>
        <p className="text-slate-500 text-xs mt-2">
          Não solicitamos dados bancários nem senhas em nenhum momento.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
