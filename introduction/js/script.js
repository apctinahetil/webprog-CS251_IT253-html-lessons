const { createApp, reactive, ref, computed, watch, onMounted, onUnmounted, nextTick } = Vue;

const B = "https://apctinahetil.github.io/webprog-CS251_IT253-html-lessons/image/";
const cats = ["Gelo","Lily","Mamoy","Jiji","Bingbing","Maomao","Mimi","Chichi","Kyatkyat","Twinkle"];

const SECS = [
  { id:"about", t:"About Me", i:"💻" },
  { id:"education", t:"Education & Hobbies", i:"🎓" },
  { id:"projects", t:"Projects", i:"💼" },
  { id:"cats", t:"My Cats", i:"🐈" },
  { id:"gallery", t:"Photos", i:"🖼️" },
  { id:"guestbook", t:"Guestbook", i:"📒" },
  { id:"credits", t:"Credits", i:"✨", subtle: true }
];
const ALIAS = { course: "education", hobbies: "education", goals: "education", play: "cats" };

const PROJ = [
  {
    t:"KLIMAWEAR",
    imgs:["klimawear1","klimawear2"],
    tags:["E-commerce","UI/UX","Prototype"],
    d:"A smart adaptive clothing brand concept with an e-commerce site and an interactive mobile app demo. The clothes both cool and warm, made for unpredictable weather. The design takes cues from smart health watches, turning sensor data into simple, glanceable status."
  },
  {
    t:"JPCS Minecraft Pins",
    imgs:["mc","mc2","mc3","mc4","mc5","mc6","mc7","mc8","mc9"],
    tags:["Digital art","Minecraft","JPCS"],
    d:"Minecraft-themed pin designs for the JPCS computer club: three concept pins and a club mascot in diamond armor, designed to be made into physical pins."
  },
  {
    t:"SOCIT FEST Fiesta Art for Officers ID Design",
    imgs:["fiesta","f1","f2","f3","f4"],
    tags:["Digital art","ID Design","SOCIT FEST"],
    d:"Fiesta-themed character and officer ID card artwork for SOCIT FEST, featuring custom festive illustrations and coordinated officer badge designs."
  }
];

const ICONS = [
  { e:"💻", l:"About Me", g:"about" },
  { e:"💼", l:"Projects", g:"projects" },
  { e:"🐈", l:"My Cats", g:"cats" },
  { e:"🖼️", l:"Photos", g:"gallery" },
  { e:"🎮", l:"Cat Runner", g:"cats" },
  { e:"🎨", l:"MS Paint", open:"paint" },
  { e:"🎵", l:"Media Player", open:"wmp" },
  { e:"📸", l:"Photo Booth", open:"booth" },
  { e:"🌐", l:"My GitHub", url:"https://github.com/apctinahetil" },
  { e:"🗑️", l:"Recycle Bin", bin:true }
];

const TRACKS = [
  {title:"anything", artist:"Adrianne Lenker", yt:"QuNFG3Zt4-Q", url:"https://www.youtube.com/watch?v=QuNFG3Zt4-Q"},
  {title:"Sadness As A Gift", artist:"Adrianne Lenker", yt:"PzS2zeI5rq4", url:"https://www.youtube.com/watch?v=PzS2zeI5rq4"},
  {title:"not a lot, just forever", artist:"Adrianne Lenker", yt:"_kM3-mwcrP0", url:"https://www.youtube.com/watch?v=_kM3-mwcrP0"}
];

const BOOTH_THEMES = [
  { id:"cream",    name:"Cream",     bg:"#f4efe6", mat:"#ffffff", txt:"#3a3a3a", deco:"",        swatch:"#f4efe6" },
  { id:"y2kpink",  name:"Y2K Pink",  bg:"#ffd6ea", mat:"#fff7fb", txt:"#8f1d58", deco:"★ ♥ ★",   swatch:"#ff9ecf" },
  { id:"skyblue",  name:"Sky Y2K",   bg:"#d6ecff", mat:"#ffffff", txt:"#0b3d7a", deco:"✦ ☁ ✦",   swatch:"#8cc8ff" },
  { id:"mint",     name:"Mint Soda", bg:"#d8f7e4", mat:"#ffffff", txt:"#155c3b", deco:"✿ ✧ ✿",   swatch:"#8de3b5" },
  { id:"lavender", name:"Lilac",     bg:"#eadcff", mat:"#fcf9ff", txt:"#4a257a", deco:"✧ ★ ✧",   swatch:"#c7a6ff" },
  { id:"noir",     name:"35mm Film", bg:"#1b1b22", mat:"#ffffff", txt:"#f5e6b3", deco:"film",    swatch:"#262630" },
  { id:"checker",  name:"Checker",   bg:"#ffe8f3", mat:"#ffffff", txt:"#73184c", deco:"checker", swatch:"repeating-conic-gradient(#ff9ecf 0% 25%, #fff 0% 50%) 0 0/8px 8px" }
];

const BOOTH_FILTERS = [
  { id:"color", name:"Color",   css:"none" },
  { id:"bw",    name:"B&W",     css:"grayscale(1) contrast(1.1)" },
  { id:"dream", name:"Y2K Soft",css:"saturate(1.2) contrast(1.04) brightness(1.04)" },
  { id:"retro", name:"Sepia",   css:"sepia(.65) contrast(1.05)" }
];

document.addEventListener("error", e => {
  if (e.target.tagName === "IMG" && !e.target.dataset.fb) e.target.style.visibility = "hidden";
}, true);

/* ---------- Shared Reactive Store ---------- */
function loadNotes() {
  try { return JSON.parse(localStorage.getItem("gbook") || "[]"); } catch (e) { return []; }
}

const store = reactive({
  cur: "about",
  n: 0,
  status: "Done",
  smOpen: false,
  strip: "",
  latestBoothStrip: "",
  notes: loadNotes(),
  lb: { on: false, src: "", alt: "" },
  time: "",
  date: ""
});

function saveNotesToStorage() {
  try { localStorage.setItem("gbook", JSON.stringify(store.notes)); return; } catch (er) {}
  store.notes.forEach((x, i) => { if (i > 2) delete x.p; });
  try { localStorage.setItem("gbook", JSON.stringify(store.notes)); } catch (er) {}
}

function lbOpen(src, alt, e) {
  const im = e && e.currentTarget && e.currentTarget.querySelector("img");
  if (im && (!im.complete || !im.naturalWidth)) return;
  store.lb.src = (im && (im.currentSrc || im.src)) || src;
  store.lb.alt = alt; store.lb.on = true;
}

function fallbackImg(e, candidates) {
  const im = e && e.target;
  if (!im) return;
  const idx = +(im.dataset.fbIdx || 0) + 1;
  if (idx < candidates.length) {
    im.dataset.fbIdx = String(idx);
    im.src = candidates[idx];
  } else {
    im.style.visibility = "hidden";
  }
}

function projCandidates(name) {
  return /\.\w+$/.test(name)
    ? [B + encodeURI(name)]
    : [B + encodeURI(name), B + encodeURI(name + ".png"), B + encodeURI(name + ".jpg"), B + encodeURI(name + ".webp")];
}

function spawnCursorStar(x, y, burst) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const glyphs = ["✦", "★", "✧", "⋆"];
  const cols = ["#fff59d", "#ff9ecf", "#9fd6ff", "#ffffff"];
  const n = burst ? 4 : 1;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = "cstar";
    s.textContent = glyphs[(Math.random() * glyphs.length) | 0];
    const sz = burst ? (11 + Math.random() * 6) : (9 + Math.random() * 5);
    const col = cols[(Math.random() * cols.length) | 0];
    s.style.cssText = `left:${x}px;top:${y}px;font-size:${sz}px;color:${col}`;
    document.body.append(s);
    const dx = (Math.random() - 0.5) * (burst ? 44 : 18);
    const dy = burst ? (-14 + Math.random() * 34) : (10 + Math.random() * 16);
    const rot = (Math.random() - 0.5) * 90;
    s.animate([
      { transform: "translate(-50%,-50%) scale(1) rotate(0deg)", opacity: 0.95 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.25) rotate(${rot}deg)`, opacity: 0 }
    ], { duration: burst ? 620 : 540, easing: "ease-out" }).onfinish = () => s.remove();
  }
}

function spark(x, y, ch) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  for (let i = 0; i < 5; i++) {
    const s = document.createElement("span");
    s.className = "spk"; s.textContent = ch || "🐾";
    s.style.cssText = `left:${x}px;top:${y}px`;
    document.body.append(s);
    const a = Math.random() * 6.28, d = 20 + Math.random() * 30;
    s.animate([
      {transform:"translate(-50%,-50%) scale(1)",opacity:1},
      {transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d - 12}px) scale(.35)`,opacity:0}
    ], {duration:580,easing:"ease-out"}).onfinish = () => s.remove();
  }
}

