# Levantamento de Requisitos — Site de Lista de Presentes (Livros) para Formatura

| Item | Valor |
|---|---|
| Versão | 0.4 (respostas sobre cancelamento, coleções, links, status e notificação) |
| Data | 20/10/2026 |
| Fonte | Áudio de WhatsApp do formando (06/10/2026, ~2min35s) |
| Responsável pelo projeto | André (desenvolvimento solo: produto, design, front, back, infra) |
| Cliente / dono do conteúdo | Marco Antonio Cremonini (formando) |

> Itens marcados com **(premissa)** foram deduzidos e não ditos explicitamente no áudio. Devem ser confirmados nas [Perguntas em aberto](#10-perguntas-em-aberto).

---

## 1. Contexto

**Marco Antonio Cremonini** conclui o curso de **Direito** em **abril** (premissa: abril de 2027) e fará um **jantar após a formatura** com **mais de 100 convidados**. Vários convidados já perguntaram o que ele quer de presente. Ele gosta muito de ler e quer pedir **livros**, já que são caros para comprar todos de uma vez. Já existe uma lista de livros desejados, de vários gêneros: direito, filosofia, clássicos, fantasia e terror.

## 2. Objetivo

Um site simples, compartilhado por link, que:

1. explique, com um texto curto, que ele está se formando e quer ganhar livros;
2. mostre a lista de livros desejados, com informações para a compra;
3. permita que um convidado **reserve** um livro escrevendo o próprio nome, e que essa reserva fique **visível para todos**. Assim ninguém dá o mesmo livro duas vezes.

> O formando disse que a reserva visível "é o principal". A aparência fica em segundo plano: "coloca uma coisa bem simples mesmo".

## 3. Partes interessadas e perfis de usuário

| Perfil | Descrição | Como usa |
|---|---|---|
| **Formando** (Marco, dono da lista) | Não tem conhecimento técnico. | Divulga o link, acompanha quem vai dar o quê e pede ajustes na lista ao André. |
| **Convidado** | Mais de 100 pessoas, de idades e familiaridade com tecnologia variadas. Acesso quase sempre pelo celular, via WhatsApp **(premissa)**. | Abre o link, lê o texto, escolhe um livro, compra na loja e reserva com o próprio nome. |
| **Desenvolvedor / administrador** (André) | Faz o projeto sozinho e **mantém a lista de livros** (P-04 respondida). | Cadastra os livros, mantém o site no ar e corrige problemas (reservas erradas, por exemplo). |

## 4. Escopo

### 4.1 Dentro do escopo
- Página única pública com texto de apresentação e lista de livros.
- Cadastro dos livros, feito pelo André (P-04).
- Reserva de livro pelo convidado, informando o nome.
- Exibição pública e atualizada do status de cada livro (disponível ou reservado por *Fulano*).
- Hospedagem e publicação do site com um link compartilhável.

### 4.2 Fora do escopo (a menos que se decida o contrário)
- Pagamento ou checkout dentro do site. A compra acontece na loja externa, pelo link.
- Login ou cadastro de convidados.
- Confirmação de presença (RSVP) no jantar.
- Integração automática com lojas (preço, estoque).
- Vaquinha ou presente em dinheiro (*P-09*).

## 5. Requisitos funcionais

Prioridade em MoSCoW: **M** = obrigatório (Must), **S** = importante (Should), **C** = desejável (Could), **W** = não agora (Won't).

### 5.1 Página inicial / apresentação

| ID | Requisito | Prioridade | Origem |
|---|---|---|---|
| RF-01 | Ao abrir o site, o convidado vê um texto curto do formando explicando que está se formando e quer ganhar livros de presente. | M | Áudio |
| RF-02 | O texto de apresentação pode ser alterado sem mexer na estrutura do site (texto fornecido pelo formando). | S | Premissa |
| RF-03 | Mostrar informações do evento (nome, data da formatura e do jantar). | C | *P-02* |

### 5.2 Lista de livros

| ID | Requisito | Prioridade | Origem |
|---|---|---|---|
| RF-04 | Exibir todos os livros da lista. | M | Áudio |
| RF-05 | Cada livro mostra **foto da capa**, **título** e **edição desejada**. | M | Áudio |
| RF-06 | Cada livro tem **pelo menos um link para compra**, que abre a loja em nova aba. | M | Áudio |
| RF-07 | Cada livro mostra seu **status**: "Disponível" ou "Reservado por *Nome*". | M | Áudio |
| RF-08 | Mostrar autor e editora junto ao título. | S | Premissa (ajuda a identificar a edição) |
| RF-09 | Agrupar ou filtrar por categoria (Direito, Filosofia, Clássicos, Fantasia, Terror...). | C | Áudio cita os gêneros |
| RF-10 | Filtrar para mostrar só os livros disponíveis. | C | Premissa |
| RF-11 | Mostrar preço aproximado ou faixa de preço. | C | *P-10* |
| RF-12 | Cada livro pode ter **mais de um link de compra**, um por loja (ex.: "Comprar na Amazon", "Comprar no Mercado Livre"). Só lojas online grandes e conhecidas. | S | P-10, confirmado |

### 5.3 Reserva

| ID | Requisito | Prioridade | Origem |
|---|---|---|---|
| RF-13 | O convidado pode reservar um livro **disponível** informando o próprio nome, sem login. | M | Áudio |
| RF-14 | Depois da reserva, o livro aparece para **todos** os visitantes como "Reservado por *Nome*" (ex.: "Esse presente será dado por André"). | M | Áudio |
| RF-15 | Um livro já reservado **não pode** ser reservado por outra pessoa. O botão de reservar some ou fica desativado. | M | Áudio |
| RF-16 | Confirmar antes de gravar ("Você vai reservar *Os Três Mosqueteiros* em nome de *André*. Confirmar?"), para evitar cliques acidentais. | S | Premissa |
| RF-17 | O convidado pode **cancelar** a própria reserva **sem cadastro nem login**, desde que esteja no **mesmo celular/navegador** em que reservou (opção A da seção 10.3). Em outro aparelho, pede ao André (RF-18). | S | P-05, decidido: experimentar a opção A |
| RF-18 | O administrador pode remover ou editar qualquer reserva (nomes errados, trotes, desistências). | S | Premissa |
| RF-19 | Se duas pessoas tentarem reservar o mesmo livro quase ao mesmo tempo, só a primeira consegue. A segunda recebe um aviso claro. | M | Decorre de RF-15 |
| RF-20 | Pedir um contato opcional (WhatsApp ou e-mail), visível só para o formando/admin. | C | *P-06* |
| RF-21 | **Presente em conjunto** é permitido, atendido pelo próprio campo de nome (ex.: "André e Ana"). Sem funcionalidade específica (convites, divisão de valor etc.). O campo deve sugerir isso, ex.: "Seu nome (ou os nomes, se for presente em conjunto)". | M | P-08, confirmado pelo Marco |
| RF-30 | Volumes de uma mesma coleção aparecem juntos e em ordem (ex.: volume 1, 2, 3). Cada volume é reservado separadamente. | C | P-08b |
| RF-29 | Uma mesma pessoa pode reservar **quantos livros quiser**. Não há limite de reservas por pessoa, aparelho ou IP. | M | Confirmado pelo Marco |
| RF-22 | Indicar status "Comprado/Entregue", além de "Reservado". **Não será feito**: só existe "Disponível" e "Reservado". | W | P-11, confirmado |

### 5.4 Administração

| ID | Requisito | Prioridade | Origem |
|---|---|---|---|
| RF-23 | Cadastrar, editar e remover livros (título, autor, edição, foto, link, categoria). Quem faz é o André, então **não precisa de painel visual para o Marco**. Arquivo de dados, planilha ou painel simples, à escolha do plano. | M | P-04 |
| RF-24 | Ver a lista consolidada de quem vai dar cada livro, para acompanhamento e agradecimentos. | S | Premissa |
| RF-25 | Exportar a lista de reservas (CSV ou planilha). | C | Premissa |
| RF-26 | Notificar o Marco a cada nova reserva. **Não será feito**. | W | P-16, confirmado |
| RF-27 | Ferramenta administrativa (só para o André) protegida por senha, para remover/editar reservas. Pode ser o próprio painel do banco de dados, sem tela própria. | M | Segurança, P-04 |
| RF-28 | Proteção contra trotes e robôs **sem login** (conjunto de medidas da seção 10.4). | S | *P-07* |

## 6. Regras de negócio

| ID | Regra |
|---|---|
| RN-01 | Cada livro aceita **no máximo uma reserva ativa**. Presente em conjunto é uma única reserva com vários nomes no campo (RF-21). |
| RN-02 | O nome de quem reservou é **público** para qualquer pessoa com o link. |
| RN-03 | O nome é obrigatório para reservar. Sugestão: mínimo de 2 caracteres, máximo de 100 (para caber presente em conjunto, ex.: "André, Ana e Carlos"), sem só espaços. |
| RN-08 | Não há limite de quantidade de reservas por pessoa (RF-29). |
| RN-09 | Cada livro tem **um único exemplar** na lista. Coleções são cadastradas **com um registro por volume** (ex.: uma trilogia vira 3 livros), cada um com reserva própria. |
| RN-10 | Os links de compra são só de lojas online grandes e conhecidas (ex.: Amazon, Mercado Livre), para passar confiança e reduzir o risco de link quebrado. |
| RN-04 | A reserva é um compromisso informal. O site não verifica se o livro foi comprado. |
| RN-05 | A compra é feita **fora** do site, na loja do link. O site não processa pagamento. |
| RN-06 | Se um livro for removido da lista, a reserva dele também deixa de aparecer. Avisar quem reservou, se houver contato. |
| RN-07 | Após o evento, o site fica em modo somente leitura ou é desativado (*P-14*). |

## 7. Requisitos não funcionais

| ID | Categoria | Requisito |
|---|---|---|
| RNF-01 | Usabilidade | **Mobile-first**: a maioria abre pelo celular via WhatsApp. Reservar deve levar no máximo 3 toques: botão, nome, confirmar. |
| RNF-02 | Usabilidade | Linguagem simples e informal, botões grandes e legíveis. O público inclui pessoas mais velhas e pouco familiarizadas com tecnologia. |
| RNF-03 | Consistência | A reserva tem de ser gravada de forma **atômica** no servidor (RF-19). O status mostrado deve refletir o estado real ao carregar a página e logo após a ação. |
| RNF-04 | Persistência | As reservas ficam guardadas no servidor ou banco de dados, não no navegador. Um site 100% estático **não atende** RF-14. |
| RNF-05 | Disponibilidade | No ar desde a divulgação do link até depois do jantar. Picos esperados perto do evento. |
| RNF-06 | Desempenho | Carga baixa (~100–200 visitantes no total). A página carrega em menos de 3s em 4G. Imagens das capas otimizadas. |
| RNF-07 | Compartilhamento | Pré-visualização do link no WhatsApp (título, descrição e imagem via meta tags Open Graph). |
| RNF-08 | Segurança | Proteção básica contra abuso: validação no servidor, verificação anti-robô invisível, `noindex` (fora do Google) e escape do nome digitado (sem injeção de HTML/script). Área admin protegida. Detalhes na seção 10.4. |
| RNF-09 | Privacidade (LGPD) | Coletar o mínimo de dados (só o nome, mais um contato opcional). Avisar no formulário que **o nome ficará visível para todos**. Contatos nunca aparecem publicamente. Apagar os dados após o evento. |
| RNF-10 | Custo | Custo zero ou mínimo, com planos gratuitos de hospedagem e banco. Domínio próprio é opcional (*P-13*). |
| RNF-11 | Manutenibilidade | Solução simples, que uma pessoa só consegue manter. Poucas dependências, deploy simples e lista de livros fácil de atualizar. |
| RNF-12 | Compatibilidade | Funcionar nos navegadores móveis atuais (Chrome Android, Safari iOS) e no navegador embutido do WhatsApp/Instagram. |
| RNF-13 | Acessibilidade | Texto alternativo nas capas, contraste adequado, navegação por teclado no formulário. |
| RNF-14 | Idioma | Português (Brasil). |

## 8. Modelo de dados conceitual

```
Livro
  id
  titulo            (obrigatório)
  autor             (recomendado)
  edicao            (obrigatório — ex.: "Edição de bolso, Zahar, 2015")
  editora           (opcional)
  categoria         (opcional — Direito, Filosofia, Clássicos, Fantasia, Terror…)
  imagem_capa       (obrigatório — URL ou arquivo)
  colecao           (opcional — ex.: "O Senhor dos Anéis"; agrupa volumes)
  volume            (opcional — número do volume na coleção, para ordenar)
  links_compra[]    (≥1 — {loja, url}; uma entrada por loja)
  preco_aprox       (opcional)
  ordem             (opcional — para controlar a exibição)
  ativo             (bool)

Reserva
  id
  livro_id          (único entre reservas ativas → garante RN-01)
  nome_exibicao     (obrigatório, público)
  contato           (opcional, privado)
  criada_em
  token_cancelamento (privado — guardado só como hash; o código original fica no navegador de quem reservou)
  status            (ativa | cancelada)
```

## 9. Fluxos principais

### 9.1 Convidado reserva um livro (fluxo feliz)
1. O convidado recebe o link no WhatsApp e abre no celular.
2. Lê o texto de apresentação.
3. Rola a lista e encontra um livro "Disponível".
4. Toca no link de compra e compra na loja (passo opcional, pode vir depois).
5. Toca em **"Vou dar este livro"**.
6. Digita o nome (ex.: "André") e confirma.
7. O livro passa a mostrar "Reservado por André" para todos.

### 9.2 Conflito de reserva
1. Duas pessoas estão com a página aberta e o mesmo livro aparece disponível para ambas.
2. A pessoa A confirma primeiro e a reserva é gravada.
3. A pessoa B confirma em seguida e vê: "Ops, alguém acabou de reservar este livro. Escolha outro 🙂". A lista é atualizada.

### 9.3 Cancelamento (P-05 — opção A da seção 10.3)
1. O convidado desiste ou reservou o livro errado.
2. Se estiver no mesmo celular/navegador em que reservou, o botão **"Cancelar minha reserva"** aparece no livro. Basta tocar e confirmar.
3. Em outro aparelho, ou se o botão não aparecer, a pessoa pede ao André, que cancela pelo admin.
4. O livro volta a "Disponível".

### 9.4 Administração
1. O admin acessa a área protegida (ou a fonte de dados escolhida).
2. Adiciona, edita ou remove livros e reservas.
3. Consulta ou exporta a lista de quem vai dar o quê.

## 10. Perguntas em aberto

Cada pergunta tem uma **sugestão padrão**, que vale se não houver resposta.

### 10.1 Status das respostas (v0.4)

| # | Status | Resposta / próxima ação |
|---|---|---|
| P-01 | ✅ Respondida | **Marco Antonio Cremonini**. |
| P-03 | ⏳ Aguardando o Marco | André pede a lista quando for montar. Pedir em planilha com as colunas do modelo de dados (seção 8). **O modelo de dados dos livros é provisório** e será ajustado conforme o que vier na lista. |
| P-04 | ✅ Respondida | **André mantém a lista.** O Marco não precisa de painel. |
| P-05 | ✅ Respondida | Cancelamento **pelo mesmo celular** em que a pessoa reservou (opção A da seção 10.3). Fora isso, pede ao André. |
| P-07 | ✅ Parcialmente respondida | O Marco **não quer limite de reservas por IP/aparelho**, porque uma pessoa pode dar vários livros. As demais medidas sem login da seção 10.4 continuam propostas. |
| P-08 | ✅ Respondida | Presente em conjunto **permitido**, só escrevendo os nomes no campo (ex.: "André e Ana"). Nada mais elaborado. |
| P-08b | ✅ Respondida | **Um exemplar por livro.** Coleções têm **um registro por volume** (ex.: volumes 1, 2 e 3 separados). |
| P-10 | ✅ Parcialmente respondida | **Mais de um link por livro**, só de lojas online grandes (Amazon, Mercado Livre etc.). Preço e link de afiliado ficam na P-10b. |
| P-11 | ✅ Respondida | **Só "Reservado"**, sem status de comprado/entregue. |
| P-16 | ✅ Respondida | **Sem notificação** ao Marco a cada reserva. |
| P-18 | ✅ Respondida | **Nome visível** para todos, com aviso no formulário. |
| P-13 | 💡 Proposta feita | O endereço gratuito atende. Limitações na seção 10.5. Candidato: **`formatura-marco`** (ex.: `formatura-marco.pages.dev`), a confirmar antes de criar. Falta decidir com o Marco se vale pagar um domínio. |
| P-19 | ⏳ Confirmar com o Marco | — |
| Demais | Sem resposta | Vale a sugestão padrão das tabelas abaixo. |

### 10.2 Perguntas restantes

#### Sobre o evento e o conteúdo
| # | Pergunta | Sugestão padrão |
|---|---|---|
| P-02 | Data e local da formatura/jantar devem aparecer no site? A formatura é em abril de **2027**? | Mostrar só "Formatura — abril de 2027", sem endereço. |
| P-03 | Quantos livros tem a lista, mais ou menos? Em que formato ela está (anotação, planilha, links soltos)? Já tem a edição e o link de cada um? | Pedir uma planilha com: título, autor, edição/editora, link, categoria. |
| P-15 | O Marco vai escrever o texto de apresentação ou quer que o André proponha um rascunho? Quer foto dele no site? | André propõe o rascunho e o Marco aprova. Sem foto. |
| P-17 | Alguma preferência visual (cores da turma, tema "Direito", algo mais neutro)? | Visual neutro e limpo, tema "biblioteca/livros". |

#### Sobre a reserva
| # | Pergunta | Sugestão padrão |
|---|---|---|
| P-06 | Além do nome, pedir contato (WhatsApp/e-mail)? O Marco quer saber como falar com quem reservou? | Não pedir: menos atrito. Campo opcional, se ele quiser. |
| P-07 | Como evitar trotes ou reservas falsas? | Medidas 1, 2, 4, 5 e 6 da seção 10.4, sem login e sem limite por IP. |

#### Sobre compra e presentes
| # | Pergunta | Sugestão padrão |
|---|---|---|
| P-09 | Aceita outras formas de presente (Pix, vale-livraria, livro fora da lista)? Mencionar isso no texto? | Só livros da lista. O texto pode dizer que "qualquer livro é bem-vindo". |
| P-10b | Mostrar preço aproximado? Usar link de afiliado (comissão para quem indica)? | Sem preço (muda com frequência) e sem afiliado. |
| P-12 | Onde os presentes serão entregues: no jantar, em casa, ou por entrega da loja? Colocar endereço? | Entrega em mãos no jantar. **Não** colocar endereço no site. |

#### Sobre prazo e infraestrutura
| # | Pergunta | Sugestão padrão |
|---|---|---|
| P-13 | Endereço gratuito ou domínio próprio? Se for domínio, quem paga (~R$ 40/ano)? | Endereço gratuito (seção 10.5). |
| P-14 | Até quando o link precisa estar no ar, e o que acontece depois do jantar (desativar, deixar como lembrança, apagar dados)? | Fica no ar até 30 dias após o jantar, depois é desativado e os dados apagados. |
| P-19 | Quando o link precisa estar pronto para divulgar (junto com o convite? qual data)? | Até o fim de **janeiro/2027**, para divulgar com antecedência. |
| P-20 | O Marco quer ver estatísticas (quantos livros reservados, visitas)? | Só um contador simples e público: "X de Y livros já reservados". |

### 10.3 Cancelar reserva sem cadastro (P-05) — **decidido: opção A**

Cancelar **não exige cadastro**. Basta o site ter um jeito de saber que quem pede o cancelamento é quem reservou. As opções podem ser combinadas:

| Opção | Como funciona | Prós | Contras |
|---|---|---|---|
| **A. Lembrar no aparelho** | Ao reservar, o site guarda um código secreto no navegador da pessoa. Se ela voltar pelo mesmo aparelho, aparece **"Cancelar minha reserva"** no livro. | Nenhum esforço para o convidado, que nem percebe. Não acrescenta campo nenhum. | Só funciona no mesmo aparelho e navegador. Se a pessoa limpar os dados do navegador ou abrir em outro (o navegador do WhatsApp às vezes é diferente do Chrome), o botão não aparece. |
| **B. Código de 4 dígitos** | Ao reservar, a pessoa cria um código de 4 números. Para cancelar de qualquer aparelho, digita o código. | Funciona em qualquer aparelho e é fácil de entender. | Um campo a mais no formulário, e a pessoa pode esquecer. 4 dígitos dá para adivinhar, então é preciso limitar tentativas (ex.: 5 por hora) e guardar o código criptografado. |
| **C. Link de cancelamento** | Depois de reservar, o site mostra um link secreto para a pessoa salvar ou mandar para si mesma no WhatsApp. | Seguro e funciona em qualquer aparelho. | Na prática, pouca gente salva o link. |
| **D. Pedir ao Marco/André** | A pessoa avisa e o André cancela pelo admin (RF-18). | Nenhum desenvolvimento extra, porque o admin já existe. | Depende de vocês. Com ~100 convidados, devem ser poucos casos. |

**Decisão (v0.4):** experimentar a **opção A** (cancelar pelo mesmo celular). A opção **D** vale automaticamente como plano B, porque o admin já existe. **B** e **C** estão descartadas por enquanto.

**Como a opção A funciona, em resumo** (detalhes no plano de desenvolvimento):
1. Quando a pessoa reserva, o servidor gera um código aleatório longo, difícil de adivinhar. Ele guarda só uma versão embaralhada (hash) desse código, junto com a reserva.
2. O código original volta para o celular da pessoa e fica salvo no navegador (`localStorage`). Ela não vê nem digita nada.
3. Quando ela abre o site de novo no mesmo celular, a página confere se tem algum código salvo e, nos livros que ela reservou, mostra o botão "Cancelar minha reserva".
4. Ao cancelar, o navegador envia o código. O servidor confere com o hash e, se bater, apaga a reserva. Quem não tem o código não consegue cancelar a reserva de outra pessoa.
5. Limitação: se a pessoa trocar de celular, limpar os dados do navegador ou abrir o link em outro navegador, o código não está lá. Nesse caso ela pede ao André.

### 10.4 Proposta: evitar trotes sem login (P-07)

**Contexto:** o link circula só entre convidados (amigos e família). O risco mais provável é erro ou brincadeira de algum amigo, não um ataque. Login resolveria pouco, porque qualquer um cria uma conta com um e-mail qualquer. E criaria atrito: parte dos convidados mais velhos desistiria de reservar.

Medidas em camadas, **nenhuma exige login**:

| # | Medida | Efeito | Custo |
|---|---|---|---|
| 1 | **Nome público** na reserva (já previsto) | Inibe: todo mundo vê quem reservou. | Zero |
| 2 | **Admin remove/edita reservas** (RF-18) | É a defesa principal. Qualquer trote é desfeito em segundos. | Já previsto |
| 3 | ~~**Limite por aparelho e por IP**~~ **Descartado pelo Marco**: uma pessoa pode querer dar vários livros. | — | Reavaliar só se houver abuso real. A medida 4 já barra reservas em massa feitas por robô. |
| 4 | **Verificação anti-robô invisível** (ex.: Cloudflare Turnstile, gratuito) | Bloqueia scripts automáticos sem obrigar ninguém a "clicar nos semáforos". | Baixo |
| 5 | **Site fora dos buscadores** (`noindex`) | Só quem recebeu o link chega ao site. | Zero |
| 6 | **Registro das reservas** (data/hora e identificador do aparelho) | O André identifica um abuso e desfaz tudo de uma vez. | Baixo |
| 7 | *(Opcional, só para o André)* **Aviso ao André a cada reserva** | Trote é percebido na hora. O Marco não quer ser avisado (P-16). | Baixo/médio |
| 8 | *(Opcional)* **Palavra-chave do convite**: o convite traz uma palavra (ex.: "TOGA") pedida só na hora de reservar | Barra quem conseguiu o link sem ser convidado. | Um campo a mais para o convidado |

**Recomendação:** medidas **1, 2, 4, 5 e 6** no MVP. A medida 3 foi descartada. As medidas **7 e 8** só entram se aparecer problema real.

### 10.5 Endereço gratuito: dá para usar? Quais as limitações? (P-13)

**Dá, sim.** Todo provedor com plano gratuito oferece um endereço com o nome dele, por exemplo:

- `livros-marco.vercel.app` (Vercel)
- `livros-marco.netlify.app` (Netlify)
- `livros-marco.pages.dev` (Cloudflare Pages)
- `usuario.github.io/livros-marco` (GitHub Pages, só para a parte estática; o banco ficaria em outro serviço)

**Limitações:**

| Limitação | Impacto aqui |
|---|---|
| O endereço é mais longo e tem o nome do provedor. | **Pequeno**: o link é clicado no WhatsApp, quase ninguém digita. |
| O nome desejado pode estar ocupado no provedor, porque os nomes são únicos entre todos os usuários. | Pequeno: usa-se uma variação (ex.: `livros-do-marco`). |
| **O endereço fica preso ao provedor.** Trocar de hospedagem depois de divulgar muda o link, e o link antigo quebra. | **Médio**: escolher o provedor antes de divulgar e não trocar. Com domínio próprio, troca-se de provedor sem mudar o link. |
| Planos gratuitos têm limite de tráfego. | Nenhum: ~200 visitantes ficam muito abaixo de qualquer limite. |
| Alguns serviços gratuitos **hibernam**. Servidores podem levar dezenas de segundos para "acordar" no primeiro acesso, e alguns bancos gratuitos pausam o projeto após ~1 semana sem uso. | **Médio**, mas é questão do backend/banco, não do endereço. Tratar na escolha de tecnologia (ver Riscos). |
| Alguns planos gratuitos são só para uso pessoal/não comercial. | Nenhum: o projeto é pessoal. |
| Link "estranho" pode gerar desconfiança em alguns convidados. | Pequeno: a pré-visualização no WhatsApp, com título e imagem (RNF-07), passa confiança. |

**Domínio próprio, para comparar:** um `.com.br` no Registro.br custa cerca de R$ 40/ano (confirmar o valor atual). Ele funciona com esses mesmos provedores gratuitos: só se aponta o domínio para eles. O que se ganha é um link curto e bonito (ex.: `livrosdomarco.com.br`) que não depende do provedor.

**Recomendação:** o endereço gratuito é suficiente. Se o Marco quiser um link mais bonito, compra-se o domínio **antes da divulgação**, porque trocar depois quebra o link já enviado.

## 11. Premissas e restrições

- **Desenvolvedor único** em todas as frentes. A solução deve priorizar simplicidade e baixo esforço de manutenção.
- **Orçamento** zero ou mínimo (premissa).
- O **público** acessa principalmente pelo celular, via WhatsApp (premissa).
- **Sem autenticação** para convidados: o formando pediu algo simples de usar.
- A **estética** não é prioridade, mas o site deve parecer cuidado: é um evento pessoal.
- **Capas dos livros**: usar imagens das lojas/editoras ou fotos próprias, só para identificar o livro.
- **Requisito técnico decorrente**: a reserva pública exige um **backend com armazenamento persistente** (banco de dados ou serviço equivalente). Um site estático puro não basta. A escolha da tecnologia fica para o plano de desenvolvimento.

## 12. Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| Reserva falsa ou trote ocupando livros | Médio | Medidas sem login da seção 10.4: admin remove reservas, anti-robô invisível, nomes visíveis e registro das reservas. Sem limite por IP, por decisão do Marco. |
| Duas pessoas compram o mesmo livro (reservou sem comprar, ou comprou sem reservar) | Médio | Texto pedindo para reservar **antes** de comprar; confirmação de reserva clara. |
| Convidado comprando a edição errada | Baixo | Mostrar edição/editora com destaque e link direto para a edição certa. |
| Link de compra quebrado ou produto esgotado | Baixo | Revisar links antes de divulgar e perto do evento; aceitar outra loja. |
| Serviço gratuito de hospedagem/banco suspenso por inatividade | Médio | Escolher um provedor sem "hibernação" ou com plano gratuito estável; ou manter o banco ativo com um acesso periódico automático; fazer backup das reservas. |
| Convidado sem como cancelar a reserva (trocou de aparelho/navegador) | Baixo | Texto claro: "para cancelar, fale com o André" (opção D da seção 10.3). |
| Trocar de provedor depois de divulgar o link (endereço gratuito) | Médio | Definir hospedagem e endereço antes da divulgação (seção 10.5). |
| Navegador embutido do WhatsApp com comportamento diferente | Baixo | Testar o fluxo de reserva abrindo o link pelo WhatsApp no Android e no iPhone. |
| Escopo crescendo (RSVP, fotos, mensagens...) | Médio | Manter este documento como referência e tratar extras como fase 2. |

## 13. Critérios de aceite do MVP

O MVP está pronto quando:

1. [ ] O link abre no celular (via WhatsApp) e mostra o texto de apresentação e a lista completa de livros.
2. [ ] Cada livro mostra capa, título, edição e um link de compra que funciona.
3. [ ] Um convidado reserva um livro informando o nome, sem login, em até 3 toques.
4. [ ] Outro dispositivo, ao abrir ou recarregar o site, vê o livro como "Reservado por *Nome*".
5. [ ] Não é possível reservar um livro já reservado, nem em tentativas simultâneas.
6. [ ] O administrador consegue adicionar/editar livros e remover uma reserva.
7. [ ] A pré-visualização do link no WhatsApp mostra título e imagem.
8. [ ] O Marco revisou e aprovou o texto e a lista.
9. [ ] Quem reservou consegue cancelar no mesmo aparelho, e o admin consegue cancelar qualquer reserva.
10. [ ] Um livro com mais de um link mostra um botão por loja.

## 14. Próximos passos

1. Confirmar com o Marco: **P-13** (gratuito ou domínio pago), **P-19** (data de divulgação) e as sugestões padrão das demais.
2. Pedir ao Marco a lista de livros (**P-03**) em planilha e o texto de apresentação (P-15).
3. Validar este documento com ele (versão 1.0).
4. Montar o **plano de desenvolvimento**: escolha de tecnologia, arquitetura, etapas, cronograma até a data de divulgação.

---

## Apêndice A — Resumo do áudio (fonte)

Transcrição automática, resumida. Pode conter pequenos erros.

- Formatura em abril, com um jantar depois; "vai ter mais de 100 pessoas".
- O pessoal já pergunta o que ele quer de presente; ele vai pedir **livros**.
- Já fez uma lista: direito, filosofia, clássicos, fantasia, terror.
- Está se formando em Direito, gosta muito de ler, e livros são caros.
- Quer um site que, ao abrir, mostre "um textinho" explicando que está se formando e quer ganhar livros.
- O site lista os livros com **foto, nome, a edição que ele quer e um link para comprar**.
- **O mais importante**: a pessoa pode escrever embaixo do livro que vai dá-lo, como uma reserva. Exemplo dele: alguém vê *Os Três Mosqueteiros* e escreve "Esse presente será dado pelo André"; a próxima pessoa vê que o André já vai dar.
- O objetivo é **não ganhar o mesmo presente duas vezes**.
- A reserva "tem que ficar público pra todo mundo que clicar no link".
- Estética "é de menos": "coloca uma coisa bem simples mesmo".
- Ele não sabe se é difícil fazer a parte de escrever e aparecer para todo mundo, mas essa é a ideia principal.
