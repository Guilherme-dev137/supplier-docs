
# SupplierDocs

Sistema web para gerenciamento, envio, análise e aprovação de documentos relacionados a pedidos de compra.

Desenvolvido como solução para o desafio técnico de desenvolvimento full stack do Grupo Moura.

## 1. Contextualização

O SupplierDocs tem como objetivo centralizar o processo de gestão documental entre fornecedores e aprovadores, permitindo o acompanhamento dos documentos necessários para operações de transporte.

A aplicação automatiza a identificação dos documentos obrigatórios de acordo com o modal de transporte e o país de origem do pedido.

Além disso, garante a rastreabilidade das análises por meio do versionamento dos documentos e do registro das decisões realizadas pelos aprovadores.

## 2. Funcionalidades

### Fornecedor

- Visualização exclusiva dos pedidos vinculados ao seu fornecedor.
- Consulta da situação geral dos pedidos.
- Identificação dos documentos obrigatórios e opcionais.
- Envio de documentos em formato PDF.
- Visualização dos documentos enviados.
- Consulta dos motivos de rejeição.
- Reenvio de documentos rejeitados.
- Consulta ao histórico de versões.

### Aprovador

- Visualização dos pedidos de todos os fornecedores.
- Consulta dos documentos enviados.
- Visualização dos arquivos PDF.
- Aprovação de documentos.
- Rejeição de documentos com justificativa obrigatória.
- Consulta ao histórico de versões e decisões.
- Acompanhamento da situação geral dos pedidos.

### Funcionalidades gerais

- Painel com indicadores de pedidos.
- Pesquisa por número do pedido ou fornecedor.
- Filtro por situação.
- Identificação automática de documentos obrigatórios.
- Atualização da situação geral do pedido.
- Controle de permissões no backend.
- Persistência dos dados e documentos.

## 3. Tecnologias utilizadas

| Camada | Tecnologia |
|---|---|
| Frontend | Next.js e React |
| Backend | NestJS e Node.js |
| Linguagem | TypeScript |
| Banco de dados | PostgreSQL |
| ORM | Prisma |
| Estilização | Bootstrap |
| Documentação da API | Swagger / OpenAPI |
| Upload de arquivos | Multer |
| Testes | Node.js Test Runner e TSX |
| Infraestrutura | Docker e Docker Compose |
| Versionamento | Git |

## 4. Arquitetura

A aplicação utiliza uma arquitetura cliente-servidor, com separação de responsabilidades entre frontend, backend, persistência de dados e armazenamento de arquivos.

```mermaid
flowchart TD
    U[Fornecedor / Aprovador]
    F[Frontend - Next.js]
    B[Backend - NestJS]
    A[Controle de acesso]
    P[Pedidos]
    D[Documentos]
    R[Regras de negócio]
    O[Prisma ORM]
    DB[(PostgreSQL)]
    S[Armazenamento de PDFs]

    U --> F
    F <-->|API REST| B
    B --> A
    A --> P
    A --> D
    P --> R
    D --> R
    A --> O
    P --> O
    D --> O
    O --> DB
    D --> S
```

O ambiente é orquestrado pelo Docker Compose, permitindo a execução integrada dos serviços.

### Responsabilidades das camadas

- Frontend: interface, interação com o usuário e consumo da API.
- Backend: regras de negócio, validações, autorização e gerenciamento de documentos.
- PostgreSQL: persistência dos dados relacionais e metadados.
- Storage: armazenamento dos arquivos PDF.
- Prisma: comunicação entre a aplicação e o banco de dados.

As regras de negócio são centralizadas no backend, evitando que o funcionamento do sistema dependa exclusivamente das validações da interface.

## 5. Estrutura do projeto

Estrutura resumida:

