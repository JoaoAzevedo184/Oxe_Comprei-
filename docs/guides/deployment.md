<div align="center">

# 🚀 Deploy — Oxe, Comprei!

### Como publicar a API e o App Mobile em produção

</div>

---

## 📋 Visão Geral da Infraestrutura

```
┌─────────────────────────────────────────────────┐
│              Oracle Cloud (São Paulo)            │
│                                                  │
│  ┌─────────────────────────────────────────────┐ │
│  │      VM ARM Ampere A1 (4 OCPU / 24GB)      │ │
│  │                                             │ │
│  │  ┌─────────┐  ┌──────────┐  ┌───────────┐  │ │
│  │  │  Nginx  │──│ API Node │──│ PostgreSQL│  │ │
│  │  │  :80    │  │   :3333  │  │   :5432   │  │ │
│  │  │  :443   │  │          │  │  +PostGIS │  │ │
│  │  └─────────┘  └──────────┘  └───────────┘  │ │
│  │       │                                     │ │
│  │  ┌─────────┐                                │ │
│  │  │Certbot  │  SSL Let's Encrypt             │ │
│  │  └─────────┘                                │ │
│  └─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
           │
           │  HTTPS
           ▼
┌─────────────────────┐     ┌──────────────────────┐
│   App Mobile        │     │   Expo / App Stores   │
│   (Consumidor)      │     │   (Distribuição)      │
│   (Comerciante)     │     │                       │
└─────────────────────┘     └──────────────────────┘
```

---

## 🔧 Ambientes

| Ambiente | Branch | URL da API | Uso |
|----------|--------|------------|-----|
| **Local** | qualquer | `http://localhost:3333` | Desenvolvimento |
| **Staging** | `develop` | `https://api-staging.oxecomprei.com.br` | Testes antes de produção |
| **Produção** | `main` | `https://api.oxecomprei.com.br` | Usuários reais |

> No início do projeto, staging e produção podem rodar na mesma VM em portas/containers diferentes. Quando escalar, separe as máquinas.

---

## Parte 1 — Deploy do Backend (API)

### Pré-requisitos

- VM Oracle Cloud configurada ([ver guia Oracle Cloud](./oracle-cloud-setup.md))
- Docker e Docker Compose instalados no servidor
- Domínio configurado apontando para o IP do servidor
- Chave SSH para acesso ao servidor

### 1.1 Deploy Manual (Primeiro deploy)

#### Conectar no servidor

```bash
ssh -i ~/.ssh/oci_key ubuntu@SEU_IP_PUBLICO
```

#### Clonar e configurar

```bash
cd ~/oxecomprei

# Clonar o repositório
git clone https://github.com/seu-usuario/oxe-comprei.git temp
cp -r temp/oxe-comprei-api ./oxe-comprei-api
rm -rf temp

# Configurar variáveis de ambiente
cd oxe-comprei-api
cp .env.example .env
nano .env  # editar com valores de produção
```

Valores de produção no `.env`:

```env
NODE_ENV=production
PORT=3333
DATABASE_URL="postgresql://oxecomprei_user:SENHA_FORTE@postgres:5432/oxecomprei"
JWT_SECRET="GERE_COM_openssl_rand_base64_32"
JWT_EXPIRES_IN="7d"
```

#### Subir os serviços

```bash
cd ~/oxecomprei

# Subir banco primeiro
docker compose up -d postgres

# Aguardar ficar saudável
docker compose ps

# Rodar migrations
docker compose exec api npx prisma migrate deploy

# Subir todos os serviços
docker compose up -d
```

#### Verificar se está rodando

```bash
# Status dos containers
docker compose ps

# Testar a API
curl http://localhost:3333/health

# Testar via IP público
curl http://SEU_IP_PUBLICO/health
```

### 1.2 Deploy Automático (CI/CD)

O GitHub Actions cuida do deploy automático a cada push na `main`.

#### Arquivo `.github/workflows/deploy.yml`

```yaml
name: Deploy API to Production

on:
  push:
    branches: [main]
    paths:
      - 'oxe-comprei-api/**'

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
          cache-dependency-path: oxe-comprei-api/package-lock.json
      - name: Install dependencies
        working-directory: oxe-comprei-api
        run: npm ci
      - name: Run linter
        working-directory: oxe-comprei-api
        run: npm run lint
      - name: Run tests
        working-directory: oxe-comprei-api
        run: npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy via SSH
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.OCI_HOST }}
          username: ubuntu
          key: ${{ secrets.OCI_SSH_KEY }}
          script: |
            cd ~/oxecomprei/oxe-comprei-api
            git pull origin main
            npm install --production
            npm run build
            cd ~/oxecomprei
            docker compose restart api
            echo "✅ Deploy concluído: $(date)"
```

#### Secrets necessários no GitHub

Vá em **Settings → Secrets and variables → Actions** e adicione:

| Secret | Valor |
|--------|-------|
| `OCI_HOST` | IP público da VM Oracle Cloud |
| `OCI_SSH_KEY` | Conteúdo completo da chave privada SSH |

### 1.3 Deploy com Downtime Zero (Futuro)

Quando o projeto escalar, implemente blue-green deploy:

1. Suba um novo container com a versão nova
2. Aponte o Nginx para o novo container
3. Verifique se está saudável
4. Derrube o container antigo

