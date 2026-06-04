import React from 'react';
import { motion } from 'framer-motion';

/**
 * QuestionCard — 4 opções responsivas
 * Recebe via "props": 'question' (objeto da pergunta inteira) e 'onAnswer' (a função pra onde enviaremos a resposta).
 *
 * Layout das opções:
 *  - Mobile (< 640px):   1 coluna (lista vertical)
 *  - Tablet (≥ 640px):   2 colunas (grid 2×2)
 *  - Desktop (≥ 1024px): 2 colunas (grid 2×2 com mais espaço)
 *
 * Cada botão possui altura mínima de 52px para área de toque adequada em dispositivos móveis.
 */
const QuestionCard = ({ question, onAnswer }) => {
  return (
    // Componente principal do cartão com animação ao renderizar
    <motion.div
      className="bg-cyber-card border border-cyber-border rounded-xl p-5 sm:p-6 md:p-8 shadow-lg w-full max-w-3xl mx-auto"
      initial={{ opacity: 0, y: 20 }} // Nasce invisível e mais abaixo
      animate={{ opacity: 1, y: 0 }}  // Sobe e fica visível
      exit={{ opacity: 0, x: -20 }}   // Desliza para a esquerda e some quando o usuário clica
      key={question.id}               // Fundamental para o Framer Motion identificar a troca de cartão
    >

      {/* O texto da pergunta */}
      <h2 className="text-lg sm:text-xl md:text-2xl font-display font-medium text-white mb-5 sm:mb-6 leading-snug">
        {question.pergunta}
      </h2>

      {/*
        GRID DE OPÇÕES — Responsivo:
        - 1 coluna no mobile (telas < 640px)
        - 2 colunas em tablet e desktop (telas ≥ 640px)
        Cada célula tem altura igual ao maior item da linha (items-stretch).
      */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {question.opcoes.map((opcao, index) => (
          <button
            key={index}
            // Ao clicar, chama a função handleAnswer e envia a pontuação e o texto da opção escolhida
            onClick={() => onAnswer(opcao.pontuacao, opcao.texto)}
            className="
              text-left w-full p-4 rounded-xl
              border border-cyber-border
              bg-cyber-dark/50
              hover:bg-primary-900/20 hover:border-primary-500/60
              active:scale-95
              transition-all duration-200
              group
              min-h-[60px]
              flex items-center gap-3
            "
          >
            {/* Marcador da opção: letra A, B, C, D */}
            <span className="
              flex-shrink-0
              w-7 h-7 rounded-full
              border border-cyber-border
              group-hover:border-primary-500 group-hover:bg-primary-900/30
              flex items-center justify-center
              text-xs font-bold text-primary-400
              transition-all duration-200
            ">
              {String.fromCharCode(65 + index) /* A, B, C, D */}
            </span>

            {/* Texto da opção */}
            <span className="text-slate-300 group-hover:text-white transition-colors text-sm sm:text-base leading-snug">
              {opcao.texto}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default QuestionCard;