/* ---------- Cat Runner ---------- */
function runCatGame(c, scoreRef, bestRef) {
  const x = c.getContext("2d"), G = 142;
  let best = 0;
  try { best = +localStorage.getItem("catbest") || 0; } catch (e) {}
  bestRef.value = best;
  let st, run = false, raf, last = performance.now();
  const reset = () => st = {y:G, v:0, o:[], sp:5, s:0, t:0, next:60, dead:false};
  reset();

  const jump = () => {
    if (!run) { run = true; reset(); return; }
    if (st.dead) { reset(); return; }
    if (st.y >= G) st.v = -12;
  };
  c.onclick = () => { c.focus(); jump(); };
  const kd = e => {
    if (e.target && e.target.closest && e.target.closest("input,textarea,select")) return;
    const focused = document.activeElement === c;
    const onCats = store.cur === "cats" && !e.target.closest("button,a");
    if ((e.code === "Space" && (focused || onCats)) || (e.key === "ArrowUp" && focused)) {
      e.preventDefault();
      jump();
    }
  };
  addEventListener("keydown", kd);

  const cactus = o => {
    x.fillStyle = "#5f8f6a";
    x.fillRect(o.x, G + 30 - o.h, 12, o.h);
    x.fillRect(o.x - 8, G + 30 - o.h * .65, 8, 6);
    x.fillRect(o.x - 8, G + 30 - o.h * .65 - 12, 6, 14);
    x.fillRect(o.x + 12, G + 30 - o.h * .45, 8, 6);
    x.fillRect(o.x + 14, G + 30 - o.h * .45 - 12, 6, 14);
  };

  const cat = () => {
    const y = st.y, l = Math.floor(st.t / 6) % 2, air = y < G;
    x.save(); x.translate(60, y); x.fillStyle = "#ffc94d"; x.strokeStyle = "#121212"; x.lineWidth = 2.5;
    x.beginPath(); x.moveTo(-6, -10);
    x.quadraticCurveTo(-30, -26 - (air ? 6 : Math.sin(st.t / 5) * 5), -22, -4);
    x.strokeStyle = "#ffc94d"; x.stroke(); x.strokeStyle = "#121212";
    x.fillRect(-4, -10, 40, 22); x.strokeRect(-4, -10, 40, 22);
    x.fillRect(26, -26, 26, 22); x.strokeRect(26, -26, 26, 22);
    x.beginPath(); x.moveTo(28, -26); x.lineTo(31, -38); x.lineTo(38, -26);
    x.moveTo(44, -26); x.lineTo(49, -38); x.lineTo(52, -26); x.fill(); x.stroke();
    x.fillStyle = "#121212"; x.fillRect(38, -19, 4, 5); x.fillRect(46, -19, 4, 5);
    x.fillStyle = "#ff9fba"; x.fillRect(43, -12, 4, 3); x.fillStyle = "#ffc94d";
    const a = air ? 0 : l * 6, b = air ? 0 : (1 - l) * 6;
    x.fillRect(a, 12, 8, 18 - a / 2); x.strokeRect(a, 12, 8, 18 - a / 2);
    x.fillRect(24 + b, 12, 8, 18 - b / 2); x.strokeRect(24 + b, 12, 8, 18 - b / 2);
    x.restore();
  };

  const loop = now => {
    const dt = Math.min(2.5, (now - last) / 16.6667);
    last = now;
    const sg = x.createLinearGradient(0, 0, 0, 200);
    sg.addColorStop(0, "#aebfb8"); sg.addColorStop(1, "#efe7d9");
    x.fillStyle = sg; x.fillRect(0, 0, 600, 200);
    x.fillStyle = "#8a9a68"; x.fillRect(0, G + 30, 600, 40);
    x.fillStyle = "#fff"; x.fillRect(0, G + 30, 600, 3);
    for (let i = 0; i < 8; i++) x.fillRect(((i * 113 - st.t * st.sp * .6) % 660 + 660) % 660 - 20, G + 38 + (i % 3) * 6, 14, 2);

    if (run && !st.dead) {
      st.t += dt; st.s += .12 * dt; st.sp = Math.min(10.5, 5 + st.s / 40);
      st.v += .75 * dt; st.y = Math.min(G, st.y + st.v * dt);
      if (st.y >= G) st.v = 0;
      st.next -= dt;
      if (st.next <= 0) {
        st.o.push({x:620, h:24 + Math.random() * 20});
        st.next = Math.max(38, 52 + Math.random() * 52 - st.sp * 1.5);
      }
      st.o.forEach(o => o.x -= st.sp * dt);
      st.o = st.o.filter(o => o.x > -30);
      for (const o of st.o) {
        if (o.x < 92 && o.x + 12 > 58 && st.y + 28 > G + 30 - o.h + 4) {
          st.dead = true;
          best = Math.max(best, Math.floor(st.s));
          try { localStorage.setItem("catbest", best); } catch (e) {}
          bestRef.value = best;
        }
      }
    }

    st.o.forEach(cactus);
    cat();
    scoreRef.value = Math.floor(st.s);
    x.fillStyle = "#111"; x.font = "700 16px Tahoma,sans-serif"; x.textAlign = "center";
    if (!run) x.fillText("Tap or press space to start", 300, 52);
    if (st.dead) x.fillText("Hissss! Tap or press space to try again", 300, 52);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); removeEventListener("keydown", kd); };
}

/* ---------- Reusable Components ---------- */
const WinResizers = {
  emits: ["start"],
  template: `
    <div class="rh rh-n" @pointerdown.stop="$emit('start', 'n', $event)"></div>
    <div class="rh rh-s" @pointerdown.stop="$emit('start', 's', $event)"></div>
    <div class="rh rh-w" @pointerdown.stop="$emit('start', 'w', $event)"></div>
    <div class="rh rh-e" @pointerdown.stop="$emit('start', 'e', $event)"></div>
    <div class="rh rh-nw" @pointerdown.stop="$emit('start', 'nw', $event)"></div>
    <div class="rh rh-ne" @pointerdown.stop="$emit('start', 'ne', $event)"></div>
    <div class="rh rh-sw" @pointerdown.stop="$emit('start', 'sw', $event)"></div>
    <div class="rh rh-se" @pointerdown.stop="$emit('start', 'se', $event)"></div>
  `
};

const Frame = {
  props: ["f", "title", "alt", "ratio", "pos"],
  setup(p) {
    const list = computed(() => projCandidates(p.f));
    return {
      src: computed(() => list.value[0]),
      open: lbOpen,
      onErr: e => fallbackImg(e, list.value)
    };
  },
  template: `<figure class="wf">
    <button class="wb" :style="{ aspectRatio: ratio }" :aria-label="'Open ' + alt" @click="open(src, alt, $event)">
      <img :src="src" :alt="alt" :style="{ objectPosition: pos || 'center' }" data-fb="1" @error="onErr">
    </button>
  </figure>`
};

/* ---------- MS Paint Component ---------- */
const MsPaint = {
  emits: ["resize-grip"],
  setup(props, { emit }) {
    const cvRef = ref(null);
    const stageRef = ref(null);
    const tool = ref("pen");
    const col = ref("#000000");
    const status = ref("For help, click Help Topics on the Help Menu.");
    const colors = [
      "#000000","#808080","#800000","#808000","#008000","#008080","#000080","#800080",
      "#808040","#004040","#0080ff","#004080","#4000ff","#804000",
      "#ffffff","#c0c0c0","#ff0000","#ffff00","#00ff00","#00ffff","#0000ff","#ff00ff",
      "#ffff80","#00ff80","#80ffff","#8080ff","#ff0080","#ff8040"
    ];
    const tools = [
      { id:"pen", title:"Pencil", icon:"✏️" },
      { id:"brush", title:"Brush", icon:"🖌️" },
      { id:"eraser", title:"Eraser", icon:"🧽" },
      { id:"line", title:"Line", icon:"╱" },
      { id:"rect", title:"Rectangle", icon:"▭" },
      { id:"clear", title:"Clear", icon:"🗑️" }
    ];

    let down = false, sx = 0, sy = 0, snap = null, ro = null;

    function clearCanvas() {
      const cv = cvRef.value; if (!cv) return;
      const ctx = cv.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, cv.width, cv.height);
    }

    function pickTool(t) {
      if (t.id === "clear") { clearCanvas(); status.value = "Canvas cleared."; return; }
      tool.value = t.id;
      status.value = "Tool: " + t.title;
    }

    function pt(e) {
      const cv = cvRef.value, r = cv.getBoundingClientRect();
      return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height];
    }

    function onDown(e) {
      const cv = cvRef.value, ctx = cv.getContext("2d");
      down = true;
      [sx, sy] = pt(e);
      cv.setPointerCapture(e.pointerId);
      if (tool.value === "line" || tool.value === "rect") {
        snap = ctx.getImageData(0, 0, cv.width, cv.height);
      } else {
        ctx.beginPath(); ctx.moveTo(sx, sy);
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.strokeStyle = tool.value === "eraser" ? "#ffffff" : col.value;
        ctx.lineWidth = tool.value === "eraser" ? 12 : tool.value === "brush" ? 5 : 2;
        ctx.lineTo(sx + .01, sy + .01); ctx.stroke();
      }
    }

    function onMove(e) {
      if (!down) return;
      const cv = cvRef.value, ctx = cv.getContext("2d");
      const [x, y] = pt(e);
      if (tool.value === "line" || tool.value === "rect") {
        ctx.putImageData(snap, 0, 0);
        ctx.strokeStyle = col.value; ctx.lineWidth = 2;
        if (tool.value === "line") {
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(x, y); ctx.stroke();
        } else {
          ctx.strokeRect(sx, sy, x - sx, y - sy);
        }
      } else {
        ctx.lineTo(x, y); ctx.stroke();
      }
    }

    function onUp() { down = false; snap = null; }

    function savePng() {
      const cv = cvRef.value; if (!cv) return;
      const a = document.createElement("a");
      a.download = "tina-paint-doodle.png";
      a.href = cv.toDataURL("image/png");
      a.click();
      status.value = "Saved doodle as PNG.";
    }

    function syncCanvasSize() {
      const stage = stageRef.value, cv = cvRef.value;
      if (!stage || !cv || stage.clientWidth < 20 || stage.clientHeight < 20) return;
      const nw = Math.max(120, Math.floor(stage.clientWidth - 6));
      const nh = Math.max(100, Math.floor(stage.clientHeight - 6));
      if (nw === cv.width && nh === cv.height) return;
      const prev = document.createElement("canvas");
      prev.width = cv.width; prev.height = cv.height;
      prev.getContext("2d").drawImage(cv, 0, 0);
      cv.width = nw; cv.height = nh;
      const ctx = cv.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, nw, nh);
      ctx.drawImage(prev, 0, 0);
    }

    onMounted(() => {
      clearCanvas();
      if (window.ResizeObserver && stageRef.value) {
        ro = new ResizeObserver(syncCanvasSize);
        ro.observe(stageRef.value);
      }
    });
    onUnmounted(() => ro && ro.disconnect());

    return { cvRef, stageRef, tool, col, status, colors, tools, clearCanvas, pickTool, onDown, onMove, onUp, savePng, emit };
  },
  template: `
    <div class="mb">
      <div class="m">
        <button>File</button>
        <div class="dd">
          <button @click="clearCanvas(); $event.currentTarget.blur()">New / Clear Canvas</button>
          <button @click="savePng(); $event.currentTarget.blur()">Save Drawing (.png)</button>
        </div>
      </div>
      <div class="m">
        <button>Edit</button>
        <div class="dd"><button @click="clearCanvas(); $event.currentTarget.blur()">Clear Canvas</button></div>
      </div>
      <div class="m">
        <button>Help</button>
        <div class="dd"><button @click="status = 'Pick a tool & color, then draw!'; $event.currentTarget.blur()">About Paint</button></div>
      </div>
    </div>
    <div class="paint-body">
      <div class="paint-tools bevel-in">
        <button
          class="pt"
          v-for="t in tools"
          :key="t.id"
          :class="{ on: tool === t.id }"
          :title="t.title"
          :aria-label="t.title"
          @click="pickTool(t)"
        >{{ t.icon }}</button>
      </div>
      <div class="paint-stage bevel-in" ref="stageRef">
        <canvas
          id="pcv"
          ref="cvRef"
          width="224"
          height="196"
          aria-label="Drawing canvas"
          @pointerdown="onDown"
          @pointermove="onMove"
          @pointerup="onUp"
        ></canvas>
      </div>
    </div>
    <div class="paint-pal">
      <div class="cur-col" title="Active color">
        <span class="cur-fg" :style="{ background: col }"></span>
        <span class="cur-bg"></span>
      </div>
      <div class="swatches">
        <button
          class="sw"
          v-for="c in colors"
          :key="c"
          :style="{ background: c }"
          :title="c"
          @click="col = c"
        ></button>
      </div>
    </div>
    <div class="status-bar">
      <span class="status-cell">{{ status }}</span>
      <span class="resize-grip" title="Drag to resize" @pointerdown="emit('resize-grip', $event)"></span>
    </div>
  `
};