```text
CaseTecnico-webFullStack/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── generated/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── documents/
│   │   │   └── orders/
│   │   ├── prisma/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

O Prisma Client é gerado durante o processo de preparação e build da aplicação.

## 6. Como executar o projeto

### Pré-requisitos

- Docker em execução.
- Docker Compose.

Não é necessário instalar Node.js, Prisma ou PostgreSQL localmente para executar o ambiente conteinerizado.

### Instalação

Clone o repositório ou obtenha uma cópia do projeto.

Acesse a pasta raiz:

```bash
cd CaseTecnico-webFullStack
```

Execute:

```bash
docker compose up --build
```

O Docker Compose é responsável por:

1. Inicializar o PostgreSQL.
2. Preparar o ambiente do backend.
3. Aplicar as migrations do banco de dados.
4. Executar o seed com dados fictícios.
5. Inicializar a API.
6. Inicializar o frontend.

### Endereços de acesso

| Serviço | Endereço |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:3001/api |
| Swagger | http://localhost:3001/api/docs |
| PostgreSQL | localhost:15432 |

### Verificar os containers

```bash
docker compose ps
```

### Consultar logs

```bash
docker compose logs -f backend
```

### Encerrar a aplicação

```bash
docker compose down
```

Os dados do PostgreSQL são mantidos em um volume persistente. Os PDFs são mantidos em um diretório de armazenamento vinculado ao container.

Não utilize a opção `-v` ao encerrar o ambiente caso deseje preservar os dados do banco.

## 7. Modelagem do banco de dados

O banco de dados possui seis entidades principais:

| Entidade | Responsabilidade |
|---|---|
| Supplier | Cadastro dos fornecedores |
| User | Usuários e perfis de acesso |
| Order | Pedidos de compra |
| DocumentType | Tipos de documentos |
| Document | Documento associado a um pedido |
| DocumentVersion | Versões, arquivos e decisões de análise |

### Relacionamentos

- Um fornecedor possui vários pedidos.
- Um fornecedor pode possuir vários usuários.
- Um pedido possui vários documentos.
- Um tipo de documento pode estar associado a vários documentos.
- Um documento pode possuir várias versões.
- Cada versão registra o responsável pelo envio e, quando analisada, o responsável pela decisão.

Essa estrutura permite preservar o histórico documental sem sobrescrever as versões anteriores.

## 8. Regras de negócio

### Obrigatoriedade documental

| Documento | Regra |
|---|---|
| Invoice | Obrigatório para todos os pedidos |
| Packing List | Obrigatório para todos os pedidos |
| Bill of Lading (BL) | Obrigatório para transporte marítimo |
| Air Waybill (AWB) | Obrigatório para transporte aéreo |
| Certificado de Origem (CO) | Obrigatório para pedidos com origem na América do Sul |

Os documentos que não são obrigatórios para determinado pedido permanecem disponíveis como opcionais.

### Situação dos documentos

| Status | Descrição |
|---|---|
| PENDING | Documento ainda não enviado |
| UNDER_REVIEW | Documento aguardando análise |
| APPROVED | Documento aprovado |
| REJECTED | Documento rejeitado |

### Fluxo documental

```mermaid
stateDiagram-v2
    [*] --> Pendente
    Pendente --> EmAnalise: Envio do PDF
    EmAnalise --> Aprovado: Aprovação
    EmAnalise --> Rejeitado: Rejeição com motivo
    Rejeitado --> EmAnalise: Envio de nova versão
