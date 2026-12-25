/* O motor do montador: cena, luz da janela, arrastar peça, girar câmera, foto. Só desenha quando algo muda. */
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {PECAS, PALETAS, PRONTAS, faz} from './pecas.js';

export function janela(tipo) { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = tipo === 'jardim' ? '#cfc7b4' : tipo === 'noite' ? '#fff' : '#8d8478'; x.fillRect(0, 0, 512, 512);
  if (tipo === 'sala') { x.filter = 'blur(5px)'; x.fillStyle = '#fff'; for (let i = 0; i < 2; i++) { const l = 100 + i * 165; for (let j = 0; j < 4; j++) x.fillRect(l, 210 + j * 66, 145, 56); x.beginPath(); x.arc(l + 72.5, 200, 72.5, Math.PI, 0); x.fill(); } x.filter = 'blur(7px)'; x.fillStyle = '#8d8478cc'; for (let i = 0; i < 26; i++) { x.save(); x.translate(60 + (i * 61) % 180, 60 + (i * 97) % 300); x.rotate(i); x.beginPath(); x.ellipse(0, 0, 34, 8, 0, 0, 7); x.fill(); x.restore(); } }
  if (tipo === 'jardim') { x.filter = 'blur(9px)'; x.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { x.beginPath(); x.ellipse((i * 137) % 512, (i * 211) % 512, 18 + i % 24, 12 + i % 15, i, 0, 7); x.fill(); } }
  if (tipo === 'noite') { const g = x.createRadialGradient(256, 256, 20, 256, 256, 256); g.addColorStop(0, '#fff'); g.addColorStop(.6, '#cbb'); g.addColorStop(1, '#221'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; }
export const AMB = {
  sala: {n: 'salão claro', chao: '#E3D2B7', par: '#F1E7D8', sol: '#FFE6C2', f: 235, pos: [5.2, 6.4, 6.6], ceu: '#FFF6E8', solo: '#D9C4A2', h: .95, env: .42, exp: 1.02},
  jardim: {n: 'jardim', chao: '#8FA36B', par: '#DCE8E4', sol: '#FFE3B0', f: 330, pos: [-6, 7.5, 5.5], ceu: '#E8F4FF', solo: '#8FA36B', h: 1.25, env: .5, exp: 1.02},
  noite: {n: 'noite', chao: '#8A6B52', par: '#6A4F3E', sol: '#FFD9A0', f: 240, pos: [2.4, 7, 6.4], ceu: '#FFDDB0', solo: '#3A2B22', h: .55, env: .3, exp: 1.12},
};

export function cria(tela, {fixo = false, dpr} = {}) {
  const R = new T.WebGLRenderer({canvas: tela, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance'});
  R.setPixelRatio(dpr || Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.ACESFilmicToneMapping;
  const C = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 60), pm = new T.PMREMGenerator(R); C.environment = pm.fromScene(new RoomEnvironment(), .04).texture; cam.position.set(.7, 1.7, 7.1);
  const hemi = new T.HemisphereLight('#fff', '#ccc', 1), sol = new T.SpotLight('#fff', 200, 0, .52, .7, 1.6); sol.castShadow = true; sol.shadow.mapSize.set(fixo ? 2048 : 1536, fixo ? 2048 : 1536); sol.shadow.bias = -.0004; sol.shadow.normalBias = .03; sol.shadow.radius = 5; sol.shadow.camera.near = 2; sol.shadow.camera.far = 18; sol.target.position.set(0, .8, -.4); C.add(hemi, sol, sol.target);
  /* chão que sobe e vira parede, sem quina, como fundo de estúdio */
  const pr = [[14, 0]]; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI / 2; pr.push([-2.35 - Math.sin(a) * .5, .5 - Math.cos(a) * .5]); } pr.push([-2.85, 7]);
  const gp = new T.PlaneGeometry(26, 1, 1, pr.length - 1), pa = gp.attributes.position, cor = new Float32Array(pa.count * 3); for (let i = 0; i < pr.length; i++) for (let j = 0; j < 2; j++) pa.setXYZ(i * 2 + j, j ? 13 : -13, pr[i][1], pr[i][0]); gp.computeVertexNormals(); gp.setAttribute('color', new T.BufferAttribute(cor, 3));
  const fundo = new T.Mesh(gp, new T.MeshStandardMaterial({vertexColors: true, roughness: .95, side: T.DoubleSide})); fundo.receiveShadow = true; C.add(fundo);
  const mato = new T.Group(); C.add(mato);
  { const g = new T.SphereGeometry(1, 20, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + Math.sin(p.getX(i) * 11) * Math.cos(p.getY(i) * 10 + p.getZ(i) * 9) * .055; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } g.computeVertexNormals(); const o = new T.InstancedMesh(g, new T.MeshStandardMaterial({color: '#fff', roughness: 1}), 220), m = new T.Matrix4(), c = new T.Color(); for (let i = 0; i < 220; i++) { const s = .3 + (i * 37 % 50) / 170, f = i % 5; m.compose(new T.Vector3(-8 + i * .073, .15 + f * .42 + Math.sin(i * .3) * .12, -2.5 + (i * 53 % 20) / 90), new T.Quaternion().setFromEuler(new T.Euler(i, i * 2, 0)), new T.Vector3(s, s, s * .5)); o.setMatrixAt(i, m); o.setColorAt(i, c.set(['#6F8F57', '#86A468', '#5C7B47'][i % 3])); } o.receiveShadow = true; mato.add(o); }
  const st = {amb: 'sala', pal: 0, cores: PALETAS[0].slice(1), itens: []}; const grupo = new T.Group(); C.add(grupo); const goboT = {};
  const anel = new T.Mesh(new T.RingGeometry(.94, 1, 64).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({color: '#5A4334', transparent: true, opacity: .8, depthTest: false})); anel.renderOrder = 9; anel.visible = false; C.add(anel);
  let sel = null, ouvir = () => {}, sujo = true, anim = [];
  const pede = () => { sujo = true; };
  function ambiente(a) { st.amb = a; const A = AMB[a], c1 = new T.Color(A.chao), c2 = new T.Color(A.par); for (let i = 0; i < pr.length; i++) { const k = T.MathUtils.smoothstep(i, 1, pr.length - 2), c = c1.clone().lerp(c2, k); for (let j = 0; j < 2; j++) cor.set([c.r, c.g, c.b], (i * 2 + j) * 3); } gp.attributes.color.needsUpdate = true; C.background = c2; sol.color.set(A.sol); sol.intensity = A.f; sol.position.set(...A.pos); sol.map = goboT[a] ||= janela(a); hemi.color.set(A.ceu); hemi.groundColor.set(A.solo); hemi.intensity = A.h; C.environmentIntensity = A.env; R.toneMappingExposure = A.exp; mato.visible = a === 'jardim'; pede(); }
  const ray = new T.Raycaster(), baixo = new T.Vector3(0, -1, 0);
  function altura(it) { const P = PECAS[it.id]; if (P.teto) return 0; const al = st.itens.filter(o => o !== it && (o.id === 'escada' || (P.pousa && PECAS[o.id].g === 'mesas'))).map(o => o.o); if (!al.length || it.id === 'escada') return 0; ray.set(new T.Vector3(it.x, 3.4, it.z), baixo); const h = ray.intersectObjects(al, true).filter(h => !h.object.isInstancedMesh)[0]; return h ? h.point.y : 0; }
  function coloca(it) { it.o.position.set(it.x, altura(it), it.z); it.o.rotation.y = it.r * Math.PI / 180; it.o.scale.setScalar(it.s); }
  const todos = () => { st.itens.filter(i => !PECAS[i.id].pousa).forEach(coloca); grupo.updateMatrixWorld(true); st.itens.filter(i => PECAS[i.id].pousa).forEach(coloca); marca(); pede(); };
  function malha(it) { if (it.o) grupo.remove(it.o); it.o = faz(it.id, it.c ? [it.c, ...st.cores.filter(c => c !== it.c)] : st.cores, {txt: it.txt}); it.o.traverse(m => m.userData.it = it); grupo.add(it.o); }
  function add(id, o = {}, quieto) { const P = PECAS[id]; if (!P) return; const it = {id, x: 0, z: P.g === 'fundo' ? -1.4 : .6, r: 0, s: 1, ...(P.num ? {txt: '1'} : {}), ...o}; malha(it); st.itens.push(it); if (!quieto) { todos(); it.o.userData.t0 = performance.now(); anim.push(it); escolhe(it); } return it; }
  function marca() { if (!sel) { anel.visible = false; return; } const l = PECAS[sel.id].larg * sel.s / 2; anel.scale.setScalar(Math.max(.3, l * 1.05)); anel.position.set(sel.x, sel.o.position.y + .025, sel.z); anel.visible = true; }
  function escolhe(it) { sel = it; marca(); pede(); ouvir('sel', it); }
  function tira(it = sel) { if (!it) return; grupo.remove(it.o); st.itens = st.itens.filter(i => i !== it); if (sel === it) escolhe(null); todos(); ouvir('muda'); }
  const limpa = () => { st.itens.forEach(i => grupo.remove(i.o)); st.itens = []; escolhe(null); };
  function paleta(n) { st.pal = n; st.cores = PALETAS[n].slice(1); st.itens.forEach(malha); todos(); }
  function pronta(id, quieto) { const P = PRONTAS.find(p => p.id === id) || PRONTAS[0]; limpa(); st.pal = P.pal; st.cores = PALETAS[P.pal].slice(1); ambiente(P.amb); P.l.forEach(([id, x, z, r = 0, s = 1, txt]) => add(id, {x, z, r, s, ...(txt ? {txt} : {})}, true)); todos(); if (!quieto) st.itens.forEach((it, i) => { it.o.userData.t0 = performance.now() + i * 55; it.o.scale.setScalar(.001); anim.push(it); }); }
  const N = Object.keys(PECAS), le = () => `${st.amb},${st.pal}|` + st.itens.map(i => [i.id, Math.round(i.x * 100), Math.round(i.z * 100), Math.round(i.r), Math.round(i.s * 100), i.txt || '', (i.c || '').replace('#', '')].join(',').replace(/,+$/, '')).join(';');
  function abre(s) { try { const [a, b] = s.split('|'), [amb, pal] = a.split(','); if (!AMB[amb]) return false; limpa(); st.pal = Math.max(0, Math.min(PALETAS.length - 1, +pal || 0)); st.cores = PALETAS[st.pal].slice(1); ambiente(amb); b.split(';').slice(0, 60).forEach(l => { const [id, x, z, r, sc, txt, c] = l.split(','); const n = (v, a, b) => Math.min(b, Math.max(a, +v || 0)); if (N.includes(id)) add(id, {x: n(x, -450, 450) / 100, z: n(z, -220, 320) / 100, r: n(r, -720, 720), s: n(sc || 100, 40, 180) / 100, ...(/^\d{1,2}$/.test(txt || '') ? {txt} : {}), ...(/^[0-9a-f]{6}$/i.test(c || '') ? {c: '#' + c} : {})}, true); }); todos(); return st.itens.length > 0; } catch { return false; } }
  const ctl = new OrbitControls(cam, tela); ctl.target.set(0, 1.1, -.5); ctl.enablePan = false; ctl.minDistance = 3.2; ctl.maxDistance = 11; ctl.minPolarAngle = .75; ctl.maxPolarAngle = 1.53; ctl.minAzimuthAngle = -1.05; ctl.maxAzimuthAngle = 1.05; ctl.enableDamping = true; ctl.dampingFactor = .09; ctl.rotateSpeed = .6; ctl.enabled = !fixo; ctl.addEventListener('change', pede);
  function tam() { const p = tela.parentElement, w = p.clientWidth, h = p.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = T.MathUtils.clamp(2 * Math.atan(Math.tan(T.MathUtils.degToRad(16)) * Math.max(1, 1.25 / cam.aspect)) * 180 / Math.PI, 30, 60); cam.updateProjectionMatrix(); pede(); }
  /* arrastar no chão */
  const pt = new T.Vector2(), plano = new T.Plane(new T.Vector3(0, 1, 0), 0), ponto = new T.Vector3(); let pega = null;
  const mira = e => { const b = tela.getBoundingClientRect(); pt.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); ray.setFromCamera(pt, cam); };
  if (!fixo) {
    tela.addEventListener('pointerdown', e => { if (!e.isPrimary) { pega = null; ctl.enabled = true; return; } mira(e); const h = ray.intersectObjects(grupo.children, true)[0], it = h?.object.userData.it; pega = null; if (it) { plano.constant = -h.point.y; pega = {it, dx: it.x - h.point.x, dz: it.z - h.point.z, x: e.clientX, y: e.clientY, foi: false}; ctl.enabled = false; } else pega = {it: null, x: e.clientX, y: e.clientY}; }, {capture: true});
    tela.addEventListener('pointermove', e => { if (!pega?.it) { if (e.pointerType === 'mouse') { mira(e); tela.style.cursor = ray.intersectObjects(grupo.children, true)[0] ? 'grab' : ''; } return; } if (!pega.foi && Math.hypot(e.clientX - pega.x, e.clientY - pega.y) < 7) return; if (!pega.foi) { pega.foi = true; ouvir('antes'); if (sel !== pega.it) escolhe(pega.it); ouvir('pega'); tela.setPointerCapture?.(e.pointerId); } mira(e); if (ray.ray.intersectPlane(plano, ponto)) { pega.it.x = T.MathUtils.clamp(ponto.x + pega.dx, -4.4, 4.4); pega.it.z = T.MathUtils.clamp(ponto.z + pega.dz, -2.1, 3); todos(); } });
    const solta = e => { if (!pega) return; const p = pega; pega = null; ctl.enabled = true; if (p.it && !p.foi) escolhe(sel === p.it ? null : p.it); else if (p.foi) ouvir('solta'); else if (!p.it && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 6) escolhe(null); };
    addEventListener('pointerup', solta); addEventListener('pointercancel', () => { pega = null; ctl.enabled = true; });
  }
  const mola = t => t >= 1 ? 1 : 1 - Math.exp(-6.5 * t) * Math.cos(9 * t);
  let vivo = true, id; function laco(t) { id = requestAnimationFrame(laco); if (!vivo) return; ctl.update(); if (anim.length) { const n = performance.now(); anim = anim.filter(it => { const k = (n - it.o.userData.t0) / 750; it.o.scale.setScalar(Math.max(.001, it.s * (k < 0 ? 0 : mola(k)))); return k < 1; }); sujo = true; if (!anim.length) todos(); } if (sujo) { sujo = false; R.render(C, cam); } }
  if (!fixo) { new ResizeObserver(tam).observe(tela.parentElement); new IntersectionObserver(([e]) => { vivo = e.isIntersecting; }).observe(tela); tela.addEventListener('webglcontextlost', e => { e.preventDefault(); ouvir('perdeu'); }); tam(); laco(); }
  function foto(w = 1600, h = 1200, tipo = 'image/jpeg') { ctl.update(); const a = anel.visible, pr0 = R.getPixelRatio(), as = cam.aspect, fv = cam.fov; anel.visible = false; R.setPixelRatio(1); R.setSize(w, h, false); cam.aspect = w / h; if (!fixo) cam.fov = 32; cam.updateProjectionMatrix(); R.render(C, cam); const u = tela.toDataURL(tipo, .9); R.setPixelRatio(pr0); cam.aspect = as; cam.fov = fv; anel.visible = a; tam(); R.render(C, cam); return u; }
  ambiente('sala');
  return {st, R, C, cam, ctl, add, tira, escolhe, paleta, pronta, ambiente, le, abre, foto, limpa, todos, malha, pede, tam, get sel() { return sel; }, on: f => ouvir = f, grupo, desenha: () => R.render(C, cam)};
}
export {PECAS, PALETAS, PRONTAS};
