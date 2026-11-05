// Alur utama: layar judul → bab-bab manasik → rapor.
import { Engine } from './engine.js';
import { ui, S, resetScore, rapor } from './ui.js';
import { hotel } from './levels/hotel.js';
import { birali } from './levels/birali.js';
import { perjalanan } from './levels/perjalanan.js';
import { haram } from './levels/haram.js';
import { sai } from './levels/sai.js';

const $ = s => document.querySelector(s);
const E = new Engine($('#c'));
const CHAPTERS = [
  ['Hotel Madinah', hotel], ['Miqat Bir Ali', birali], ['Perjalanan', perjalanan], ['Masjidil Haram & Thawaf', haram], ["Sa'i & Tahallul", sai],
];
window.__sim = { E, S, ui };

function title() {
  ui.show(false); E.clear(); E.level = null; ui.loading(false);
  $('#title').classList.remove('hidden');
  $('#nm').value = S.name === 'Jamaah' ? '' : S.name;
  document.querySelectorAll('.gpick button').forEach(b => { b.classList.toggle('on', b.dataset.g === S.g); b.onclick = () => { S.g = b.dataset.g; document.querySelectorAll('.gpick button').forEach(x => x.classList.toggle('on', x === b)); }; });
  $('#startBtn').onclick = () => { S.name = $('#nm').value.trim() || 'Jamaah'; $('#title').classList.add('hidden'); run(+$('#chapSel').value); };
}
let runId = 0;
async function run(from) {
  const id = ++runId;
  resetScore();
  for (let i = from; i < CHAPTERS.length; i++) {
    if (id !== runId) return;
    ui.loading(true); await ui.fade(true);
    ui.show(true);
    S.played.push(CHAPTERS[i][0]);
    await new Promise(r => setTimeout(r, 30));
    await CHAPTERS[i][1](E);
    if (id !== runId) return;
  }
  await ui.fade(true); ui.fade(false);
  rapor(() => title());
}
$('#menuBtn').addEventListener('pointerdown', e => { e.stopPropagation(); ui.menu(() => { runId++; ui._flash = 0; document.querySelectorAll('#modal').forEach(m => m.classList.add('hidden')); title(); }, null); });
title();
