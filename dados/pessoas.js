// AS PESSOAS. Família inventada: troque pela sua. O terceiro campo de cada pessoa é o id: sem acento, único, e nunca muda.
// nivel (quanto dá para confiar no passo filho -> pais): 3 provado com papel, 4 a família confirma, 2 provável, 1 a confirmar.
window.DADOS = {
  titulo: 'De onde a nossa família veio',
  atualizado: '1 de janeiro de 2027',
  inicio: 'clara-ventura-prado',   // em quem a árvore começa
  // Quem está vivo, ou pode estar: a página mostra só nome e parentesco. O montar.py trava se houver ficha com dados de alguém daqui.
  vivos: 'clara-ventura-prado rafael-moretti-ventura helena-luz-prado lucia-moretti-ventura',
  // Botões em "Ver a minha árvore". Os irmãos (campo irmaos, abaixo) entram sozinhos.
  rapidos: 'clara-ventura-prado rafael-moretti-ventura helena-luz-prado lucia-moretti-ventura',
  // Cada casal: de = id do filho, filho = primeiro nome dele, a = pai, b = mãe.
  niveis: [
    { nome: 'Clara', total: 1, casais: [{ a: ['Clara Ventura Prado', '', 'clara-ventura-prado'] }] },
    { nome: 'Pais', total: 2, casais: [
      { de: 'clara-ventura-prado', filho: 'Clara', a: ['Rafael Moretti Ventura', 'pai', 'rafael-moretti-ventura'], b: ['Helena Luz Prado', 'mãe', 'helena-luz-prado'], nivel: 4, prova: 'Informado pela família.',
        irmaos: [{ p: ['Tomás Ventura Prado', 'irmão', 'tomas-ventura-prado'] }] }] },
    { nome: 'Avós', total: 4, casais: [
      { de: 'rafael-moretti-ventura', filho: 'Rafael', a: ['Otávio Rocha Ventura', 'avô', 'otavio-rocha-ventura'], b: ['Lúcia Moretti Ventura', 'avó', 'lucia-moretti-ventura'], nivel: 4, prova: 'Informado pela família.' },
      { de: 'helena-luz-prado', filho: 'Helena', a: ['Benedito Alves Prado', 'avô', 'benedito-alves-prado'], b: ['Iracema Reis Luz', 'avó', 'iracema-reis-luz'], nivel: 3, prova: 'A certidão de casamento dos dois está com a família.' }] },
    { nome: 'Bisavós', total: 8, casais: [
      { de: 'otavio-rocha-ventura', filho: 'Otávio', a: ['Joaquim Ventura', 'bisavô', 'joaquim-ventura'], b: ['Emília Rocha', 'bisavó', 'emilia-rocha'], nivel: 3, prova: 'O registro de nascimento de Otávio, de 1931, traz os pais e os quatro avós.' },
      { de: 'lucia-moretti-ventura', filho: 'Lúcia', a: ['Pietro Moretti', 'bisavô', 'pietro-moretti'], b: ['Rosa Bianchi', 'bisavó', 'rosa-bianchi'], nivel: 4, prova: 'Contado pela família.' },
      { de: 'benedito-alves-prado', filho: 'Benedito', a: ['Sebastião Prado', 'bisavô', 'sebastiao-prado'], b: ['Conceição Alves', 'bisavó', 'conceicao-alves'], nivel: 3, prova: 'O casamento de Benedito, de 1955, cita os pais.' },
      { de: 'iracema-reis-luz', filho: 'Iracema', a: ['Manoel Luz', 'bisavô', 'manoel-luz'], b: ['Josefa Reis', 'bisavó', 'josefa-reis'], nivel: 2, prova: 'Os nomes vêm do registro de óbito, informado por um vizinho.' }] },
    { nome: 'Trisavós', total: 16, casais: [
      { de: 'joaquim-ventura', filho: 'Joaquim', a: ['António Ventura', 'trisavô', 'antonio-ventura'], b: ['Maria da Graça', 'trisavó', 'maria-da-graca'], nivel: 3, prova: 'O batismo de Joaquim, de 1898, foi lido no livro da igreja.' },
      { de: 'emilia-rocha', filho: 'Emília', a: ['Bento Rocha', 'trisavô', 'bento-rocha'], b: ['Ana Teles', 'trisavó', 'ana-teles'], nivel: 2, prova: 'Citados no registro de um neto.' },
      { de: 'pietro-moretti', filho: 'Pietro', a: ['Carlo Moretti', 'trisavô', 'carlo-moretti'], b: ['Teresa Conti', 'trisavó', 'teresa-conti'], nivel: 3, prova: 'A lista do navio, de 1902, mostra a família junta.' },
      { de: 'sebastiao-prado', filho: 'Sebastião', a: ['Inácio Prado', 'trisavô', 'inacio-prado'], b: ['Rita Fontes', 'trisavó', 'rita-fontes'], nivel: 1, prova: 'Só há uma pista: mesmo nome, mesma cidade e mesma época.' }] },
    { nome: 'Tetravós', total: 32, casais: [
      { de: 'antonio-ventura', filho: 'António', a: ['Domingos Ventura', 'tetravô', 'domingos-ventura'], b: ['Luísa Pires', 'tetravó', 'luisa-pires'], nivel: 3, prova: 'O casamento de António, de 1890, cita os pais.' },
      { de: 'carlo-moretti', filho: 'Carlo', a: ['Matteo Moretti', 'tetravô', 'matteo-moretti'], b: ['Lucia Galli', 'tetravó', 'lucia-galli'], nivel: 2, prova: 'Citados na lista do navio.' }] },
    { nome: 'Pentavós', total: 64, casais: [
      { de: 'domingos-ventura', filho: 'Domingos', a: ['Francisco Ventura', 'pentavô', 'francisco-ventura'], b: ['Joana Vaz', 'pentavó', 'joana-vaz'], nivel: 3, prova: 'O batismo de Domingos, de 1838, cita os pais.' }] }
  ],
  familias: [
    ['Ventura', 'Lavradores de Braga, em Portugal. É o lado em que os papéis vão mais longe: até 1838.'],
    ['Moretti', 'De Lucca, na Itália. Vieram três gerações no mesmo navio, em 1902.'],
    ['Prado', 'De Ouro Preto, em Minas. Desceram para Itu atrás de trabalho na fábrica de tecidos.'],
    ['Luz e Reis', 'Da Bahia, entre Feira de Santana e Ilhéus. Chegaram a São Paulo nos anos 1950.']],
  falta: [
    ['Os pais de Rosa Bianchi', 'O casamento dela com Pietro deve dizer os nomes. Falta achar o livro.'],
    ['De onde era Manoel Luz', 'O papel diz só Bahia. Alguém da família lembra da cidade?'],
    ['Uma foto de Benedito', 'Ninguém achou ainda. Vale olhar as caixas das tias.']],
  diario: [   // do mais novo para o mais velho
    ['1 jan. 2027', 'Mapa no ar', 'As cidades e as viagens da família agora aparecem ano a ano.'],
    ['28 dez. 2026', 'Achamos o navio', 'Carlo, Teresa e o pequeno Pietro chegaram a Santos em 1902.'],
    ['20 dez. 2026', 'Mais uma geração em Braga', 'O batismo de Domingos trouxe Francisco e Joana.'],
    ['15 dez. 2026', 'O casamento de Benedito e Iracema', 'A certidão estava guardada com a família.'],
    ['10 dez. 2026', 'O nascimento de Otávio', 'O registro trouxe os quatro avós de uma vez.'],
    ['1 dez. 2026', 'Começo da pesquisa', 'Juntamos os nomes que a família lembrava.']],
  // O desenho dos rios. nascentes: sempre 8, [lugar, família, em qual encontro deságua (0 a 3), provável?]. encontros: sempre 4 cidades. foz: onde tudo se junta.
  rios: {
    nascentes: [['Braga', 'Ventura', 0], ['Porto', 'Rocha', 0], ['Lucca', 'Moretti', 1], ['Livorno', 'Bianchi', 1, 1], ['Ouro Preto', 'Prado', 2], ['Diamantina', 'Alves', 2], ['Feira de Santana', 'Luz', 3, 1], ['Ilhéus', 'Reis', 3]],
    encontros: ['Campinas', 'Piracicaba', 'Itu', 'Ilhéus'], foz: 'São Paulo' }
};
// AS FICHAS, só de quem já morreu. n nasceu, c casou, m morreu: [data, lugar, observação]. t trabalho, v viagem, k curiosidades, f filhos [nome, nota], ft nota sobre os filhos,
// p papéis [{t: texto, link}], fs código da ficha no FamilySearch, s nome curto, foto nome do arquivo grande em fotos/ (sem .webp), leg legenda.
// Retrato redondo: fotos/<id da pessoa>.webp, quadrado. Aparece sozinho.
window.FICHAS = {
'clara-ventura-prado': { s: 'Clara Prado' }, 'rafael-moretti-ventura': { s: 'Rafael Ventura' }, 'helena-luz-prado': { s: 'Helena Prado' }, 'lucia-moretti-ventura': { s: 'Lúcia Ventura' },
'otavio-rocha-ventura': { n: ['3 de maio de 1931', 'Campinas, SP'], c: ['1956', 'São Paulo, SP'], m: ['1998', 'São Paulo, SP'], t: 'Marceneiro', k: ['Fez a mesa em que a família almoça até hoje.'], f: [['Rafael', '']] },
'benedito-alves-prado': { n: ['1928', 'Itu, SP'], c: ['12 de fevereiro de 1955', 'São Paulo, SP'], m: ['1990', 'São Paulo, SP'], t: 'Ferroviário', f: [['Helena', '']] },
'iracema-reis-luz': { n: ['1935', 'Ilhéus, BA'], c: ['12 de fevereiro de 1955', 'São Paulo, SP'], m: ['2010', 'São Paulo, SP'], t: 'Costureira', v: 'Veio da Bahia aos 18 anos, com uma irmã.', k: ['Guardava as receitas em um caderno de capa verde.'], f: [['Helena', '']] },
'joaquim-ventura': { n: ['8 de março de 1898', 'Braga, Portugal'], c: ['1925', 'Campinas, SP'], m: ['1967', 'Campinas, SP'], t: 'Lavrador e depois padeiro', v: 'Embarcou no Porto em 1912, com os pais, e desceu em Santos.', k: ['Assinava o nome com um V bem grande.', 'Na família era o vô Quim.'], f: [['Otávio', '1931 a 1998']], ft: 'Teve outros filhos. Falta achar os nomes.', foto: 'retrato-joaquim', leg: 'Joaquim, por volta de 1925 (ilustração de exemplo)' },
'emilia-rocha': { n: ['cerca de 1903', 'Porto, Portugal'], c: ['1925', 'Campinas, SP'], m: ['1980', 'Campinas, SP'], f: [['Otávio', '1931 a 1998']] },
'pietro-moretti': { n: ['1896', 'Lucca, Itália'], m: ['1971', 'Piracicaba, SP'], t: 'Colono de café', v: 'Chegou criança, em 1902.', f: [['Lúcia', '']] },
'rosa-bianchi': { n: ['cerca de 1905', 'Livorno, Itália', 'contado pela família'], m: ['1979', 'Piracicaba, SP'] },
'sebastiao-prado': { n: ['1899', 'Ouro Preto, MG'], m: ['1960', 'Itu, SP'], t: 'Tecelão' },
'conceicao-alves': { n: ['1904', 'Diamantina, MG'], m: ['1988', 'Itu, SP'] },
'manoel-luz': { m: ['1969', 'Ilhéus, BA'], t: 'Pescador' }, 'josefa-reis': { n: ['cerca de 1910', 'Ilhéus, BA'], m: ['1975', 'Ilhéus, BA'] },
'antonio-ventura': { n: ['1866', 'Braga, Portugal'], c: ['1890', 'Braga, Portugal'], m: ['1931', 'Campinas, SP'], v: 'Veio em 1912 com a mulher e os filhos.', f: [['Joaquim', '1898 a 1967']] },
'maria-da-graca': { c: ['1890', 'Braga, Portugal'], f: [['Joaquim', '1898 a 1967']] },
'carlo-moretti': { n: ['cerca de 1868', 'Lucca, Itália'], v: 'Aparece na lista do navio de 1902 com 34 anos.', f: [['Pietro', '1896 a 1971']] }, 'teresa-conti': { n: ['cerca de 1872', 'Lucca, Itália'] },
'domingos-ventura': { n: ['14 de julho de 1838', 'Braga, Portugal'], k: ['O padrinho era o moleiro da vila.'] },
'matteo-moretti': { k: ['Atravessou o mar já com mais de 60 anos.'] }
};
