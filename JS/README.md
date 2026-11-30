# JavaScript

## Anotações — [JavaScript.txt](JavaScript.txt)

Na ordem em que aparecem no arquivo:

1. **Básico:** `<script>`, comentários, `innerHTML`, `alert`, `console.log`, `var` / `let` / `const`, `typeof`
2. **Controle de fluxo:** `if/else`, `&&`, `||`, `switch`, `for`, `for...in`, `while`
3. **DOM:** `getElementById`, `getElementsByClassName`, `querySelector(All)`, `classList` (`add`/`remove`/`contains`), `setAttribute`, `getAttribute`, atributos `data-*`
4. **Dimensões e scroll:** `offsetWidth`, `clientWidth`, `scrollHeight`, `scrollTo` com `behavior: 'smooth'`, evento `scroll`
5. **Eventos:** mouse (`onclick`, `onmouseover`, `onmouseout`), teclado (`onkeyup`, `onkeydown`, `keyCode`, `ctrlKey`), `addEventListener`
6. **Tipos e métodos:** strings (`slice`, `substring`, `indexOf`, `replace`, `split`, `padStart`...), números (`toFixed`, `parseInt`), arrays (`push`, `splice`, `map`, `filter`, `every`, `some`, `find`, `findIndex`), `Date`, `Math`
7. **Timers:** `setInterval` / `clearInterval`, `setTimeout` / `clearTimeout`
8. **ES6+:** template strings, desestruturação de objetos e arrays, arrow functions, spread, rest, `includes`, `repeat`, `Object.keys/values/entries`
9. **Assíncrono:** síncrono vs. assíncrono, callbacks, Promises, `fetch` (GET e POST), `async/await`, upload com `FormData`, preview de imagem com `URL.createObjectURL` e `FileReader`
10. **Práticas:** Compra de Pizza (código inteiro comentado) e Urna Eletrônica (também com o código inteiro comentado)

## Projetos

Ordem sugerida, do mais simples ao mais completo.

### 1. Menu — [Menu/](Menu/)
Menu lateral que abre e fecha ao clicar no ícone.
- `menuToggle()` alterna a classe `menu-opened` com `classList.contains/add/remove`. A animação fica toda no CSS (`transition`).
- **Conceitos:** `onclick`, `classList`, separar comportamento (JS) de aparência (CSS).

### 2. Slide Show — [Slide Show/](Slide%20Show/)
Carrossel de 3 imagens (tema surf), com setas e troca automática a cada 5 s.
- Calcula a largura total (`largura do slider × nº de slides`) e anda movendo o `margin-left` da faixa para valores negativos. A `transition` do CSS anima o movimento.
- `goPrev()` e `goNext()` dão a volta no início e no fim, e `setInterval(goNext, 5000)` faz o avanço automático.
- **Conceitos:** `clientWidth`, `querySelectorAll().length`, template strings em estilos, `setInterval`.
- **Limitações:** a largura é calculada uma vez só, então redimensionar a janela desalinha os slides (faltaria um `resize` listener). Clicar nas setas também não reinicia o timer.

