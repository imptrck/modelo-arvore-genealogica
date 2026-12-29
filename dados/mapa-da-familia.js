// O MAPA. Troque cidades, passos e regiões pelos da sua família.
window.MAPA = {
  // id: [nome, longitude, latitude, palavra para procurar nas fichas (ou null), região, texto, desenho]. A lista de desenhos está no README.md.
  cidades: {
    braga: ['Braga', -8.43, 41.55, /Braga/, 'Portugal', 'A terra dos Ventura, lavradores.', 'serra'],
    porto: ['Porto', -8.61, 41.15, /Porto,/, 'Portugal', 'De onde os Ventura embarcaram.', 'moliceiro'],
    lucca: ['Lucca', 10.50, 43.84, /Lucca/, 'Itália', 'A terra dos Moretti, ao pé dos montes.', 'montanha'],
    livorno: ['Livorno', 10.31, 43.55, /Livorno/, 'Itália', 'O porto dos Moretti. Talvez Rosa Bianchi seja daqui.', 'porto'],
    santos: ['Santos', -46.33, -23.96, null, 'São Paulo', 'Onde os navios chegavam.', 'baia'],
    saopaulo: ['São Paulo', -46.63, -23.55, /São Paulo, SP/, 'capital', 'Onde todos os lados da família se encontraram.', 'metropole'],
    campinas: ['Campinas', -47.06, -22.91, /Campinas/, 'São Paulo', 'Onde os Ventura abriram a padaria.', 'estacao'],
    piracicaba: ['Piracicaba', -47.65, -22.73, /Piracicaba/, 'São Paulo', 'Os Moretti trabalharam no café.', 'fazenda'],
    itu: ['Itu', -47.30, -23.26, /Itu,/, 'São Paulo', 'Onde os Prado trabalharam na fábrica de tecidos.', 'matriz'],
    ouropreto: ['Ouro Preto', -43.50, -20.39, /Ouro Preto/, 'Minas Gerais', 'A terra dos Prado.', 'igrejaazul'],
    diamantina: ['Diamantina', -43.60, -18.24, /Diamantina/, 'Minas Gerais', 'De onde vinha Conceição Alves.', 'chapada'],
    feira: ['Feira de Santana', -38.97, -12.26, null, 'Bahia, provável', 'Talvez a terra de Manoel Luz.', 'sertao'],
    ilheus: ['Ilhéus', -39.05, -14.79, /Ilhéus/, 'Bahia', 'Onde Iracema nasceu, na beira do mar.', 'barcoavela'] },
  familias: ['Ventura e Rocha', 'Moretti e Bianchi', 'Prado e Alves', 'Luz e Reis'],   // os números f daqui e dos papéis contam a partir de 0
  // a = ano, f = família, c = cidades acesas, v = viagens [caminho, 1 se for provável], t = título, x = texto, q = pessoas (ids).
  // Travessia do mar: ponha entre as cidades MP (saindo de Portugal) ou MI (saindo da Itália). MA desce a costa, do Nordeste até Santos.
  passos: [
    { a: '1838', f: 0, c: 'braga', t: 'Nasce Domingos Ventura', x: 'Em 14 de julho, em Braga. O batismo traz os pais, Francisco e Joana.', q: 'domingos-ventura francisco-ventura joana-vaz' },
    { a: '1890', f: 0, c: 'braga', t: 'António e Maria se casam', x: 'Na mesma igreja em que ele foi batizado.', q: 'antonio-ventura maria-da-graca' },
    { a: '1902', f: 1, c: 'lucca livorno santos', v: [['lucca livorno MI santos']], t: 'Três gerações no mesmo navio', x: 'Matteo, Carlo, Teresa e o pequeno Pietro atravessam o mar.', q: 'matteo-moretti carlo-moretti teresa-conti pietro-moretti' },
    { a: '1902', f: 1, c: 'santos piracicaba', v: [['santos piracicaba']], t: 'Para o café', x: 'De Santos, os Moretti seguem para uma fazenda em Piracicaba.', q: 'carlo-moretti teresa-conti pietro-moretti' },
    { a: '1912', f: 0, c: 'braga porto santos', v: [['braga porto MP santos']], t: 'Os Ventura cruzam o mar', x: 'Joaquim tem 14 anos.', q: 'antonio-ventura maria-da-graca joaquim-ventura' },
    { a: '1912', f: 0, c: 'santos campinas', v: [['santos campinas']], t: 'A padaria em Campinas', x: 'Primeiro a lavoura, depois o pão.', q: 'antonio-ventura joaquim-ventura' },
    { a: 'até 1925', f: 2, c: 'ouropreto diamantina itu', v: [['ouropreto itu'], ['diamantina itu']], t: 'De Minas para Itu', x: 'Sebastião e Conceição vão trabalhar na fábrica de tecidos.', q: 'sebastiao-prado conceicao-alves' },
    { a: '1935', f: 3, c: 'feira ilheus', v: [['feira ilheus', 1]], t: 'Nasce Iracema', x: 'Em Ilhéus. O pai, Manoel, talvez tenha vindo de Feira de Santana.', q: 'iracema-reis-luz manoel-luz josefa-reis' },
    { a: 'c. 1953', f: 3, c: 'ilheus saopaulo', v: [['ilheus saopaulo']], t: 'Da Bahia para São Paulo', x: 'Iracema chega aos 18 anos, com uma irmã.', q: 'iracema-reis-luz' },
    { a: '1955', f: 2, c: 'itu saopaulo', v: [['itu saopaulo']], t: 'Minas encontra a Bahia', x: 'Benedito e Iracema se casam em São Paulo, em 12 de fevereiro.', q: 'benedito-alves-prado iracema-reis-luz' },
    { a: '1956', f: 0, c: 'campinas saopaulo', v: [['campinas saopaulo']], t: 'Otávio na capital', x: 'Ele abre a marcenaria em São Paulo.', q: 'otavio-rocha-ventura' }],
  tudo: 'braga lucca ouropreto ilheus saopaulo',   // as cidades que abrem o mapa: umas cinco, bem espalhadas
  semNada: 'saopaulo',
  regioes: [['eu', 'Portugal e Itália', 'braga porto lucca livorno'], ['mgba', 'Minas e Bahia', 'ouropreto diamantina feira ilheus'], ['sp', 'São Paulo', 'saopaulo santos campinas piracicaba itu']],
  abertura: ['De três países até São Paulo', 'Uma parte da família saiu de Portugal. Outra, da Itália. Outra desceu de Minas e da Bahia.']
};
