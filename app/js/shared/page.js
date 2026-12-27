/* The page around the picture. It is the same for every topic, so no topic has its own copy. */
const ICONS = {
  home: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 9.500 10 3.500l7 6M5 8.500V16.500h10V8.500M8.500 16.500v-4h3v4"/></svg>',
  again: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.500M6 2.500V6h3.500"/></svg>',
  whole: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 6.5V2h4.500M11.500 2H16v4.500M16 11.500V16h-4.500M6.500 16H2v-4.500M6.500 9h5"/></svg>',
};

document.body.insertAdjacentHTML('afterbegin', `
<header>
<a id="home" href="index.html" aria-label="Home: all booklets" title="All booklets (H)">${ICONS.home}</a>
<label><span>Part</span><select id="part" aria-label="Part"></select></label>
<label><span>Depth</span><div id="depth" role="group" aria-label="Depth"></div></label>
<button id="look" aria-label="Change the look"></button>
</header>
<main id="stage">
<canvas id="cv" role="img" aria-label="Animated picture of the current step. The note describes it."></canvas>
<nav id="time" aria-label="Timeline"><button id="whole">${ICONS.whole}<span>See the whole</span></button><div id="rows"><div id="way"><i id="track"></i><i id="done"></i></div></div></nav>
<section id="note" aria-live="polite">
<p id="path"></p>
<h1 id="title"></h1>
<p id="goal"></p>
<dl id="io"></dl>
<p id="say"></p>
<div id="formula"></div>
<div id="qs"></div>
<div class="go"><button id="more">Open</button><button id="less">Close</button></div>
</section>
</main>
<footer><button id="back" class="b">Back</button><span id="count"></span><button id="slow" class="b" title="Speed (S)"></button><button id="again" class="b" aria-label="Play this step again" title="Play this step again (R)">${ICONS.again}</button><button id="auto" class="b" aria-pressed="false">Play all</button><button id="next" class="b">Next</button></footer>
`);
