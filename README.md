# 🌌 Minha Galáxia

> Descubra como era o céu estrelado em uma data e local especial.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-ff69b4)

## ✨ Funcionalidades

- **Mapa Estelar Gerado por Data + Local** — céu determinístico único para cada combinação
- **Geocoding via Open-Meteo** — busca de cidade gratuita, sem API key necessária
- **GPS** — detecta localização atual do usuário com permissão
- **Efeito Typewriter** — frase com animação de escrita letra por letra
- **Animações Framer Motion** — fade-in e scale-up suaves
- **Mapa SVG com Constelações** — estrelas, lua, nebulosas e linhas de constelação
- **AstronomyAPI** — suporte opcional para imagens reais do céu noturno
- **Responsivo** — otimizado para mobile e desktop
- **Space Dark Mode** — tema galáxia completo com Tailwind CSS

## 🚀 Como Rodar

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente (opcional)
cp .env.local.example .env.local
# Edite .env.local e adicione suas credenciais da AstronomyAPI (opcional)

# 3. Iniciar em desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## 🔭 Integração com AstronomyAPI (Opcional)

Sem configuração adicional, o app usa um **gerador de estrelas SVG determinístico** — lindo e funcional.

Para usar a **AstronomyAPI real**:

1. Crie conta gratuita em [astronomyapi.com](https://astronomyapi.com)
2. Copie seu **App ID** e **Secret**
3. Adicione ao `.env.local`:

```env
ASTRONOMY_API_APP_ID=seu_app_id
ASTRONOMY_API_SECRET=seu_secret
```

## 🏗️ Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Root layout com fontes e metadata
│   ├── page.tsx            # Página principal (Client Component)
│   ├── globals.css         # Estilos globais + animações CSS
│   └── api/
│       └── starmap/
│           └── route.ts    # API Route → proxy AstronomyAPI
├── components/
│   ├── HeroSection.tsx     # Frase com efeito typewriter
│   ├── LocationInput.tsx   # Busca de cidade + GPS
│   ├── StarDisplay.tsx     # SVG do mapa estelar com bordas brilhantes
│   └── BackgroundStars.tsx # Estrelas decorativas de fundo
├── hooks/
│   ├── useTypewriter.ts    # Hook de efeito de escrita
│   └── useStarField.ts     # Geração determinística de estrelas
└── types/
    └── index.ts            # TypeScript interfaces
```

## 🎨 Stack Técnica

| Tecnologia       | Uso                                    |
|-----------------|----------------------------------------|
| Next.js 14      | App Router, Server Components, API Routes |
| TypeScript 5    | Tipagem completa                       |
| Tailwind CSS 3  | Estilização com tema galáxia customizado |
| Framer Motion   | Animações de entrada (fade + scale)    |
| Open-Meteo      | Geocoding de cidades (gratuito)        |
| AstronomyAPI    | Imagens reais do céu (opcional)        |

## 📱 Responsividade

- Mobile-first com breakpoints `sm:` e `md:`
- SVG do mapa estelar adapta ao container
- Inputs e botões com toque amigável
- Typography fluida com `clamp()`

---

Feito com ✦ e muito espaço sideral.
