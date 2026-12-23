# Web-Development — Diretório de Projetos Front-End

<p align="center">
  <img src="https://img.shields.io/badge/GitHub%20Pages-Online-10b981?style=flat-square&logo=github" alt="GitHub Pages Live">
  <img src="https://img.shields.io/badge/Projetos-45%20Entradas%20(9%20por%20m%C3%B3dulo)-6366f1?style=flat-square" alt="45 Projetos">
  <img src="https://img.shields.io/badge/Arquitetura-kebab--case%20%7C%20Zero--Build-18181b?style=flat-square" alt="Arquitetura Modular">
</p>

<p align="center">
  <strong><a href="https://rafaelmm16.github.io/Web-Development/">Acessar o Diretório Interativo no GitHub Pages &rarr;</a></strong>
</p>

<p align="center">
  <a href="https://rafaelmm16.github.io/Web-Development/">
    <img src="assets/preview.png" alt="Preview do Diretório Interativo Web-Development" width="100%">
  </a>
</p>

---

## Sobre o Repositório

Catálogo prático de interfaces web, clones de produtos, páginas de conversão (Landing Pages), fluxos de autenticação, micro-componentes CSS/3D e laboratórios de JavaScript (**ES6+**, **POO**, **Programação Funcional**, **DOM**, **Tailwind CSS**, **Bootstrap 5** e **jQuery**).

### Destaques da Interface Principal
- **Design Editorial Dark / Light** com cabeçalho e barra de filtros translúcidos (`backdrop-filter`) e painel bento de métricas.
- **Pré-visualização Interativa ao Vivo**: abra qualquer projeto em um modal dentro do próprio catálogo com alternância de viewport (**Desktop / Tablet / Mobile**).
- **Navegação Rápida**: filtro por categorias com scroll horizontal, busca instantânea (atalho `/`), alternância **Grade / Lista** e botão de **Projeto aleatório**.
- **Estrutura `kebab-case`**: URLs limpas compatíveis com abertura direta via `file://` e hospedagem estática automatizada via **GitHub Actions / GitHub Pages**.

---

## Arquitetura de Diretórios

```text
Web-Development/
├── .github/workflows/
│   └── static.yml                       # Deploy automático no GitHub Pages
├── index.html                           # Portal principal do GitHub Pages
├── assets/                              # Arquitetura modular do portal
│   ├── favicon.svg                      # Ícone vetorial do portal
│   ├── preview.png                      # Prévia visual da página principal para o README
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
