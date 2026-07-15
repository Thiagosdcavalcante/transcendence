# 📌 Roteiro de Apresentação - 15 Minutos
## Projeto Transcendence

---

## ⏱️ TEMPO: 0-2 min | OBJETIVO DO PROJETO

**Fale assim:**

"O Transcendence é uma plataforma full-stack que combina três elementos principais: autenticação robusta com 2FA, rede social em tempo real e um jogo integrado.

A ideia não era só fazer um jogo legal, mas criar um ecossistema onde o usuário tem identidade, progresso registrado, amigos online, histórico de partidas e um ranking. É uma aplicação educacional desenvolvida em 6 dias por 4 pessoas da 42 School.

Tecnicamente, usamos Kotlin e Spring Boot no backend, React no frontend, Phaser para o jogo, MySQL para dados, Docker para containerização, e Prometheus + Grafana para monitoramento. Tudo rodando com HTTPS e autenticação segura."

**Pontos-chave a enfatizar:**
- Full-stack (não é só uma API ou só um frontend)
- Educacional + prático
- Integração entre componentes
- Segurança desde o início

---

## ⏱️ TEMPO: 2-4 min | SEU PAPEL E RESPONSABILIDADES

**Fale assim:**

"Eu atuei como full-stack developer com foco na integração entre frontend e backend. Minhas responsabilidades principais foram:

1. **Autenticação e Segurança**: Desenhei e implementei o fluxo de login com suporte a email/senha, OAuth2 com Google e JWT.

2. **Two-Factor Authentication (2FA)**: Este foi meu maior desafio. O login já existia, então tinha que adicionar 2FA sem quebrar o fluxo atual. Isso envolveu criar uma etapa intermediária de autenticação, modificar o backend para usar tokens provisórios e adaptar a interface para exibir um segundo formulário de verificação.

3. **Perfil de Usuário**: Implementei a tela de edição de perfil, validação de dados, seleção de avatar, e a interface para ativar e desativar 2FA.

4. **Sistema de Amizades**: Endpoints para enviar convites, aceitar, rejeitar e remover amigos. Listagem de amigos com presença online.

5. **Presença Online em Tempo Real**: Integrei WebSocket no backend e mantive a sincronização no frontend com reconexão automática.

6. **Ranking e Histórico de Partidas**: Endpoints para registrar partidas, evitar duplicidade e expor um leaderboard público.

7. **Integração do Jogo**: Criei o sistema onde o jogo envia resultado da partida e o backend registra no histórico.

8. **Infraestrutura e Testes**: Contribuí com testes de integração, ajustes no Docker e setup de desenvolvimento."

**Pontos-chave:**
- Responsabilidades bem definidas
- Integração real entre sistemas
- Experiência em autenticação e segurança

---

## ⏱️ TEMPO: 4-7 min | ARQUITETURA DA SOLUÇÃO

**Fale assim:**

"A arquitetura está dividida em três camadas principais:

### **Backend (Kotlin + Spring Boot)**
O backend funciona como o cérebro da aplicação. Ele está organizado em camadas:

- **Controllers**: recebem requisições HTTP
- **Services**: executam a lógica de negócio
- **Repositories**: acessam o banco de dados
- **Entities**: representam os modelos persistidos
- **Config**: segurança, WebSocket e documentação
- **DTOs**: padronizam a transferência de dados
- **Providers**: JWT e tokens

Por exemplo, quando um usuário faz login:
1. AuthController recebe email e senha
2. UserService valida credenciais
3. Se o 2FA está ativo, retorna um token provisório
4. Senão, retorna token final imediatamente

### **Frontend (React)**
O frontend é a interface do usuário. Principais áreas:

- **App.jsx**: componente raiz que orquestra navegação
- **Componentes de Auth**: LoginCard, RegisterCard, TwoFactorLoginCard
- **Componentes de Perfil**: ProfileCard, PublicProfileCard
- **Componentes Sociais**: HomeCard com amigos e ranking
- **Serviço API**: centraliza todas as chamadas ao backend

### **Jogo (Phaser)**
O jogo fica separado mas integrado:

- **MenuScene**: escolher fase (Amazonas, Cerrado, Mata Atlântica)
- **GameScene**: lógica principal com personagem, inimigos, poder-ups
- **MatchReporter**: envia resultado para a aplicação pai

### **Banco de Dados (MySQL)**
Modelado para os domínios principais:

- **Users**: identidade, senha, configurações de 2FA
- **Friendships**: relacionamentos com status (PENDING, ACCEPTED)
- **Matches**: histórico de partidas com score e duração
- **Maps**: os cenários do jogo

### **Comunicação em Tempo Real**
WebSocket dedicado para presença online:

- Usuário abre conexão com token JWT
- Backend registra a sessão
- Notifica outros clientes que este usuário está online
- Ao desconectar, marca como offline

Isso tudo roda em Docker, com volume compartilhado para código, certificado SSL/TLS, e é monitorado por Prometheus e Grafana."

