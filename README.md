# Spa Dourados PetShop

Proposta demonstrativa **não oficial**, em português, para um pet shop do Costa Azul, Salvador. Não publicar como site oficial sem autorização do proprietário.

## Executar

```sh
bun install
bun run dev
bun run test -- --maxWorkers=2
bun run build
```

React 19, TypeScript, TanStack Start, Tailwind CSS 4. Rotas: `/`, `/quem-somos`, `/servicos`, `/produtos`, `/galeria`, `/contato`. Sem banco de dados, autenticação, inteligência artificial ou serviços de envio pagos.

## Conteúdo e validação

Os dados comerciais, serviços, produtos e fotografias estão centralizados em `src/lib/site.ts`. As fotografias são arquivos locais em `public/images/`. A identidade visual proposta está em `src/styles.css`; ícone em `public/favicon.svg`.

- Catálogo ilustrativo: categorias e itens não comprovam estoque, marcas ou preços. Fotografias podem representar a categoria, não um produto à venda.
- Agendamento: prepara texto copiável, sem enviar, reservar ou armazenar informações. A lista de interesse permanece somente em memória durante a navegação e é perdida ao recarregar.
- WhatsApp real inteiramente desativado. `whatsappEnabled: false` documenta a condição, mas mudar esse campo sozinho não ativa envio: a integração deve ser adicionada somente após autorização e confirmação do número.
- Nota 5,0 e 7 avaliações são dados da pesquisa fornecida; precisam de confirmação e atualização. Nenhum depoimento foi inventado.
- Segunda e domingo: a confirmar. Não são prometidos procedimentos adicionais ou serviços veterinários.
- Texto institucional editorial sujeito à aprovação. Identidade proposta, não logo oficial.
- Metadados `noindex, nofollow` em todas as páginas até aprovação. Nenhum domínio definitivo foi inventado.

## Fotografias

Fotografias reais do Unsplash, ilustrativas e não do estabelecimento ou clientes. [Licença e uso comercial](https://help.unsplash.com/en/articles/2612315-can-i-use-unsplash-images-for-personal-or-commercial-projects). Identificadores das fontes: `photo-1552053831-71594a27632d`, `photo-1514888286974-6c03e2ca1dba`, `photo-1583337130417-3346a1be7dee`, `photo-1548199973-03cce0bbc87b`, `photo-1516734212186-a967f81ad0d7`, `photo-1589924691995-400dc9ecc119`. Nenhuma foto gerada por IA. Substituir por imagens autorizadas do proprietário; otimizar o tamanho antes de instalar novos arquivos na pasta `public/images/`. A categoria Ambiente aguarda imagens reais, para não simular o local.

## Hospedagem e código

A arquitetura TanStack Start utiliza Vite e Nitro com destino Cloudflare Workers. `bun run build` produz o cliente e o servidor: não publicar apenas a pasta de arquivos de cliente em hospedagem estática, pois as rotas são renderizadas no servidor. Hospedagem puramente estática requer adaptar o projeto para geração estática ou SPA com fallback, não configurada nesta versão.

O código completo, os arquivos de mídia e o lockfile fazem parte do repositório. Para publicar, crie um Worker conectado ao repositório no GitHub, com build `bun run build` e deploy `npx wrangler deploy --name spa-dourados`. A compilação gera a configuração Wrangler e `.output` automaticamente; não use `dist` nem publique apenas os assets estáticos.

## Antes de publicação oficial

Obter aprovação do proprietário; confirmar telefone, endereço e horários; validar texto, serviços, categorias, estoque e reputação; substituir fotos ilustrativas e identidade se necessário; autorizar e implementar envio real pelo WhatsApp; configurar domínio definitivo e metadados correspondentes; retirar noindex só após aprovação.
