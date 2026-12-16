# ⭐ Starling Agendamentos

**Uma plataforma de agendamento online moderna, intuitiva e personalizável.**

O **Starling Agendamentos** é uma aplicação web desenvolvida para facilitar o gerenciamento de horários, serviços e reservas. O projeto oferece uma interface pública para clientes realizarem agendamentos e um painel administrativo para profissionais organizarem seus atendimentos.

Com um design moderno, responsivo e minimalista, a plataforma permite configurar serviços, definir horários de funcionamento, bloquear períodos indisponíveis e acompanhar as reservas em um só lugar.

---

## 📌 Funcionalidades

### 👤 Área do Cliente

A plataforma disponibiliza uma página pública para que os clientes possam realizar seus próprios agendamentos.

- **Agendamento em etapas:** processo simples e intuitivo, dividido em seleção do serviço, data e horário, preenchimento dos dados e confirmação.
- **Catálogo de serviços:** visualização dos serviços disponíveis, com descrição, duração e preço.
- **Disponibilidade de horários:** exibição automática dos horários conforme o expediente e a disponibilidade.
- **Validação de reservas:** impede agendamentos em horários ocupados, bloqueados ou fora do expediente.
- **Consulta de agendamentos:** permite consultar uma reserva utilizando o código de identificação e o WhatsApp cadastrado.
- **Comprovante de reserva:** geração de comprovante com opção de impressão.
- **Tema claro e escuro:** interface com alternância de temas.

### 🛠️ Painel Administrativo

O sistema possui uma área profissional para gerenciamento das atividades.

**1. Visão geral**
- Indicadores de reservas do dia.
- Quantidade de próximos atendimentos.
- Total de serviços ativos.
- Reservas realizadas no mês.
- Visualização dos próximos atendimentos.
- Atalhos para as principais funcionalidades.

**2. Gerenciamento de agenda**
- Visualização de agendamentos por dia, semana ou mês.
- Organização dos atendimentos por data e horário.
- Consulta das informações dos clientes.
- Alteração do status das reservas.
- Opções para confirmar, concluir ou cancelar agendamentos.

**3. Gerenciamento de serviços**
- Cadastrar novos serviços.
- Editar serviços existentes.
- Definir nome e descrição.
- Configurar duração do atendimento.
- Definir preço.
- Ativar ou desativar serviços.

**4. Funcionamento e disponibilidade**
- Configuração dos horários de funcionamento por dia da semana.
- Definição do intervalo entre os horários disponíveis.
- Bloqueio de dias inteiros.
- Bloqueio de períodos específicos.
- Configuração de datas iniciais e finais para bloqueios.
- Prevenção de conflitos entre agendamentos.

**5. Anotações e lembretes**
- Criação e edição de anotações.
- Organização por pastas.
- Pesquisa de anotações.
- Fixação de anotações importantes.
- Anexação de até três imagens por anotação.
- Criação de lembretes vinculados às anotações.
- Notificações pelo navegador, mediante autorização.

**6. Personalização da plataforma**
- Alteração do nome da marca.
- Personalização do título da página.
- Alteração da frase de apresentação.
- Configuração das cores principais e de destaque.
- Pré-visualização da página pública em tempo real.
- Aplicação da identidade visual em toda a plataforma.

**7. Conta e acesso**
- Login no painel administrativo.
- Alteração do e-mail de acesso.
- Alteração da senha.
- Atualização das credenciais utilizadas no navegador.

---

## 💻 Tecnologias utilizadas

O projeto foi desenvolvido utilizando tecnologias web nativas, sem dependência de frameworks ou bibliotecas externas.

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estruturação das páginas |
| CSS3 | Estilização, layout e responsividade |
| JavaScript | Lógica e funcionalidades da aplicação |
| LocalStorage | Persistência local dos dados |
| Service Worker | Cache dos recursos estáticos |
| PWA | Suporte à instalação como aplicação |

### Arquitetura

A aplicação utiliza uma arquitetura front-end, com separação entre as responsabilidades de cada arquivo JavaScript.

- `core.js`: funcionalidades compartilhadas, armazenamento, configurações, disponibilidade e regras de agendamento.
- `booking.js`: fluxo de agendamento e consulta de reservas da área pública.
- `admin.js`: funcionalidades e gerenciamento do painel administrativo.

Não é necessário instalar dependências ou configurar um banco de dados para executar a versão atual.

---

## 📁 Estrutura do projeto

```text
Starling_Agendamentos/
│
├── assets/
│   └── starling.svg
│
├── index.html
├── admin.html
│
├── styles.css
│
├── core.js
├── booking.js
├── admin.js
│
├── manifest.webmanifest
├── admin-manifest.webmanifest
│
├── service-worker.js
│
└── README.md
```

### Descrição dos arquivos

| Arquivo | Descrição |
|---|---|
| `index.html` | Página pública de agendamentos |
| `admin.html` | Painel administrativo |
| `styles.css` | Estilos e identidade visual |
| `core.js` | Funções centrais e regras do sistema |
| `booking.js` | Lógica dos agendamentos públicos |
| `admin.js` | Lógica do painel profissional |
| `manifest.webmanifest` | Configurações PWA da área pública |
| `admin-manifest.webmanifest` | Configurações PWA do painel |
| `service-worker.js` | Cache e recursos offline |
| `assets/starling.svg` | Ícone da aplicação |

---

## 🚀 Como executar o projeto

### Pré-requisitos

Para executar a aplicação localmente, você precisa de:

- Um navegador moderno (Google Chrome, Microsoft Edge, Firefox ou similar).
- Python instalado para utilizar o servidor HTTP local.

