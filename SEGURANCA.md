# Segurança: leia antes de publicar

Árvore de família junta nome completo, data de nascimento, cidade e nome da mãe: é o que golpista usa para se passar por alguém. Este guia vale para qualquer hospedagem. Os nomes de configuração são da Cloudflare.

**Vai só mostrar no seu computador?** Bastam as partes 1, 2 e 3. O resto é para quem vai pôr na internet.

**O modelo não traz proteção nenhuma.** Quem abre o endereço vê tudo, inclusive pelo código da página, onde ficam todos os dados.

## 1. O que pode entrar
- [ ] De quem está vivo, **só nome e parentesco**. Sem óbito conhecido e com menos de 110 anos de nascimento, conte como vivo e ponha o id em `vivos`.
- [ ] Se a pessoa viva não quiser aparecer, tire. Criança: melhor nem pôr o nome.
- [ ] Nada de CPF, RG, telefone, e-mail, endereço ou causa da morte.
- [ ] Cuidado com os textos livres: diário, curiosidades e "o que falta" também contam coisas de gente viva.
- [ ] Assunto delicado, como adoção, crime ou briga: pergunte à família antes.

## 2. Imagens
- [ ] Olhe **cada papel inteiro**. Certidão recente traz endereço, documentos, causa da morte e nome de declarante vivo.
- [ ] Cubra com um retângulo **opaco** e salve uma imagem nova. Desfoque pode ser revertido, e tarja em PDF ou em camada pode sair.
- [ ] Remova os metadados: foto de celular pode guardar o local onde foi tirada.
- [ ] O original sem cobertura nunca entra em `fotos/`.
- [ ] Confira se você pode publicar a imagem. Arquivos e sites têm regras próprias.

## 3. Repositório
- [ ] Com dados reais, o repositório é **privado**, ou não existe. `dados/`, `fotos/` e `site/` têm a família inteira.
- [ ] Não use fork deste repositório: fork de repositório público é público.
- [ ] **Apagar o arquivo não apaga o histórico.** Subiu algo por engano em público? Considere vazado: apague o repositório e troque as senhas ou chaves que estavam nele.
- [ ] Não use GitHub Pages para a versão com dados reais: em conta comum, o site fica público mesmo com o repositório privado.
- [ ] Senhas, chaves e códigos de convite nunca vão para o código. Na Cloudflare, use `wrangler secret put NOME`.

## 4. Convite conferido no servidor
Senha em JavaScript, página escondida ou endereço difícil **não protegem**: o arquivo já foi entregue.

- [ ] O servidor confere o convite **antes de entregar qualquer arquivo**: página, foto, papel e letra. Só a tela de entrada fica de fora.
- [ ] Um convite por pessoa, para poder cancelar um sem derrubar os outros.
- [ ] Código sorteado por gerador seguro (`crypto.getRandomValues`), com 128 bits ou mais. Curto ou com o nome da pessoa, não. Se quiser código curto, para digitar, o limite de tentativas passa a ser obrigatório.
- [ ] Guarde só o hash do código, não o código.
- [ ] No link, ponha o código depois de `#` (`/entrar#CODIGO`). Essa parte não vai para o servidor nem para os registros de acesso. A tela de entrada lê, envia por POST e limpa o endereço.
- [ ] Depois de entrar, use um cookie `HttpOnly; Secure; SameSite=Lax`, com validade.
- [ ] Confira o convite **a cada pedido**, para o cancelamento valer. No KV da Cloudflare ele pode levar um minuto ou mais para chegar a todo lugar.
- [ ] Limite as tentativas erradas por endereço IP.
- [ ] Erro no servidor fecha a porta, não abre.

### Na Cloudflare, as três configurações que mais enganam
```jsonc
{
  "workers_dev": false,      // senão o site abre também em outro endereço, workers.dev
  "preview_urls": false,     // senão cada versão ganha um endereço próprio
  "assets": {
    "directory": "./site",
    "binding": "ASSETS",
    "run_worker_first": true // SEM ISTO os arquivos são entregues sem passar pelo convite
  }
}
```
Prefere não programar a porta? O **Cloudflare Access** pede um código por e-mail e só deixa entrar quem está na sua lista. Confira os limites do plano gratuito e proteja também os endereços `workers.dev` e `pages.dev`.

