# Financeiro — app de bolso

Versão para celular/iPad de um sistema financeiro pessoal que roda no computador.

- O sistema do computador grava um resumo num repositório **privado** do GitHub; lançamentos e baixas feitos aqui viram arquivos pequenos em `fila/` desse repositório, e o computador aplica.
- Tudo lá é **criptografado com uma senha** (PBKDF2 + AES-GCM, conteúdo comprimido): sem a senha, ninguém lê.
- Este repositório (público) tem só o programa. A chave de acesso, a senha e o último resumo ficam guardados só no aparelho.

`config.js` só indica o repositório de dados.