/* ---------- Windows Media Player Component ---------- */
const MediaPlayer = {
  emits: ["close", "title-change", "expand-vid", "resize-grip"],
  setup(props, { emit, expose }) {
    const tracks = reactive([...TRACKS]);
    const cur = ref(0);
    const vol = ref(75);
    const muted = ref(false);
    const seekVal = ref(0);
    const vidOpen = ref(false);
    const lcdState = ref("Ready · Adrianne Lenker");
    const lcdTime = ref("00:00 / 00:00");
    const audioRef = ref(null);
    const fileRef = ref(null);

    let ytPlayer = null, ytReady = false, pendingPlay = false, seeking = false, timer = null;
    const currentTrack = computed(() => tracks[cur.value] || tracks[0]);

    function fmtT(s) {
      if (!isFinite(s) || s < 0) return "00:00";
      const m = Math.floor(s / 60), sec = Math.floor(s % 60);
      return String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
    }

    function playTrack(i) {
      cur.value = (i + tracks.length) % tracks.length;
      const tr = currentTrack.value;
      emit("title-change", `${tr.artist} - ${tr.title}`);
      const A = audioRef.value;
      if (tr.src) {
        if (ytPlayer && ytReady) ytPlayer.stopVideo();
        A.src = tr.src;
        A.volume = muted.value ? 0 : vol.value / 100;
        A.play().then(() => {
          lcdState.value = `Playing  ${tr.artist} - ${tr.title}`;
        }).catch(() => {
          lcdState.value = "Click ▶ to play";
        });
        return;
      }
      if (A) A.pause();
      if (ytPlayer && ytReady) {
        ytPlayer.loadVideoById(tr.yt);
        ytPlayer.setVolume(muted.value ? 0 : +vol.value);
        lcdState.value = `Loading  ${tr.artist} - ${tr.title}`;
      } else {
        pendingPlay = true;
        lcdState.value = `Connecting… ${tr.title}`;
      }
    }

    function playBtn() {
      const tr = currentTrack.value, A = audioRef.value;
      if (tr.src) { A.src ? A.play() : playTrack(cur.value); }
      else if (ytPlayer && ytReady) {
        const st = ytPlayer.getPlayerState();
        st === YT.PlayerState.PAUSED ? ytPlayer.playVideo() : playTrack(cur.value);
      } else playTrack(cur.value);
    }

    function pauseBtn() {
      const tr = currentTrack.value, A = audioRef.value;
      if (tr.src) A.pause();
      else if (ytPlayer && ytReady) ytPlayer.pauseVideo();
      lcdState.value = `Paused  ${tr.title}`;
    }

    function stopBtn() {
      const tr = currentTrack.value, A = audioRef.value;
      if (tr.src) { A.pause(); A.currentTime = 0; }
      else if (ytPlayer && ytReady) ytPlayer.stopVideo();
      seekVal.value = 0;
      lcdTime.value = "00:00 / 00:00";
      lcdState.value = `Stopped  ${tr.title}`;
    }

    function toggleMute() {
      muted.value = !muted.value;
      const A = audioRef.value;
      if (A) A.volume = muted.value ? 0 : vol.value / 100;
      if (ytPlayer && ytReady) muted.value ? ytPlayer.mute() : ytPlayer.unMute();
    }

    function onVol(e) {
      const v = +e.target.value;
      vol.value = v;
      muted.value = v === 0;
      const A = audioRef.value;
      if (A) A.volume = v / 100;
      if (ytPlayer && ytReady) { ytPlayer.unMute(); ytPlayer.setVolume(v); }
    }

    function onSeekChange() {
      seeking = false;
      const tr = currentTrack.value, A = audioRef.value, ratio = seekVal.value / 1000;
      if (tr.src && A && A.duration) A.currentTime = ratio * A.duration;
      else if (ytPlayer && ytReady && ytPlayer.getDuration()) ytPlayer.seekTo(ratio * ytPlayer.getDuration(), true);
    }

    function toggleVid() {
      vidOpen.value = !vidOpen.value;
      emit("expand-vid", vidOpen.value);
    }

    function onFileChange(e) {
      const files = [...(e.target.files || [])];
      if (!files.length) return;
      const firstNew = tracks.length;
      files.forEach(f => {
        tracks.push({ title: f.name.replace(/\.[^.]+$/, ""), artist: "Local file", src: URL.createObjectURL(f) });
      });
      e.target.value = "";
      playTrack(firstNew);
    }

    function initYT() {
      const create = () => {
        if (!window.YT || !window.YT.Player) return;
        ytPlayer = new YT.Player("yt-host", {
          height: "152", width: "290",
          videoId: TRACKS[0].yt,
          playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
          events: {
            onReady() {
              ytReady = true;
              ytPlayer.setVolume(+vol.value);
              if (pendingPlay) { pendingPlay = false; playTrack(cur.value); }
            },
            onStateChange(e) {
              const tr = currentTrack.value;
              if (!tr || tr.src) return;
              if (e.data === YT.PlayerState.PLAYING) lcdState.value = `Playing  ${tr.artist} - ${tr.title}`;
              else if (e.data === YT.PlayerState.PAUSED) lcdState.value = `Paused  ${tr.title}`;
              else if (e.data === YT.PlayerState.ENDED) playTrack(cur.value + 1);
            },
            onError() {
              lcdState.value = "Embed blocked here — click ↗ or open MP3";
            }
          }
        });
      };
      if (window.YT && window.YT.Player) create();
      else {
        window.onYouTubeIframeAPIReady = create;
        if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
          const s = document.createElement("script");
          s.src = "https://www.youtube.com/iframe_api";
          document.head.appendChild(s);
        }
      }
    }

    onMounted(() => {
      emit("title-change", `${currentTrack.value.artist} - ${currentTrack.value.title}`);
      initYT();
      timer = setInterval(() => {
        if (seeking) return;
        const tr = currentTrack.value, A = audioRef.value;
        let c = 0, d = 0;
        if (tr.src && A) { c = A.currentTime || 0; d = A.duration || 0; }
        else if (ytPlayer && ytReady && typeof ytPlayer.getCurrentTime === "function") {
          c = ytPlayer.getCurrentTime() || 0; d = ytPlayer.getDuration() || 0;
        }
        if (d > 0) seekVal.value = Math.min(1000, Math.round(c / d * 1000));
        lcdTime.value = `${fmtT(c)} / ${fmtT(d)}`;
      }, 400);
    });

    onUnmounted(() => { if (timer) clearInterval(timer); });

    expose({ playTrack, cur });

    return {
      tracks, cur, vol, muted, seekVal, vidOpen, lcdState, lcdTime, currentTrack,
      audioRef, fileRef, playTrack, playBtn, pauseBtn, stopBtn, toggleMute, onVol,
      onSeekInput: () => { seeking = true; }, onSeekChange, toggleVid, onFileChange, emit
    };
  },
  template: `
    <div class="wmp-body">
      <div class="mb">
        <div class="m">
          <button>File</button>
          <div class="dd">
            <button @click="fileRef.click(); $event.currentTarget.blur()">Open Audio File…</button>
            <button @click="emit('close')">Close</button>
          </div>
        </div>
        <div class="m">
          <button>View</button>
          <div class="dd"><button @click="toggleVid(); $event.currentTarget.blur()">Toggle Video Screen</button></div>
        </div>
        <div class="m">
          <button>Play</button>
          <div class="dd">
            <button v-for="(tr, i) in tracks" :key="i" @click="playTrack(i); $event.currentTarget.blur()">
              {{ i === cur ? '▶ ' : '' }}{{ tr.artist }} – {{ tr.title }}
            </button>
          </div>
        </div>
        <div class="m">
          <button>Navigate</button>
          <div class="dd">
            <a :href="currentTrack.url || '#'" target="_blank" rel="noopener">Open track on YouTube ↗</a>
          </div>
        </div>
      </div>

      <div class="wmp-vid-wrap" :class="{ open: vidOpen }"><div id="yt-host"></div></div>

      <div class="wmp-seek-row">
        <input id="seek" type="range" min="0" max="1000" v-model.number="seekVal" aria-label="Seek" @input="onSeekInput" @change="onSeekChange">
      </div>

      <div class="wmp-ctl">
        <button class="wb-ctl" title="Play" aria-label="Play" @click="playBtn">▶</button>
        <button class="wb-ctl" title="Pause" aria-label="Pause" @click="pauseBtn">❚❚</button>
        <button class="wb-ctl" title="Stop" aria-label="Stop" @click="stopBtn">■</button>
        <span class="wmp-sep"></span>
        <button class="wb-ctl" title="Previous track" aria-label="Previous" @click="playTrack(cur - 1)">⏮</button>
        <button class="wb-ctl" title="Next track" aria-label="Next" @click="playTrack(cur + 1)">⏭</button>
        <span class="wmp-sep"></span>
        <button class="wb-ctl" title="Mute" aria-label="Mute" @click="toggleMute">{{ muted ? '🔇' : '🔊' }}</button>
        <input id="vol" type="range" min="0" max="100" :value="vol" aria-label="Volume" @input="onVol">
      </div>

      <div class="wmp-lcd-row">
        <div class="wmp-lcd">
          <span>♪</span>
          <span class="lcd-txt">{{ lcdState }}</span>
          <a v-if="currentTrack.yt" :href="currentTrack.url || '#'" target="_blank" rel="noopener" title="Open on YouTube">↗</a>
          <span class="lcd-tm">{{ lcdTime }}</span>
        </div>
        <span class="resize-grip" title="Drag to resize" @pointerdown="emit('resize-grip', $event)"></span>
      </div>

      <audio ref="audioRef" preload="metadata" @ended="playTrack(cur + 1)"></audio>
      <input type="file" ref="fileRef" accept="audio/*" multiple hidden @change="onFileChange">
    </div>
  `
};

