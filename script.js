(function () {
    var NS = 'http://www.w3.org/2000/svg';

    function el(name, attrs) {
        var e = document.createElementNS(NS, name);
        for (var k in attrs) e.setAttribute(k, attrs[k]);
        return e;
    }

    var tiers = [
        { yt: 38,  yb: 122, hw: 80,  y0: 108, sag: 10 },
        { yt: 76,  yb: 186, hw: 95,  y0: 170, sag: 12 },
        { yt: 118, yb: 250, hw: 115, y0: 234, sag: 14 }
    ];
    var colors = ['#ef4444', '#fde047', '#60a5fa', '#f472b6', '#fb923c', '#ffffff'];
    var garland = document.getElementById('garland');
    var bulbs = document.getElementById('bulbs');
    var count = 0;

    tiers.forEach(function (t) {
        var points = [];
        var n = 9;

        for (var k = 0; k <= n; k++) {
            var f = k / n;
            var y = t.y0 - 8 + t.sag * Math.sin(Math.PI * f);
            var halfWidth = t.hw * (y - t.yt) / (t.yb - t.yt) * 0.9;
            var x = 150 + (f * 2 - 1) * halfWidth;
            points.push([x, y]);
        }

        garland.appendChild(el('polyline', {
            points: points.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '),
            fill: 'none',
            stroke: '#facc15',
            'stroke-width': '1.6',
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            opacity: '.85'
        }));

        points.forEach(function (p) {
            var color = colors[count % colors.length];
            var delay = ((count * 0.37) % 1.6).toFixed(2) + 's';

            var halo = el('circle', { cx: p[0], cy: p[1] + 4, r: 7, fill: color, opacity: 0.25, class: 'bulb' });
            var dot  = el('circle', { cx: p[0], cy: p[1] + 4, r: 3.4, fill: color, class: 'bulb' });
            halo.style.animationDelay = delay;
            dot.style.animationDelay = delay;

            bulbs.appendChild(halo);
            bulbs.appendChild(dot);
            count++;
        });
    });

    var snow = document.getElementById('snow');
    var symbols = ['❄', '❅', '❆', '•'];

    for (var s = 0; s < 38; s++) {
        var flake = document.createElement('span');
        flake.className = 'flake';
        flake.textContent = symbols[s % symbols.length];
        flake.style.left = (Math.random() * 100) + 'vw';
        flake.style.fontSize = (8 + Math.random() * 14) + 'px';
        flake.style.animationDuration = (7 + Math.random() * 9) + 's';
        flake.style.animationDelay = (-Math.random() * 14) + 's';
        snow.appendChild(flake);
    }

    var fireworks = document.getElementById('fireworks');
    var sparkColors = ['#facc15', '#f472b6', '#60a5fa', '#a78bfa', '#fb923c', '#4ade80'];
    var spots = [[15, 22], [82, 18], [50, 10], [10, 62], [90, 58], [30, 40], [70, 38]];

    spots.forEach(function (spot, n) {
        var burst = document.createElement('div');
        burst.className = 'burst';
        burst.style.left = spot[0] + '%';
        burst.style.top = spot[1] + '%';

        for (var k = 0; k < 16; k++) {
            var angle = k / 16 * Math.PI * 2;
            var radius = 60 + Math.random() * 30;
            var spark = document.createElement('i');
            spark.className = 'spark';
            spark.style.setProperty('--x', Math.cos(angle) * radius + 'px');
            spark.style.setProperty('--y', Math.sin(angle) * radius + 'px');
            spark.style.setProperty('--c', sparkColors[n % sparkColors.length]);
            spark.style.animationDelay = (n * 0.45) + 's';
            burst.appendChild(spark);
        }
        fireworks.appendChild(burst);
    });
})();
