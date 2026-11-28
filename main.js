(function () {
  'use strict';

  // Outline of the cave opening, traced on the 1920px photo.
  var OPENING = [[498,314],[502,301],[519,293],[539,285],[564,277],[597,268],[630,263],[690,258],[756,254],[797,246],[817,227],[838,219],[859,213],[888,229],[920,246],[954,266],[987,283],[1020,299],[1053,310],[1086,328],[1135,335],[1168,345],[1201,369],[1226,390],[1255,396],[1284,402],[1307,422],[1340,445],[1372,462],[1424,480],[1461,513],[1490,554],[1523,587],[1548,616],[1572,645],[1585,678],[1590,728],[1595,780],[1595,815],[1592,857],[1588,877],[1572,886],[1547,915],[1530,939],[1522,952],[1481,948],[1415,946],[1332,948],[1250,964],[1212,982],[1155,992],[1097,996],[1031,1000],[973,993],[907,985],[842,976],[784,968],[718,964],[660,952],[596,940],[582,877],[560,853],[520,846],[470,844],[425,852],[400,866],[360,858],[336,845],[332,809],[337,768],[341,726],[345,681],[357,673],[386,656],[411,611],[418,575],[420,550],[430,525],[453,499],[469,470],[483,438],[491,396],[496,355]];

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = reject;
      img.src = src;
    });
  }

  // Draw the cave photo and cut the opening out of it.
  function buildCave() {
    return loadImage('assets/img/cave.jpg').then(function (img) {
      var W = img.naturalWidth, H = img.naturalHeight, k = W / 1920;
      var canvas = document.querySelector('.hero__cave');
      canvas.width = W;
      canvas.height = H;
      var ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      // Hole shape, pulled about 3px into the opening so no sky fringe survives.
      var hole = document.createElement('canvas');
      hole.width = W;
      hole.height = H;
      var hc = hole.getContext('2d');
      hc.beginPath();
      OPENING.forEach(function (p) { hc.lineTo(p[0] * k, p[1] * k); });
      hc.closePath();
      hc.fill();
      hc.globalCompositeOperation = 'destination-out';
      hc.lineWidth = 6 * k;
      hc.lineJoin = 'round';
      hc.stroke();

      ctx.globalCompositeOperation = 'destination-out';
      ctx.filter = 'blur(1.2px)';
      ctx.drawImage(hole, 0, 0);
    });
  }

  // Split the headline into masked letters so each can rise on its own.
  var h1 = document.querySelector('.hero__title h1');
  h1.innerHTML = h1.textContent.split('').map(function (c) {
    return '<span class="mask"><span class="ch">' + c + '</span></span>';
  }).join('');

  var tl = gsap.timeline({ defaults: { ease: 'expo.out' }, paused: true });

  // Start: landscape zoomed and shifted so the three peaks sit inside the opening.
  tl.set('.hero__sky', { scale: 1.45, x: '-24vw', y: '20vh', filter: 'brightness(.8)' })
    .set('.hero__cave', { scale: 1, opacity: 1 })
    .set('.hero__intro .mask > span', { yPercent: 110 })
    .set('.hero__title .ch', { yPercent: 105 })
    .set(['.nav', '.hero__side'], { opacity: 0, y: 14 })

    // 1. A beat inside the cave.
    .to('.hero__sky', { filter: 'brightness(.95)', duration: 1.6, ease: 'power2.out' }, 0)
    .to('.hero__intro .mask > span', { yPercent: 0, duration: 1.2 }, 0.4)

    // 2. Walk out: the cave rushes past the camera while the landscape settles the other way.
    .to('.hero__intro .mask > span', { yPercent: -110, duration: 0.8, ease: 'expo.in' }, 1.9)
    .to('.hero__cave', { scale: 6, duration: 2.6, ease: 'expo.inOut' }, 2.2)
    .to('.hero__sky', { scale: 1.04, x: 0, y: 0, filter: 'brightness(1)', duration: 2.6, ease: 'expo.inOut' }, 2.2)
    .to('.hero__cave', { opacity: 0, duration: 0.5, ease: 'none' }, 4.0)

    // 3. The title rises letter by letter, then the interface arrives.
    .to('.hero__title .ch', { yPercent: 0, duration: 1.3, stagger: 0.045 }, 3.8)
    .to('.nav', { opacity: 1, y: 0, duration: 1 }, 4.5)
    .to('.hero__side', { opacity: 1, y: 0, duration: 1 }, 4.7)

    // 4. Hold: a slow drift so the still frame never looks frozen.
    .to('.hero__sky', { scale: 1.08, duration: 12, ease: 'none' }, 4.8);

  tl.progress(0);

  // Show the cut out cave on its own in the Layers section.
  function showCaveLayer() {
    var src = document.querySelector('.hero__cave');
    var fig = document.querySelector('.layer__cave');
    fig.width = src.width;
    fig.height = src.height;
    fig.getContext('2d').drawImage(src, 0, 0);
  }

  Promise.all([buildCave(), document.querySelector('.hero__sky img').decode(), document.fonts.ready])
    .then(function () {
      showCaveLayer();
      reduceMotion ? tl.progress(1) : tl.play();
    })
    .catch(function () { tl.progress(1); });

  // Motion chart: the same start times and durations as the timeline above, in seconds.
  // The drift runs for 12s; the chart stops at 7s.
  var CHART = [
    ['Intro line', [[0.4, 1.2], [1.9, 0.8]]],
    ['Landscape', [[0, 1.6, 'soft'], [2.2, 2.6]]],
    ['Cave', [[2.2, 2.6]]],
    ['Title letters', [[3.8, 1.66]]],
    ['Interface', [[4.5, 1.2]]],
    ['Drift', [[4.8, 2.2, 'soft']]]
  ];

  var rows = document.querySelector('.chart__rows');
  CHART.forEach(function (row) {
    var el = document.createElement('div');
    el.className = 'chart__row';
    var track = document.createElement('div');
    track.className = 'chart__track';
    row[1].forEach(function (b) {
      var bar = document.createElement('span');
      bar.className = 'chart__bar' + (b[2] ? ' chart__bar--soft' : '');
      bar.style.setProperty('--start', b[0]);
      bar.style.setProperty('--dur', b[1]);
      track.appendChild(bar);
    });
    var label = document.createElement('span');
    label.textContent = row[0];
    el.appendChild(label);
    el.appendChild(track);
    rows.appendChild(el);
  });

  document.querySelector('.hero__replay').addEventListener('click', function () {
    window.scrollTo(0, 0);
    tl.restart();
  });

  // Reveal sections as they scroll into view.
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
})();