**Pontos-chave:**
- Separação clara de responsabilidades
- Integração coesiva
- Escalabilidade

---

## ⏱️ TEMPO: 7-10 min | PRINCIPAIS DESAFIOS E 2FA (O PONTO FORTE)

**Fale assim:**

"O projeto teve vários desafios técnicos, mas o mais significativo foi a implementação do 2FA depois que o login já estava pronto. Deixa eu explicar por quê foi difícil:

### **O Problema Inicial**
O fluxo de autenticação já funcionava assim:
1. Usuário entra email e senha
2. Backend valida
3. Retorna JWT
4. Frontend armazena token
5. Faz requisições autenticadas

Aí a gente precisava adicionar 2FA. Simples? Não. Porque não era só adicionar uma tela extra. O desafio era manter o fluxo antigo funcionando para quem não tem 2FA, e criar um novo fluxo para quem tem.

### **A Solução**
A gente criou um sistema de **tokens provisórios**:

**Fluxo com 2FA:**
1. Usuário entra email e senha
2. Backend valida
3. Backend **detecta que 2FA está ativo**
4. Retorna um JWT especial chamado 'twoFactorToken' (válido só por 10 minutos e marcado como desafio)
5. Frontend exibe uma tela pedindo código do autenticador
6. Usuário escaneia QR Code no app (como Google Authenticator)
7. Digita o código de 6 dígitos
8. Frontend envia: `{ twoFactorToken, code }`
9. Backend valida o código contra o secret do usuário (usando biblioteca TOTP)
10. Se correto, retorna JWT final
11. Frontend armazena e continua normalmente

**Fluxo sem 2FA** (compatibilidade):
1. Usuário entra email e senha
2. Backend valida
3. Backend **detecta que 2FA NÃO está ativo**
4. Retorna JWT final diretamente
5. Pronto, sem segundo passo

### **Por que foi difícil?**
- Precisava manter os dois fluxos coexistindo sem quebra de compatibilidade
- O frontend tinha que diferenciar entre "token provisório" e "token final"
- A tela de 2FA só podia aparecer em um estado específico
- O backend precisava de dois endpoints diferentes para verificar: um para setup (gerar QR Code) e outro para confirmação (validar código)
- Tínhamos que garantir que alguém não conseguisse bypassar 2FA alterando tokens manualmente

### **Decisões técnicas importantes:**
- **Usar TOTP ao invés de SMS**: mais seguro, não depende de operadora, offline-capable
- **QR Code em base64**: sem precisar de servidor de imagens externo
- **Token provisório com marcação especial**: permite o backend validar que é realmente um desafio, não um token fake
- **Validar código com tolerância de 1 período**: porque relógios nunca estão 100% sincronizados
- **Códigos de backup**: para recuperação se usuário perder acesso ao autenticador

### **O que aprendi com isso:**
Segurança tem que ser pensada desde o início. Se a gente tivesse projetado autenticação sabendo que 2FA viria depois, teria sido muito mais fácil. Mas a realidade é que você tem que trabalhar com o que existe e ser criativo."

**Pontos-chave:**
- Complexidade real
- Pensamento de produto
- Entendimento profundo de autenticação
- Maturidade técnica

---

## ⏱️ TEMPO: 10-12 min | TECNOLOGIAS UTILIZADAS

**Fale assim:**

"Escolhemos tecnologias específicas por razões técnicas:

### **Backend**
- **Kotlin + Spring Boot**: Tipagem forte, sintaxe limpa, ecossistema robusto
- **Spring Security + JWT**: Autenticação e autorização padrão da indústria
- **Spring WebSocket**: Suporte nativo para comunicação bidirecional
- **JPA + Hibernate**: ORM que funciona bem com relacionamentos (muito usado para amizades e partidas)
- **Flyway**: Versionamento de banco de dados, importante para migrations
- **BCrypt**: Hash de senha, não reversível
- **TOTP Library**: Geração de tokens de 2FA

### **Frontend**
- **React 18**: Component-based, biblioteca de UI mais popular
- **Axios**: HTTP client simples e confiável
- **Hooks**: Gerenciamento de estado funcional
- **WebSocket API**: Nativa do navegador, sem dependência externa

### **Game**
- **Phaser 3**: Framework de jogo em JavaScript, comunidade forte
- **Sprite Animation**: Sistema nativo do Phaser
- **Collision Detection**: Física 2D built-in

### **Infraestrutura**
- **MySQL 8.0**: Relacional, ACID, confiável
- **Docker + Docker Compose**: Padronização de ambiente
- **Prometheus**: Coleta de métricas
- **Grafana**: Visualização e dashboards
- **HTTPS com certificado self-signed**: Segurança em trânsito

### **Ferramentas**
- **Gradle**: Build system em Kotlin, evita XML
- **GitHub**: Versionamento, CI/CD
- **Makefile**: Automação de tarefas comuns

A escolha de cada tecnologia tinha razão. Nada foi acidental ou por moda."

**Pontos-chave:**
- Justificação técnica
- Decisões conscientes
- Conhecimento de alternativas

