/* Staffy 2.0 — ícones de traço, barra de status, barra de navegação e interações simples das telas. */
(function () {
  // Tema: claro por padrão; ?tema=escuro mostra o tema escuro do design system.
  document.documentElement.setAttribute('data-theme', /[?&]tema=escuro/.test(location.search) ? 'dark' : 'light');
  var P = {
    voltar: '<path d="m15 18-6-6 6-6"/>',
    direita: '<path d="m9 18 6-6-6-6"/>',
    baixo: '<path d="m6 9 6 6 6-6"/>',
    fechar: '<path d="M18 6 6 18M6 6l12 12"/>',
    sino: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    mais: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    busca: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    filtro: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    pino: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    relogio: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    calendario: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    carteira: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    pessoas: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    inicio: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    maleta: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>',
    compartilhar: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4M12 2v13"/>',
    salvar: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    estrela: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2 2 9.3l6.9-1z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkc: '<circle cx="12" cy="12" r="10"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    alerta: '<path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14v.01M14 21h.01M17 21h4v-4"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
    telefone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    enviar: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    mais1: '<path d="M12 5v14M5 12h14"/>',
    menos: '<path d="M5 12h14"/>',
    seta: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    saida: '<path d="M7 17 17 7M7 7h10v10"/>',
    bandeja: '<path d="M3 19h18"/><path d="M20 16a8 8 0 0 0-16 0z"/><path d="M12 8V5M10 5h4"/>',
    taca: '<path d="M8 22h8M12 15v7M7 3h10l-.5 6a4.5 4.5 0 0 1-9 0z"/>',
    panela: '<path d="M3 11h18v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M1 11h2M21 11h2M8 7V5M12 7V4M16 7V5"/>',
    vassoura: '<path d="M15 3 10.5 11"/><path d="M7.5 11.5h7l2.5 9.5H5z"/><path d="M9 16v5M13 16v5"/>',
    chave: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    brilho: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    escudo: '<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    doc: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h6M8 13h8M8 17h5"/>',
    baixar: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    presente: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    copiar: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
    cadeado: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    lixo: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    mira: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    ajustes: '<path d="M20 7h-9M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
    boia: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.3 4.3M14.8 14.8l4.3 4.3M14.8 9.2l4.3-4.3M4.9 19.1l4.3-4.3"/>',
    grafico: '<path d="M3 3v18h18"/><path d="M8 17v-5M13 17V8M18 17v-9"/>',
    casa: '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M10 20v-5h4v5"/>',
    coracao: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    bandeira: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
    clipe: '<path d="m21.4 11-9.2 9.2a6 6 0 0 1-8.5-8.5l8.6-8.6A4 4 0 1 1 18 8.8l-8.6 8.6a2 2 0 0 1-2.8-2.8l8.5-8.5"/>',
    entrega: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.6a1 1 0 0 0-.2-.6l-3.5-4.4a1 1 0 0 0-.8-.4H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    dinheiro: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    raio: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    documento: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 16c.5-1.5 1.7-2 3-2s2.5.5 3 2M14 10h5M14 14h3"/>',
    celular: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    sobe: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    sirene: '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1z"/><path d="M21 12h1M18.5 4.5 18 5M2 12h1M12 2v1M4.9 4.9l.7.7"/>',
    repetir: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    pausa: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    olho: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    sair: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    painel: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    rota: '<path d="m3 11 19-9-9 19-2-8z"/>',
    lapis: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    desfazer: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-1"/>',
    camisa: '<path d="M20.4 3.5 16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.1a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.3-2.2z"/>',
    talher: '<path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7"/>',
    cama: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
    onibus: '<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M8 21v-3M16 21v-3M8 15h.01M16 15h.01"/>',
    porcento: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    lista: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    predio: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    caixaR: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h4M6 12h12M6 16h8"/>',
    mapa: '<path d="M14.1 5.1 9.9 3 3 6v15l6.9-3 4.2 2.1L21 17V2z"/><path d="M9.9 3v15M14.1 5.1v15"/>'
  };
  window.STAFFY_ICONES = P;
  function svg(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || '') + '</svg>'; }
  function aplicarIcones(raiz) {
    (raiz || document).querySelectorAll('i[data-i]').forEach(function (el) {
      if (!el.firstChild) { el.classList.add('i'); el.innerHTML = svg(el.getAttribute('data-i')); }
    });
  }

  function statusBar() {
    var tela = document.querySelector('.tela');
    if (!tela || tela.hasAttribute('data-sem-status')) return;
    var s = document.createElement('div');
    s.className = 'status';
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<span class="num">9h41</span><span class="sinais"><i></i><i></i><i></i></span>';
    tela.insertBefore(s, tela.firstChild);
  }

  var ABAS = {
    free: [['inicio', 'Início', 'HomeFreelancer.html'], ['maleta', 'Trabalhos', 'MeusTrabalhos.html'], ['carteira', 'Recebimentos', 'Carteira.html'], ['pessoa', 'Perfil', 'Perfil.html']],
    casa: [['inicio', 'Início', 'HomeContratante.html'], ['maleta', 'Vagas', 'Candidatos.html'], ['qr', 'Turnos', 'TurnosCasa.html'], ['pessoa', 'Perfil', 'PerfilCasa.html?dono=1']]
  };
  function barra() {
    document.querySelectorAll('nav.barra[data-perfil]').forEach(function (nav) {
      var ativo = nav.getAttribute('data-ativo');
      nav.setAttribute('aria-label', 'Navegação principal');
      nav.innerHTML = ABAS[nav.getAttribute('data-perfil')].map(function (a) {
        return '<a href="' + a[2] + '" aria-label="' + a[1] + '"' + (a[0] === ativo || a[1] === ativo ? ' aria-current="page"' : '') + '><i data-i="' + a[0] + '"></i></a>';
      }).join('');
    });
  }

  function interacoes() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[role="tab"]');
      if (t && t.parentElement) {
        t.parentElement.querySelectorAll('[role="tab"]').forEach(function (b) { b.setAttribute('aria-selected', b === t ? 'true' : 'false'); });
        var alvo = t.getAttribute('data-mostra');
        if (alvo) {
          var grupo = t.getAttribute('data-grupo');
          document.querySelectorAll('[data-painel="' + grupo + '"]').forEach(function (p) { p.classList.toggle('oculto', p.id !== alvo); });
        }
      }
      var p = e.target.closest('[aria-pressed]');
      if (p) {
        var g = p.getAttribute('data-unico');
        if (g) document.querySelectorAll('[data-unico="' + g + '"]').forEach(function (b) { b.setAttribute('aria-pressed', b === p ? 'true' : 'false'); });
        else p.setAttribute('aria-pressed', p.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      }
      var c = e.target.closest('[role="switch"],[role="checkbox"]');
      if (c) c.setAttribute('aria-checked', c.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
      var est = e.target.closest('.estrelas button');
      if (est) {
        var bs = Array.prototype.slice.call(est.parentElement.children), n = bs.indexOf(est);
        bs.forEach(function (b, i) { b.classList.toggle('on', i <= n); });
        var leg = est.parentElement.getAttribute('data-legenda');
        if (leg) document.getElementById(leg).textContent = ['Muito ruim', 'Ruim', 'Regular', 'Bom', 'Excelente'][n];
      }
      var tr = e.target.closest('[data-troca]');
      if (tr) {
        tr.getAttribute('data-troca').split(',').forEach(function (id) { var el = document.getElementById(id.trim()); if (el) el.classList.toggle('oculto'); });
      }
    });
  }

  function qr() {
    document.querySelectorAll('.qr[data-semente]').forEach(function (q) {
      var s = +q.getAttribute('data-semente') || 7, h = '';
      for (var y = 0; y < 21; y++) for (var x = 0; x < 21; x++) {
        var canto = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
        var b;
        if (canto) { var cx = x > 13 ? x - 14 : x, cy = y > 13 ? y - 14 : y; b = cx === 0 || cx === 6 || cy === 0 || cy === 6 || (cx > 1 && cx < 5 && cy > 1 && cy < 5); }
        else { s = (s * 9301 + 49297) % 233280; b = s / 233280 > 0.52; }
        h += '<i' + (b ? ' class="b"' : '') + '></i>';
      }
      q.innerHTML = h;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (document.documentElement.getAttribute('data-theme') === 'dark') document.querySelectorAll('img[src$="staffy-logo-azul.svg"]').forEach(function (im) { im.src = im.src.replace('azul', 'branco'); });
    statusBar(); barra(); qr(); aplicarIcones(); interacoes(); });
})();
