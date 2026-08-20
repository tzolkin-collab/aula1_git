# Aula 01 - Comandos Básicos do Git e Conventional Commits

## Configuração Inicial
* `git config --global user.name "Seu Nome"`: Define o nome de usuário.
* `git config --global user.email "seu@email.com"`: Define o email do usuário.
* `git config --list`: Lista todas as configurações do Git.

## Inicialização e Clonagem
* `git init`: Inicializa um novo repositório Git local em um diretório existente.
* `git clone <url>`: Clona um repositório remoto para a sua máquina local.

## Fluxo Básico (Staging e Commits)
* `git status`: Mostra o estado atual do repositório (arquivos modificados, não rastreados e no stage).
* `git add <arquivo>`: Adiciona um arquivo específico na área de preparação (stage).
* `git add .`: Adiciona todos os arquivos modificados e novos na área de preparação.
* `git commit -m "mensagem"`: Registra as alterações que estão na área de preparação (cria o commit).
* `git commit --amend -m "nova mensagem"`: Altera a mensagem do último commit (ou adiciona alterações esquecidas ao último commit).

## Sincronização (Remoto)
* `git push`: Envia os seus commits locais para o repositório remoto.
* `git push origin <nome-da-branch>`: Envia a branch local para o repositório remoto.
* `git pull`: Busca as alterações do repositório remoto e as mescla na sua branch atual (é a união do `fetch` + `merge`).
* `git fetch`: Busca as informações de atualização do repositório remoto, mas não mescla os arquivos (não altera seu código de imediato).

## Branches (Ramificações)
* `git branch`: Lista todas as branches locais.
* `git branch -a`: Lista todas as branches locais e remotas.
* `git branch <nome-da-branch>`: Cria uma nova branch.
* `git checkout <nome-da-branch>` ou `git switch <nome-da-branch>`: Muda para a branch especificada.
* `git checkout -b <nome-da-branch>` ou `git switch -c <nome-da-branch>`: Cria uma nova branch e já muda para ela imediatamente.
* `git merge <nome-da-branch>`: Mescla as alterações da branch especificada para dentro da branch atual.

## Visualizando o Histórico
* `git log`: Mostra o histórico detalhado de commits.
* `git log --oneline`: Mostra o histórico de forma simplificada (uma linha por commit).
* `git log --graph`: Exibe um gráfico em texto das ramificações e mesclagens do histórico.

## Desfazendo Alterações
* `git restore <arquivo>` ou `git checkout -- <arquivo>`: Descarta as alterações não commitadas de um arquivo, voltando ao estado do último commit.
* `git reset <arquivo>`: Remove um arquivo da área de preparação (stage), mas mantém as alterações no arquivo.
* `git reset --hard HEAD`: Descarta todas as alterações locais e não commitadas, voltando tudo para o último commit.
* `git revert <hash-do-commit>`: Cria um novo commit que desfaz as alterações de um commit anterior (forma segura de desfazer).

---

## Conventional Commits

O **Conventional Commits** é uma especificação simples para adicionar significado legível tanto para humanos quanto para máquinas nas mensagens de commit.

### Estrutura da Mensagem:
```
<tipo>[escopo opcional]: <descrição>

[corpo opcional]

[rodapé opcional]
```

### Tipos Comuns
* **`feat`**: Introduz uma nova funcionalidade (feature) ao código.
* **`fix`**: Corrige um bug.
* **`docs`**: Alterações apenas na documentação (README, comentários, etc).
* **`style`**: Alterações que não afetam o significado do código (espaçamento, formatação, falta de ponto e vírgula, etc).
* **`refactor`**: Uma alteração de código que não corrige um bug nem adiciona uma funcionalidade (ex: renomear variáveis, simplificar lógica).
* **`perf`**: Uma alteração de código que melhora a performance.
* **`test`**: Adição de testes ausentes ou correção de testes existentes.
* **`chore`**: Atualizações de tarefas de build, configurações de pacotes, ferramentas (ex: atualização de dependências).

### Exemplos Práticos
* **Feature simples:**
  `feat: adiciona botão de login`

* **Correção com escopo (indicando a área afetada):**
  `fix(auth): corrige validação do token JWT`

* **Refatoração:**
  `refactor(api): reorganiza endpoints de usuários`

* **Documentação:**
  `docs: atualiza as instruções de instalação no README`

* **Atualização de dependências:**
  `chore: atualiza react para v18`

* **Breaking Change (mudança que quebra compatibilidade - sinalizada por `!` ou rodapé):**
  `feat(api)!: remove suporte a v1 da API`
