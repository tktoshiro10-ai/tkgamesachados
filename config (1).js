// ============================================================
// CONFIGURAÇÃO DO SITE TK GAMES ACHADOS
// É AQUI que você edita as coisas que aparecem no site inteiro.
// Mudou aqui, muda em todas as páginas. Não precisa abrir página por página.
// ============================================================
window.TK_CONFIG = {

  // 1) DATA "Atualizado em" de todas as páginas.
  //    Para atualizar o site inteiro, troque só esta linha:
  atualizadoEm: "20 de dezembro de 2026",

  // 2) LINK DA LOJINHA COMPLETA na Amazon (botão no fim da página inicial).
  lojaCompleta: "https://www.amazon.com.br/shop/influencer-1ef9e7b8?ref_=hype_hm_sf_e",

  // 3) LINKS DAS PASTAS da lojinha (botões das páginas de categoria).
  //    Para trocar um link, cole o novo link completo entre as aspas.
  //    Nunca use link encurtado aqui.
  links: {
    setup: "https://www.amazon.com.br/shop/influencer-1ef9e7b8/list/27HR46O4YVTH0?ref_=hype_hm_sf_e&tag=marcelotoshir-20",
    cadeirasMesas: "https://www.amazon.com.br/shop/influencer-1ef9e7b8/list/2EX7FYNOEF895?ref_=hype_hm_sf_e&tag=marcelotoshir-20",
    consoles: "https://www.amazon.com.br/shop/influencer-1ef9e7b8/list/1MUJNQ8PPKQ62?ref_=hype_hm_sf_e&tag=marcelotoshir-20",
    celularesNotebooks: "https://www.amazon.com.br/shop/influencer-1ef9e7b8/list/3PEBOA97YPKS7?ref_=hype_hm_sf_e&tag=marcelotoshir-20",
    casaConectada: "https://www.amazon.com.br/shop/influencer-1ef9e7b8/list/2JVL9PUTD6NQY?ref_=hype_hm_sf_e&tag=marcelotoshir-20"
  },

  // 4) REDES SOCIAIS do site.
  redes: {
    pinterest: "https://www.pinterest.com/tkachados/"
  },

  // 5) LISTA DE ARTIGOS (referência para conferir o que existe).
  //    Artigo novo também entra na grade do dicas.html, no índice do
  //    busca.js e no sitemap.xml — veja o LEIA-ME-edicao.txt.
  artigos: [
    { titulo: "Conexão sem lag: como melhorar o ping e parar de travar no jogo online", pagina: "dica-conexao.html" },
    { titulo: "Minecraft sem lag: o que seu PC precisa e como ajustar o jogo", pagina: "dica-minecraft.html" },
    { titulo: "Mega Man: Dual Override chega em abril de 2027", pagina: "dica-megaman.html" },
    { titulo: "Roblox sem lag: como ajustar no celular e no PC", pagina: "dica-roblox.html" },
    { titulo: "Free Fire: sensibilidade certa para subir capa sem travar", pagina: "dica-freefire.html" },
    { titulo: "Fortnite: melhor configuração para FPS alto no PC", pagina: "dica-fortnite.html" },
    { titulo: "Windows otimizado para games: os ajustes que realmente funcionam", pagina: "dica-windows.html" },
    { titulo: "Valorant sem lag: melhor configuração para FPS alto", pagina: "dica-valorant.html" },
    { titulo: "GTA 6: quanto espaço precisa e em qual console roda", pagina: "dica-gta6.html" },
    { titulo: "Marvel: Homem de Ferro, o que já se sabe do jogo", pagina: "dica-homem-de-ferro.html" },
    { titulo: "Cadeira gamer: como escolher sem gastar mal", pagina: "dica-cadeira.html" },
    { titulo: "Teclado mecânico: qual switch combina com você", pagina: "dica-teclado.html" },
    { titulo: "Monitor gamer 144 Hz, 180 Hz ou 240 Hz: qual vale a pena", pagina: "dica-monitor.html" },
    { titulo: "SSD para PS5: como saber se é compatível antes de comprar", pagina: "dica-ssd-ps5.html" },
    { titulo: "Mouse gamer: DPI, peso e formato sem cair no marketing", pagina: "dica-mouse.html" }
  ],

  // 6) LISTA DE CATEGORIAS (página de cada uma e chave do link da pasta).
  categorias: [
    { nome: "Setup Gamer Completo", pagina: "setup.html", chaveLink: "setup" },
    { nome: "Cadeiras e Mesas Gamer", pagina: "cadeiras-mesas.html", chaveLink: "cadeirasMesas" },
    { nome: "PS5, Xbox e Switch", pagina: "consoles.html", chaveLink: "consoles" },
    { nome: "Celulares e Notebooks", pagina: "celulares-notebooks.html", chaveLink: "celularesNotebooks" },
    { nome: "Casa Conectada e Utilidades", pagina: "casa-conectada.html", chaveLink: "casaConectada" }
  ]
};
