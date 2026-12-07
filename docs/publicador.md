# Perfil Publicador (rotina diária do blog)

Conta de máquina com chave de API. Pode: ler o blog, criar rascunho, atualizar rascunho, publicar
(`status: published`) e enviar imagem JPEG/PNG/WEBP. Todo o resto é negado (`src/access/publicador.ts`),
inclusive apagar, editar post já publicado, `/admin`, usuários, leads e coleções futuras.

## Antes do merge (o deploy é automático)

Sem a migração, o gate `scripts/check-publicador-schema.cjs` barra o deploy e o site antigo segue no ar.

1. Backup do banco do site (`pg_dump --format=custom`).
2. Gerar o SQL, sem conexão: `node node_modules/tsx/dist/cli.mjs scripts/publicador-migration-sql.ts NOME_DO_BANCO`
3. Revisar e aplicar: `psql --no-psqlrc --set ON_ERROR_STOP=1 --file ARQUIVO.sql`
4. Só então mesclar. A migração é aditiva: o código atual continua funcionando com ela.

Não rodar `payload migrate` às cegas (ver `catalog-unification.md`).

## Criar o usuário e a chave (depois do deploy, no painel)

1. Entrar em `https://bebiluminacao.com.br/admin` como admin → **Users** → **Create New**.
2. E-mail próprio da rotina, nome `Publicador`, senha longa aleatória.
3. Em **Role**, escolher **Publicador (blog, via API)**. O padrão da tela é Admin: troque antes de salvar.
4. Marcar **Enable API Key**, gerar a chave, salvar.
5. Copiar a chave direto para o cofre do serviço que vai publicar. Não colar em arquivo nem em conversa.

A chave vai no cabeçalho `Authorization: users API-Key <chave>`.

## Uso

| Ação | Chamada |
|---|---|
| Achar por slug | `GET /api/blog?where[slug][equals]=<slug>&depth=0` |
| Enviar imagem | `POST /api/media` multipart: `file` e `_payload={"alt":"..."}` |
| Criar rascunho | `POST /api/blog` (JSON, `status: "draft"`) |
| Atualizar rascunho | `PATCH /api/blog/<id>` |
| Publicar | `PATCH /api/blog/<id>` com `{"status":"published"}` |

`bodyHtml` só aceita as tags que o Markdown gera (sem `script`, `iframe`, `on...=` ou `style` livre).

## Revogar e voltar atrás

Revogar: desmarcar **Enable API Key** (ou apagar o usuário). Antes de voltar o site para uma imagem
anterior a esta mudança, **apague o usuário publicador**: o código antigo o trataria como acesso total.