```bash
# Script simplificado de zero-downtime
docker compose up -d --no-deps --build api-new
# Atualizar nginx para apontar para api-new
docker compose restart nginx
# Derrubar o antigo
docker compose stop api-old
```

---

## Parte 2 — Deploy do App Mobile

### 2.1 Preparação

#### Atualizar a URL da API no app

No arquivo `src/config/env.ts` ou `.env` do mobile:

```env
EXPO_PUBLIC_API_URL=https://api.oxecomprei.com.br
```

#### Verificar que tudo funciona

```bash
cd oxe-comprei-mobile
npm run lint
npm run test
npx expo start  # testar manualmente no celular
```

### 2.2 Build com EAS (Expo Application Services)

O Expo fornece o **EAS Build** para gerar os binários de Android (.apk/.aab) e iOS (.ipa).

#### Instalar e configurar EAS

```bash
npm install -g eas-cli
eas login  # logar com conta Expo
eas build:configure  # gera o eas.json
```

#### Configurar o `eas.json`

```json
{
  "cli": {
    "version": ">= 12.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      },
      "ios": {
        "autoIncrement": true
      }
    }
  },
  "submit": {
    "production": {
      "android": {
        "serviceAccountKeyPath": "./google-services.json",
        "track": "internal"
      },
      "ios": {
        "appleId": "seu@email.com"
      }
    }
  }
}
```

#### Build para Android

```bash
# APK para testes internos
eas build --platform android --profile preview

# AAB para Google Play
eas build --platform android --profile production
```

#### Build para iOS

```bash
# Requer conta Apple Developer ($99/ano)
eas build --platform ios --profile production
```

### 2.3 Distribuição

#### Testes internos (antes de publicar)

```bash
# Gerar APK e compartilhar link com testadores
eas build --platform android --profile preview
```

O EAS gera um link de download que você pode compartilhar com a equipe.

#### Google Play Store

1. Crie uma conta de desenvolvedor no [Google Play Console](https://play.google.com/console) (taxa única de $25)
2. Crie o app "Oxe, Comprei!"
3. Suba o `.aab` gerado pelo EAS Build
4. Preencha a ficha da loja: descrição, screenshots, ícone, categoria
5. Submeta para revisão

```bash
# Submit automatizado via EAS
eas submit --platform android --profile production
```

#### Apple App Store

1. Crie uma conta no [Apple Developer Program](https://developer.apple.com/) ($99/ano)
2. Configure os certificados e provisioning profiles (EAS faz isso automaticamente)
3. Submeta via EAS:

```bash
eas submit --platform ios --profile production
```

### 2.4 Updates OTA (Over-the-Air)

Para atualizações que não mudam código nativo (apenas JS/TS), use **EAS Update**:

```bash
# Publicar update sem rebuild
eas update --branch production --message "fix: corrige exibição do mapa"
```

O app atualiza automaticamente na próxima abertura sem precisar baixar nova versão da loja.

---

## Parte 3 — Checklist de Deploy

### Antes de cada deploy

- [ ] Todos os testes passando
- [ ] Lint sem erros
- [ ] Variáveis de ambiente de produção configuradas
- [ ] Migrations testadas localmente
- [ ] Branch `main` atualizada e estável
- [ ] Backup do banco de produção feito

### Depois de cada deploy

- [ ] Verificar `/health` da API
- [ ] Testar fluxo de login no app
- [ ] Verificar se o mapa carrega corretamente
- [ ] Checar logs por erros: `docker compose logs -f api`
- [ ] Monitorar uso de recursos: `docker stats`

---

## Parte 4 — Rollback

Se algo der errado após o deploy:

### Rollback da API

```bash
ssh ubuntu@SEU_IP

cd ~/oxecomprei/oxe-comprei-api

# Voltar para o commit anterior
git log --oneline -5  # ver últimos commits
git checkout HASH_DO_COMMIT_ANTERIOR

# Rebuild
cd ~/oxecomprei
docker compose up -d --build api
```

### Rollback de migrations

```bash
# Verificar migrations aplicadas
docker compose exec api npx prisma migrate status

# Resolver manualmente se necessário
docker compose exec postgres psql -U oxecomprei_user -d oxecomprei
```

> ⚠️ Rollback de migrations pode causar perda de dados. Sempre faça backup antes.

### Rollback do app mobile

- **Updates OTA:** publique um novo update revertendo a mudança
- **Build nativo:** suba uma nova versão na loja com a correção

---

## 🔐 Segurança em Produção

| Item | Status | Detalhe |
|------|--------|---------|
| HTTPS obrigatório | ✅ | Let's Encrypt via Certbot |
| Variáveis sensíveis | ✅ | Apenas em `.env`, nunca no código |
| Rate limiting | ⚠️ | Configurar no Nginx |
| CORS restritivo | ⚠️ | Permitir apenas domínios conhecidos |
| Backup automático | ✅ | Cron diário do PostgreSQL |
| Headers de segurança | ✅ | Configurados no Nginx |
| JWT com expiração | ✅ | 7 dias por padrão |
| Senhas com bcrypt | ✅ | Hash com salt rounds = 10 |

---

<div align="center">

[← Como Contribuir](./contributing.md) · [⬆ Voltar ao README principal](../../README.md) · [Próximo: Variáveis de Ambiente →](./environment-variables.md)

</div>