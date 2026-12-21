# Web-Development — Diretório de Projetos Front-End

<p align="center">
  <img src="https://img.shields.io/badge/GitHub%20Pages-Online-10b981?style=flat-square&logo=github" alt="GitHub Pages Live">
  <img src="https://img.shields.io/badge/Projetos-45%20Entradas%20(9%20por%20m%C3%B3dulo)-6366f1?style=flat-square" alt="45 Projetos">
  <img src="https://img.shields.io/badge/Arquitetura-kebab--case%20%7C%20Zero--Build-18181b?style=flat-square" alt="Arquitetura Modular">
</p>

<p align="center">
  <strong><a href="https://rafaelmm16.github.io/Web-Development/">Acessar o Diretório Interativo no GitHub Pages &rarr;</a></strong>
</p>

---

## Sobre o Repositório

Catálogo prático de interfaces web, clones de produtos, páginas de conversão (Landing Pages), fluxos de autenticação, micro-componentes CSS/3D e laboratórios de JavaScript (**ES6+**, **POO**, **Programação Funcional**, **DOM**, **Tailwind CSS**, **Bootstrap 5** e **jQuery**).

### Destaques da Interface Principal
- **Design Editorial Dark / Light** com cabeçalho e barra de filtros translúcidos (`backdrop-filter`) e painel bento de métricas.
- **Pré-visualização Interativa ao Vivo**: abra qualquer projeto em um modal dentro do próprio catálogo com alternância de viewport (**Desktop / Tablet / Mobile**).
- **Navegação Rápida**: filtro por categorias com scroll horizontal, busca instantânea (atalho `/`), alternância **Grade / Lista** e botão de **Projeto aleatório**.
- **Estrutura `kebab-case`**: URLs limpas compatíveis com abertura direta via `file://` e hospedagem estática no **GitHub Pages**.

---

## Arquitetura de Diretórios

```text
Web-Development/
├── index.html                           # Portal principal do GitHub Pages
├── assets/                              # Arquitetura modular do portal
│   ├── css/
│   │   ├── variables.css                # Tokens de design e temas (Dark / Light)
│   │   ├── layout.css                   # Grid, hero editorial, bento de métricas e estrutura
│   │   └── components.css               # Cards, scroll de categorias, busca e modal de preview
│   └── js/
│       ├── projects-data.js             # Catálogo e metadados dos 45 projetos (9 por módulo)
│       └── app.js                       # Busca, filtros, scroll horizontal, modal e estado de UI
│
├── sites/                               # Clones de Interfaces e Aplicações Web (9)
│   ├── kanban-board/                    # Fluxo: Quadro Kanban com drag-and-drop e localStorage
│   ├── apple-showcase/                  # Vitrine interativa de produto com cores, galeria e carrinho
│   ├── currency-converter/              # Conversor de moedas (BRL -> USD, EUR, GBP, ARS) com cotação ao vivo
│   ├── flowers/                         # Animação noturna de flores em CSS puro
│   ├── netflix/                         # Clone interativo da Netflix com busca, modal, curtidas e Minha Lista
│   ├── pinterest/                       # Feed Masonry responsivo com categorias, busca, salvos e lightbox
│   ├── spotify-cover/                   # Clone interativo do Spotify Web Player (Web Audio API + playlists)
│   ├── word-game/                       # Léxico: Jogo de adivinhação de palavras em português
│   └── youtube/                         # Interface do YouTube com busca ao vivo e filtro por categorias
│
├── landing-pages/                       # Páginas de Conversão e Institucionais (9)
│   ├── fitness-club/                    # PulseFit: Academia com calculadora de IMC e grade de aulas
│   ├── coffee-roasters/                 # Origem: Cafés especiais com filtro sensorial e sacola
│   ├── travel-agency/                   # Horizonte: Viagens curadas com filtro por continente
│   ├── edtech-academy/                  # CodeCraft: Escola de programação com trilhas interativas
│   ├── real-estate/                     # Morada: Imóveis de alto padrão com filtro por tipologia
│   ├── fintech-bank/                    # NovaPay: Banco digital com simulador de rendimento CDI
│   ├── ai-studio/                       # Aether AI Studio com Bento Grid, playground e planos Mensal/Anual
│   ├── modern-gradient/                 # PulseCloud SaaS com Tailwind CSS e alternância de planos
│   └── corporate-tech/                  # Vértice Tech — consultoria corporativa com formulário funcional
│
├── login-pages/                         # Telas de Autenticação (9)
│   ├── biometric-passkey/               # Passkey & Biometria com sensor animado
│   ├── qr-code-auth/                    # Login por QR Code com expiração e simulação
│   ├── terminal-auth/                   # Cyber Terminal SSH para desenvolvedores
│   ├── social-sso/                      # Enterprise SSO & OAuth multi-provedor
│   ├── magic-otp/                       # Autenticação sem senha com código OTP de 6 dígitos
│   ├── modern-card/                     # Cartão neon dividido responsivo
│   ├── astronaut-theme/                 # Layout em duas colunas com ilustração SVG
│   ├── forest-glass/                    # Autenticação Glassmorphism com labels flutuantes
│   └── animated-toggle/                 # Painel deslizante duplo (Entrar / Criar Conta)
│
├── components/                          # Micro-Componentes e Animações CSS (9)
│   ├── toast-notifications/             # Pilha de notificações toast com barra de progresso
│   ├── pricing-slider/                  # Slider de precificação por faixa de uso
│   ├── audio-visualizer/                # Visualizador de áudio em Canvas + Web Audio API
│   ├── magnetic-buttons/                # Botões magnéticos e com morphing tátil
│   ├── command-palette/                 # Paleta de comandos Ctrl+K com navegação por teclado
│   ├── glass-card-3d/                   # Cartão 3D interativo em glassmorphism com tilt, brilho e flip
│   ├── dark-light-loading/              # Skeleton loading dinâmico com alternador de tema e simulação
│   ├── modern-loading/                  # Spinner circular com progresso, pausa e reinício
│   └── stairs/                          # Perspectiva isométrica 3D em CSS puro
│
└── javascript/                          # Estudos, Algoritmos e Frameworks JS (9)
    ├── pomodoro-timer/                  # Cronômetro Pomodoro com anel SVG
    ├── markdown-previewer/              # Editor Markdown com preview ao vivo
    ├── color-palette-gen/               # Gerador de paletas de cores com trava e cópia HEX
    ├── regex-tester/                    # RegEx Lab: Testador de expressões regulares ao vivo
    ├── algorithms/                      # POO (Account) e Higher-Order Closures (Logger)
    ├── bootstrap/                       # Galeria e carrossel interativo com Bootstrap 5 e miniaturas
    ├── form-validation/                 # Validação em tempo real com indicador de força de senha
    ├── functional-js/                   # Runner interativo ES6+ (map, arrow, spread, IIFE)
    └── jquery/                          # Laboratório de seletores, encadeamento e slideshow com jQuery
```

