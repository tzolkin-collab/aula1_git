# Passo a Passo: Criando seu Primeiro Repositório Git (Do Zero)

Siga os passos abaixo no seu terminal, garantindo que você está dentro da pasta do projeto (`d:\Códigos\Tzolkin\Aulas`).

## 1. Inicializar o Repositório
Transforma a pasta atual em um repositório Git local.

```bash
git init
```

## 2. Verificar o Status
Veja como o Git está enxergando os seus arquivos atualmente.
```bash
git status
```
*(Você verá que os arquivos `README.md` e `aula_01_git.md` estão em vermelho, pois ainda não estão sendo rastreados).*

## 3. Adicionar Arquivos à Área de Preparação (Stage)
Avisa ao Git que você quer preparar esses arquivos para salvar (fazer commit).
```bash
git add .
```
*(O ponto `.` indica que queremos adicionar **todos** os arquivos modificados/novos da pasta).*

Verifique novamente o status para ver que agora eles estão verdes:
```bash
git status
```

## 4. Criar o Commit (Salvar o progresso)
Empacota essas alterações com uma mensagem explicativa.
```bash
git commit -m "feat: commit inicial do projeto de estudos"
```

## 5. Renomear a Branch Principal para 'main'
Garante que a sua branch principal se chama `main` (o padrão moderno), e não `master` (padrão antigo).
```bash
git branch -M main
```

## 6. Conectar ao GitHub (Remoto)
Agora, vamos ligar o seu repositório local ao repositório vazio que foi criado lá no site do GitHub.
**Dica importante:** Estamos usando a versão **HTTPS** para não termos problemas com chaves SSH neste momento.

```bash
git remote add origin https://github.com/tzolkin-collab/aula1_git.git
```

## 7. Enviar os Arquivos para o GitHub (Push)
Por fim, enviamos os commits locais para o servidor do GitHub.

```bash
git push -u origin main
```

> **Atenção:** Ao rodar este comando, o Git pode abrir uma pequena janela no seu navegador (ou no próprio terminal) pedindo para você fazer login no GitHub. Basta autorizar o acesso e o envio será concluído com sucesso!