/* ---------- Shared Photo Strip Helpers ---------- */
function capturePhotoCanvas(src, w, h, mirror, filterCss) {
  const c = document.createElement("canvas"); c.width = 260; c.height = 195;
  const x = c.getContext("2d"), r = Math.max(260 / w, 195 / h), dw = w * r, dh = h * r;
  if (filterCss && filterCss !== "none") x.filter = filterCss;
  if (mirror) { x.translate(260, 0); x.scale(-1, 1); }
  x.drawImage(src, (260 - dw) / 2, (195 - dh) / 2, dw, dh);
  return c;
}

function buildPhotoStrip(rawSources, th, filterCss, dateLabel) {
  const frames = rawSources.map(src => capturePhotoCanvas(src, src.width, src.height, false, filterCss));
  const sidePad = th.deco === "film" ? 28 : 20;
  const fw = 260, fh = 195, gap = 14, foot = 72;
  const W = fw + sidePad * 2, P = 20, H = P + 4 * fh + 3 * gap + foot;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d");

  x.fillStyle = th.bg;
  x.fillRect(0, 0, W, H);

  if (th.deco === "checker") {
    x.fillStyle = "rgba(255,158,203,0.34)";
    const sq = 14;
    for (let yy = 0; yy < H; yy += sq) {
      for (let xx = 0; xx < W; xx += sq) {
        if (((xx / sq) + (yy / sq)) % 2 === 0) x.fillRect(xx, yy, sq, sq);
      }
    }
  }

  if (th.deco === "film") {
    x.fillStyle = "#ece7dc";
    for (let yy = 12; yy < H - 10; yy += 22) {
      x.beginPath(); x.roundRect(7, yy, 11, 13, 2); x.fill();
      x.beginPath(); x.roundRect(W - 18, yy, 11, 13, 2); x.fill();
    }
  }

  frames.forEach((f, i) => {
    const y = P + i * (fh + gap);
    x.fillStyle = th.mat;
    x.fillRect(sidePad - 4, y - 4, fw + 8, fh + 8);
    x.drawImage(f, sidePad, y);
  });

  x.fillStyle = th.txt;
  x.textAlign = "center";
  if (th.deco && th.deco !== "film" && th.deco !== "checker") {
    x.font = "bold 12px 'Courier New',monospace";
    x.fillText(th.deco, W / 2, H - 52);
  }
  x.font = "bold 16px 'Courier New',monospace";
  x.fillText("TINA'S PHOTO BOOTH", W / 2, H - 32);
  x.font = "12px 'Courier New',monospace";
  x.fillText(dateLabel, W / 2, H - 14);
  return c.toDataURL("image/jpeg", 0.82);
}

function loadUploadCanvases(fileList) {
  const files = [...(fileList || [])].filter(f => f.type.startsWith("image/")).slice(0, 4);
  if (!files.length) return Promise.resolve([]);
  return Promise.all(files.map(f => new Promise(res => {
    const u = URL.createObjectURL(f), im = new Image();
    im.onload = () => {
      const c = capturePhotoCanvas(im, im.naturalWidth, im.naturalHeight, false, "none");
      URL.revokeObjectURL(u);
      res(c);
    };
    im.onerror = () => { URL.revokeObjectURL(u); res(null); };
    im.src = u;
  }))).then(list => list.filter(Boolean));
}

