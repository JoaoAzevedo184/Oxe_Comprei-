<div align="center">

# 💻 Setup Local — Oxe, Comprei!

### Guia passo a passo para rodar o projeto na sua máquina

</div>

---

## 📋 Pré-requisitos

Antes de começar, garanta que você tem tudo instalado:

| Ferramenta | Versão mínima | Como verificar | Link |
|------------|---------------|----------------|------|
| **Node.js** | 18+ | `node --version` | [nodejs.org](https://nodejs.org/) |
| **npm** | 9+ | `npm --version` | Vem com o Node |
| **Git** | 2.30+ | `git --version` | [git-scm.com](https://git-scm.com/) |
| **Docker** | 24+ | `docker --version` | [docker.com](https://www.docker.com/) |
| **Docker Compose** | 2.20+ | `docker compose version` | Vem com o Docker Desktop |
| **Expo CLI** | — | `npx expo --version` | Instalado via npx |
| **Expo Go** | Última versão | App Store / Play Store | [expo.dev/go](https://expo.dev/go) |

**Opcional mas recomendado:**

| Ferramenta | Uso |
|------------|-----|
| **VS Code** | Editor principal |
| **Prisma Extension** | Syntax highlight pro schema |
| **Thunder Client / Insomnia** | Testar endpoints da API |
| **Android Studio** | Emulador Android (se não quiser usar celular) |

---

## 🚀 Instalação Rápida (TL;DR)

Se você já sabe o que está fazendo:

```bash
git clone https://github.com/seu-usuario/oxe-comprei.git
cd OXE_COMPREI

# Backend
cd oxe-comprei-api
npm install
cp .env.example .env
docker compose -f docker/docker-compose.yml up -d
npm run prisma:migrate
npm run prisma:generate
npm run dev

# Frontend (outro terminal)
cd ../oxe-comprei-mobile
npm install
cp .env.example .env
npx expo start
```

Se é sua primeira vez, siga o guia detalhado abaixo.

---

## Fase 1 — Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/oxe-comprei.git
cd OXE_COMPREI
```

Estrutura esperada:

```
OXE_COMPREI/
├── docs/
├── oxe-comprei-api/
├── oxe-comprei-mobile/
├── .gitignore
└── README.md
```

---

## Fase 2 — Configurar o Backend

### 2.1 Instalar dependências

```bash
cd oxe-comprei-api
npm install
```

### 2.2 Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Abra o `.env` e configure:

```env
PORT=3333
DATABASE_URL="postgresql://oxecomprei:oxecomprei123@localhost:5432/oxecomprei"
JWT_SECRET="chave-dev-local-qualquer-valor"
JWT_EXPIRES_IN="7d"
```

> Para desenvolvimento local, os valores padrão acima funcionam perfeitamente. **Nunca use esses valores em produção.**

### 2.3 Subir o banco de dados com Docker

```bash
docker compose -f docker/docker-compose.yml up -d
```

Isso vai subir um container PostgreSQL com PostGIS na porta 5432.

Verifique se está rodando:

```bash
docker compose -f docker/docker-compose.yml ps
```

Deve mostrar o container com status "Up" e "(healthy)".

### 2.4 Rodar migrations e gerar o Prisma Client

```bash
# Criar as tabelas no banco
npm run prisma:migrate

# Gerar o client tipado
npm run prisma:generate
```

### 2.5 Popular o banco com dados de teste (opcional)

```bash
npm run prisma:seed
```

Isso cria dados fake: usuários de teste, lojas com coordenadas de Recife, produtos exemplo.

### 2.6 Iniciar a API

```bash
npm run dev
```

Deve aparecer:

```
🚀 Server running on http://localhost:3333
📦 Database connected
```

### 2.7 Verificar se está funcionando

```bash
curl http://localhost:3333/health
# Resposta esperada: {"status":"ok","timestamp":"..."}
```

Ou abra no navegador: [http://localhost:3333/health](http://localhost:3333/health)

### 2.8 Explorar o banco (opcional)

```bash
npm run prisma:studio
```

Abre o Prisma Studio em [http://localhost:5555](http://localhost:5555) — uma interface visual para ver e editar dados no banco.

---

## Fase 3 — Configurar o Frontend Mobile

### 3.1 Instalar dependências

```bash
# Abra um NOVO terminal
cd OXE_COMPREI/oxe-comprei-mobile
npm install
```

### 3.2 Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Abra o `.env` e configure a URL da API:

```env
EXPO_PUBLIC_API_URL=http://SEU_IP_LOCAL:3333
```

> ⚠️ **Não use `localhost`!** O celular/emulador não sabe o que é `localhost` da sua máquina. Use seu IP local na rede.

**Como descobrir seu IP local:**

```bash
# Linux
hostname -I | awk '{print $1}'

# macOS
ipconfig getifaddr en0

# Windows
ipconfig | findstr IPv4
```

Exemplo: se seu IP é `192.168.1.100`, configure:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.100:3333
```

### 3.3 Iniciar o Expo

```bash
npx expo start
```

Vai aparecer um QR Code no terminal e um menu com opções.

### 3.4 Rodar no dispositivo

**No celular físico (recomendado):**
1. Instale o app **Expo Go** no celular
2. Celular e computador devem estar na **mesma rede Wi-Fi**
3. Escaneie o QR Code com a câmera (iOS) ou com o Expo Go (Android)

**No emulador Android:**
1. Abra o Android Studio → AVD Manager → Inicie um emulador
2. No terminal do Expo, pressione `a` para abrir no Android

**No simulador iOS (apenas macOS):**
1. No terminal do Expo, pressione `i` para abrir no iOS Simulator

**No navegador (preview limitado):**
1. No terminal do Expo, pressione `w` para abrir na web

---

## Fase 4 — Fluxo de Trabalho Diário

Toda vez que for trabalhar no projeto:

### Terminal 1 — Banco de dados

```bash
cd OXE_COMPREI/oxe-comprei-api
docker compose -f docker/docker-compose.yml up -d
```

### Terminal 2 — API Backend

```bash
cd OXE_COMPREI/oxe-comprei-api
npm run dev
```

### Terminal 3 — App Mobile

```bash
cd OXE_COMPREI/oxe-comprei-mobile
npx expo start
```

Para encerrar:

```bash
# Parar a API: Ctrl+C no terminal 2
# Parar o Expo: Ctrl+C no terminal 3
# Parar o banco:
cd OXE_COMPREI/oxe-comprei-api
docker compose -f docker/docker-compose.yml down
```

---

## 🔧 Solução de Problemas Comuns

### "ECONNREFUSED" ao conectar no banco

O container do PostgreSQL pode não ter iniciado. Verifique:

```bash
docker compose -f docker/docker-compose.yml ps
docker compose -f docker/docker-compose.yml logs postgres
```

Se estiver parado, suba novamente:

```bash
docker compose -f docker/docker-compose.yml up -d
```

### "Network request failed" no app mobile

1. Verifique se a API está rodando (`curl http://localhost:3333/health`)
2. Confirme que o IP no `.env` do mobile é o IP local correto
3. Celular e PC devem estar na mesma rede Wi-Fi
4. O firewall do PC pode estar bloqueando a porta 3333

```bash
# Linux — liberar porta temporariamente
sudo ufw allow 3333
```

### "Unable to resolve module" no Expo

Limpe o cache e reinstale:

```bash
rm -rf node_modules
npm install
npx expo start --clear
```

### Migrations falhando

```bash
# Resetar o banco (APAGA TODOS OS DADOS)
npm run prisma:migrate -- --reset

# Ou recriar o container do zero
docker compose -f docker/docker-compose.yml down -v
docker compose -f docker/docker-compose.yml up -d
npm run prisma:migrate
```

### Porta 3333 já em uso

```bash
# Descobrir o que está usando a porta
lsof -i :3333

# Matar o processo
kill -9 PID_DO_PROCESSO
```

### Expo QR Code não conecta

1. Tente trocar de `LAN` para `Tunnel`: pressione `s` no terminal do Expo para alternar
2. Se usar tunnel: `npx expo start --tunnel`
3. Verifique se não tem VPN ativa

---

## 🗂️ Estrutura dos Terminais (Resumo Visual)

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   Terminal 1    │  │   Terminal 2    │  │   Terminal 3    │
│   Docker/DB     │  │   API Backend   │  │   Expo/Mobile   │
│                 │  │                 │  │                 │
│  docker compose │  │  npm run dev    │  │  npx expo start │
│  up -d          │  │                 │  │                 │
│                 │  │ localhost:3333  │  │  QR Code → cel  │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

---

<div align="center">

[⬆ Voltar ao README principal](../../README.md) · [Próximo: Como Contribuir →](./contributing.md)

</div>