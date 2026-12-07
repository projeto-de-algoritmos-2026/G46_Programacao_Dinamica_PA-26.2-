# Porão Cheio

**Disciplina:** Projeto de Algoritmos — UnB
**Conteúdo:** Programação Dinâmica

| Aluno | Matrícula |
|---|---|
| Victor Leandro Rocha de Assis | 222021826 |

**Acesse:** https://projeto-de-algoritmos-2026.github.io/G46_Programacao_Dinamica_PA-26.2-/

## Sobre

Um jogo pirata em cima do **problema da mochila 0/1**. Cada rodada o cais
oferece um punhado de mercadorias (baús de dobrões, barris de rum, esmeraldas,
canhões...), cada uma com um peso e um valor. Você escolhe o que embarcar sem
passar da capacidade do navio e zarpa antes do tempo acabar.

Quando o navio sai, o jogo calcula a **carga ótima** com Programação Dinâmica
e compara com a sua: quanto do lucro possível você pegou, o que acertou, o que
faltou levar e o que não valia a pena. A tabela da programação dinâmica
aparece no fim de cada rodada, com o caminho da reconstrução destacado.

A cada nível o navio fica maior, aparecem mais mercadorias e o tempo encolhe.
A partir do nível 3 as cargas são geradas de modo que a estratégia gulosa
(pegar pela maior razão valor/peso) **não** chega no ótimo.

![Tela do jogo com três mercadorias no porão](docs/jogo.png)

## Como executar

Não precisa instalar nada: é só abrir o `index.html` no navegador.

Para ver o algoritmo rodando no terminal, com a tabela inteira impressa, é
preciso ter o [Node.js](https://nodejs.org) instalado:

```bash
node demo.js
```

## Como jogar

| Ação | Efeito |
|---|---|
| clicar numa mercadoria | embarca (clicar de novo devolve ao cais) |
| **Esvaziar** | tira toda a carga do navio |
| **Zarpar!** | encerra a rodada e compara com a carga ótima |

| Resultado | Estrelas | Efeito |
|---|---|---|
| 100% do ótimo | 3 | sobe de nível, aumenta o combo e ganha bônus de tempo |
| 90% ou mais | 2 | sobe de nível |
| 80% ou mais | 1 | sobe de nível |
| menos de 80% | 0 | perde uma vida (são 3) |

O cronômetro só começa no primeiro clique. Se ele zerar, o navio zarpa com o
que estiver a bordo. O recorde fica salvo no navegador.

## O algoritmo

Testar todas as combinações custa **O(2ⁿ)**: com 40 itens já seriam mais de
um trilhão. A Programação Dinâmica resolve em **O(n · W)**, onde `W` é a
capacidade do navio.

1. **Subproblema:** `T[i][c]` é o melhor valor possível usando só os `i`
   primeiros itens num navio com capacidade `c`.
2. **Escolha:** para cada item só há duas opções, deixar no cais ou levar
   (se couber).
3. **Recorrência:**

   ```
   T[i][c] = max( T[i-1][c] , v_i + T[i-1][c - w_i] )   se w_i ≤ c
   T[i][c] = T[i-1][c]                                  caso contrário
   ```

   com `T[0][c] = 0` e `T[i][0] = 0`.
4. **Preenchimento:** a tabela `(n+1) × (W+1)` é preenchida linha por linha;
   cada célula reaproveita respostas já calculadas.
5. **Reconstrução:** partindo de `T[n][W]` e subindo linha a linha, se
   `T[i][c] ≠ T[i-1][c]` o item `i` entrou na carga e seu peso é descontado
   de `c`.

O resultado é a resposta `T[n][W]` e o conjunto de itens que a produz.

### Exemplo de uma rodada

Navio de **11 kg** e cinco mercadorias. A carga abaixo foi montada pegando
sempre a mercadoria de maior valor por quilo (Rolo de seda, Canhão leve,
Tapeçaria persa): rende **85 dobrões** e sobram 3 kg, onde a Carta náutica
(5 kg) não cabe mais.

![Resultado da rodada: 85 de 103 dobrões possíveis](docs/resultado.png)

Ao zarpar, o jogo roda a programação dinâmica e mostra que o ótimo é
**103 dobrões**, usando os 11 kg. Em "Como o jogo calculou a carga ótima"
aparece a tabela `T` inteira, calculada pelo `mochila.js`:

![Tabela da programação dinâmica com o caminho da reconstrução](docs/tabela-dp.png)

Cada linha acrescenta uma mercadoria e cada coluna é um limite de peso. Por
exemplo, `T[2][7] = 60` (Canhão leve, 7 kg) vem de
`max(T[1][7], 21 + T[1][5]) = max(39, 21 + 39)`: compensa levar o canhão junto
com a carta. A reconstrução sai do canto `T[5][11] = 103` e sobe:

| Linha | Comparação | Decisão | Capacidade restante |
|---|---|---|---|
| Baú de dobrões | `T[5][11] = T[4][11] = 103` | fica no cais | 11 kg |
| Rolo de seda | `T[4][11] = 103 ≠ T[3][11] = 90` | **entra** | 11 − 1 = 10 kg |
| Tapeçaria persa | `T[3][10] = 90 ≠ T[2][10] = 60` | **entra** | 10 − 5 = 5 kg |
| Canhão leve | `T[2][5] = T[1][5] = 39` | fica no cais | 5 kg |
| Carta náutica | `T[1][5] = 39 ≠ T[0][5] = 0` | **entra** | 5 − 5 = 0 kg |

Carga ótima: Carta náutica + Tapeçaria persa + Rolo de seda = 39 + 51 + 13 =
**103 dobrões** em 11 kg. Na tabela, o canto final (a resposta) fica sempre
dourado; as outras células douradas são as linhas em que um item entrou.

### Legenda das cores

- **Verde:** item que você levou e que estava na carga ótima
- **Amarelo:** item da carga ótima que você deixou no cais
- **Vermelho:** item que você levou, mas não compensava
- **Dourado (na tabela):** célula do caminho em que o item entrou na carga

## Estrutura

```
index.html   o jogo: tela, níveis, pontuação, sons e a tabela da DP
mochila.js   algoritmo da mochila 0/1 (programação dinâmica + reconstrução)
demo.js      roda a DP no terminal numa carga de exemplo e imprime a tabela
docs/        prints usados neste README
```
