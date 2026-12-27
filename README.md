# Patrícia · Road to Ironman

Dashboard estático, em português, para acompanhar a preparação para o Ironman em outubro de 2027.

## Abrir localmente

Abrir `index.html` diretamente no browser. Não precisa de instalação.

## Publicar no GitHub Pages

Esta pasta está preparada para ser publicada diretamente a partir da branch `main`, na pasta raiz (`/(root)`). Depois de criares um repositório no GitHub:

```bash
git init
git add .
git commit -m "Create Ironman training dashboard"
git branch -M main
git remote add origin https://github.com/UTILIZADOR/ironman-patricia-dashboard.git
git push -u origin main
```

No GitHub, abre `Settings > Pages`, escolhe `Deploy from a branch`, seleciona `main` e `/(root)`, e guarda. O site ficará disponível em `https://UTILIZADOR.github.io/ironman-patricia-dashboard/`.

## Estado atual

- Interface responsiva com visão geral, treino, recuperação e fontes de dados.
- Dados de demonstração visivelmente identificados.
- Importação inicial de ficheiros CSV/JSON no browser.
- Check-in de recuperação e tema alternativo guardados na sessão do browser.

## Próxima integração

Para dados reais, falta escolher o caminho de acesso aos dados Garmin Connect e Zepp/Amazfit: exportações periódicas, APIs autorizadas ou um backend próprio. O dashboard já tem o ponto de entrada para essa integração sem misturar dados fictícios com dados reais.
