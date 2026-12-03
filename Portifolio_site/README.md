# Portfólio — ostenilneto.com.br

Portfólio pessoal de **Ostenil Neto**, que vai ser publicado em **ostenilneto.com.br** (hospedagem Hostinger). É uma página única com **layout próprio**, em HTML, CSS e JavaScript puros, sem frameworks e sem bibliotecas.

**Histórico:** começou em fevereiro de 2024 como "ON.Tec", sobre o tema gratuito DevFolio, da BootstrapMade, num repositório separado (`ostenilneto/Portifolio_site`, já excluído) que foi incorporado aqui com o histórico via `git subtree`. Em dezembro de 2026, virou portfólio pessoal e foi **refeito do zero**. Nada do tema ficou (CSS, JS, bibliotecas, imagens), então o crédito "Designed by BootstrapMade", exigido pela licença do tema, deixou de ser necessário.

**Como abrir:** basta abrir o [index.html](index.html) no navegador. É todo estático, sem build. Com a extensão Live Server do VS Code, funciona igual.

## Estrutura

```
index.html            a página: Início, Sobre, Projetos e Contato
css/estilo.css        todo o visual (variáveis CSS, Flexbox, Grid, responsivo)
js/script.js          comportamento (JavaScript puro)
img/favicon.png       ícone da aba (32px): "ON" branco sobre o quadrado azul
img/apple-touch-icon.png  o mesmo ícone em 180px (atalho no celular)
img/logo.png          logo "N" branco com fundo transparente (marca no menu)
img/foto.jpg          foto do "Sobre" (640px)
img/compartilhar.jpg  prévia do link ao compartilhar (1200x630: foto, nome, cargo e site)
img/projetos/*.jpg    prints dos projetos (960px de largura)
contato/              envio do formulário em PHP (veja "Envio do formulário")
```

Ao todo são uns **600 KB**. A versão sobre o tema tinha 5,9 MB.

## Seções

| Seção | Conteúdo |
|---|---|
| Cabeçalho | Logo "N" + nome (o logo fica escuro no topo claro, via `filter`), o menu e o **botão de tema** (lua/sol). Transparente sobre o topo, ganha fundo ao rolar. No celular, vira um menu hambúrguer |
| Início | Nome com reflexo luminoso animado, cargo em estilo terminal (`>_` e cursor em bloco) com efeito de digitação (as frases ficam no `data-frases`, separadas por `|`)) e os botões "Ver projetos" e "Fale comigo". Fundo futurista: rede de partículas animada num `<canvas>`, que se liga ao cursor, fundo quase preto sem manchas (a única claridade é o brilho que segue o mouse) e malha que desliza. Os elementos entram em sequência ao abrir a página |
| Sobre | Cartão com foto, perfil, local, e-mail, WhatsApp e GitHub; texto "Sobre mim" (baseado na versão antiga, **revisar**), três números (anos com ERP, projetos e bancos de dados), barras de habilidades e a caixa "Tecnologias" com bolhas para arrastar e jogar |
| Projetos | 10 cards com print (amplia no clique), tecnologias, descrição e os links "Ver online" e "Ver código" |
| Contato | Cartões de WhatsApp, e-mail e GitHub, e o formulário de mensagem |
| Rodapé | © 2026 Ostenil Neto e "Voltar ao topo" |
| Botão flutuante | Seta "voltar ao topo" no canto inferior direito, em estilo Venom (bola preta brilhante); aparece depois de rolar 600px |

### Projetos