## 5. Painel de quem administra
- [ ] Separado do site e com login próprio, de preferência com o Cloudflare Access ou só na sua rede. Convite de parente não abre o painel.
- [ ] Verificação em duas etapas na Cloudflare, no GitHub, no e-mail e onde você registrou o domínio.
- [ ] Toda ação do painel é conferida no servidor. Esconder o botão não basta.

## 6. Envios dos parentes
- [ ] **Nada entra no site sozinho.** Você olha e aprova.
- [ ] Só quem tem convite envia, com limite de tamanho e de quantidade.
- [ ] Aceite só JPG, PNG, WebP e PDF, conferindo o conteúdo e não só o nome. Recuse SVG e HTML, que podem trazer código.
- [ ] Refaça a imagem ao receber: converter para WebP tira os metadados e o que vier escondido.
- [ ] Dê você o nome do arquivo. Nunca use o nome que veio.
- [ ] Guarde os envios em lugar privado, fora da pasta do site.
- [ ] Texto recebido é só texto: mostre escapado. Se usar uma IA para ler os envios, ela deve tratar o que veio como informação, nunca como ordem.

## 7. Fora do Google e dos outros
- [ ] Quem segura é o convite. `robots.txt` e `noindex` são só um pedido.
- [ ] Mande estes cabeçalhos em todas as respostas:

```text
Cache-Control: private, no-store
X-Robots-Tag: noindex, nofollow, noarchive
Referrer-Policy: no-referrer
X-Content-Type-Options: nosniff
Strict-Transport-Security: max-age=31536000
Content-Security-Policy: default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'
```
A página usa código embutido, por isso o `'unsafe-inline'`. A política impede carregar coisa de fora, mas não substitui escapar os textos.

- [ ] Sem contador de visitas, anúncio ou letra carregada de outro site.
- [ ] A tela de entrada não mostra sobrenome, foto nem nome de parente. O título e a prévia do link no WhatsApp também não.

## 8. Testes antes de liberar
Faça em uma janela anônima ou com `curl`, no endereço de verdade. Troque `SEU-SITE`:

```bash
curl -sI https://SEU-SITE/
curl -sI https://SEU-SITE/index.html
curl -sI https://SEU-SITE/fotos/ID-DE-ALGUEM.webp
curl -s https://SEU-SITE/ | grep -i "UM-SOBRENOME-DA-FAMILIA"
```

- [ ] Sem convite, nenhum responde com a página ou a foto. O último não mostra nada.
- [ ] Abra uma foto **com** convite e depois o mesmo endereço **sem**. Tem que ser recusado: se abrir, o cache está vazando.
- [ ] Os endereços `workers.dev` e `pages.dev` do projeto não abrem.
- [ ] Convite errado não entra, e muitas tentativas seguidas são bloqueadas.
- [ ] Convite cancelado para de funcionar em quem já estava dentro.
- [ ] Convite de parente não abre o painel.
- [ ] Um arquivo `.html` renomeado para `.jpg` é recusado no envio.
- [ ] Com o site aberto, procure no código da página (Ctrl+U) por CPF, telefone, rua e nome de criança.

Falhou um? Não publique ainda. Repita os quatro `curl` a cada mudança no servidor.

## 9. Depois de publicar
- [ ] Avise os parentes: o convite é pessoal, e print sai do seu controle. Quem recebe pode copiar tudo.
- [ ] Quem está vivo hoje pode pedir para sair. Atenda.
- [ ] Reveja os convites de tempos em tempos e cancele os que ninguém usa.
- [ ] Guarde uma cópia de `dados/`, `fotos/` e dos envios, em lugar protegido.

## Se vazar
1. Tire o site do ar ou cancele todos os convites.
2. Descubra o que ficou exposto e avise as pessoas vivas citadas.
3. Troque senhas e chaves.
4. Se apareceu no Google, peça a remoção pelo Search Console.
5. Conserte, repita todos os testes e só então reabra.

Este guia reduz o risco, mas não é garantia nem orientação jurídica. Um site aberto ao público com dados de gente viva pode ter obrigações pela LGPD.
