# Multi-Tenant Landing Page

Uma aplicação Next.js demonstrando multi-tenancy com landing pages personalizadas para diferentes empresas/tenants.

## 🚀 Características

- **Multi-tenancy**: Cada tenant tem sua própria landing page personalizada
- **Dados dinâmicos**: Configuração de tenants via `data/data.json`
- **Design moderno**: Interface com Bootstrap e animações de constelações
- **Rotas estáticas**: Geração estática para melhor performance
- **404 personalizado**: Página de erro customizada para tenants não encontrados

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/multi-tenant-landing.git
cd multi-tenant-landing
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no navegador

## 📁 Estrutura do Projeto

```
multi-tenant-landing/
├── app/
│   ├── [tenant]/          # Rotas dinâmicas dos tenants
│   │   └── page.tsx
│   ├── page.tsx           # Página inicial
│   └── layout.tsx
├── components/
│   ├── Constellations.tsx  # Animação de constelações
│   ├── HomePage.tsx        # Componente da página inicial
│   └── TenantLandingPage.tsx
├── data/
│   └── data.json          # Configuração dos tenants
└── public/
```

## ⚙️ Configuração de Tenants

Edite o arquivo `data/data.json` para adicionar ou modificar tenants:

```json
[
  {
    "slug": "empresa-a",
    "nome": "Empresa A Incrível",
    "corPrimaria": "#1E40AF",
    "descricao": "Sua descrição aqui"
  }
]
```

### Campos do Tenant:
- `slug`: URL única do tenant (ex: `/empresa-a`)
- `nome`: Nome da empresa
- `corPrimaria`: Cor primária em hexadecimal
- `descricao`: Descrição da empresa

## 🎨 Tecnologias Utilizadas

- **Next.js 16** - Framework React
- **TypeScript** - Tipagem estática
- **Bootstrap 5** - Framework CSS
- **Tailwind CSS** - Utility-first CSS
- **React** - Biblioteca UI

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run start` - Inicia servidor de produção
- `npm run lint` - Executa o linter

## 🚢 Deploy

O projeto pode ser deployado em qualquer plataforma que suporte Next.js:

- [Vercel](https://vercel.com) (recomendado)
- [Netlify](https://netlify.com)
- [Railway](https://railway.app)
- Qualquer servidor Node.js

## 📄 Licença

Este projeto está sob a licença MIT.

## 👤 Autor

Criado com ❤️ para demonstrar multi-tenancy em Next.js
