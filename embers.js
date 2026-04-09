/* =====================================================
   Terra di Nord Sanniti — Ember Particle Effect
   Forge-fire floating embers rising from the bottom
   ===================================================== */

(function () {
  'use strict';

  var EMBER_COUNT   = 18;
  var EMBER_COLOURS = [
    '#ff7c1a', // ember
    '#ff4500', // fire
    '#ffaa44', // amber
    '#ff6b00', // forge
    '#ffd080', // gold
    '#ff5500', // deep fire
  ];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createContainer() {
    var c = document.createElement('div');
    c.className = 'ember-container';
    document.body.appendChild(c);
    return c;
  }

  function spawnEmber(container) {
    var el = document.createElement('div');
    el.className = 'ember';

    var size   = rand(2, 6);
    var left   = rand(0, 100);
    var delay  = rand(0, 8);
    var dur    = rand(2.5, 6);
    var colour = EMBER_COLOURS[Math.floor(Math.random() * EMBER_COLOURS.length)];

    el.style.cssText = [
      'left:'             + left   + '%;',
      'width:'            + size   + 'px;',
      'height:'           + size   + 'px;',
      'background:'       + colour + ';',
      'box-shadow: 0 0 ' + (size * 2) + 'px ' + colour + ';',
      'animation-delay:'    + delay + 's;',
      'animation-duration:' + dur   + 's;',
      'border-radius: 50%;',
      'opacity: 0;',
    ].join('');

    container.appendChild(el);

    /* Remove and respawn after animation completes to keep particle pool fresh */
    var totalMs = (delay + dur) * 1000 + 500;
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      spawnEmber(container);
    }, totalMs);
  }

  function init() {
    var container = createContainer();
    for (var i = 0; i < EMBER_COUNT; i++) {
      /* Stagger initial spawn across the full duration window */
      (function (index) {
        setTimeout(function () {
          spawnEmber(container);
        }, index * 400);
      })(i);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
