// A slim bar with a link back to the Experiments page, added to every page
// copied into public/experiments/ (each loads this file before </head>).
// The bar sits above the page, which gets the same amount of top padding, so
// pages that fill the window or lay out <body> as a grid keep their layout.
(() => {
  const H = 34;
  const body = document.body;
  const css = getComputedStyle(body);
  const opaque = (c) => c && c !== 'transparent' && !/rgba\(.*, 0\)$/.test(c);
  const bg = [css.backgroundColor, getComputedStyle(document.documentElement).backgroundColor].find(opaque);

  // Light text on a dark bar, dark text on a light one.
  const rgb = (bg || 'rgb(255,255,255)').match(/[\d.]+/g).map(Number);
  const dark = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] < 140;
  const ink = dark ? '#f4f5f7' : '#16181d';

  // all:unset so the page's own nav and link styles don't apply.
  const bar = document.createElement('nav');
  bar.setAttribute('aria-label', 'Site');
  bar.style.cssText = `all:unset;position:absolute;top:0;left:0;right:0;height:${H}px;` +
    `z-index:2147483647;display:flex;align-items:center;padding:0 max(16px,4vw);` +
    `box-sizing:border-box;background:${bg || '#ffffff'}`;

  const a = document.createElement('a');
  a.href = '/experiments/';
  a.textContent = '← Experiments';
  a.style.cssText = `all:unset;cursor:pointer;color:${ink};opacity:.8;` +
    `font:500 13px/1 Inter,system-ui,-apple-system,sans-serif`;
  a.onmouseenter = a.onfocus = () => (a.style.opacity = '1');
  a.onmouseleave = a.onblur = () => (a.style.opacity = '.8');
  bar.append(a);

  body.style.boxSizing = 'border-box';
  body.style.paddingTop = `${parseFloat(css.paddingTop) + H}px`;
  body.prepend(bar);
})();