```

A rejeição exige o preenchimento de uma justificativa.

O reenvio de um documento rejeitado cria uma nova versão, preservando os arquivos e decisões anteriores.

### Situação geral do pedido

A situação geral é calculada considerando somente os documentos obrigatórios e suas versões mais recentes.

A prioridade adotada foi:

1. REJECTED: existe documento obrigatório rejeitado.
2. PENDING: existe documento obrigatório ainda não enviado, sem rejeições.
3. UNDER_REVIEW: todos os obrigatórios foram enviados, mas existe documento aguardando análise, sem rejeições.
4. APPROVED: todos os documentos obrigatórios foram aprovados.

A rejeição possui prioridade por representar uma necessidade de correção por parte do fornecedor.

Documentos opcionais não impedem a aprovação geral do pedido.

## 9. Dados de demonstração

O banco é populado automaticamente com dados fictícios por meio do seed.

| Pedido | Origem | Modal |
|---|---|---|
| 4500012589 | Argentina | Marítimo |
| 4500012590 | Estados Unidos | Aéreo |
| 4500012591 | Brasil | Rodoviário |
| 4500012592 | Alemanha | Marítimo |
| 4500012593 | Chile | Aéreo |
| 4500012594 | Estados Unidos | Rodoviário |

Esses cenários permitem demonstrar as diferentes combinações de obrigatoriedade documental e o isolamento entre fornecedores.

### Perfis de demonstração

| ID inicial | Usuário | Perfil |
|---|---|---|
| 1 | Fornecedor Exemplo | SUPPLIER |
| 2 | Fornecedor Global Parts | SUPPLIER |
| 3 | Fornecedor Sul Componentes | SUPPLIER |
| 4 | Aprovador Moura | APPROVER |

A seleção do perfil pode ser realizada diretamente pela interface.

Trata-se de uma identificação simulada para fins de demonstração, não de um mecanismo de autenticação destinado à produção.

## 10. API REST

A documentação interativa da API está disponível em:

http://localhost:3001/api/docs

### Endpoints

| Método | Endpoint | Responsabilidade |
|---|---|---|
| GET | /api/demo/users | Listar usuários de demonstração |
| GET | /api/orders | Listar pedidos autorizados |
| GET | /api/orders/:id | Consultar detalhes do pedido |
| POST | /api/documents/:id/versions | Enviar versão de documento |
| GET | /api/documents/:id/versions | Consultar histórico de versões |
| GET | /api/versions/:id/file | Visualizar arquivo PDF |
| PATCH | /api/versions/:id/review | Aprovar ou rejeitar versão |

As rotas protegidas recebem a identificação do usuário de demonstração por meio do cabeçalho HTTP `x-demo-user-id`.

### Exemplo de aprovação

```json
{
  "status": "APPROVED"
}
```

### Exemplo de rejeição

```json
{
  "status": "REJECTED",
  "rejectionReason": "O valor informado na fatura está incorreto."
}
```

O backend é responsável por validar as permissões, as transições de status e os dados enviados.

## 11. Testes automatizados

Foram desenvolvidos testes unitários para validar as principais regras de negócio da aplicação.

Os testes contemplam:

- Obrigatoriedade documental por modal.
- Obrigatoriedade por país de origem.
- Identificação de documentos pendentes.
- Consideração da versão mais recente.
- Cálculo da situação geral do pedido.
- Impacto de documentos opcionais.

### Executar os testes localmente

Com Node.js instalado, acesse a pasta backend, instale as dependências caso necessário e execute:

```bash
npm ci
npx tsx --test test/order-rules.test.ts
```

### Executar pelo Docker

Com os containers em execução:

```bash
docker compose exec backend npx tsx --test test/order-rules.test.ts
```

### Resultado validado

- Total de testes: 12
- Testes aprovados: 12
- Falhas: 0

Também foram realizados testes manuais de integração envolvendo upload, visualização, aprovação, rejeição, reenvio, histórico, permissões e persistência dos dados.

## 12. Questões técnicas do desafio

### 12.1 Como você modelou os documentos, as versões e as decisões para não perder o histórico?

Foi adotada uma modelagem relacional em que a entidade Document representa o documento lógico associado ao pedido, enquanto DocumentVersion representa cada arquivo enviado.

Cada versão possui seu próprio identificador, número sequencial, metadados, status, responsável pelo envio, responsável pela análise e justificativa de rejeição, quando aplicável.

O reenvio de um documento rejeitado não sobrescreve a versão anterior. Em vez disso, uma nova versão é criada com o status UNDER_REVIEW.

A situação atual do documento é determinada pela versão mais recente.

Essa abordagem favorece a rastreabilidade, a auditoria e a integridade do histórico documental.

### 12.2 Onde e como você guardou os PDFs? O que mudaria para um ambiente de produção?

Os arquivos PDF são armazenados localmente em um diretório privado do backend, persistido por meio do Docker.

O PostgreSQL armazena os metadados dos arquivos, como nome original, identificador de armazenamento, tamanho, tipo e informações relacionadas ao versionamento.

Essa separação evita armazenar arquivos binários diretamente no banco relacional.

Em produção, a estratégia seria migrar para um serviço de armazenamento de objetos, como Amazon S3 ou Azure Blob Storage.

Também seriam consideradas políticas de retenção, criptografia, backups, controle de acesso e análise de arquivos maliciosos.

A arquitetura poderia evoluir com uma abstração de serviço de armazenamento para facilitar a migração sem alterar as regras de negócio.

### 12.3 Como o back-end sabe quem é o usuário e impede que um fornecedor veja os pedidos de outro?

Para atender ao escopo demonstrativo, a identificação do usuário é recebida pelo cabeçalho x-demo-user-id.

O backend consulta o usuário no banco de dados e identifica seu perfil e o fornecedor ao qual está vinculado.

Nas operações realizadas por fornecedores, as consultas são restringidas aos pedidos associados ao respectivo fornecedor.

As operações de análise são restritas ao perfil APPROVER.

As validações são realizadas no backend, independentemente dos controles existentes no frontend.

Em produção, a identificação simulada seria substituída por autenticação real, com sessões ou tokens validados, integração com um provedor de identidade e políticas de autorização.

O cabeçalho de demonstração, por si só, não comprova a identidade de um usuário.

### 12.4 Como garantir que o arquivo enviado é mesmo um PDF, e qual tamanho máximo você aceitaria?

A aplicação possui validações no backend para:

- Extensão do arquivo.
- Tipo MIME.
- Assinatura inicial do conteúdo PDF.
- Limite de tamanho de 10 MiB.

O controle não depende exclusivamente da extensão informada pelo usuário.

Arquivos que não atendem às condições estabelecidas são rejeitados antes de serem disponibilizados para análise.

A validação atual é preliminar e não garante a integridade estrutural completa do PDF.

Em produção, seria recomendada a utilização de um parser especializado, ferramentas de detecção de conteúdo malicioso e uma etapa de quarentena antes da disponibilização do arquivo.

### 12.5 Que testes você escreveria primeiro e por quê?

Foram priorizados os testes unitários relacionados às regras de obrigatoriedade documental e ao cálculo da situação do pedido.

Essas regras representam o núcleo do desafio e possuem impacto direto na aprovação dos pedidos.

A utilização de funções isoladas para as regras de negócio permite realizar testes rápidos sem depender da inicialização do banco de dados ou da interface.

A evolução da cobertura automatizada contemplaria:

- Isolamento entre fornecedores.
- Controle de permissões.
- Validação de arquivos.
- Persistência do histórico.
- Concorrência entre operações.
- Testes de integração da API.
- Testes end-to-end com a interface.

### 12.6 Como você avisaria o fornecedor de uma rejeição (e-mail, Teams, outro)? Que ferramenta usaria?

Uma possível evolução seria utilizar uma arquitetura orientada a eventos.

Após a confirmação de uma rejeição, o backend registraria um evento de negócio.

O processo de notificação seria executado de forma assíncrona, evitando que uma falha no serviço de comunicação impedisse o registro da análise.

Para um ambiente corporativo, uma alternativa seria utilizar Microsoft Graph para integração com e-mail, ou uma integração autorizada com Microsoft Teams.

A utilização de uma fila de processamento permitiria novas tentativas em caso de falha.

A notificação incluiria a identificação do pedido, o tipo de documento, o motivo da rejeição e um direcionamento para o sistema.

Para garantir maior confiabilidade, poderia ser implementado o padrão Transactional Outbox, registrando a decisão e o evento na mesma transação do banco.

Essa funcionalidade é uma proposta de evolução e não integra o escopo implementado atualmente.

## 13. Limitações e oportunidades de melhoria

A aplicação atende ao fluxo central do desafio técnico.

Algumas evoluções possíveis para um cenário de produção são:

- Autenticação real e integração com provedor de identidade.
- Armazenamento de documentos em nuvem.
- Análise estrutural e de segurança dos arquivos PDF.
- Notificações por e-mail ou Microsoft Teams.
- Ampliação da cobertura de testes automatizados.
- Pipeline de integração e entrega contínua.
- Observabilidade e monitoramento.
- Políticas de backup e recuperação.
- Reconciliação de arquivos órfãos em caso de falha entre o banco e o armazenamento.

Não foi implementada uma funcionalidade de criação de pedidos, respeitando o escopo do desafio.

## 14. Autor

Guilherme Gonçalves Soares

Projeto desenvolvido para o case técnico full stack do Grupo Moura.