/* ---------- Photo Booth Photostrip Component ---------- */
const PhotoBooth = {
  props: ["winW", "isOpen"],
  data() {
    return {
      cam: false,
      busy: false,
      count: 0,
      shot: 0,
      shots: [],
      rawSources: [],
      strip: "",
      flash: false,
      err: "",
      themeId: "cream",
      filterId: "color",
      runToken: 0,
      stream: null,
      BOOTH_THEMES,
      BOOTH_FILTERS
    };
  },
  computed: {
    isWide() { return this.winW >= 360; },
    theme() { return BOOTH_THEMES.find(t => t.id === this.themeId) || BOOTH_THEMES[0]; },
    filterObj() { return BOOTH_FILTERS.find(f => f.id === this.filterId) || BOOTH_FILTERS[0]; },
    todayLabel() {
      return new Date().toLocaleDateString([], { year: "numeric", month: "short", day: "numeric" });
    },
    statusText() {
      return this.err ? "Camera error" : this.busy ? `Shot ${this.shot} of 4` : this.strip ? `Strip ready (${this.theme.name})` : this.cam ? "Camera on" : `Ready · ${this.theme.name}`;
    }
  },
  watch: {
    isOpen(val) { if (!val) this.cancel(); }
  },
  unmounted() { this.cancel(); },
  methods: {
    sleep(ms) { return new Promise(r => setTimeout(r, ms)); },
    act(e, fn) { e.currentTarget.blur(); fn(); },
    setTheme(id) {
      this.themeId = id;
      if (this.rawSources.length === 4) this.composeFromRaw();
    },
    cycleFilter() {
      const idx = BOOTH_FILTERS.findIndex(f => f.id === this.filterId);
      this.filterId = BOOTH_FILTERS[(idx + 1) % BOOTH_FILTERS.length].id;
      if (this.rawSources.length === 4) this.composeFromRaw();
    },
    setFilter(id) {
      this.filterId = id;
      if (this.rawSources.length === 4) this.composeFromRaw();
    },
    async startCam() {
      this.err = "";
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        this.err = "Camera unsupported here. Upload photos instead.";
        return false;
      }
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
          audio: false
        });
        this.cam = true;
        await this.$nextTick();
        if (this.$refs.vid) {
          this.$refs.vid.srcObject = this.stream;
          await this.$refs.vid.play().catch(() => {});
        }
        return true;
      } catch (e) {
        this.err = "Allow camera access, or upload photos instead.";
        return false;
      }
    },
    closeCam() {
      if (this.stream) this.stream.getTracks().forEach(t => t.stop());
      this.stream = null;
      this.cam = false;
    },
    cancel() {
      this.runToken++;
      this.busy = false;
      this.shot = 0;
      this.count = 0;
      this.shots = [];
      this.closeCam();
    },
    clearStrip() {
      if (this.strip && store.strip === this.strip) store.strip = "";
      if (this.strip && store.latestBoothStrip === this.strip) store.latestBoothStrip = "";
      this.strip = "";
      this.shots = [];
      this.rawSources = [];
      this.err = "";
      store.status = "Photo strip removed.";
    },
    async run() {
      if (this.busy) return;
      const token = ++this.runToken;
      this.strip = ""; this.shots = []; this.rawSources = []; this.err = "";
      this.busy = true;
      if (!this.cam && !(await this.startCam())) {
        this.busy = false;
        return;
      }
      if (token !== this.runToken) return;
      const rawList = [];
      for (let i = 0; i < 4 && token === this.runToken; i++) {
        this.shot = i + 1;
        for (let c = 3; c > 0 && token === this.runToken; c--) {
          this.count = c;
          await this.sleep(750);
        }
        this.count = 0;
        if (token !== this.runToken) break;
        const v = this.$refs.vid;
        if (!v || !v.videoWidth) break;
        const rawCv = capturePhotoCanvas(v, v.videoWidth, v.videoHeight, true, "none");
        const previewCv = capturePhotoCanvas(rawCv, rawCv.width, rawCv.height, false, this.filterObj.css);
        rawList.push(rawCv);
        this.shots.push(previewCv.toDataURL("image/jpeg", 0.6));
        this.flash = true;
        setTimeout(() => (this.flash = false), 220);
        await this.sleep(450);
      }
      if (token !== this.runToken) return;
      this.busy = false; this.shot = 0; this.closeCam();
      if (rawList.length === 4) {
        this.rawSources = rawList;
        this.composeFromRaw();
      } else {
        this.shots = [];
      }
    },
    composeFromRaw() {
      if (this.rawSources.length !== 4) return;
      const wasAttached = this.strip && store.strip === this.strip;
      this.strip = buildPhotoStrip(this.rawSources, this.theme, this.filterObj.css, this.todayLabel);
      this.shots = [];
      store.latestBoothStrip = this.strip;
      if (wasAttached) store.strip = this.strip;
    },
    pickFiles(e) {
      const files = e.target.files;
      loadUploadCanvases(files).then(list => {
        e.target.value = "";
        if (!list.length) { this.err = "Those files couldn't be opened."; return; }
        this.strip = ""; this.err = "";
        const f4 = [];
        for (let i = 0; i < 4; i++) f4.push(list[i % list.length]);
        this.rawSources = f4;
        this.composeFromRaw();
      });
    },
    useIt() {
      if (!this.strip) return;
      store.strip = this.strip;
      this.$root.go("guestbook");
      this.$root.focusWin("port");
      store.status = "Photo strip attached — sign the guestbook!";
    },
    zoomStrip() {
      if (this.strip) lbOpen(this.strip, "Your Photo Booth strip");
    }
  },
  template: `
    <div id="booth-app">
      <div class="mb">
        <div class="m">
          <button>File</button>
          <div class="dd">
            <button @click="act($event, run)">Take new strip</button>
            <button :disabled="!strip" @click="act($event, useIt)">Leave strip in guestbook</button>
            <button :disabled="!strip" @click="act($event, clearStrip)">Remove current strip</button>
            <hr>
            <button @click="$root.minWin('booth')">Close</button>
          </div>
        </div>
        <div class="m">
          <button>Design</button>
          <div class="dd">
            <button v-for="t in BOOTH_THEMES" :key="t.id" @click="act($event, () => setTheme(t.id))">
              <span>{{ t.name }}</span><span>{{ themeId === t.id ? '✓' : '' }}</span>
            </button>
            <hr>
            <button v-for="f in BOOTH_FILTERS" :key="f.id" @click="act($event, () => setFilter(f.id))">
              <span>Filter: {{ f.name }}</span><span>{{ filterId === f.id ? '✓' : '' }}</span>
            </button>
          </div>
        </div>
      </div>

      <div class="bt-body" :class="{ wide: isWide }">
        <div class="bt-cam-col">
          <div class="booth-screen">
            <video v-show="cam" ref="vid" playsinline muted :style="{ filter: filterObj.css }"></video>
            <div v-if="!cam" class="booth-empty">📷<br>{{ strip ? 'Strip ready!' : 'Guestbook Booth' }}</div>
            <div v-if="count" class="booth-count">{{ count }}</div>
            <div v-if="busy && !count" class="booth-shot">Shot {{ shot }} / 4</div>
            <div v-if="flash" class="booth-flash"></div>
          </div>

          <div class="bt-actions">
            <button type="button" class="btn98 bt-btn" v-if="!busy" @click="run">📸 {{ strip ? 'Retake' : 'Take 4' }}</button>
            <button type="button" class="btn98 bt-btn" v-if="busy" @click="cancel">Cancel</button>
            <label class="btn98 bt-btn" v-if="!busy" style="cursor:pointer">📁 Upload<input type="file" accept="image/*" multiple hidden @change="pickFiles"></label>
            <button type="button" class="btn98 bt-btn" @click="cycleFilter" title="Switch camera filter">{{ filterObj.name }}</button>
          </div>

          <div class="bt-themes" title="Strip color & design">
            <button
              type="button"
              class="bt-th"
              v-for="t in BOOTH_THEMES"
              :key="t.id"
              :class="{ on: themeId === t.id }"
              :style="{ background: t.swatch }"
              :title="t.name"
              :aria-label="'Strip design ' + t.name"
              @click="setTheme(t.id)"
            ></button>
            <span class="bt-th-lbl">{{ theme.name }}</span>
          </div>

          <div class="bt-actions" v-if="strip">
            <a class="btn98 bt-btn" :href="strip" download="tina-photo-strip.jpg">💾 Save</a>
            <button type="button" class="btn98 bt-btn" @click="useIt">✍ Sign Guestbook</button>
            <button type="button" class="btn98 bt-btn" @click="clearStrip">🗑 Remove</button>
          </div>

          <p class="booth-err" v-if="err">{{ err }}</p>
          <p class="bt-tip" v-else>4 photos · 3s countdown · pick a strip design</p>
        </div>

        <div
          class="bt-strip"
          :class="{ 'deco-film': theme.deco === 'film', 'deco-checker': theme.deco === 'checker' }"
          :style="{ backgroundColor: theme.bg, color: theme.txt }"
        >
          <img v-if="strip" class="bt-final" :src="strip" alt="Your photo strip" @click="zoomStrip" title="Click to zoom">
          <template v-else>
            <div class="bt-slot" v-for="i in 4" :key="i" :style="{ borderColor: theme.mat }">
              <img v-if="shots[i - 1]" :src="shots[i - 1]" alt="">
              <span v-else>{{ i }}</span>
            </div>
            <div class="bt-strip-cap">
              <div v-if="theme.deco && theme.deco !== 'film' && theme.deco !== 'checker'">{{ theme.deco }}</div>
              TINA'S BOOTH<br>{{ todayLabel }}
            </div>
          </template>
        </div>
      </div>

      <div class="status-bar">
        <span class="status-cell">{{ statusText }}</span>
        <span class="resize-grip" title="Drag to resize" @pointerdown="$root.startResize('booth', 'se', $event)"></span>
      </div>
    </div>
  `
};