**Não é necessário instalar Node.js, npm ou outras dependências.**

### 1. Clonar o repositório

```bash
git clone https://github.com/Starling124/Starling_Agendamentos.git
```

Entre na pasta do projeto:

```bash
cd Starling_Agendamentos
```

### 2. Iniciar o servidor local

Execute o comando:

```bash
python -m http.server 8000
```

No Windows, também é possível utilizar:

```bash
py -m http.server 8000
```

### 3. Acessar a aplicação

Após iniciar o servidor, acesse:

**Área pública:**

```text
http://localhost:8000/
```

**Painel administrativo:**

```text
http://localhost:8000/admin.html
```

Para encerrar o servidor, pressione `CTRL + C` no terminal.

---

## 🔐 Credenciais de acesso

O projeto possui credenciais locais de demonstração, utilizadas no primeiro acesso ao painel administrativo.

| Campo | Credencial |
|---|---|
| E-mail | admin@starling.local |
| Senha | starling123 |

As credenciais podem ser alteradas diretamente no painel, na seção **Conta e acesso**.

> **Observação:** o login é implementado no próprio navegador e possui finalidade demonstrativa. Não representa um sistema de autenticação seguro baseado em servidor.

---

## 📅 Regras de agendamento

O sistema possui regras para organizar a disponibilidade dos atendimentos:

- Disponibilidade de agendamento limitada aos próximos 60 dias.
- Respeito aos horários de funcionamento configurados.
- Intervalos configuráveis entre os inícios dos atendimentos.
- Consideração da duração de cada serviço.
- Bloqueio de períodos específicos ou dias inteiros.
- Prevenção de conflitos entre reservas.
- Identificador exclusivo para cada agendamento.
- Reservas canceladas deixam de impedir novos agendamentos no mesmo horário.

Os horários disponíveis são calculados automaticamente conforme as configurações do painel administrativo.

---

## 🎨 Interface e experiência do usuário

O Starling Agendamentos foi desenvolvido com foco em simplicidade, organização e facilidade de utilização.

Entre os principais aspectos da interface estão:

- Design moderno e minimalista.
- Layout responsivo para diferentes tamanhos de tela.
- Componentes visuais consistentes.
- Tema claro e escuro.
- Identidade visual personalizável.
- Pré-visualização em tempo real.
- Fluxo de agendamento intuitivo.
- Painel administrativo organizado por módulos.

---

## 📱 PWA (Progressive Web App)

O projeto possui suporte a Progressive Web App (PWA), permitindo sua instalação como aplicação no dispositivo, por meio de navegadores compatíveis.

Recursos implementados:

- Manifestos independentes para a área pública e administrativa.
- Ícone personalizado.
- Configuração de exibição em modo standalone.
- Service Worker para armazenamento em cache dos recursos estáticos.
- Estratégia de recuperação de arquivos utilizando o cache quando necessário.

Para utilizar os recursos PWA, execute a aplicação por meio de um servidor HTTP compatível. Em produção, utilize HTTPS.

---

## 🌐 Publicação no GitHub Pages

Como o projeto é desenvolvido com tecnologias front-end estáticas, pode ser publicado no GitHub Pages.

### Passos para publicação

1. Crie um repositório no GitHub.
2. Envie todos os arquivos da pasta do projeto para o repositório.
3. Acesse **Settings**.
4. Entre na opção **Pages**.
5. Em Build and deployment, selecione a branch desejada.
6. Escolha a pasta raiz (`/root`).
7. Salve as configurações e aguarde a publicação.

Após a publicação, o GitHub fornecerá o endereço de acesso à aplicação.

---

## ⚠️ Limitações da versão atual

Esta versão foi desenvolvida para demonstração, testes e validação da interface e das funcionalidades no ambiente local.

É importante considerar as seguintes limitações:

- Os dados são armazenados no `LocalStorage` do navegador.
- Não existe banco de dados remoto.
- Não existe sincronização automática entre diferentes dispositivos ou navegadores.
- O login administrativo não utiliza autenticação de servidor.
- Não existe controle de concorrência entre clientes em dispositivos diferentes.
- Não existe integração com gateways de pagamento.
- Não existe envio automático de e-mails transacionais.
- As notificações de lembretes dependem do navegador, de sua permissão e de o painel estar aberto.
- Os dados locais não possuem backup automático em nuvem.

**Importante:** para transformar o projeto em uma plataforma comercial com vários clientes e profissionais acessando os mesmos agendamentos, será necessário implementar um backend, banco de dados, autenticação segura e sincronização centralizada.

---

## 🔮 Possíveis evoluções

Algumas funcionalidades que podem ser incorporadas em versões futuras:

- Backend com API REST.
- Banco de dados centralizado.
- Autenticação segura com controle de usuários.
- Gestão de múltiplos profissionais e estabelecimentos.
- Sincronização de agendamentos em tempo real.
- Integração com WhatsApp.
- Envio automático de confirmações e lembretes.
- Integração com Google Calendar.
- Integração com plataformas de pagamento.
- Relatórios financeiros e estatísticas.
- Backup automático dos dados.

---

## 📄 Licença

Projeto desenvolvido para fins de estudo, demonstração e evolução de uma plataforma de agendamento online.

---

## ⭐ Considerações finais

O **Starling Agendamentos** busca oferecer uma experiência simples e organizada para o gerenciamento de serviços e reservas.

Com uma interface intuitiva, personalização visual e ferramentas administrativas, o projeto representa uma base para evolução de uma plataforma completa de agendamento online.

**Starling Agendamentos — Seu tempo, bem cuidado.**
