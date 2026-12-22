HYDROLOG v2 - PACOTE WEB ESTATICO
=================================
Este pacote substitui os ficheiros antigos do repositorio GitHub Pages.
Nao uses package.json da versao Next.js: esta versao nao precisa de npm, Node ou servidor de aplicacao.

PUBLICAR NO GITHUB PAGES
1. Descompacta o ZIP.
2. No GitHub, abre o repositorio da tua app HydroLog (ou cria um repositorio novo).
3. No separador Code > Add file > Upload files, carrega TODOS os ficheiros na raiz do repositorio (index.html, app.js, styles.css, docx-export.js, translation.js, sw.js, manifest.webmanifest, icon.svg).
4. Se existirem ficheiros antigos com os mesmos nomes, substitui-os. Nao deixes a antiga app Next.js misturada com esta.
5. Abre Settings > Pages > Build and deployment > Deploy from a branch > main > /(root) > Save.
6. Aguarda a publicacao e abre o endereco que o GitHub Pages apresentar. Testa antes de adicionar ao Jotform.
7. Na Jotform App, adiciona um card ou link que abra esse endereco.

UTILIZAR
1. Projetos > Novo projeto > escolhe English ou Espanol para o relatorio.
2. Registos > Nova atividade > preenche em PT, ES ou EN.
3. Relatorio > Preparar relatorio. Titulos e categorias sao traduzidos localmente.
4. Se o navegador oferecer Translator API com o par de idiomas, usa 'Traduzir texto livre (se suportado)'. Caso contrario, o texto livre fica inalterado e editavel.
5. Revê o relatorio e exporta Word (.docx), Excel (.xlsx), texto ou PDF (Imprimir).
6. Dados > Guardar copia de seguranca; faz backup JSON regularmente.

LIMITACOES IMPORTANTES
- Tradução livre automatica nao e garantida. Depende da Translator API e de modelos locais suportados pelo navegador. A app nao chama DeepL nem outras APIs, e nao cobra pela traducao.
- Offline: depois de abrir o site publicado por HTTPS e instalar o service worker, os ficheiros basicos ficam em cache. A traducao nativa pode necessitar de download previo do modelo, conforme o navegador.
- Os registos ficam APENAS no navegador/dispositivo. Nao ha sincronizacao nem login.
- Testa num ambiente sem dados reais antes de uso operacional. Nao foi realizado teste de interface em navegador real neste ambiente.

ATUALIZACAO LAYOUT RELATORIOS
- Word DOCX com cabecalho azul-marinho e seccoes destacadas.
- Excel XLSX com cabecalho HydroLog, filtros, linhas alternadas e colunas ajustadas.
- PDF via Imprimir/Guardar como PDF com cabecalho e rodape HydroLog.
- Depois de substituir os ficheiros no GitHub, atualiza a pagina (Ctrl+F5) para renovar o cache.

ATUALIZACAO MULTILINGUE
- No primeiro acesso aparece uma janela para escolher Portugues, English ou Espanol.
- A preferencia de escrita e guardada apenas no navegador e pode ser alterada pelo botao Idioma no topo.
- Os menus e os principais campos/formularios sao localizados; alguns textos explicativos secundarios podem permanecer em portugues nesta versao.
- Na pagina Relatorio, seleciona independentemente o idioma de exportacao: Portugues, English ou Espanol. Depois de alterar o idioma, o relatorio e regenerado e as edicoes manuais da pre-visualizacao perdem-se.
- Titulos, categorias e estados sao traduzidos; texto livre escrito pelo utilizador so e traduzido quando o navegador suporta a Translator API e o par de idiomas. Caso contrario, revê e edita antes de exportar.
- O idioma de escrita nao altera nem apaga os registos existentes.