---

## ⏱️ TEMPO: 12-13 min | RESULTADOS ALCANÇADOS

**Fale assim:**

"O que a gente entregou:

### **Funcionalidade**
- Login seguro com email/senha
- OAuth2 com Google
- Autenticação em duas etapas com TOTP
- Perfil de usuário editável
- Sistema completo de amizades
- Presença online em tempo real
- 4 fases de jogo com mecânicas diferentes
- Ranking global com histórico de partidas
- 71 testes de integração cobrindo casos críticos

### **Experiência**
- Interface responsiva
- Fluxo de login natural e intuitivo
- Reúne jogo, social e ranking em um só lugar
- Presença online sincronizada sem delay

### **Robustez**
- Suporte a múltiplos navegadores (Chrome, Firefox, Edge)
- Reconexão automática de WebSocket
- Idempotência em registro de partidas
- Segurança contra requisições não autenticadas
- Monitoramento de infraestrutura com dashboards

### **Aprendizado**
- Entendi a fundo como autenticação funciona na prática
- Aprendi a integrar múltiplos componentes sem quebrar um ao outro
- Experiência com teste de integração em backend
- Trabalho em equipe com foco em qualidade"

**Pontos-chave:**
- Quantificável (71 testes)
- Balanceado (funcionalidade + experiência + robustez)
- Aprendizado verdadeiro

---

## ⏱️ TEMPO: 13-15 min | O QUE FARIA DIFERENTE HOJE

**Fale assim:**

"Se refizesse esse projeto hoje, eu faria essas coisas diferentes:

1. **Autenticação desde o início extensível**: Desenharia o fluxo de autenticação sabendo que 2FA, 3FA e outros métodos viriam depois. Talvez um padrão Strategy ou Pipeline.

2. **Separação mais clara de estados no frontend**: O App.jsx ficou com muita lógica de estado. Usaria Redux ou Context API mais sistematicamente desde o início.

3. **Testes desde dia 1**: Testar depois é mais caro. Começaria com testes de autenticação no dia 1.

4. **Documentação de contratos entre jogo e backend**: Tivemos alguns bugs de comunicação jogo-backend. Uma documentação clara de payload esperado teria evitado.

5. **Rate limiting e proteção contra força bruta**: A gente não implementou, mas seria importante em produção.

6. **Separar lógica de presença em um microsserviço**: Não necessário para essa escala, mas bom para aprender.

7. **Usar variáveis de ambiente desde o início**: Fizemos depois, mas seria melhor logo.

Isso não quer dizer que o projeto foi ruim. Quer dizer que todo projeto te ensina algo, e você evolui com cada iteração."

**Pontos-chave:**
- Honesto
- Reflexivo
- Mostra crescimento profissional

---

## 🎯 RESUMO FINAL (Para reforçar)

Se alguém te pedir para resumir em 1 parágrafo:

"Transcendence é uma plataforma educacional que integra autenticação segura (com 2FA), rede social em tempo real e um jogo em Phaser. Eu atuei como full-stack, sendo responsável principalmente por autenticação, perfil, amizades, presença online e integração do jogo. O maior desafio foi implementar 2FA em um login que já existia, o que exigiu criatividade na arquitetura. A experiência me deu profundidade em autenticação, integração de componentes e qualidade de código."

---

## 💡 DICAS PARA AMANHÃ

1. **Pratique lendo em voz alta**: Leia este roteiro 3 vezes em voz alta. Você vai naturalizar as palavras.

2. **Não decore palavra por palavra**: Use este como guia, mas fale naturalmente. Se esquecer um detalhe, pule ou reformule.

3. **Prepare seus arquivos**: Tenha abertos:
   - [Backend/src/main/kotlin/com/transcendence/demo/controller/AuthController.kt](Backend/src/main/kotlin/com/transcendence/demo/controller/AuthController.kt)
   - [Backend/src/main/kotlin/com/transcendence/demo/service/TwoFactorService.kt](Backend/src/main/kotlin/com/transcendence/demo/service/TwoFactorService.kt)
   - [Frontend/src/App.jsx](Frontend/src/App.jsx)
   - [Frontend/src/components/auth/TwoFactorLoginCard.jsx](Frontend/src/components/auth/TwoFactorLoginCard.jsx)

4. **Se perguntarem de código**: Diga "deixa eu mostrar" e abre o arquivo. Mesmo que não decore, você consegue explicar pelo que vê.

5. **Se perguntarem sobre decisões técnicas**: Responda com "porque...". Exemplo: "Usamos TOTP porque é offline-capable e não depende de SMS".

6. **Se perguntar sobre o 2FA**: Este é seu forte. Explique com segurança. Você domina isso.

7. **Se se perder**: Diga "deixa eu reforçar o ponto anterior" e volta para algo que você domina bem.

8. **Respire**: Você fez esse projeto. Você entende esse projeto. Eles querem conhecer você, não te derrotar.

---

## 🚀 BOA SORTE AMANHÃ!

Você tem isso. 💪

