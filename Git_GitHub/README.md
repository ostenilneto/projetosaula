# Git e GitHub

As anotações completas estão em [Git.txt](Git.txt). Abaixo vai um resumo organizado e as atualizações para versões recentes do Git.

## Fluxo do dia a dia

```bash
git status                    # o que mudou
git add -A                    # prepara tudo (stage)
git commit -m "mensagem"      # registra
git push                      # envia ao GitHub (depois do primeiro push -u)
git pull origin master        # traz do GitHub
```

## Resumo por assunto

| Assunto | Comandos |
|---|---|
| Configuração | `git config --global user.name / user.email / core.editor`, `git config --list` |
| Repositório | `git init`, `git status`, `git log` (`git log --oneline` fica mais curto) |
| Commit | `git add -A`, `git commit -m`, `git commit -am` (só para arquivos já rastreados) |
| Desfazer | `git reset --soft/--mixed/--hard <id>`, `git revert <id>` |
| Branches | `git branch`, `git branch teste`, `git checkout teste`, `git branch -D teste` |
| Diferenças | `git diff`, `git diff --name-only`, `git diff arquivo` |
| Remoto | `git remote add origin <url>`, `git remote -v`, `git push -u origin master`, `git pull` |
| Terceiros | `git clone <url>`, Fork e Pull Request pelo site do GitHub |
| Ignorar | arquivo `.gitignore` com nomes, pastas ou padrões (`*.exe`) |

## Atualizações e cuidados

| Anotação | Observação |
|---|---|
| `git checkout teste` | Ainda funciona. Desde o Git 2.23 existe `git switch teste` (e `git switch -c teste` para criar e trocar) |
| `git checkout HEAD -- style.css` | Equivalente moderno: `git restore style.css` |
| `git revert --no-edit` | Precisa do id do commit: `git revert --no-edit <id>` (corrigido no `Git.txt`) |
| `git reset --hard <id>` | **Perde** as alterações. Antes, confira com `git status` e `git log` |
| `git push origin :master` | **Apaga o branch remoto.** A forma explícita é `git push origin --delete <branch>`. Nunca usar no `master` (no `Git.txt`, o exemplo virou `:nomedobranch` e ganhou o aviso) |
| `master` | Repositórios novos no GitHub usam `main` como branch padrão. Este repositório continua em `master` |
| `.gitignore` | Só ignora arquivos que **ainda não** foram commitados. Para parar de rastrear um que já foi: `git rm --cached <arquivo>` |
| `Git-2.31.1-64-bit.exe` | O instalador (~48 MB) saiu do Git em 30/11/2026, mas continua no disco e no histórico. Ver o [README principal](../README.md#arquivos-que-saíram-do-git-30112026) |
