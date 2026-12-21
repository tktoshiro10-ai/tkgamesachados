// ============================================================
// BUSCA INTERNA DO SITE — sem serviço externo, tudo aqui.
// Para um artigo novo aparecer na busca, adicione uma linha
// na lista INDICE abaixo, seguindo o mesmo formato.
// ============================================================
(function () {
  var INDICE = [
  {
    "t": "Página inicial — guias de setup gamer",
    "u": "index.html",
    "k": "inicio setup guia"
  },
  {
    "t": "Dicas — todos os artigos",
    "u": "dicas.html",
    "k": "dicas artigos"
  },
  {
    "t": "Roteador gamer sem lag: como escolher e 6 modelos",
    "u": "roteadores.html",
    "k": "roteador wifi lag ping mesh"
  },
  {
    "t": "Conexão sem lag: como melhorar o ping e parar de travar no jogo online",
    "u": "dica-conexao.html",
    "k": "Ping alto, jitter e NAT estrito têm conserto: cabo, Wi-Fi certo, QoS, servidor perto e o que DNS não faz. Guia completo sem promessa falsa."
  },
  {
    "t": "Minecraft sem lag: o que seu PC precisa e como ajustar o jogo",
    "u": "dica-minecraft.html",
    "k": "Em 2026 a Mojang subiu os requisitos do Minecraft Java pela primeira vez em 17 anos. PC que rodava antes pode travar agora. Mas ajuste errado também…"
  },
  {
    "t": "Mega Man: Dual Override chega em abril de 2027",
    "u": "dica-megaman.html",
    "k": "A Capcom marcou o lançamento de Mega Man: Dual Override para 23 de abril de 2027 , nos 40 anos da franquia, que estreou em 1987. A pré-venda já abriu…"
  },
  {
    "t": "Roblox sem lag: como ajustar no celular e no PC",
    "u": "dica-roblox.html",
    "k": "Roblox travando quase sempre é uma de duas coisas: FPS baixo, que é o aparelho sofrendo, ou ping alto, que é a internet. O ajuste certo depende de qual…"
  },
  {
    "t": "Free Fire: sensibilidade certa para subir capa sem travar",
    "u": "dica-freefire.html",
    "k": "Sensibilidade não tem número mágico igual para todo mundo: depende do celular e do seu dedo. Mas tem ponto de partida bom, e ajuste fino se faz no…"
  },
  {
    "t": "Fortnite: melhor configuração para FPS alto no PC",
    "u": "dica-fortnite.html",
    "k": "No Fortnite, quem quer desempenho não usa gráfico bonito: usa o modo Performance. Ele corta iluminação e sombra pesadas e é a maior alavanca de FPS que o…"
  },
  {
    "t": "Valorant sem lag: melhor configuração para FPS alto",
    "u": "dica-valorant.html",
    "k": "No Valorant, FPS alto não é luxo: é informação chegando mais cedo na tela. E a boa notícia é que ele é um jogo leve. O detalhe que muita gente erra é que…"
  },
  {
    "t": "GTA 6: quanto espaço precisa e em qual console roda",
    "u": "dica-gta6.html",
    "k": "O GTA 6 foi lançado em 19 de novembro de 2026 e é o jogo mais pesado que já chegou aos consoles. Antes de comprar, confira duas coisas: se o seu console…"
  },
  {
    "t": "Marvel: Homem de Ferro, o que já se sabe do jogo",
    "u": "dica-homem-de-ferro.html",
    "k": "O Homem de Ferro vai ganhar jogo próprio, feito pelo estúdio Motive, da EA, junto com a Marvel Games. O lançamento está marcado para 2027 , para PS5,…"
  },
  {
    "t": "Teclado mecânico: qual switch combina com você",
    "u": "dica-teclado.html",
    "k": "Switch é a peça embaixo de cada tecla, e é ele que decide barulho, peso e sensação ao digitar. Não existe o melhor para todo mundo: existe o que combina…"
  },
  {
    "t": "Monitor gamer 144 Hz, 180 Hz ou 240 Hz: qual vale a pena",
    "u": "dica-monitor.html",
    "k": "Monitor gamer não se escolhe só pelo Hz da caixa. O que decide é quanto FPS seu PC ou console entrega, o tamanho da tela e a resolução que combina com a sua mesa."
  },
  {
    "t": "Mouse gamer: DPI, peso e formato sem cair no marketing",
    "u": "dica-mouse.html",
    "k": "DPI gigante na caixa não faz mouse bom. O que decide é formato na mão, peso, sensor óptico confiável e polling rate de 1000 Hz. Guia direto para escolher."
  },
  {
    "t": "Zelda Ocarina of Time Remake: dicas para começar bem no Switch 2",
    "u": "dica-zelda-ocarina.html",
    "k": "Dicas práticas do remake de Ocarina of Time no Switch 2: Threads of Time, garrafas, Cranítulas, feijões mágicos e o que mudou do jogo de 1998."
  },
  {
    "t": "God of War: Sons of Sparta: dicas para começar e platinar",
    "u": "dica-god-of-war-sons-of-sparta.html",
    "k": "Guia prático de Sons of Sparta no PS4 e PS5: cores de ataque, parry, orbes, O Poço, Hermes, Erebus e platina em uma jogada, sem perdíveis."
  },
  {
    "t": "Resident Evil Requiem: dicas para começar sem travar e sem gastar munição à toa",
    "u": "dica-resident-evil-requiem.html",
    "k": "Dicas práticas de Resident Evil Requiem para iniciante: dificuldade, Grace e Leon, munição, sucata, câmera, requisitos de PC e a DLC de 2027."
  },
  {
    "t": "Call of Duty: Modern Warfare 4: por onde começar, configurações e DMZ sem cair em armadilha",
    "u": "dica-modern-warfare-4.html",
    "k": "Guia de iniciante de Modern Warfare 4: campanha primeiro, sensibilidade, FOV, classes, Prestige, DMZ no modo Neutral e requisitos de PC."
  },
  {
    "t": "Onimusha: Way of the Sword: dicas para começar sem apanhar em Kyoto",
    "u": "dica-onimusha-way-of-the-sword.html",
    "k": "Dicas de Onimusha: Way of the Sword para iniciante: layout, Issen, almas, upgrades, demo, teste de 5 horas e o que conferir antes de comprar."
  },
  {
    "t": "EA Sports FC 27: dicas para começar bem no Ultimate Team e na Carreira",
    "u": "dica-ea-sports-fc-27.html",
    "k": "Dicas do EA Sports FC 27 para iniciante brasileiro: defesa manual, passe, Ultimate Team, Carreira, patch 1.3.0 e o erro de compra do The Grounds."
  },
  {
    "t": "Setup Gamer Completo",
    "u": "setup.html",
    "k": "Mouse, teclado, headset, monitor e periféricos para montar a mesa do setup gamer sem errar a ordem de compra."
  },
  {
    "t": "Cadeiras e Mesas Gamer",
    "u": "cadeiras-mesas.html",
    "k": "Cadeiras, mesas e conforto para jogar e trabalhar por horas sem sair quebrado da frente do PC."
  },
  {
    "t": "PS5, Xbox e Switch",
    "u": "consoles.html",
    "k": "Consoles, controles e acessórios de PS5, Xbox e Nintendo Switch com nome e modelo conferidos."
  },
  {
    "t": "Celulares e Notebooks",
    "u": "celulares-notebooks.html",
    "k": "Celulares, notebooks, smartwatches e fones para jogar, estudar e trabalhar sem travar no uso diário."
  },
  {
    "t": "Casa Conectada e Utilidades",
    "u": "casa-conectada.html",
    "k": "Wi-Fi, roteadores e eletrônicos que facilitam o dia a dia e derrubam o lag dentro de casa."
  },
  {
    "t": "Monitor LG UltraGear 24\" IPS Full HD, 144 Hz nativo e 1 ms",
    "u": "index.html#selecao",
    "k": "Tela IPS Full HD 1920 × 1080 com 144 Hz nativo e 1 ms (MBR) para jogo rápido e fluido, cores fiéis com sRGB 99% e HDR10, e sincronização compatível com NVIDIA G-SYNC e AMD FreeSync para imagem sem cortes."
  },
  {
    "t": "Mouse Logitech M170 sem fio compacto",
    "u": "index.html#selecao",
    "k": "Conexão sem fio 2,4 GHz com receptor nano USB plug and play, alcance de até 10 metros, sensor óptico de 1.000 DPI, formato compacto ambidestro e pilha AA com duração de até 12 meses."
  },
  {
    "t": "Teclado mecânico Redragon Dark Avenger com iluminação Rainbow e switch removível",
    "u": "index.html#selecao",
    "k": "Formato compacto TKL sem teclado numérico, layout ABNT2 brasileiro, switches mecânicos removíveis para fácil manutenção, iluminação Rainbow, anti-ghosting em todas as teclas e keycaps double shot duráveis."
  },
  {
    "t": "Cadeira ergonômica ThunderX3 Yama1",
    "u": "index.html#selecao",
    "k": "Malha respirável de alta resistência com couro sintético, encosto reclinável de 90° a 135°, braços com ajuste de altura, pistão a gás classe 4 com padrão BIFMA e peso máximo recomendado de 120 kg."
  },
  {
    "t": "Controle Xbox Series S e X sem fio",
    "u": "index.html#selecao",
    "k": "Tecnologia sem fio Xbox e Bluetooth para console, PC e celular, entrada de fone de 3,5 mm, USB-C e pilhas AA com até 40 horas de duração."
  },
  {
    "t": "Console PS5 Slim Digital 825 GB, pacote ASTRO BOT e Gran Turismo 7",
    "u": "index.html#selecao",
    "k": "Edição digital sem leitor de disco, SSD de 825 GB para carregamento rápido, imagem em 4K a até 120 Hz, controle DualSense com resposta tátil e gatilhos adaptáveis, e os jogos ASTRO BOT e Gran Turismo 7 inclusos por voucher."
  },
  {
    "t": "Controle PS5 DualSense",
    "u": "index.html#selecao",
    "k": "Controle sem fio com resposta tátil e gatilhos adaptáveis em jogos compatíveis do PS5."
  },
  {
    "t": "Nintendo Switch OLED + Super Mario Bros. Wonder",
    "u": "index.html#selecao",
    "k": "Tela OLED de 7 polegadas com cores vivas e contraste alto, 64 GB de armazenamento interno, três modos de jogo — TV, mesa e portátil — e o jogo Super Mario Bros. Wonder incluso."
  },
  {
    "t": "iPhone 16e 128GB",
    "u": "index.html#selecao",
    "k": "Tela OLED de 6,1\", chip Apple A18, 128 GB e câmera principal de 48 MP. Para quem quer iPhone atual gastando menos que os modelos Pro."
  },
  {
    "t": "Celular Samsung Galaxy A07 128GB",
    "u": "index.html#selecao",
    "k": "Tela de 6,7 polegadas com 90 Hz, câmera principal de 50 MP, bateria de 5.000 mAh com carregamento rápido de 25 W e 128 GB de armazenamento."
  },
  {
    "t": "Smartwatch Samsung Galaxy Fit3 Display 1.6\" Grafite",
    "u": "index.html#selecao",
    "k": "Tela AMOLED de 1,6\", notificações, sono, passos e exercícios, e bateria de até 13 dias."
  },
  {
    "t": "Fone Bluetooth Philips TWS",
    "u": "index.html#selecao",
    "k": "Fone sem fio com estojo de carregamento, encaixe confortável no ouvido e conexão Bluetooth para celular, notebook e tablet."
  },
  {
    "t": "Roteador TP-Link EX1500 Wi-Fi 6 dual band, 4 portas Gigabit",
    "u": "index.html#selecao",
    "k": "Wi-Fi 6 dual band com até 1201 Mbps em 5 GHz e 300 Mbps em 2,4 GHz, 4 antenas e 4 portas Gigabit, sendo 1 WAN e 3 LAN."
  },
  {
    "t": "Fone JBL Tune 530BT Bluetooth sem fio",
    "u": "index.html#selecao",
    "k": "Som JBL Pure Bass, bateria de até 76 horas segundo a JBL, carga rápida e conexão Bluetooth com dois aparelhos ao mesmo tempo."
  },
  {
    "t": "Repetidor TP-Link TL-WA850RE Wireless 300 Mbps",
    "u": "index.html#selecao",
    "k": "Amplia o sinal no cômodo onde o Wi-Fi chega fraco, instalação simples na tomada."
  },
  {
    "t": "Sobre o TK Games Achados",
    "u": "sobre.html",
    "k": ""
  },
  {
    "t": "Como funciona a curadoria",
    "u": "curadoria.html",
    "k": ""
  },
  {
    "t": "Contato",
    "u": "contato.html",
    "k": ""
  },
  {
    "t": "Transparência e links de afiliado",
    "u": "transparencia.html",
    "k": ""
  },
  {
    "t": "Privacidade",
    "u": "privacidade.html",
    "k": ""
  }
];

  function normalizar(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function buscar(termo) {
    var palavras = normalizar(termo).split(/\s+/).filter(Boolean);
    if (!palavras.length) return [];
    return INDICE.filter(function (item) {
      var texto = normalizar(item.t + " " + item.k);
      return palavras.every(function (p) { return texto.indexOf(p) !== -1; });
    }).slice(0, 8);
  }
  document.querySelectorAll("[data-busca-form]").forEach(function (form) {
    var input = form.querySelector("[data-busca-input]");
    var caixa = form.parentElement.querySelector("[data-busca-resultados]");
    function mostrar() {
      var resultados = buscar(input.value);
      if (!input.value.trim()) { caixa.innerHTML = ""; return; }
      if (!resultados.length) {
        caixa.innerHTML = '<p class="search-empty">Nada encontrado. Tente outra palavra ou veja as <a href="dicas.html">dicas</a>.</p>';
        return;
      }
      caixa.innerHTML = "<ul>" + resultados.map(function (r) {
        return '<li><a href="' + r.u + '">' + r.t + "</a></li>";
      }).join("") + "</ul>";
    }
    input.addEventListener("input", mostrar);
    form.addEventListener("submit", function (e) { e.preventDefault(); mostrar(); });
    var q = new URLSearchParams(location.search).get("q");
    if (q) { input.value = q; mostrar(); }
  });
})();

/* Retira "Gostou? Salvar no Pinterest" e deixa só "Voltar ao topo" (pedido do TK, 21/12/2026) */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.compartilhar').forEach(function (el) {
    el.innerHTML = '<a href="#conteudo">Voltar ao topo ↑</a>';
  });
});