---

## Catálogo de Projetos

### 1. Sites & Aplicações (`sites/`)
| Projeto | Demo Live | Diretório | Stack |
| :--- | :--- | :--- | :--- |
| **Fluxo — Kanban Board** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/sites/kanban-board/index.html) | [`sites/kanban-board`](sites/kanban-board/) | HTML5, CSS3, Drag & Drop, JS |
| **Spotify Web Player Clone** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/sites/spotify-cover/index.html) | [`sites/spotify-cover`](sites/spotify-cover/) | Tailwind CSS, Web Audio API, JavaScript |
| **Netflix UI Clone** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/sites/netflix/index.html) | [`sites/netflix`](sites/netflix/) | HTML5, CSS3, JavaScript |
| **YouTube Interface** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/sites/youtube/index.html) | [`sites/youtube`](sites/youtube/) | HTML5, CSS Grid, JavaScript |
| **Pinterest Masonry Feed** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/sites/pinterest/index.html) | [`sites/pinterest`](sites/pinterest/) | HTML5, CSS Columns, JavaScript |
| **Apple Product Page** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/sites/apple-showcase/index.html) | [`sites/apple-showcase`](sites/apple-showcase/) | HTML5, CSS3, JavaScript |
| **Conversor de Moedas** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/sites/currency-converter/index.html) | [`sites/currency-converter`](sites/currency-converter/) | HTML5, CSS Modular, Fetch API |
| **Léxico — Word Puzzle** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/sites/word-game/index.html) | [`sites/word-game`](sites/word-game/) | HTML5, CSS3, JS Game Engine |
| **CSS Night Flowers** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/sites/flowers/index.html) | [`sites/flowers`](sites/flowers/) | CSS3 Keyframes, JavaScript |