/* ---------- Portfolio Section Components ---------- */
const SecComps = {
  "sec-about": {
    props: ["winW"],
    setup() {
      const aboutPicList = [
        B + "aboutmepic.png",
        B + "aboutmepic.jpg",
        B + "aboutmepic",
        B + "aboutmepic.webp",
        B + "pic1.png"
      ];
      return {
        aboutPicList,
        open: lbOpen,
        onPicErr: e => fallbackImg(e, aboutPicList)
      };
    },
    computed: {
      isWide() { return (this.winW || 600) >= 520; }
    },
    methods: {
      playMusic() { this.$root.playMusic(); },
      go(id) { this.$root.go(id); }
    },
    template: `<div class="about-stage">
      <div class="about-hero" :class="{ wide: isWide }">
        <div>
          <p class="kick">Hello, I’m</p>
          <h1>Martina Mae Trisha N. Hetil</h1>
          <div class="y2k-divider">★ · ✦ · ★</div>
          <p class="role">Computer Science student · artist · cat caretaker</p>
          <p class="t">Hi! I’m Tina, a Computer Science student based in the Philippines. I love combining logic and creativity, whether I’m solving problems in code or bringing ideas to life through drawing and design. I’m also a proud cat caretaker.</p>
          <div class="btns">
            <button class="btn98" @click="playMusic">▶ Play Adrianne Lenker</button>
            <button class="btn98" @click="go('cats')">🐈 Meet my cats</button>
            <a class="btn98" href="https://github.com/apctinahetil" target="_blank" rel="noopener">🌐 My GitHub</a>
          </div>
        </div>
        <button class="about-pic-btn" aria-label="Open Tina portrait" @click="open(aboutPicList[0], 'Tina portrait', $event)">
          <img class="about-pic-img" :src="aboutPicList[0]" alt="Portrait of Tina" data-fb="1" @error="onPicErr">
        </button>
      </div>
      <div class="about-cards">
        <div class="box"><b>2nd year</b>BS Computer Science</div>
        <div class="box"><b>10</b>cats at home</div>
        <div class="box"><b>JPCS</b>computer club member</div>
      </div>
    </div>`
  },
  "sec-education": {
    setup() {
      return {
        chips: ["Data structures", "Algorithms", "Discrete mathematics", "Web programming"],
        rows: [
          ["College", "Asia Pacific College", "2025 – present"],
          ["Senior High School", "Pasay City National High School", "2023 – 2025"],
          ["Junior High School", "Pasay City National High School", "2019 – 2023"],
          ["Elementary", "Padre Burgos Elementary School", "2013 – 2019"]
        ],
        items: [
          ["🎨", "Drawing", "Traditional and digital, in ibisPaint X."],
          ["✏️", "Design & digital art", "Layouts, pins, characters."],
          ["📖", "Reading", "Stories that feed the next drawing."],
          ["🐈", "Cat care", "Ten cats, one busy home."]
        ]
      };
    },
    template: `<h2>Education &amp; achievements</h2>
      <div class="two" style="max-width:600px;margin:0 auto">
        <table style="width:100%">
          <thead><tr><th>Level</th><th>School</th><th>Years</th></tr></thead>
          <tbody><tr v-for="r in rows" :key="r[0]"><td v-for="c in r" :key="c">{{ c }}</td></tr></tbody>
        </table>
      </div>
      <h2 style="margin-top:22px">Bachelor of Science in Computer Science</h2>
      <p class="t">First year: 2025 · Currently second year: 2026</p>
      <div class="chips"><span class="chip" v-for="c in chips" :key="c">{{ c }}</span></div>
      <h2 style="margin-top:24px">Hobbies &amp; interests</h2>
      <div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr));max-width:540px;margin:0 auto">
        <div class="box" v-for="h in items" :key="h[1]">{{ h[0] }}<b>{{ h[1] }}</b>{{ h[2] }}</div>
      </div>
      <h2 style="margin-top:24px">Goals in life / dream</h2>
      <p class="goal">Financial and mental stability, and happiness.</p>
      <div class="btns" style="margin-top:14px">
        <button class="btn98" @click="$root.focusWin('paint')">🎨 Doodle in Paint</button>
        <button class="btn98" @click="$root.go('cats')">🎮 Take a game break</button>
      </div>`
  },
  "sec-projects": {
    setup() {
      return {
        PROJ,
        open: lbOpen,
        firstSrc: name => projCandidates(name)[0],
        onImgErr: (e, name) => fallbackImg(e, projCandidates(name))
      };
    },
    template: `<h2>Projects</h2>
      <div class="projs">
        <article class="proj" v-for="p in PROJ" :key="p.t">
          <button class="wb slot" style="aspect-ratio:16/10" :aria-label="'Open ' + p.t + ' preview 1'" @click="open(firstSrc(p.imgs[0]), p.t + ' preview 1', $event)">
            <span class="ph">🖼️<br>Preview coming soon</span>
            <img :src="firstSrc(p.imgs[0])" :alt="p.t + ' preview 1'" data-fb="1" @error="onImgErr($event, p.imgs[0])">
          </button>
          <div class="thumbs" v-if="p.imgs.length > 1">
            <button class="wb" v-for="(f, n) in p.imgs.slice(1)" :key="f" :aria-label="'Open ' + p.t + ' preview ' + (n + 2)" @click="open(firstSrc(f), p.t + ' preview ' + (n + 2), $event)">
              <img :src="firstSrc(f)" :alt="p.t + ' preview ' + (n + 2)" data-fb="1" @error="onImgErr($event, f)">
            </button>
          </div>
          <div class="pbody">
            <h3>{{ p.t }}</h3>
            <p>{{ p.d }}</p>
            <span class="tag" v-for="g in p.tags" :key="g">{{ g }}</span>
          </div>
        </article>
      </div>`
  },
  "sec-cats": {
    components: { Frame },
    setup() {
      const cvRef = ref(null);
      const on = ref("");
      const text = ref("Tap a name to say hi.");
      const score = ref(0);
      const best = ref(0);
      let stop = () => {};

      onMounted(() => { if (cvRef.value) stop = runCatGame(cvRef.value, score, best); });
      onUnmounted(() => stop());

      function hi(c, e) {
        on.value = c;
        text.value = c + " says: meow! 🐾";
        spark(e.clientX, e.clientY, "🐾");
      }

      return { cats, cvRef, on, text, score, best, hi, alt: "My multi-cat household: " + cats.join(", ") };
    },
    template: `<h2>Meet my cats</h2>
      <Frame f="pic2.png" title="my-cats.png" :alt="alt" ratio="16/9" pos="center" />
      <div class="chips"><button class="chip" v-for="c in cats" :key="c" :class="{ on: on === c }" @click="hi(c, $event)">{{ c }}</button></div>
      <p class="t">{{ text }}</p>
      <h2 style="margin-top:22px">Help my cat run</h2>
      <canvas class="g" id="cg" ref="cvRef" width="600" height="200" tabindex="0" aria-label="Cat runner game. Press space or tap to jump."></canvas>
      <p class="t" style="margin-top:8px">Space, ↑, or tap to jump over the cacti. Score <b>{{ score }}</b> · Best <b>{{ best }}</b></p>`
  },
  "sec-gallery": {
    components: { Frame },
    setup() {
      return {
        pics: [
          ["pic1.png", "portrait.jpg", "Portrait of Tina", "15/16", "top"],
          ["pic5.png", "beach.png", "Person on a sandy beach by the sea", "1/1", "center"],
          ["pic2.png", "my-cats.png", "My multi-cat household", "16/9", "center"],
          ["pic4", "leaves.jpg", "Person in a black shirt by green leaves", "3/4", "top"],
          ["pic3.png", "cutout.png", "Cut-out portrait of Tina", "15/16", "top"],
          ["ppg", "ppg", "PPG artwork / photo", "1/1", "center"],
          ["leo&me", "leo&me", "Leo and me", "3/4", "center"]
        ]
      };
    },
    template: `<h2>Picture gallery</h2>
      <div class="collage"><Frame v-for="p in pics" :key="p[0]" :f="p[0]" :title="p[1]" :alt="p[2]" :ratio="p[3]" :pos="p[4]" /></div>`
  },
  "sec-guestbook": {
    data() {
      return {
        n: "",
        m: "",
        cam: false,
        busy: false,
        count: 0,
        shot: 0,
        flash: false,
        camErr: "",
        stream: null,
        runToken: 0,
        themeId: "cream",
        filterId: "color",
        rawSources: [],
        BOOTH_THEMES,
        BOOTH_FILTERS,
        seed: [{ n: "Tina", m: "Welcome to my corner of the internet! 🐈" }]
      };
    },
    computed: {
      all() { return [...store.notes, ...this.seed]; },
      strip() { return store.strip; },
      latestBoothStrip() { return store.latestBoothStrip; },
      theme() { return BOOTH_THEMES.find(t => t.id === this.themeId) || BOOTH_THEMES[0]; },
      filterObj() { return BOOTH_FILTERS.find(f => f.id === this.filterId) || BOOTH_FILTERS[0]; },
      todayLabel() { return new Date().toLocaleDateString([], { year: "numeric", month: "short", day: "numeric" }); }
    },
    unmounted() { this.cancelCam(); },
    methods: {
      sleep(ms) { return new Promise(r => setTimeout(r, ms)); },
      isPic(p) { return typeof p === "string" && p.startsWith("data:image/jpeg;base64,"); },
      openBooth() { this.$root.focusWin("booth"); },
      attachLatest() { if (store.latestBoothStrip) store.strip = store.latestBoothStrip; },
      clearStrip() {
        store.strip = "";
        this.rawSources = [];
      },
      setTheme(id) {
        this.themeId = id;
        if (this.rawSources.length === 4) {
          store.strip = buildPhotoStrip(this.rawSources, this.theme, this.filterObj.css, this.todayLabel);
          store.latestBoothStrip = store.strip;
        }
      },
      cycleFilter() {
        const idx = BOOTH_FILTERS.findIndex(f => f.id === this.filterId);
        this.filterId = BOOTH_FILTERS[(idx + 1) % BOOTH_FILTERS.length].id;
        if (this.rawSources.length === 4) {
          store.strip = buildPhotoStrip(this.rawSources, this.theme, this.filterObj.css, this.todayLabel);
          store.latestBoothStrip = store.strip;
        }
      },
      async startCam() {
        this.camErr = "";
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          this.camErr = "Camera unsupported here. Upload a photo instead.";
          return false;
        }
        try {
          this.stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
            audio: false
          });
          this.cam = true;
          await this.$nextTick();
          if (this.$refs.gbVid) {
            this.$refs.gbVid.srcObject = this.stream;
            await this.$refs.gbVid.play().catch(() => {});
          }
          return true;
        } catch (e) {
          this.camErr = "Allow camera access, or upload photos instead.";
          return false;
        }
      },
      closeCam() {
        if (this.stream) this.stream.getTracks().forEach(t => t.stop());
        this.stream = null;
        this.cam = false;
      },
      cancelCam() {
        this.runToken++;
        this.busy = false;
        this.shot = 0;
        this.count = 0;
        this.closeCam();
      },
      async snapOne() {
        if (this.busy) return;
        const token = ++this.runToken;
        this.camErr = "";
        this.busy = true;
        if (!this.cam && !(await this.startCam())) { this.busy = false; return; }
        for (let c = 3; c > 0 && token === this.runToken; c--) {
          this.count = c;
          await this.sleep(650);
        }
        this.count = 0;
        if (token !== this.runToken) return;
        const v = this.$refs.gbVid;
        if (v && v.videoWidth) {
          const cv = capturePhotoCanvas(v, v.videoWidth, v.videoHeight, true, this.filterObj.css);
          this.rawSources = [];
          store.strip = cv.toDataURL("image/jpeg", 0.82);
          store.latestBoothStrip = store.strip;
          this.flash = true;
          setTimeout(() => (this.flash = false), 220);
        }
        this.busy = false;
        this.closeCam();
      },
      async snapStrip() {
        if (this.busy) return;
        const token = ++this.runToken;
        this.camErr = ""; this.rawSources = [];
        this.busy = true;
        if (!this.cam && !(await this.startCam())) { this.busy = false; return; }
        const rawList = [];
        for (let i = 0; i < 4 && token === this.runToken; i++) {
          this.shot = i + 1;
          for (let c = 3; c > 0 && token === this.runToken; c--) {
            this.count = c;
            await this.sleep(700);
          }
          this.count = 0;
          if (token !== this.runToken) break;
          const v = this.$refs.gbVid;
          if (!v || !v.videoWidth) break;
          rawList.push(capturePhotoCanvas(v, v.videoWidth, v.videoHeight, true, "none"));
          this.flash = true;
          setTimeout(() => (this.flash = false), 220);
          await this.sleep(400);
        }
        if (token !== this.runToken) return;
        this.busy = false; this.shot = 0; this.closeCam();
        if (rawList.length === 4) {
          this.rawSources = rawList;
          store.strip = buildPhotoStrip(rawList, this.theme, this.filterObj.css, this.todayLabel);
          store.latestBoothStrip = store.strip;
        }
      },
      pickUpload(e) {
        const files = e.target.files;
        loadUploadCanvases(files).then(list => {
          e.target.value = "";
          if (!list.length) return;
          this.camErr = "";
          if (list.length === 1) {
            this.rawSources = [];
            const cv = capturePhotoCanvas(list[0], list[0].width, list[0].height, false, this.filterObj.css);
            store.strip = cv.toDataURL("image/jpeg", 0.82);
          } else {
            const f4 = [];
            for (let i = 0; i < 4; i++) f4.push(list[i % list.length]);
            this.rawSources = f4;
            store.strip = buildPhotoStrip(f4, this.theme, this.filterObj.css, this.todayLabel);
          }
          store.latestBoothStrip = store.strip;
        });
      },
      removePostedStrip(index) {
        if (index < 0 || index >= store.notes.length) return;
        const copy = { ...store.notes[index] };
        delete copy.p;
        store.notes.splice(index, 1, copy);
        saveNotesToStorage();
        store.status = "Photo strip removed from guestbook note.";
      },
      zoom(x) { lbOpen(x.p, "Photo from " + x.n); },
      zoomPreview() { if (this.strip) lbOpen(this.strip, "Your guestbook photo"); },
      sign() {
        const name = this.n.trim(), msg = this.m.trim();
        if (!name || !msg) return;
        const note = { n: name, m: msg };
        if (store.strip) note.p = store.strip;
        store.notes.unshift(note);
        store.notes = store.notes.slice(0, 30);
        saveNotesToStorage();
        this.n = this.m = "";
        store.strip = "";
        this.rawSources = [];
        store.status = "Guestbook signed!";
      }
    },
    template: `<h2>Guestbook</h2>
      <p class="gb-say-cheese">Say cheese! Snap a pic or leave a comment for my guestbook 📸✨</p>
      <div class="gb">
        <div class="gb-cam-box">
          <div class="booth-screen">
            <video v-show="cam" ref="gbVid" playsinline muted :style="{ filter: filterObj.css }"></video>
            <img v-if="!cam && strip" :src="strip" alt="Guestbook photo preview" style="object-fit:contain;background:#f4efe6;cursor:zoom-in" @click="zoomPreview">
            <div v-if="!cam && !strip" class="booth-empty">📷<br>Guestbook Camera<br><span style="font-size:11px">Snap a pic, take a 4-strip, or upload!</span></div>
            <div v-if="count" class="booth-count">{{ count }}</div>
            <div v-if="busy && shot" class="booth-shot">Shot {{ shot }} / 4</div>
            <div v-if="flash" class="booth-flash"></div>
          </div>
          <div class="btns" style="margin:8px 0 4px">
            <button type="button" class="btn98" v-if="!cam && !busy" @click="startCam">📷 Open Camera</button>
            <button type="button" class="btn98" v-if="!busy" @click="snapOne">✨ Snap 1 Pic</button>
            <button type="button" class="btn98" v-if="!busy" @click="snapStrip">🎞️ 4-Shot Strip</button>
            <button type="button" class="btn98" v-if="cam || busy" @click="cancelCam">Stop Camera</button>
            <label class="btn98" v-if="!busy" style="cursor:pointer">📁 Upload<input type="file" accept="image/*" multiple hidden @change="pickUpload"></label>
            <button type="button" class="btn98" @click="cycleFilter">{{ filterObj.name }}</button>
            <button type="button" class="btn98" v-if="strip" @click="clearStrip">🗑 Remove pic</button>
          </div>
          <div class="bt-themes" style="margin-top:6px" title="Strip theme">
            <button
              type="button"
              class="bt-th"
              v-for="t in BOOTH_THEMES"
              :key="t.id"
              :class="{ on: themeId === t.id }"
              :style="{ background: t.swatch }"
              :title="t.name"
              @click="setTheme(t.id)"
            ></button>
            <span class="bt-th-lbl">Strip: {{ theme.name }}</span>
          </div>
          <p class="booth-err" v-if="camErr">{{ camErr }}</p>
          <div class="btns" style="margin:6px 0 0">
            <button type="button" class="btn98" @click="openBooth">📸 Side Photo Booth</button>
            <button type="button" class="btn98" v-if="!strip && latestBoothStrip" @click="attachLatest">📎 Attach side strip</button>
          </div>
        </div>

        <form @submit.prevent="sign">
          <label>Your name<input v-model="n" maxlength="30" required></label>
          <label>Leave a note<textarea v-model="m" maxlength="140" rows="4" required></textarea></label>
          <button class="btn98" type="submit">✍ Sign guestbook{{ strip ? ' with photo' : '' }}</button>
          <p class="t" style="font-size:11px;margin-top:6px;color:#555">Saved locally in your browser. Your photos never leave your device.</p>
        </form>
        <div class="notes">
          <div class="note" v-for="(x, i) in all" :key="i">
            <div class="note-pic-wrap" v-if="isPic(x.p)">
              <img class="note-pic" :src="x.p" :alt="'Photo strip from ' + x.n" @click="zoom(x)">
              <button
                v-if="i < store.notes.length"
                type="button"
                class="note-rm-pic"
                @click="removePostedStrip(i)"
                title="Remove photo strip from this entry"
              >✕ Remove strip</button>
            </div>
            <b>{{ x.n }}</b><br>{{ x.m }}
          </div>
        </div>
      </div>`
  },
  "sec-credits": {
    template: `<h2>Credits</h2>
      <div class="credits-wrap">
        <div class="credits-kicker">✦ acknowledgements ✦</div>
        <p class="credits-line">
          Built with assistance from <b>Claude</b> and <b>Antigravity</b> for the interactive
          <b>Photo Booth</b> strip studio and <b>Guestbook</b> experience.
        </p>
        <p class="credits-meta">
          Portfolio, art &amp; cats by Martina Mae Trisha N. Hetil · Powered by Vue.js 3
        </p>
      </div>`
  }
};