| Projeto | Tecnologias | Online | Código |
|---|---|---|---|
| Devsbook (rede social, versões OO e MVC) | PHP, MySQL, MVC, AJAX | depois (precisa de PHP e MySQL) | [projetosaula/PHP](https://github.com/ostenilneto/projetosaula/tree/master/PHP) |
| Sistema de Relatórios (concessionária) | Delphi, FireDAC, Oracle | não (desktop) | [delphi_relatorios_4.0](https://github.com/ostenilneto/delphi_relatorios_4.0) |
| Placar de Vendas (campanha) | Delphi, VCL | não (desktop) | [delphi_automatizacao_placarvw](https://github.com/ostenilneto/delphi_automatizacao_placarvw) |
| OSTEN ERP | Delphi, DataSnap (REST), Firebird | não (desktop) | privado (o card mostra "Código privado") |
| Controle de Despesa | Delphi, FireDAC, Firebird | não (desktop) | privado (o card mostra "Código privado") |
| CRUD com Laravel (em andamento) | Laravel 11, Eloquent, Blade | depois | [projetosaula/PHP/laravel/crud](https://github.com/ostenilneto/projetosaula/tree/master/PHP/laravel/crud) |
| Pizzaria | JavaScript, DOM | sim | [projetosaula/JS/Compra de Pizza](https://github.com/ostenilneto/projetosaula/tree/master/JS/Compra%20de%20Pizza) |
| Urna Eletrônica | JavaScript, DOM | sim | [projetosaula/JS/Urna Eletrônica](https://github.com/ostenilneto/projetosaula/tree/master/JS/Urna%20Eletr%C3%B4nica) |
| ONBurger | HTML, CSS Grid, Figma | sim | [projetosaula/HTML-CSS/html-b7burger](https://github.com/ostenilneto/projetosaula/tree/master/HTML-CSS/html-b7burger) |
| Página Promocional (Starbucks) | HTML, CSS Grid | sim | [projetosaula/HTML-CSS/Starbucks](https://github.com/ostenilneto/projetosaula/tree/master/HTML-CSS/Starbucks) |

**"Ver online" hoje aponta para os arquivos locais** (`../JS/...`, `../HTML-CSS/...`), que funcionam abrindo o `index.html` a partir deste repositório. Os links estão marcados no HTML com o comentário `LOCAL:`, para serem trocados na publicação.

Os prints dos projetos web foram tirados dos próprios projetos, com o Edge em modo *headless*. O da Urna mostra um voto digitado, e o do Devsbook vem do layout estático da pasta `_MODELO`. Os dois de Delphi são as imagens de *Social Preview* dos repositórios.

## O que o `js/script.js` faz

- **Tema claro/escuro:** um script pequeno no `<head>` aplica o tema antes de a página aparecer (sem "piscar"): usa a escolha salva no `localStorage` ou, sem escolha, o tema do sistema (`prefers-color-scheme`). O botão alterna o atributo `data-tema` do `<html>`, salva a escolha e atualiza o rótulo. Enquanto não houver escolha salva, o site acompanha mudanças no tema do sistema. **Efeito "simbionte" na troca:** ao clicar, uma massa preta brilhante sai do botão; primeiro os tentáculos se esticam pela tela se contorcendo, depois o corpo cresce atrás deles até cobrir tudo, e o tema troca por baixo. Na volta para o claro, a massa recolhe para o botão. É desenhada num `<canvas>` temporário (classe `simbionte`) que some no fim. Com `prefers-reduced-motion`, o tema troca direto. As cores ficam em variáveis CSS (`--fundo`, `--cartao`, `--texto`, `--link`...), com outro conjunto de valores em `:root[data-tema="escuro"]`. O topo e o rodapé são escuros nos dois temas.
- **Cabeçalho:** adiciona a classe `topo--rolado` quando a página rola mais de 40px.
- **Menu do celular:** abre e fecha, atualiza o `aria-expanded` e fecha ao clicar num link.
- **Item ativo do menu:** um `IntersectionObserver` marca a seção que está no meio da tela.
- **Digitação no topo:** escreve e apaga as frases do `data-frases`. Fica parado se o sistema pede menos movimento (`prefers-reduced-motion`).
- **Nome que embaralha:** ao tocar no nome do topo (ou passar o mouse), as letras viram caracteres de terminal e voltam ao lugar da esquerda para a direita em 0,7s. Maiúsculas trocam por maiúsculas e minúsculas por minúsculas (sem M e W), para o nome não quebrar de linha no celular. O `aria-label` mantém o nome certo para leitores de tela. Com `prefers-reduced-motion`, fica desligado.
- **Números do Sobre:** contam do zero até o valor quando aparecem na tela (`IntersectionObserver` + `requestAnimationFrame`, desacelerando no fim). O valor final já está no HTML; o de projetos (`data-contar="projetos"`) é a quantidade de cards. Com `prefers-reduced-motion`, aparecem direto.
- **Tecnologias em bolhas (mouse e toque):** cada tag vira uma bolha com gravidade que cai na caixa quando ela aparece na tela, bate nas outras e nas paredes. Dá para agarrar uma bolha e arremessar (Pointer Events, que tratam mouse e dedo do mesmo jeito; `touch-action: none` só nas bolhas, então a página continua rolando pelo resto da caixa). Por trás do texto há uma camada de círculos com o filtro SVG `#filtro-gosma` (desfoque + corte da transparência), que funde as bolhas próximas como gosma: pretas no tema claro, azuis no escuro. No celular, a gravidade segue a inclinação do aparelho (`deviceorientation`; no iPhone a permissão é pedida no primeiro toque numa bolha). **Chacoalhar o celular** (`devicemotion`, um tranco forte) faz as bolhas pularem espalhadas. No Android, batidas fortes entre bolhas, a sacudida e o respingo dão uma vibração curtinha (`navigator.vibrate`, limitada a uma a cada 120ms e só depois do primeiro toque; o iPhone não vibra). A animação dorme quando tudo para ou a caixa sai da tela. Sem JS ou com `prefers-reduced-motion`, aparecem como tags comuns.
- **Rede de partículas:** desenha pontos que se movem e se ligam por linhas quando estão a menos de 130px, e também ao cursor. A quantidade se ajusta ao tamanho da tela (no máximo 110), o canvas fica nítido em telas de alta densidade, e a animação pausa quando o topo sai da tela (`IntersectionObserver`). Com `prefers-reduced-motion`, desenha uma vez e fica parada.
- **Brilho do mouse:** atualiza as variáveis CSS `--mx` e `--my`, usadas no `radial-gradient` do fundo.
- **Respingo de simbionte (mouse e toque):** um clique ou toque em área vazia da página (fora de links, botões, campos e da caixa de bolhas) solta um respingo preto: uma mancha que estoura, gotas que voam com rastro e caem, e pingos que escorrem antes de serem absorvidos. Usa o evento `click`, e não `pointerdown`, para não respingar quando o dedo só está rolando a página. É desenhado num `<canvas>` fixo (classe `respingos`) que não bloqueia cliques; no tema escuro ganha contorno azul. Com `prefers-reduced-motion`, fica desligado.
- **Botão flutuante:** mostra o "voltar ao topo" depois de 600px de rolagem. **Efeito Venom (só em computador):** quando o mouse chega a uns 170px, o botão estica tentáculos na direção dele; bem perto, cinco fios grudam no cursor e esticam como cordas elásticas (física de Verlet, com folga para ficarem meio caídos e uma película entre eles perto da base). Se o mouse se afasta demais, sai da página ou clica, os fios arrebentam, voltam para o botão e pingam gotas. O botão se inclina de leve na direção do mouse. Tudo é desenhado num `<canvas>` (classe `venom-fios`) logo abaixo do botão, e a animação só roda enquanto há algo para mostrar. No tema escuro os fios ganham um contorno azulado.
- **Animação ao rolar:** títulos, cartões, cards e o formulário recebem a classe `revelar` e, ao entrar na tela (`IntersectionObserver`), a classe `visivel`, que dispara uma `animation` de surgir. Cards da mesma linha entram em sequência (variável `--atraso`). As barras de habilidades enchem e o traço sob os títulos se desenha. As classes são postas pelo JS, então sem JavaScript nada fica escondido.
- **Efeitos do mouse (só em computador):** um brilho segue o ponteiro dentro dos cards (variáveis `--cx` e `--cy`), e um anel azul acompanha o mouse com um pequeno atraso, crescendo sobre links e botões. O anel **não aparece na área inicial**, onde o efeito do mouse é a rede de partículas. Os cards de projeto também **inclinam em 3D** na direção do mouse (até 7°, com `perspective`) e ganham um reflexo branco que acompanha o ponteiro; ao sair, voltam suavemente.
- **Ampliar print:** usa o `<dialog>` nativo do HTML; o Esc e o clique fora fecham.
- **Formulário:** valida com as regras do próprio HTML (`required`, `minlength`, `type=email`) e envia com `fetch` para `contato/enviar.php`. Mostra a mensagem que o servidor devolver (sucesso ou o problema encontrado) e, se o servidor não responder, sugere o WhatsApp ou o e-mail. Há também um campo-armadilha invisível contra robôs. **Botão em gosma Venom:** ao passar o mouse, uma gosma preta sobe pela base do botão (borda em bolhas feita com `mask`) e uma gota fica pendurada embaixo, esticando e voltando (só CSS, `::before` e `::after`). ao enviar, o botão derrete numa massa preta brilhante que "respira" e pinga gotas (classe `venom-derretendo`, só CSS); fica assim pelo menos 1,4s, mesmo que o servidor responda antes. No sucesso mostra um ✓ (`venom-ok`); no erro treme com contorno vermelho (`venom-erro`). Depois de 2,2s volta ao normal.

## Envio do formulário (`contato/`)

```
contato/enviar.php          recebe o formulário, valida e envia com PHPMailer; responde JSON
contato/config.exemplo.php  modelo da configuração (sem senha)
contato/composer.json       dependência: PHPMailer (composer.lock fixa a versão)
contato/.htaccess           só o enviar.php pode ser acessado pelo navegador
contato/vendor/             instalado pelo Composer (fora do Git)
contato/config.php          configuração com a senha (fora do Git; opcional, veja abaixo)
```

**O que o `enviar.php` faz, em ordem:**
1. Só aceita POST (senão responde 405).
2. Recusa envios vindos de outro site, conferindo o cabeçalho `Origin` (403).
3. Se o campo-armadilha `site` vier preenchido, é robô: responde `ok` sem enviar nada.
4. Valida nome (3 a 100), e-mail e mensagem (10 a 5000) e responde 422 com a mensagem do problema. Tira quebras de linha do nome, para ninguém injetar cabeçalhos no e-mail.
5. Carrega a configuração: primeiro `contato-config.php` **fora da pasta pública** (`.../domains/ostenilneto.com.br/contato-config.php`), depois `contato/config.php`.
6. Limita os envios por IP (padrão: 3 por hora), guardando os horários num arquivo temporário com o IP em hash (429).
7. Envia pelo SMTP. O remetente é o e-mail do domínio (evita spam), o "Responder" vai para o visitante, e o e-mail sai em HTML e em texto puro. Se falhar, o visitante recebe uma mensagem simples (502) e o detalhe técnico vai só para o log do servidor (`error_log`).

**Testado localmente** (com `php -S`): POST obrigatório, robô, dados inválidos, origem de outro site, falta de configuração, falha de conexão SMTP e limite por IP, todos com a resposta e a mensagem esperadas. O formulário na página mostra a mensagem do servidor. **O envio real só pode ser testado na Hostinger**, com o e-mail criado.

### Ativar na Hostinger

1. **Criar o e-mail** no hPanel: *Emails* → criar `contato@ostenilneto.com.br` e anotar a senha.
2. **Instalar o PHPMailer**: rodar `composer install --no-dev` dentro de `contato/` (o deploy automático vai fazer isso; manualmente, dá para enviar a pasta `vendor/` gerada aqui).
3. **Configuração com a senha**: copiar `contato/config.exemplo.php` para **`.../domains/ostenilneto.com.br/contato-config.php`** (um nível acima da `public_html`, fora do alcance do navegador) e preencher `smtp_senha`. Os dados de SMTP estão no hPanel, em *Emails → Configurar dispositivos* (o padrão é `smtp.hostinger.com`, porta 465).
4. **Testar** enviando uma mensagem pelo site.
5. **Opcional**: no hPanel, conferir se o domínio tem SPF e DKIM ativos (*Emails → Autenticação*), para as mensagens não caírem no spam.

## Plano até publicar

1. ✅ **Conteúdo real**: marca pessoal, projetos, sobre, contato, meta tags de busca e de prévia de link. A prévia (Open Graph e X/Twitter) usa a `img/compartilhar.jpg`, feita no tamanho 1200x630; se a foto ou o cargo mudarem, refazer a imagem também.
2. ✅ **Sem bibliotecas desatualizadas**: com o layout próprio, saíram o jQuery 3.3.1, que tinha falhas de segurança, e o Bootstrap 4.
3. ✅ **Envio do formulário**: `contato/enviar.php` com PHPMailer pronto e testado localmente (veja "Envio do formulário"). Falta criar o e-mail na Hostinger e a configuração com a senha.
4. **Publicar**: GitHub Actions enviando esta pasta por FTP para a Hostinger a cada push, com os dados de FTP em *secrets* do GitHub. No hPanel, ativar o SSL.
   - O mesmo envio copia os 4 projetos estáticos para `demos/` (por exemplo `ostenilneto.com.br/demos/pizzaria/`). Os links `LOCAL:` passam a apontar para lá.
   - Na Página Promocional, o logo usa `href="/"`, que levaria para a raiz do domínio. Trocar por `href="index.html"`.
   - O deploy roda `composer install --no-dev` em `contato/` antes de enviar, e nunca envia `config.php` nem senhas. A configuração com a senha fica só no servidor, fora da `public_html`.
5. **Depois**: Devsbook e CRUD do Laravel rodando na Hostinger (PHP + MySQL), com o botão "Ver online".

## Pendências de conteúdo (decisão do dono)

- **"Sobre mim"**: o texto foi refeito a partir da versão antiga do site; revisar com suas palavras e conferir os percentuais das habilidades.
- **Frameworks JavaScript**: quando estudar, incluir no efeito de digitação do topo (`data-frases`, hoje com a frase "JavaScript"), nas habilidades do Sobre e na `img/compartilhar.jpg`. As frases longas precisam caber numa linha a partir de 360px (ver o comentário do `.hero__cargo` no CSS).
- **LinkedIn**: adicionar, se houver.
- **Marcas nos prints de Delphi**: aparecem o nome da concessionária e o logo da Volkswagen. Os prints já são públicos no GitHub, mas no portfólio vale ter certeza de que o cliente não se opõe.
- **Print do CRUD do Laravel**: refazer quando o CRUD tiver o formulário de criação (hoje mostra posts de teste repetidos).
- **OSTEN ERP e Controle de Despesa**: os dois repositórios são privados (no Controle de Despesa, os scripts de carga têm dados financeiros reais, também no histórico), então os cards mostram "Código privado" no lugar do "Ver código". Para voltar a ter o link: limpar o histórico, deixar o repositório público e trocar o `span.projeto__privado` pelo link "Ver código".
- **Versão antiga (DevFolio, em `E:\Template1`)**: já comparada. Vieram a foto, o logo "N", a base do texto "Sobre", o Firebird nas habilidades e os dados estruturados (JSON-LD `Person`) e a Twitter Card. Ficaram de fora Serviços e contadores (mudariam o site para vitrine de freelance), Blog e Depoimentos (lorem ipsum), a fonte Vicasso e o `contactform.php` com `mail()`.