### 2. Landing Pages (`landing-pages/`)
| Projeto | Demo Live | Diretório | Stack |
| :--- | :--- | :--- | :--- |
| **NovaPay — Banco Digital** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/landing-pages/fintech-bank/index.html) | [`landing-pages/fintech-bank`](landing-pages/fintech-bank/) | HTML5, CSS3, Simulador JS |
| **Aether AI Studio** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/landing-pages/ai-studio/index.html) | [`landing-pages/ai-studio`](landing-pages/ai-studio/) | HTML5, CSS3, Bento Grid, JavaScript |
| **PulseCloud — SaaS Gradient** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/landing-pages/modern-gradient/index.html) | [`landing-pages/modern-gradient`](landing-pages/modern-gradient/) | Tailwind CSS, HTML5, JavaScript |
| **Vértice Tech — Consultoria** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/landing-pages/corporate-tech/index.html) | [`landing-pages/corporate-tech`](landing-pages/corporate-tech/) | Tailwind CSS, JavaScript |

### 3. Autenticação (`login-pages/`)
| Projeto | Demo Live | Diretório | Stack |
| :--- | :--- | :--- | :--- |
| **Auth 05 — Magic Link & OTP** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/login-pages/magic-otp/index.html) | [`login-pages/magic-otp`](login-pages/magic-otp/) | HTML5, CSS3, Passwordless JS |
| **Auth 01 — Modern Card** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/login-pages/modern-card/index.html) | [`login-pages/modern-card`](login-pages/modern-card/) | HTML5, CSS3, Grid |
| **Auth 02 — Astronaut Theme** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/login-pages/astronaut-theme/index.html) | [`login-pages/astronaut-theme`](login-pages/astronaut-theme/) | HTML5, CSS3, SVG |
| **Auth 03 — Forest Glass** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/login-pages/forest-glass/index.html) | [`login-pages/forest-glass`](login-pages/forest-glass/) | CSS Backdrop Filter, UI |
| **Auth 04 — Dual Sliding Panel** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/login-pages/animated-toggle/index.html) | [`login-pages/animated-toggle`](login-pages/animated-toggle/) | HTML5, CSS3, JavaScript |

### 4. Componentes UI (`components/`)
| Projeto | Demo Live | Diretório | Stack |
| :--- | :--- | :--- | :--- |
| **Command Palette (Ctrl+K)** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/components/command-palette/index.html) | [`components/command-palette`](components/command-palette/) | HTML5, CSS3, Keyboard UX |
| **3D Interactive Glass Card** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/components/glass-card-3d/index.html) | [`components/glass-card-3d`](components/glass-card-3d/) | CSS 3D, Glassmorphism, Pointer API |
| **Theme Switcher & Skeleton Loader** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/components/dark-light-loading/index.html) | [`components/dark-light-loading`](components/dark-light-loading/) | CSS Variables, Keyframes, JS |
| **Ring Spinner Loader** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/components/modern-loading/index.html) | [`components/modern-loading`](components/modern-loading/) | CSS3 Conic Gradient, JavaScript |
| **3D Isometric Stairs** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/components/stairs/index.html) | [`components/stairs`](components/stairs/) | CSS 3D Transforms |

### 5. JavaScript & Estudos (`javascript/`)
| Projeto | Demo Live | Diretório | Stack |
| :--- | :--- | :--- | :--- |
| **RegEx Lab — Live Tester** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/javascript/regex-tester/index.html) | [`javascript/regex-tester`](javascript/regex-tester/) | Vanilla JS, RegExp Engine |
| **Bootstrap 5 — Galeria & Carrossel** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/javascript/bootstrap/index.html) | [`javascript/bootstrap`](javascript/bootstrap/) | Bootstrap 5, HTML5 |
| **Form Validator Engine** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/javascript/form-validation/index.html) | [`javascript/form-validation`](javascript/form-validation/) | JavaScript Vanilla, DOM |
| **JS Funcional (Runner)** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/javascript/functional-js/index.html) | [`javascript/functional-js`](javascript/functional-js/) | ES6+, Array.map, Closures |
| **POO & Closures** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/javascript/algorithms/index.html) | [`javascript/algorithms`](javascript/algorithms/) | Classes ES6, Higher-Order JS |
| **jQuery DOM Lab** | [Abrir Demo](https://rafaelmm16.github.io/Web-Development/javascript/jquery/index.html) | [`javascript/jquery`](javascript/jquery/) | jQuery, DOM Events |

---

## Como Executar Localmente

1. Clone o repositório:
```bash
git clone https://github.com/rafaelmm16/Web-Development.git
cd Web-Development
```

2. Abra o arquivo `index.html` diretamente no navegador ou sirva a pasta raiz com qualquer servidor estático:
```bash
npx serve .
```