### 3. Json - Fetch — [Json - Fetch/](Json%20-%20Fetch/)
Playground das aulas de requisições, usando a API fake [JSONPlaceholder](https://jsonplaceholder.typicode.com).
- **Carregar Posts:** `GET /posts` com `async/await`, e `montarBlog()` monta o HTML com título e corpo de cada post.
- **Inserir Posts:** `POST /posts` com corpo JSON (`JSON.stringify` e header `Content-Type`).
- **Enviar:** upload de arquivo com `FormData` para uma URL fictícia (`meusite.com.br`). É só demonstração e não funciona.
- **Mostrar:** preview de imagem com `FileReader.readAsDataURL`. A versão com `URL.createObjectURL` ficou comentada.
- **Corrigido em 30/11/2026:**
  - havia três `<div id="posts">`. Como `id` deve ser único, `getElementById` sempre pegava o primeiro. Agora são `posts`, `novo-post` (que também mostra o id do post criado) e `upload`;
  - no upload, `body.append('arquivo', arquivo)` enviava o `FileList` inteiro. Agora envia `arquivo[0]`;
  - o header `'Content-Type': 'multipart/form-data'` foi removido. Com `FormData`, o navegador monta esse header sozinho, com o `boundary`.

### 4. Compra de Pizza — [Compra de Pizza/](Compra%20de%20Pizza/)
Cardápio de pizzaria com modal de detalhes e carrinho lateral. É o projeto mais completo.

**Arquivos:** `pizzas.js` (array `pizzaJson` com 7 pizzas: id, nome, imagem, preço, 3 tamanhos, descrição), `script.js` (lógica), `index.html` (tem a `div.models` com os "moldes" que o JS clona).

**Fluxo:**
1. `pizzaJson.map()` clona o molde `.models .pizza-item` (`cloneNode(true)`) para cada pizza, preenche e coloca em `.pizza-area`.
2. Clicar numa pizza abre o modal com fade (opacidade 0 → 1 com `setTimeout`). A quantidade volta a 1 e o tamanho GRANDE vem selecionado.
3. Os botões `+`/`−` mudam `modalQt` e os tamanhos P/M/G se escolhem pelo `data-key`.
4. **Adicionar ao carrinho:** gera um `identifier = id@tamanho`. Se já existir no `cart` (`findIndex`), soma a quantidade; se não, faz `push`.
5. `updateCart()` redesenha o carrinho: calcula subtotal, desconto de **10%** e total. Se a quantidade chega a 0, o item sai (`splice`), e o carrinho some quando fica vazio.
6. No mobile, o carrinho é um `aside` que desliza (`left: 0` / `100vw`), e o ícone 🛒 mostra a contagem.

**Conceitos:** atalhos `c()`/`cs()` para `querySelector(All)`, templates clonados, `data-*`, `closest()`, `preventDefault()`, `find`/`findIndex`, `toFixed(2)`, `switch`.

**Corrigido em 30/11/2026:**
- **Bug:** o script procurava `.pizzaInfo--cancelMovileButton` ("Movile"), mas no HTML a classe é `pizzaInfo--cancelMobileButton`. Por isso o botão **"Voltar" do modal no celular não fechava o modal**.
- Os totais eram recalculados e escritos dentro do `for`, a cada item. Agora são calculados uma vez, depois do laço.
- A Mussarela tinha tamanho P `'100g'`, enquanto as outras têm `'320g'`. Agora todas têm `'320g'`.

### 5. Urna Eletrônica — [Urna Eletrônica/](Urna%20Eletrônica/)
Simulação da urna brasileira com duas etapas: **Vereador** (5 dígitos) e depois **Prefeito** (2 dígitos).

**Arquivos:** `etapas.js` (dados: cada etapa tem `titulo`, `numeros` e a lista de `candidatos` com número, nome, partido, vice e fotos) e `script.js` (lógica).

**Fluxo:**
1. `comecarEtapa()` gera uma caixinha `.numero` por dígito. A primeira recebe a classe `pisca` (cursor piscando com `@keyframes`).
2. `clicou(n)` escreve o dígito na caixa que pisca e passa o `pisca` para a próxima (`nextElementSibling`). No último dígito, chama `atualizaInterface()`.
3. `atualizaInterface()` procura o candidato com `filter`. Se encontra, mostra nome, partido e fotos (a do vice sai menor, com `small: true`); se não encontra, mostra **VOTO NULO**.
4. **BRANCO** limpa tudo e marca `votoBranco = true`. **CORRIGE** reinicia a etapa.
5. **CONFIRMA** só aceita voto em branco ou com todos os dígitos preenchidos. Guarda `{etapa, voto}` no array `votos` e avança. No fim, mostra **FIM** e faz `console.log(votos)`.

**Conceitos:** separar dados (`etapas.js`) da lógica, estado em variáveis globais, `nextElementSibling`, `filter`, gerar HTML com template strings.

**Observação:** voto nulo é gravado com o número digitado, sem uma marcação de "nulo", e a versão alternativa de `branco()` (que só deixa votar em branco sem dígitos) ficou comentada.

**Anotações:** a seção "Prática - Urna Eletrônica" do `JavaScript.txt` tem o código inteiro comentado linha a linha e um resumo dos conceitos.

### 6. Validador de Formulários — [Validador de Formulários/](Validador%20de%20Formulários/)
Tela de cadastro com validador próprio (`B7Validator`), configurado por atributos no HTML.

- As regras ficam em `data-rules`, separadas por `|`: `required`, `min=N`, `email`. Exemplo: `data-rules="required|min=2"`.
- `handleSubmit` cancela o envio, limpa os erros antigos, valida cada `input` e só chama `form.submit()` se tudo passar.
- `checkInput` faz `split('|')` nas regras e `split('=')` no parâmetro, e um `switch` decide cada regra (o e-mail é testado com regex).
- `showError` deixa a borda vermelha e insere uma `div.error` com a mensagem.
- **Conceitos:** objeto como "módulo" de funções, `data-*` como configuração, `preventDefault`, regex, criar e remover elementos.
- **Corrigido em 30/11/2026:** em `showError`, `input.ElementSibling` (que não existe e retorna `undefined`) virou `input.nextElementSibling`. Antes funcionava por acaso.
- **Observação:** o `action="cadastro.php"` não existe, então o envio com sucesso dá 404. É esperado nesta fase do curso.

## Correções feitas nas anotações (30/11/2026)

Erros que estavam no [JavaScript.txt](JavaScript.txt), **já corrigidos** no arquivo. Os dois últimos itens não são erros, são boas práticas: o `keyCode` ganhou um comentário, e os exemplos com `for...in` continuam como estão, porque funcionam. A tabela fica como registro:

| Tópico | Estava escrito | Correto |
|---|---|---|
| Variáveis | `let` "não pode ser redefinida" | `let` não pode ser **redeclarada** no mesmo escopo, mas pode ser **reatribuída**. `const` não pode nenhuma das duas |
| Funções | `function somar(...)` e depois `soma(10, 15)` | `somar(10, 15)` |
| Funções | `'images/+filename'` | `'images/' + filename` |
| Scroll | `window.scrollTop({...})` | `window.scrollTo({...})` |
| Scroll | `window.querySelector(...)` | não existe; é `document.querySelector(...)` |
| Loop for | declara `let text` e usa `texto` | usar o mesmo nome |
| Arrays | `find(...)` e `findIndex(...)` terminam com `)};` | `});` |
| Template string | `idade = '32'` e `${idade+1}` | com string o resultado é `"321"`. Usar número (`32`) ou `Number(idade) + 1` |
| Strings | `substr` | está obsoleto; usar `slice` ou `substring` |
| Data | `d.getFullYear`, `d.toDateString`... sem `()` | são métodos: `d.getFullYear()` |
| Timers | `d.setHours()` dentro de `showTime` | `d.getHours()` |
| Timers | `setInterval(ShowTime, ...)` e `function showTime` | JS diferencia maiúsculas: usar `showTime` nos dois |
| Upload | `'Content-Type': 'multipart/form-data'` | não definir; o navegador gera o header com o `boundary` |
| `for...in` em arrays | usado em vários exemplos | funciona, mas para arrays prefira `for...of` ou `forEach` (`for...in` percorre chaves como **strings**) |
| `keyCode` | `e.keyCode == 13` | obsoleto; usar `e.key === 'Enter'` |
