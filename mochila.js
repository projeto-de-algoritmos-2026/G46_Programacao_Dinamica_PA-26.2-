/*
 * ============================================================
 *  PORÃO CHEIO - Problema da Mochila 0/1 (Programação Dinâmica)
 * ============================================================
 *
 * O problema:
 *   O navio aguenta no máximo `capacidade` kg.
 *   Cada mercadoria tem um peso (w) e um valor (v).
 *   Cada mercadoria entra inteira ou não entra (por isso "0/1").
 *   Qual combinação dá o MAIOR valor sem passar do peso?
 *
 * Por que não testar tudo?
 *   Com n itens existem 2^n combinações. Com 12 itens são 4096,
 *   com 40 seriam mais de 1 trilhão. Não escala.
 *
 * A ideia da programação dinâmica:
 *   Montamos uma tabela T onde
 *     T[i][c] = melhor valor possível usando só os i primeiros itens
 *               num navio com capacidade c.
 *
 *   Para cada item i e cada capacidade c existem só duas escolhas:
 *     1) NÃO levar o item  -> T[i-1][c]
 *     2) LEVAR o item      -> v_i + T[i-1][c - w_i]   (se couber)
 *   E ficamos com a melhor:
 *     T[i][c] = max( T[i-1][c] , v_i + T[i-1][c - w_i] )
 *
 *   Cada célula reaproveita respostas já calculadas (subproblemas),
 *   então o custo cai para O(n x capacidade).
 *
 * Reconstrução da resposta:
 *   Partimos do canto final T[n][capacidade] e subimos linha a linha.
 *   Se T[i][c] != T[i-1][c], o item i foi levado: anotamos e
 *   descontamos o peso dele de c.
 */

function mochila(itens, capacidade) {
  const n = itens.length;

  // 1) Tabela (n+1) x (capacidade+1) começando tudo em zero.
  //    Linha 0 = "nenhum item"; coluna 0 = "capacidade zero".
  const T = [];
  for (let i = 0; i <= n; i++) {
    T.push(new Array(capacidade + 1).fill(0));
  }

  // 2) Preenche a tabela linha por linha (item por item).
  for (let i = 1; i <= n; i++) {
    const peso = itens[i - 1].w;
    const valor = itens[i - 1].v;

    for (let c = 0; c <= capacidade; c++) {
      // Opção 1: deixa o item no cais
      const semItem = T[i - 1][c];

      // Opção 2: leva o item, se ele couber
      let comItem = -1;
      if (peso <= c) {
        comItem = valor + T[i - 1][c - peso];
      }

      T[i][c] = Math.max(semItem, comItem);
    }
  }

  // 3) Volta pela tabela pra descobrir QUAIS itens entraram.
  const escolhidos = new Set();
  const caminho = [];
  let c = capacidade;
  for (let i = n; i > 0; i--) {
    caminho.push([i, c]);
    if (T[i][c] !== T[i - 1][c]) {
      escolhidos.add(i - 1);       // índice do item no array original
      c -= itens[i - 1].w;
    }
  }

  return {
    melhorValor: T[n][capacidade],
    escolhidos,   // Set com os índices dos itens da carga ótima
    tabela: T,    // a tabela inteira, pra mostrar no jogo
    caminho       // células percorridas na reconstrução
  };
}

// Permite usar no navegador (index.html) e no Node (demo.js).
if (typeof module !== "undefined") module.exports = { mochila };
