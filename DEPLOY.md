# Deploy no cPanel

## Passos para fazer o deploy do site no cPanel

### 1. Build do projeto
Primeiro, você precisa gerar a versão de produção do site. Execute o comando:

```bash
npm run build
```

Isso criará uma pasta `dist` com todos os arquivos otimizados para produção.

### 2. Acesse o cPanel
- Faça login no seu cPanel
- Vá até o **Gerenciador de Arquivos** (File Manager)

### 3. Navegue até a pasta do site
- Geralmente é `public_html` para o domínio principal
- Ou `public_html/subpasta` se for um subdomínio ou subdiretório

### 4. Limpe a pasta (se necessário)
- Delete os arquivos existentes na pasta de destino (se houver)
- **ATENÇÃO**: Faça backup de qualquer arquivo importante antes de deletar

### 5. Faça upload dos arquivos
- Selecione **Upload** no Gerenciador de Arquivos
- Faça upload de **TODOS** os arquivos da pasta `dist` que foi criada
- Ou comprima a pasta `dist` em um arquivo .zip e faça upload:
  1. Comprima a pasta `dist` localmente
  2. Faça upload do arquivo .zip
  3. Extraia o arquivo no cPanel (clique com botão direito > Extract)
  4. Mova todos os arquivos da pasta extraída para a raiz do diretório público

### 6. Verifique o arquivo .htaccess
- O arquivo `.htaccess` deve estar na raiz junto com o `index.html`
- Este arquivo já está incluído na pasta `public` do projeto
- Ele garante que o roteamento do React funcione corretamente

### 7. Teste o site
- Acesse seu domínio no navegador
- Verifique se todas as páginas estão funcionando
- Teste a navegação e funcionalidades

## Estrutura final no servidor

```
public_html/
├── index.html
├── .htaccess
├── assets/
│   ├── background-[hash].png
│   ├── logo-[hash].png
│   ├── index-[hash].css
│   └── index-[hash].js
└── robots.txt
```

## Troubleshooting

### Site não carrega ou mostra erro 404
- Verifique se o arquivo `.htaccess` está presente
- Verifique se o módulo `mod_rewrite` está habilitado no servidor
- Contate o suporte do seu provedor se necessário

### Imagens não aparecem
- Verifique se a pasta `assets` foi enviada corretamente
- Verifique as permissões dos arquivos (geralmente 644 para arquivos e 755 para pastas)

### Atualização não aparece
- Limpe o cache do navegador (Ctrl + Shift + R ou Cmd + Shift + R)
- Verifique se você enviou os arquivos corretos da pasta `dist`

## Atualizações futuras

Sempre que fizer alterações no site:
1. Execute `npm run build` novamente
2. Delete os arquivos antigos no cPanel
3. Faça upload dos novos arquivos da pasta `dist`
