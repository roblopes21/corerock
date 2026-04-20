# Conectar este projeto ao GitHub (`site-corerock`)

O `package.json` já usa o nome **`site-corerock`**. Use o **mesmo nome** no repositório GitHub (ou outro — o que importa é o `remote`).

## 1. Terminal — na pasta do projeto

```bash
cd ~/Documents/Cursor/minevision
git init -b main
git add .
git commit -m "Initial commit: site CoreRock"
```

Se o Git pedir identidade:

```bash
git config --global user.name "Seu nome"
git config --global user.email "seu-email@exemplo.com"
```

## 2. Criar o repositório no GitHub

1. Abra **https://github.com/new**
2. **Repository name:** `site-corerock` (recomendado, alinhado ao projeto)
3. Escolha **Public** ou **Private**
4. **Não** marque “Add a README” (o projeto já tem ficheiros)
5. Clique em **Create repository**

## 3. Ligar o remoto e enviar o código

Substitua `SEU-USUARIO` pelo seu utilizador GitHub:

```bash
cd ~/Documents/Cursor/minevision
git remote add origin https://github.com/SEU-USUARIO/site-corerock.git
git branch -M main
git push -u origin main
```

- Na primeira vez, o GitHub pode pedir **login** ou **Personal Access Token** (Settings → Developer settings → Tokens).
- Alternativa: instalar **GitHub CLI** (`brew install gh`) e correr `gh auth login` antes do `git push`.

## 4. SSH (opcional)

Se usar chave SSH:

```bash
git remote add origin git@github.com:SEU-USUARIO/site-corerock.git
git push -u origin main
```

---

**Nota:** `.env` e `.env.local` ficam fora do Git (`.gitignore`). O ficheiro **`.env.example`** pode ser commitado como modelo.