/* ---------- Root Vue Desktop App ---------- */
createApp({
  components: { WinResizers, MsPaint, MediaPlayer, PhotoBooth, ...SecComps },
  setup() {
    const paneRef = ref(null);
    const wmpRef = ref(null);
    const selIcon = ref("");
    const entered = ref(false);
    const activeWin = ref("welcome");
    const wmpTrackTitle = ref("Adrianne Lenker - anything");
    const TASK_ORDER = ["port", "paint", "wmp", "booth"];

    const welcomeCandidates = [
      B + "main%20pic.png",
      B + "main%20pic.jpg",
      B + "main%20pic",
      B + "mainpic.png",
      B + "mainpic.jpg",
      B + "mainpic",
      B + "main_pic.png",
      B + "pic1.png"
    ];
    const welcomePicIdx = ref(0);
    const welcomePicSrc = computed(() => welcomeCandidates[welcomePicIdx.value] || (B + "pic1.png"));
    function nextWelcomePic(e) {
      if (welcomePicIdx.value < welcomeCandidates.length - 1) {
        welcomePicIdx.value++;
      } else if (e && e.target) {
        e.target.style.visibility = "hidden";
      }
    }

    let topZ = 25;
    const wins = reactive({
      booth:   { x: 88,  y: 24,  w: 230, h: 560, minW: 196, minH: 340, open: false, max: false, z: 13, taskLabel: "📸 Photo Booth" },
      port:    { x: 334, y: 18,  w: 760, h: 660, minW: 340, minH: 280, open: false, max: false, z: 15, taskLabel: "💻 Tina’s Portfolio" },
      paint:   { x: 970, y: 20,  w: 290, h: 304, minW: 250, minH: 230, open: false, max: false, z: 11, taskLabel: "🎨 untitled - Paint" },
      wmp:     { x: 970, y: 338, w: 290, h: 152, minW: 250, minH: 144, open: false, max: false, z: 12, taskLabel: "🎵 Media Player" },
      welcome: { x: 400, y: 160, w: 540, h: 350, minW: 320, minH: 260, open: true,  max: false, z: 60, taskLabel: "" }
    });

    function layoutWindows() {
      const vw = window.innerWidth, vh = window.innerHeight;
      if (vw <= 960) {
        wins.port.x = 10; wins.port.y = 10; wins.port.w = Math.max(280, vw - 20); wins.port.h = Math.max(280, vh - 160);
        wins.booth.x = 10; wins.booth.y = 18; wins.booth.w = Math.min(260, vw - 20); wins.booth.h = Math.min(500, vh - 68);
        wins.paint.x = 14; wins.paint.y = 28; wins.paint.w = Math.min(300, vw - 28); wins.paint.h = 304;
        wins.wmp.x = 10; wins.wmp.y = Math.max(60, vh - 190); wins.wmp.w = vw - 20; wins.wmp.h = 152;
        wins.welcome.w = Math.min(420, vw - 20);
        wins.welcome.h = Math.min(430, vh - 56);
        wins.welcome.x = Math.round((vw - wins.welcome.w) / 2);
        wins.welcome.y = Math.max(14, Math.round((vh - wins.welcome.h) / 2) - 14);
        return;
      }

      const rightW = Math.min(290, Math.max(246, Math.round(vw * 0.205)));
      const rightX = vw - rightW - 18;
      wins.paint.w = rightW; wins.paint.h = 304; wins.paint.x = rightX; wins.paint.y = 20;
      wins.wmp.w = rightW; wins.wmp.x = rightX; wins.wmp.y = 338;

      const boothW = Math.min(234, Math.max(204, Math.round(vw * 0.165)));
      const boothH = Math.min(580, vh - 62);
      wins.booth.w = boothW;
      wins.booth.h = boothH;
      wins.booth.x = 88;
      wins.booth.y = Math.max(20, vh - 40 - boothH);

      const leftEdge = wins.booth.x + wins.booth.w + 12;
      const rightEdge = rightX - 12;
      const availW = Math.max(360, rightEdge - leftEdge);
      const portW = Math.min(780, availW);
      wins.port.w = portW;
      wins.port.h = Math.min(680, vh - 58);
      wins.port.x = Math.round(leftEdge + (availW - portW) / 2);
      wins.port.y = 18;

      wins.welcome.w = Math.min(540, vw - 24);
      wins.welcome.h = Math.min(350, vh - 54);
      wins.welcome.x = Math.round((vw - wins.welcome.w) / 2);
      wins.welcome.y = Math.max(20, Math.round((vh - wins.welcome.h) / 2) - 18);
    }

    function winStyle(id) {
      const w = wins[id];
      return {
        left: w.x + "px",
        top: w.y + "px",
        width: w.w + "px",
        height: w.h + "px",
        zIndex: w.z
      };
    }

    function focusWin(id) {
      wins[id].open = true;
      wins[id].z = ++topZ;
      activeWin.value = id;
    }

    function minWin(id) {
      wins[id].open = false;
      if (activeWin.value === id) activeWin.value = "";
    }

    function toggleMax(id) {
      wins[id].max = !wins[id].max;
      focusWin(id);
    }

    function toggleTask(id) {
      if (wins[id].open && activeWin.value === id) minWin(id);
      else focusWin(id);
    }

    function openAndBlur(id, e) {
      focusWin(id);
      if (e && e.currentTarget) e.currentTarget.blur();
    }

    function enterDesktop(targetId) {
      if (!entered.value) {
        entered.value = true;
        wins.welcome.open = false;
        wins.booth.open = true;
        wins.paint.open = true;
        wins.wmp.open = true;
        wins.port.open = true;
      }
      focusWin(targetId || "port");
    }

    function dismissWelcome() {
      wins.welcome.open = false;
      entered.value = true;
      wins.booth.open = true;
      wins.paint.open = true;
      wins.wmp.open = true;
      wins.port.open = true;
      go("about");
      focusWin("port");
    }

    function onWmpVidToggle(isOpen) {
      wins.wmp.h = isOpen ? Math.max(wins.wmp.h, 306) : 152;
      wins.wmp.minH = isOpen ? 260 : 144;
    }

    function startDrag(id, e) {
      if (wins[id].max || e.target.closest("button")) return;
      focusWin(id);
      const sx = e.clientX, sy = e.clientY, ox = wins[id].x, oy = wins[id].y;
      const move = ev => {
        const maxX = Math.max(0, window.innerWidth - 80);
        const maxY = Math.max(0, window.innerHeight - 54);
        wins[id].x = Math.min(maxX, Math.max(-wins[id].w + 80, ox + ev.clientX - sx));
        wins[id].y = Math.min(maxY, Math.max(0, oy + ev.clientY - sy));
      };
      const up = () => {
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", up);
      };
      addEventListener("pointermove", move);
      addEventListener("pointerup", up);
    }

    function startResize(id, dir, e) {
      if (wins[id].max) return;
      e.preventDefault();
      focusWin(id);
      const w = wins[id];
      const sx = e.clientX, sy = e.clientY;
      const ox = w.x, oy = w.y, ow = w.w, oh = w.h;
      const move = ev => {
        const dx = ev.clientX - sx, dy = ev.clientY - sy;
        const maxH = window.innerHeight - 30;
        if (dir.includes("e")) {
          w.w = Math.max(w.minW, Math.min(window.innerWidth - ox, ow + dx));
        }
        if (dir.includes("s")) {
          w.h = Math.max(w.minH, Math.min(maxH - oy, oh + dy));
        }
        if (dir.includes("w")) {
          const nw = Math.max(w.minW, ow - dx);
          const nx = Math.max(0, ox + (ow - nw));
          w.w = Math.max(w.minW, ox + ow - nx);
          w.x = nx;
        }
        if (dir.includes("n")) {
          const nh = Math.max(w.minH, oh - dy);
          const ny = Math.max(0, oy + (oh - nh));
          w.h = Math.max(w.minH, oy + oh - ny);
          w.y = ny;
        }
      };
      const up = () => {
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", up);
      };
      addEventListener("pointermove", move);
      addEventListener("pointerup", up);
    }

    const paneScrolled = ref(false);
    const currentSec = computed(() => SECS.find(s => s.id === store.cur) || SECS[0]);
    const currentIdx = computed(() => SECS.findIndex(s => s.id === store.cur));
    const prevSec = computed(() => currentIdx.value > 0 ? SECS[currentIdx.value - 1] : null);
    const nextSec = computed(() => currentIdx.value >= 0 && currentIdx.value < SECS.length - 1 ? SECS[currentIdx.value + 1] : null);

    let scrollLockUntil = 0, scrollRaf = 0;

    function scrollToSection(id, instant) {
      nextTick(() => {
        const p = paneRef.value;
        if (!p) return;
        const el = p.querySelector("#sec-block-" + id);
        if (!el) return;
        const top = id === "about" ? 0 : Math.max(0, el.offsetTop - 30);
        scrollLockUntil = performance.now() + (instant ? 80 : 650);
        p.scrollTo({ top, behavior: instant ? "auto" : "smooth" });
        paneScrolled.value = top > 24;
      });
    }

    function onPaneScroll() {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const p = paneRef.value;
        if (!p) return;
        const st = p.scrollTop;
        paneScrolled.value = st > 24;
        if (performance.now() < scrollLockUntil) return;

        const blocks = p.querySelectorAll(".port-sec");
        if (!blocks.length) return;
        let found = SECS[0].id;
        if (st + p.clientHeight >= p.scrollHeight - 10) {
          found = SECS[SECS.length - 1].id;
        } else {
          const trigger = st + Math.min(130, p.clientHeight * 0.28);
          for (const b of blocks) {
            if (b.offsetTop - 34 <= trigger) found = b.dataset.sec;
          }
        }
        if (found && found !== store.cur) {
          store.cur = found;
          const secObj = SECS.find(x => x.id === found);
          if (secObj) store.status = "Viewing " + secObj.t;
          if (location.hash !== "#" + found) {
            try { history.replaceState(null, "", "#" + found); } catch (e) {}
          }
        }
      });
    }

    function route(instant) {
      const raw = location.hash.slice(1), id = ALIAS[raw] || raw;
      const s = SECS.find(x => x.id === id) || SECS[0];
      store.cur = s.id; store.n++; store.status = "Viewing " + s.t;
      scrollToSection(s.id, instant === true);
    }

    function go(id) {
      const resolved = ALIAS[id] || id;
      const s = SECS.find(x => x.id === resolved) || SECS[0];
      store.cur = s.id;
      store.status = "Viewing " + s.t;
      if (location.hash !== "#" + s.id) {
        try { history.replaceState(null, "", "#" + s.id); } catch (e) {}
      }
      scrollToSection(s.id, false);
    }

    function actIcon(d) {
      if (d.g) { go(d.g); enterDesktop("port"); }
      else if (d.open) enterDesktop(d.open);
      else if (d.bin) { enterDesktop("port"); store.status = "Recycle Bin is empty. All 10 cats are safe."; }
      else if (d.url) open(d.url, "_blank", "noopener");
    }

    function playMusic() {
      enterDesktop("wmp");
      if (wmpRef.value) wmpRef.value.playTrack(Math.max(0, wmpRef.value.cur));
    }

    function updClock() {
      const d = new Date();
      store.time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      store.date = d.toLocaleDateString([], { month: "numeric", day: "numeric", year: "numeric" });
    }

    const onKey = e => {
      if (e.key === "Escape") { store.lb.on = false; store.smOpen = false; }
    };
    const onDocClick = e => {
      if (!e.target.closest("#sm,#start")) store.smOpen = false;
    };
    let lastStarAt = 0;
    const onStarMove = e => {
      const now = performance.now();
      if (now - lastStarAt < 42) return;
      lastStarAt = now;
      spawnCursorStar(e.clientX, e.clientY, false);
    };
    const onStarDown = e => spawnCursorStar(e.clientX, e.clientY, true);

    const onHash = () => route(false);
    let clockTimer = null;
    onMounted(() => {
      layoutWindows();
      route(true);
      updClock();
      clockTimer = setInterval(updClock, 20000);
      addEventListener("hashchange", onHash);
      addEventListener("keydown", onKey);
      document.addEventListener("click", onDocClick);
      document.addEventListener("pointermove", onStarMove, { passive: true });
      document.addEventListener("pointerdown", onStarDown, { passive: true });
    });
    onUnmounted(() => {
      if (clockTimer) clearInterval(clockTimer);
      removeEventListener("hashchange", onHash);
      removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("pointermove", onStarMove);
      document.removeEventListener("pointerdown", onStarDown);
    });

    return {
      store, SECS, ICONS, TASK_ORDER, wins, entered, activeWin, selIcon, wmpTrackTitle,
      welcomePicSrc, nextWelcomePic, paneRef, wmpRef, paneScrolled, currentSec, prevSec, nextSec,
      onPaneScroll, winStyle, focusWin, minWin, toggleMax, toggleTask, openAndBlur,
      enterDesktop, dismissWelcome, onWmpVidToggle, startDrag, startResize, go, actIcon, playMusic
    };
  }
}).mount("#app");
