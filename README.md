# Modelo de site da família

Um site de árvore genealógica pronto para você pôr a sua família: árvore que se abre, fichas, mapa animado com as viagens, mural de papéis antigos e diário da pesquisa. Funciona no celular e no computador, no claro e no escuro, sem depender de nenhum serviço externo.

Todas as pessoas, fotos e documentos daqui são **inventados**.

![A árvore, com a ficha de uma pessoa ao lado](prints/arvore.webp)

> [!WARNING]
> **Este modelo é só a página. Ele não tem senha nem convite.** Para mostrar no seu computador, tudo bem. Para pôr na internet com dados reais, siga antes o [guia de segurança](SEGURANCA.md).

## Como fica

| O mapa | A viagem, ano a ano |
|---|---|
| ![Mapa com as cidades da família](prints/mapa.webp) | ![Viagem de navio de 1902](prints/viagem.webp) |

| O mural dos papéis | Um papel de perto |
|---|---|
| ![Mural com documentos colados na parede](prints/mural.webp) | ![Documento aberto, com a explicação ao lado](prints/papel.webp) |

![As famílias como rios que se juntam](prints/familias.webp)

## Ver no seu computador
Não precisa de internet, de conta nem de instalar nada.

1. Clique em **Code > Download ZIP** e descompacte.
2. Abra a pasta `site` e dê dois cliques em `index.html`.

O site abre no navegador, com tudo funcionando. Para mostrar à família, ligue o computador na TV ou leve a pasta `site` inteira em um pendrive: em outro computador é só abrir o `index.html`. Assim, sem publicar, você não precisa de convite nem de servidor. Só lembre que quem fica com a pasta fica com todos os dados.

## Pôr a sua família

**Não faça fork para pôr a sua família:** o fork de um repositório público também é público. Baixe o ZIP em **Code > Download ZIP**, ou use **Use this template** e escolha **Private**.

### Com o Claude Code
Abra a pasta no Claude Code e cole este texto, que também está em [PROMPT.txt](PROMPT.txt):

```text
Esta pasta é o modelo pronto de um site de família. Leia o README.md e o SEGURANCA.md inteiros, rode python montar.py e me mostre a página no meu computador.

Mantenha o design exatamente como está: não mude cores, letras, tamanhos nem layout, e não reescreva o que está em visual/. Troque só a família inventada pela minha, em dados/ e fotos/. Apague todas as pessoas, papéis e fotos de exemplo.

Me pergunte os dados aos poucos, uma pergunta por vez, começando por mim, meus pais e meus avós. De pessoas vivas, coloque só nome e parentesco. Nunca mostre CPF, RG, telefone, e-mail, endereço ou causa da morte, nem dentro das imagens.

No mapa, use as cidades e as viagens da minha família. Aproveite os desenhos prontos e, quando faltar um, desenhe no mesmo estilo.

Quando eu gostar do resultado, me ajude a publicar na Cloudflare seguindo o SEGURANCA.md inteiro: site fechado por convite conferido no servidor, um painel só meu para criar e cancelar convites e receber o que os parentes enviarem pelos botões da página, e fora do Google. Antes de liberar, faça todos os testes da lista e me mostre o resultado de cada um. Se algum falhar, não publique. Nada da minha família pode ir para repositório público. Me avise antes de qualquer coisa que custe dinheiro.
```

### Na mão
Precisa só do [Python 3](https://www.python.org/downloads/), sem nenhum pacote a mais.

1. Edite os arquivos de `dados/` e troque as imagens de `fotos/`.
2. Na pasta do modelo, rode `python montar.py` (no Mac e no Linux, `python3 montar.py`). Ele junta tudo em `site/`.
3. Abra `site/index.html` de novo, ou atualize a página.

| Onde | O que tem |
|---|---|
| `dados/pessoas.js` | A árvore, as fichas, as famílias, o que falta, o diário e o desenho dos rios |
| `dados/mapa-da-familia.js` | Cidades, viagens e regiões |
| `dados/papeis.js` | Os papéis do mural |
| `fotos/` | `<id da pessoa>.webp` é o retrato redondo (quadrado, 160 x 160). `retrato-*` e `casal-*` são fotos grandes da ficha. `papel-*` são os papéis |
| `visual/` | O design. Só mexa se quiser mudar o visual |
| `site/` | O resultado. Nunca edite à mão |

O `montar.py` para se achar dados de uma pessoa da lista `vivos`, ou algo com cara de CPF, telefone ou e-mail. É uma ajuda, não uma garantia: ele não sabe quem você esqueceu de pôr na lista e não vê o que está dentro das imagens.

## Desenhos de cidade prontos
`moliceiro`, `montanha`, `canais`, `ciprestes`, `porto`, `cupula`, `baia`, `metropole`, `igrejatrem`, `casatrem`, `fazenda`, `cafezal`, `vila`, `solnascente`, `estacao`, `igrejaazul`, `estrada`, `serra`, `vaca`, `matriz`, `riachos`, `cercado`, `terravermelha`, `barcoavela`, `sertao`, `mandacaru`, `chapada`, `linhatrem`.

- **Desenho novo:** acrescente em `visual/mapa.js`, no objeto `D`, com as mesmas peças (`igr`, `casa`, `arv`, `morro`, `trem`, `onda`) e as mesmas cores, em um quadro de 120 x 120.
- **Outro estado ou país:** o mapa tem o contorno das Américas, da África e da Europa, e divisas de SP, MG, PR, BA, AL, Portugal e Itália. Acrescente as outras em `UF` e `NOMES`.
- **Outra travessia de mar:** em `MAR`.

## Envio de fotos pelos parentes
Os botões "Sei algo sobre esta pessoa" e "Mandar documento ou foto" ficam escondidos até existir na página a função `window.enviarContribuicao(id, nome)`. Quem recebe é um servidor seu, que não vem aqui. Veja os cuidados no [guia de segurança](SEGURANCA.md).

## Para pesquisar a família
O método por trás das fichas e dos graus de certeza é o de [jotage0410/genealogia-brasil](https://github.com/jotage0410/genealogia-brasil).

## Licença
O código e as imagens de exemplo são livres para usar, mudar e publicar, pela licença [MIT](LICENSE). As letras Caprasimo e Figtree têm licença própria, a [SIL Open Font License 1.1](fontes/OFL.txt).
