# AR-CAMPO

App PWA para coleta offline de entrevistas sobre exposição à fumaça de queimadas, saúde e biomonitoramento urinário. Instrumento de entrevista e roteiro semiestruturado conforme protocolo submetido ao CEP/UNEMAT.

## Arquivos

```
index.html     app completo (HTML, CSS e JS)
sw.js          service worker (funcionamento offline)
manifest.json  identidade do PWA
icon-192.png / icon-512.png
```

## Publicar no GitHub Pages

1. Criar repositório público, por exemplo `ar-campo`.
2. Enviar os 5 arquivos para a raiz.
3. Settings > Pages > Deploy from a branch > `main` / root.
4. Abrir `https://USUARIO.github.io/ar-campo/` uma vez com internet. A partir daí funciona sem rede.

## Instalar no celular

Chrome (Android): menu ⋮ > Adicionar à tela inicial. Safari (iPhone): Compartilhar > Adicionar à Tela de Início.

No primeiro uso, permitir microfone (para gravação) e localização (opcional, para GPS).

## Onde ficam os dados

Tudo fica no IndexedDB do navegador do aparelho: respostas, rascunhos, fotos, gravações e documentos. Nada é enviado a servidor. Limpar dados do navegador apaga tudo.

Rotina recomendada: ao fim de cada dia de campo, aba Exportar > Gerar pacote .zip, e copiar o arquivo para computador ou nuvem. O pacote traz `dados.csv`, `dados_sem_nomes.csv`, `dados.json` e uma pasta por entrevista com ficha, fotos, áudios e documentos.

Para trocar de aparelho: Baixar backup completo (JSON com anexos) no aparelho antigo e Restaurar backup no novo.

## Gravação de voz

A gravação fica guardada dentro do app (não depende da pasta Downloads) e pode ser ouvida na ficha da entrevista e na aba Arquivos. O formato depende do navegador: `.webm` (Chrome/Android) ou `.m4a` (Safari/iPhone). O app pede confirmação se a autorização de gravação não estiver marcada.

## Atualizar

Editar `index.html` no GitHub. Ao abrir o app com internet, o service worker baixa a versão nova. Ao mudar versão, alterar também `CACHE` em `sw.js`.
