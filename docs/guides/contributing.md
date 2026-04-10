<div align="center">

# 🤝 Como Contribuir — Oxe, Comprei!

### Git flow, padrões de código e processo de Pull Request

</div>

---

## 📋 Antes de Começar

1. Leia o [setup local](./setup-local.md) e garanta que o projeto roda na sua máquina
2. Verifique as [issues abertas](https://github.com/seu-usuario/oxe-comprei/issues) para encontrar algo para trabalhar
3. Se quiser propor algo novo, abra uma issue antes de codar

---

## 🌿 Git Flow

Usamos um modelo simplificado baseado no **GitHub Flow** com branches de feature.

### Branches principais

| Branch | Propósito | Proteção |
|--------|-----------|----------|
| `main` | Código em produção, sempre estável | Protegida — só via PR aprovado |
| `develop` | Integração de features em progresso | Protegida — só via PR |

### Branches de trabalho

Toda alteração nasce de uma branch criada a partir da `develop`:

```
develop
  ├── feature/mapa-interativo
  ├── feature/cadastro-comerciante
  ├── fix/login-token-expiration
  ├── hotfix/crash-splash-screen
  └── docs/atualizar-readme
```

### Nomenclatura de branches

Formato: `tipo/descricao-curta`

| Tipo | Quando usar | Exemplo |
|------|-------------|---------|
| `feature/` | Nova funcionalidade | `feature/busca-por-categoria` |
| `fix/` | Correção de bug | `fix/marker-posicao-errada` |
| `hotfix/` | Correção urgente em produção | `hotfix/api-crash-login` |
| `refactor/` | Refatoração sem mudar comportamento | `refactor/store-service-cleanup` |
| `docs/` | Apenas documentação | `docs/guia-deploy` |
| `test/` | Adição ou ajuste de testes | `test/auth-integration` |
| `chore/` | Configuração, dependências | `chore/atualizar-expo-sdk` |

---

## 📝 Fluxo de Trabalho Completo

### 1. Escolher ou criar uma issue

Antes de codar, garanta que existe uma issue para o que você vai fazer. Se não existir, crie uma com descrição clara do que será feito.

### 2. Criar a branch

```bash
# Atualize a develop
git checkout develop
git pull origin develop

# Crie sua branch
git checkout -b feature/nome-da-feature
```

### 3. Desenvolver

Faça seus commits seguindo o [padrão de commits](#-padrão-de-commits). Commits pequenos e frequentes são melhores que um commit gigante.

### 4. Manter atualizado com develop

```bash
# Periodicamente, traga as mudanças da develop
git fetch origin
git rebase origin/develop
```

> Preferimos **rebase** ao invés de merge para manter o histórico linear.

### 5. Push e Pull Request

```bash
git push origin feature/nome-da-feature
```

Abra um Pull Request no GitHub apontando para `develop`.

### 6. Code Review

Ao menos **1 aprovação** é necessária para merge. O reviewer pode pedir ajustes — faça as correções e dê push novamente na mesma branch.

### 7. Merge

Após aprovação, o PR é mergeado via **Squash and Merge** (um commit limpo por feature na develop).

---

## 💬 Padrão de Commits

Seguimos o [Conventional Commits](https://www.conventionalcommits.org/pt-br/).

### Formato

```
tipo(escopo): descrição curta

corpo opcional com mais detalhes

referência à issue (opcional)
```

### Tipos permitidos

| Tipo | Significado | Exemplo |
|------|-------------|---------|
| `feat` | Nova funcionalidade | `feat(map): adiciona markers por categoria` |
| `fix` | Correção de bug | `fix(auth): corrige token expirado no refresh` |
| `docs` | Documentação | `docs(readme): adiciona seção de contribuição` |
| `style` | Formatação (sem mudança de lógica) | `style(api): aplica prettier no módulo store` |
| `refactor` | Refatoração | `refactor(store): extrai validação para dto` |
| `test` | Testes | `test(auth): adiciona teste de login inválido` |
| `chore` | Manutenção | `chore(deps): atualiza prisma para 5.x` |
| `perf` | Performance | `perf(map): otimiza query geoespacial` |
| `ci` | CI/CD | `ci: adiciona step de lint no workflow` |
| `build` | Build system | `build: configura docker multi-stage` |

### Regras

- Descrição em **português**, no imperativo: "adiciona", "corrige", "remove" (não "adicionando" ou "adicionado")
- Primeira linha com no máximo **72 caracteres**
- Escopo entre parênteses indica o módulo afetado: `auth`, `store`, `map`, `product`, `user`
- Referência à issue no corpo: `Closes #42`

### Exemplos

```bash
# Feature simples
git commit -m "feat(map): adiciona filtro por raio de proximidade"

# Bug fix com detalhes
git commit -m "fix(auth): corrige redirect após expiração do token

O middleware não estava verificando o campo 'exp' do JWT antes
de redirecionar. Agora valida a expiração e retorna 401.

Closes #15"

# Chore
git commit -m "chore(deps): atualiza expo-location para 17.0.1"
```

---

## 🔍 Padrões de Código

### TypeScript (Backend e Frontend)

- **Strict mode** habilitado no `tsconfig.json`
- Sem `any` — tipar tudo explicitamente
- Interfaces sobre Types quando possível
- Usar `const` por padrão, `let` quando necessário, nunca `var`
- Funções assíncronas com `async/await` (não `.then()`)

### Nomenclatura

| Elemento | Convenção | Exemplo |
|----------|-----------|---------|
| Variáveis e funções | camelCase | `getUserById`, `storeList` |
| Classes e interfaces | PascalCase | `StoreService`, `UserModel` |
| Constantes | UPPER_SNAKE_CASE | `MAX_RADIUS_KM`, `JWT_SECRET` |
| Arquivos | kebab-case ou nome.tipo.ts | `store.service.ts`, `auth.dto.ts` |
| Componentes React | PascalCase | `StoreCard.tsx`, `MapBottomSheet.tsx` |
| Pastas | kebab-case | `bottom-sheet/`, `store-card/` |

### Backend

- Um arquivo por responsabilidade: controller, service, routes, model, dto, test
- Toda rota deve ter validação de input com Zod
- Erros tratados pelo `error.middleware.ts` — nunca retornar erros brutos
- Logs com nível adequado: `info` para operações normais, `error` para falhas

### Frontend

- Componentes funcionais com hooks (sem class components)
- Um componente por arquivo
- Separar lógica de negócio em hooks customizados
- Estilos em arquivo separado (`.style.ts`) ou inline com StyleSheet
- Não usar `console.log` em produção — usar `__DEV__` guard

### Formatação

O projeto usa **ESLint** + **Prettier** para garantir consistência:

```bash
# Rodar lint
npm run lint

# Corrigir automaticamente
npm run lint:fix
```

Configuração recomendada no VS Code (`settings.json`):

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}
```

---

## 🧪 Testes

### Antes de abrir PR

```bash
# Backend
cd oxe-comprei-api
npm run test
npm run lint

# Frontend
cd oxe-comprei-mobile
npm run test
npm run lint
```

### Cobertura esperada

- **Novas features** devem vir com testes unitários nos services
- **Bug fixes** devem incluir um teste que reproduz o bug
- Testes de integração para fluxos críticos (auth, CRUD de lojas)

---

## 📐 Estrutura de um Pull Request

### Título

Mesmo formato dos commits:

```
feat(map): adiciona busca de lojas por raio de proximidade
```

### Descrição (template)

```markdown
## O que mudou?
Descrição clara do que foi feito e por quê.

## Como testar?
1. Passo 1
2. Passo 2
3. Resultado esperado

## Screenshots (se frontend)
Antes | Depois

## Checklist
- [ ] Código segue os padrões do projeto
- [ ] Testes adicionados/atualizados
- [ ] Lint passa sem erros
- [ ] Documentação atualizada (se necessário)
- [ ] Testado no celular/emulador (se frontend)

## Issue relacionada
Closes #XX
```

---

## 🏷️ Labels de Issues

| Label | Cor | Uso |
|-------|-----|-----|
| `feature` | 🟢 verde | Nova funcionalidade |
| `bug` | 🔴 vermelho | Algo quebrado |
| `docs` | 🔵 azul | Documentação |
| `good first issue` | 🟣 roxo | Ideal pra quem tá começando |
| `priority: high` | 🟠 laranja | Urgente |
| `frontend` | 🟡 amarelo | Relacionado ao mobile |
| `backend` | ⚫ cinza | Relacionado à API |
| `design` | 🩷 rosa | UI/UX |
| `devops` | 🟤 marrom | Infra, CI/CD, Docker |

---

## 📦 Versionamento

Seguimos o [Semantic Versioning](https://semver.org/lang/pt-BR/):

```
MAJOR.MINOR.PATCH
```

| Incremento | Quando | Exemplo |
|-----------|--------|---------|
| **MAJOR** | Mudança incompatível na API | 1.0.0 → 2.0.0 |
| **MINOR** | Nova feature retrocompatível | 1.0.0 → 1.1.0 |
| **PATCH** | Correção de bug | 1.0.0 → 1.0.1 |

O app começa em `0.1.0` (pré-release) e vai para `1.0.0` no primeiro deploy público.

---

<div align="center">

[← Setup Local](./setup-local.md) · [⬆ Voltar ao README principal](../../README.md) · [Próximo: Deploy →](./deployment.md)

</div>