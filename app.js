'use strict';
// Slangsnack: the stations. Content is in content.js; core.js (stations, stars, sound, result) stays as it is.

const G = game({ id: 'slangsnack', stations: [
  { id: 'words', max: 8, start: startWords },
  { id: 'reg', max: 5, start: startReg },
  { id: 'game', max: 6, start: startGame },
  { id: 'tone', max: 6, start: startTone },
  { id: 'sam', max: 5, start: startSam },
  { id: 'quiz', max: 8, start: startQuiz },
] });

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const OK = '<b class="sym" aria-hidden="true">✓</b>'; const NO = '<b class="sym" aria-hidden="true">✗</b>';
const en = (s) => `<span lang="en">${esc(s)}</span>`;

// Timers belong to one visit to a station: leaving it (core.js runs the cleanups) makes them do nothing.
let epoch = 0;
function later(fn, ms) { const e = epoch; setTimeout(() => { if (e === epoch) fn(); }, ms); }
function begin() { epoch++; G.cleanups.push(() => { epoch++; }); }

const LEARNED = {
  words: ['📡 Slangradar', 'Du kan förstå vanlig slang utifrån sammanhanget – ord med olika stilvärden (EN.7-9.2.7).'],
  reg: ['🎚️ Stilväxlare', 'Du kan anpassa samma budskap efter mottagaren – från chatt till mejl och tillbaka (EN.7-9.3.4).'],
  game: ['🎮 Lobbykoll', 'Du kan förstå och svara i en engelsk spelchatt – förkortningar och fasta uttryck (EN.7-9.2.7, EN.7-9.3.2).'],
  tone: ['🙃 Ironimätare', 'Du kan läsa av tonen i en kommentar och se när orden betyder motsatsen (EN.7-9.2.5).'],
  sam: ['🗨️ Samtalsprofil', 'Du kan hålla igång ett samtal på engelska: bekräfta, fråga vidare, be om förklaring och avsluta artigt (EN.7-9.3.2).'],
  quiz: ['📝 Slutkollen', 'Du kan växla mellan vardaglig och formell engelska och förstå vad folk menar (EN.7-9.2.7, EN.7-9.3.4).'],
};
// The end of a station: hide the play area, show the result with a title and "Det här kan du nu"
function done(sid, got, max, text, extra = '') {
  const play = $(sid === 'quiz' ? 'q-play' : sid + '-play'); if (play) play.hidden = true;
  const el = $(sid === 'quiz' ? 'q-end' : sid + '-end');
  G.finish(sid, got, max, el, text);
  const box = el.querySelector('.done');
  box.insertAdjacentHTML('afterbegin', `<span class="badge">${LEARNED[sid][0]}</span>`);
  box.querySelector('button').insertAdjacentHTML('beforebegin', `${extra}<p class="learned"><b>Det här kan du nu:</b> ${LEARNED[sid][1]}</p>`);
  $(sid === 'quiz' ? 'q-count' : sid + '-count').textContent = '';
  window.scrollTo(0, 0);
}
const resultText = (got, max) => (got === max ? 'rätt på första försöket – full pott! 🏆' : got >= max * 0.7 ? 'rätt på första försöket. Snyggt!' : 'rätt på första försöket. Läs förklaringarna och kör igen – uppgifterna blandas.');
function reset(sid) {
  const end = $(sid === 'quiz' ? 'q-end' : sid + '-end'); end.innerHTML = '';
  const play = $(sid === 'quiz' ? 'q-play' : sid + '-play'); if (play) play.hidden = false;
}
// progress: one dot per task, with a symbol so colour is never alone
function dots(id, n) {
  const box = $(id); box.innerHTML = '<span></span>'.repeat(n);
  return (i, ok) => { const d = box.children[i]; if (!d) return; d.className = ok ? 'ok' : 'no'; d.textContent = ok ? '✓' : '✗'; };
}
// choices where only the first try counts: marks the right answer and the one picked
function oneTry(box, answers, cb) {
  box.innerHTML = ''; let answered = false;
  const bs = shuffle(answers.map((a, k) => [a, k])).map(([a, k]) => {
    const b = document.createElement('button'); b.type = 'button'; b.innerHTML = a; b.dataset.k = k;
    b.onclick = () => { if (answered) return; answered = true;
      bs.forEach((x) => { x.disabled = true; if (x.dataset.k === '0') x.classList.add('right'); else if (x === b) x.classList.add('wrong'); else x.classList.add('dim'); });
      if (k !== 0) sk('hint'); cb(k === 0, k); };
    box.append(b); return b;
  });
}
// drag an element onto one of several targets with a finger or the mouse; a plain tap/click/Enter calls onTap
function draggable(el, targets, onDrop, onTap, can = () => true) {
  let moved = false;            // a pointer already handled this press: ignore the click that may follow
  el.addEventListener('click', () => { if (moved) { moved = false; return; } if (can()) onTap(); });
  el.addEventListener('pointerdown', (e) => {
    if (!can() || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault(); const x0 = e.clientX, y0 = e.clientY; let over = null; let dragging = false; moved = false;
    try { el.setPointerCapture(e.pointerId); } catch { /* fine */ }
    const at = (ev) => targets().find((b) => { const r = b.getBoundingClientRect(); return !b.disabled && ev.clientX >= r.left - 6 && ev.clientX <= r.right + 6 && ev.clientY >= r.top - 10 && ev.clientY <= r.bottom + 10; });
    const move = (ev) => {
      const dx = ev.clientX - x0, dy = ev.clientY - y0;
      if (!dragging && Math.hypot(dx, dy) > 8) { dragging = true; el.classList.add('dragging'); }
      if (!dragging) return;
      el.style.transform = `translate(${dx}px,${dy}px)`; over = at(ev); targets().forEach((b) => b.classList.toggle('over', b === over));
    };
    const up = () => {
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      el.classList.remove('dragging'); el.style.transform = ''; targets().forEach((b) => b.classList.remove('over'));
      moved = true; setTimeout(() => { moved = false; }, 500);
      if (dragging) { if (over) onDrop(over); } else if (can()) onTap();
    };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
}
// put a phrase in a line as a highlighted element
function mark(line, phrase, html) {
  const k = line.lastIndexOf(phrase);
  return k < 0 ? esc(line) + ' ' + html : esc(line.slice(0, k)) + html + esc(line.slice(k + phrase.length));
}

// ---------- Station 1: words in the feed ----------
function startWords() {
  begin(); reset('words');
  const perBoard = 4, boards = 2, n = perBoard * boards; const mk = dots('words-dots', n);
  let pool = shuffle(SLANG.map((_, k) => k)); let board = 0; let got = 0; let task = 0; const missed = [];
  let selected = null; let items = []; let left = 0;
  const chat = $('words-chat'); const means = $('words-means');
  const show = () => {
    // missed phrases from the first chat come back in the second
    const back = missed.splice(0, 2); pool = pool.filter((k) => !back.includes(k));
    items = [...back, ...pool.splice(0, perBoard - back.length)];
    const extra = pool.splice(0, 1)[0];
    $('words-count').textContent = `chatt ${board + 1}/${boards}`; $('words-fb').textContent = ''; $('words-fb').className = 'feedback'; $('words-next').hidden = true;
    selected = null; left = items.length;
    const names = shuffle(PEOPLE);
    chat.innerHTML = items.map((k, j) => `<div class="bubble ${j % 2 ? 'me' : ''}"><small>${esc(names[j])}</small><span>${mark(SLANG[k][1], SLANG[k][0], `<button type="button" class="chip" data-k="${k}" aria-label="Uttrycket ${esc(SLANG[k][0])}">${esc(SLANG[k][0])}</button>`)}</span></div>`).join('');
    means.innerHTML = shuffle([...items, extra]).map((k) => `<button type="button" class="mean" data-k="${k}" lang="sv">${esc(SLANG[k][2])}</button>`).join('');
    const chips = [...chat.querySelectorAll('.chip')]; const targets = () => [...means.querySelectorAll('.mean:not(.used)')];
    const tries = {};
    const pick = (chip) => { chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip))); selected = chip; G.tone(520, 0.06, 0.06);
      $('words-fb').className = 'feedback'; $('words-fb').innerHTML = `Vad betyder <b lang="en">${esc(SLANG[+chip.dataset.k][0])}</b>? Tryck på en betydelse.`; };
    const drop = (chip, target) => {
      const k = +chip.dataset.k; const t = +target.dataset.k; const first = !(k in tries); tries[k] = (tries[k] || 0) + 1;
      if (k === t) {
        if (first) { got++; mk(task, true); task++; }
        chip.classList.add('right'); chip.disabled = true; chip.removeAttribute('aria-pressed'); target.classList.add('used', 'right'); target.disabled = true;
        target.innerHTML = `${OK} <span lang="en">${esc(SLANG[k][0])}</span> = ${esc(SLANG[k][2])}`;
        selected = null; left--;
        G.feedback($('words-fb'), true, `${OK} Rätt! ${esc(SLANG[k][3])}`);
        if (!left) { $('words-next').hidden = false; $('words-next').textContent = board < boards - 1 ? 'Nästa chatt' : 'Se resultatet'; }
      } else {
        if (first) { mk(task, false); task++; missed.push(k); }
        chip.classList.remove('shake'); void chip.offsetWidth; chip.classList.add('shake'); sk('hint');
        G.feedback($('words-fb'), false, `${NO} <b lang="en">${esc(SLANG[k][0])}</b> betyder inte "${esc(SLANG[t][2])}" här. Läs hela raden: <i lang="en">"${esc(SLANG[k][1])}"</i> – ${esc(SLANG[k][3])} Prova igen!`);
      }
    };
    chips.forEach((chip) => draggable(chip, targets, (t) => drop(chip, t), () => pick(chip), () => !chip.disabled));
    means.querySelectorAll('.mean').forEach((m) => m.addEventListener('click', () => { if (m.disabled) return; if (!selected) { $('words-fb').className = 'feedback'; $('words-fb').textContent = 'Välj först ett markerat uttryck i chatten.'; return; } drop(selected, m); }));
  };
  $('words-next').onclick = () => {
    board++; if (board < boards) { show(); window.scrollTo(0, 0); return; }
    done('words', got, n, resultText(got, n));
  };
  show();
}

// ---------- Station 2: chat or e-mail? ----------
function startReg() {
  begin(); reset('reg');
  $('reg-explore').hidden = false; $('reg-play').hidden = true; $('reg-dots').innerHTML = ''; $('reg-count').textContent = 'utforska';
  let ex = Math.floor(Math.random() * EXPLORE.length);
  const slider = $('reg-slider');
  const paint = () => {
    const e = EXPLORE[ex]; const lv = +slider.value;
    $('reg-what').innerHTML = `<b>Du vill säga:</b> ${esc(e.what)}`;
    $('reg-msg').className = 'msg ' + ['chatty', 'mid', 'mail'][lv];
    $('reg-msg').innerHTML = lv === 2 ? `<span class="mhead" lang="sv">Till: ${esc(e.v[2].split('\n')[0].replace(/^Dear |,$/g, ''))} · Ämne: ${esc(e.what.replace(/\.$/, ''))}</span>${esc(e.v[lv]).replace(/\n/g, '<br>')}` : esc(e.v[lv]).replace(/\n/g, '<br>');
    $('reg-note').innerHTML = `<b>${LEVELS[lv]}:</b> ${esc(e.notes[lv])}`;
    slider.setAttribute('aria-valuetext', LEVELS[lv]);
  };
  slider.value = 0; slider.oninput = () => { paint(); G.tone(400 + 120 * +slider.value, 0.05, 0.06); };
  $('reg-other').onclick = () => { ex = (ex + 1) % EXPLORE.length; slider.value = 0; paint(); };
  paint();
  $('reg-start').onclick = () => challenge();

  function challenge() {
    $('reg-explore').hidden = true; $('reg-play').hidden = false;
    const n = 5; const mk = dots('reg-dots', n);
    const dirs = shuffle(['t', 't', 't', 'f', 'f']); const tasks = shuffle(REG).slice(0, n).map((r, k) => ({ r, to: dirs[k] === 't' ? 'teacher' : 'friend', name: dirs[k] === 't' ? TEACHERS[Math.floor(Math.random() * TEACHERS.length)] : FRIENDS[Math.floor(Math.random() * FRIENDS.length)] }));
    let i = 0; let got = 0; let firstCheck = true; let sel = {};
    const rows = (t) => {
      const T = t.to === 'teacher';
      return [
        { key: 'g', label: 'Hälsning', opts: [
          [T ? `Dear ${t.name},` : `hey ${t.name} 👋`, null],
          [T ? `hey ${t.name} 👋` : `Dear ${t.name},`, T ? 'För ledigt till en lärare. "Dear" + namnet är det vanliga i ett mejl.' : 'Låter som ett brev – för stelt i en chatt med en kompis.'],
          ['To whom it may concern,', 'Används när du inte vet vem som läser – till exempel ett företag. Här vet du vem du skriver till.']] },
        { key: 'b', label: 'Meddelande', opts: [
          [T ? t.r[2] : t.r[1], null],
          [T ? t.r[1] : t.r[2], T ? 'Förkortningar, små bokstäver och emoji passar en kompis – inte ett mejl till läraren.' : 'Helt korrekt, men så stelt att kompisen undrar om något är fel 😄 I chatten är kort och ledigt rätt.'],
          [t.r[3], 'Låter som en order eller ett surt svar. "Could you please…" eller "Would it be possible…" gör det till en artig fråga – och även en kompis vill ha en vänlig ton.']] },
        { key: 'c', label: 'Avslutning', opts: [
          [T ? 'Kind regards,\nAlex' : 'cya 👋', null],
          [T ? 'cya 👋' : 'Kind regards,\nAlex', T ? 'För ledigt i ett mejl till läraren. "Kind regards" eller "Best wishes" + ditt namn.' : 'Ett mejl-avslut i en chatt låter stelt.'],
          ['Yours faithfully,\nAlex', 'Används i formella brev när du inte vet mottagarens namn (efter "Dear Sir or Madam").']] },
      ];
    };
    let R = [];
    const preview = () => {
      const t = tasks[i]; const parts = R.map((row) => (sel[row.key] == null ? '<span class="gap">…</span>' : esc(row.opts[sel[row.key]][0]).replace(/\n/g, '<br>')));
      $('reg-preview').className = 'msg ' + (t.to === 'teacher' ? 'mail' : 'chatty');
      $('reg-preview').innerHTML = t.to === 'teacher' ? `${parts[0]}<br>${parts[1]}<br>${parts[2]}` : `${parts[0]} ${parts[1]} ${parts[2]}`;
    };
    const show = () => {
      const t = tasks[i]; R = rows(t); sel = {}; firstCheck = true;
      $('reg-count').textContent = `${i + 1}/${n}`; $('reg-fb').textContent = ''; $('reg-fb').className = 'feedback'; $('reg-next').hidden = true; $('reg-check').hidden = false;
      const src = t.to === 'teacher' ? t.r[1] : t.r[2];
      $('reg-task').innerHTML = t.to === 'teacher'
        ? `Du vill fråga om <b>${esc(t.r[0])}</b>. I chatten skrev du: <span class="src chatty" lang="en">${esc(src)}</span> Gör om det till ett <b>mejl till din lärare ${esc(t.name)}</b>.`
        : `Du vill fråga om <b>${esc(t.r[0])}</b>. Till läraren skrev du: <span class="src mail" lang="en">${esc(src)}</span> Gör om det till ett <b>chattmeddelande till din kompis ${esc(t.name)}</b>.`;
      $('reg-plabel').textContent = t.to === 'teacher' ? `✉️ Mejl till ${t.name}` : `💬 Chatt med ${t.name}`;
      $('reg-slots').innerHTML = R.map((row) => `<div class="slot" data-row="${row.key}"><b>${row.label}</b><div class="opts" role="group" aria-label="${row.label}">${shuffle(row.opts.map((o, k) => k)).map((k) => `<button type="button" lang="en" data-k="${k}" aria-pressed="false">${esc(row.opts[k][0]).replace(/\n/g, ' ')}</button>`).join('')}</div><p class="why" hidden></p></div>`).join('');
      $('reg-slots').querySelectorAll('.slot').forEach((slot) => slot.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        if (slot.classList.contains('locked')) return;
        slot.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); sel[slot.dataset.row] = +b.dataset.k;
        slot.classList.remove('ok', 'bad'); slot.querySelector('.why').hidden = true; G.tone(480, 0.05, 0.06); preview();
      })));
      preview();
    };
    $('reg-check').onclick = () => {
      if (R.some((row) => sel[row.key] == null)) { $('reg-fb').className = 'feedback'; $('reg-fb').textContent = 'Välj en del på varje rad först.'; return; }
      let all = true;
      $('reg-slots').querySelectorAll('.slot').forEach((slot) => {
        const row = R.find((r) => r.key === slot.dataset.row); const k = sel[row.key]; const why = slot.querySelector('.why');
        if (k === 0) { slot.classList.add('ok', 'locked'); slot.classList.remove('bad'); why.hidden = true; slot.querySelector('b').innerHTML = `${OK} ${row.label}`; }
        else { all = false; slot.classList.add('bad'); why.hidden = false; why.innerHTML = `${NO} ${esc(row.opts[k][1])}`; }
      });
      if (firstCheck) { mk(i, all); if (all) got++; else sk('hint'); }
      firstCheck = false;
      if (all) {
        G.feedback($('reg-fb'), true, `${OK} Skickat! ${tasks[i].to === 'teacher' ? 'Hälsning med namnet, en artig fråga och ett avslut – så ser ett bra mejl ut.' : 'Kort och ledigt – precis som i en chatt med en kompis.'}`);
        $('reg-check').hidden = true; $('reg-next').hidden = false; $('reg-next').textContent = i < n - 1 ? 'Nästa' : 'Se resultatet';
      } else G.feedback($('reg-fb'), false, `${NO} Inte riktigt än – läs förklaringen på raden som är markerad med ✗ och byt.`);
    };
    $('reg-next').onclick = () => { i++; if (i < n) { show(); window.scrollTo(0, 0); return; } done('reg', got, n, 'meddelanden rätt på första försöket. ' + (got === n ? 'Du växlar stil som ett proffs! 🏆' : 'Tänk: vem läser – och vad vill jag att de ska göra?')); };
    show();
  }
}

// ---------- Station 3: the gaming chat ----------
function startGame() {
  begin(); reset('game');
  const n = 6; const mk = dots('game-dots', n); const tasks = shuffle(GAME).slice(0, n); const missed = [];
  let i = 0; let got = 0; let reprise = false; let queue = tasks;
  const lobby = $('game-lobby');
  const line = (who, html, cls = '') => { lobby.insertAdjacentHTML('beforeend', `<div class="line ${cls}">${who ? `<b style="color:${PLAYER_COLORS[who] || '#fde68a'}">${esc(who)}:</b> ` : ''}${html}</div>`); while (lobby.children.length > 7) lobby.firstElementChild.remove(); };
  lobby.innerHTML = ''; line('', '<i>Match found · Map: Frost Harbor · 5v5</i>', 'sys');
  const show = () => {
    const t = queue[i]; let ok = true;
    $('game-count').textContent = reprise ? `repris ${i + 1}/${queue.length}` : `${i + 1}/${n}`;
    $('game-fb').textContent = ''; $('game-fb').className = 'feedback'; $('game-next').hidden = true;
    line(t.who, mark(t.msg, t.term, `<mark>${esc(t.term)}</mark>`)); G.tone(760, 0.05, 0.05);
    $('game-q').innerHTML = `Vad betyder <b lang="en">${esc(t.term)}</b> här?`;
    G.choices($('game-choices'), [t.mean, ...t.bad].map(esc), () => {
      G.feedback($('game-fb'), true, `${OK} Rätt – <span lang="en">${esc(t.term)}</span> = ${esc(t.mean)}.`);
      later(() => {
        $('game-q').innerHTML = `Vad svarar du <b>${esc(t.who)}</b>?`; $('game-fb').textContent = ''; $('game-fb').className = 'feedback';
        G.choices($('game-choices'), [t.reply, ...t.no].map(en), () => {
          line('Du', esc(t.reply), 'me');
          if (!reprise) { mk(i, ok); if (ok) got++; else missed.push(t); }
          G.feedback($('game-fb'), true, `${OK} Bra svar! ${esc(t.why)}`);
          $('game-choices').querySelectorAll('button').forEach((b) => { b.disabled = true; });
          $('game-next').hidden = false; $('game-next').textContent = i < queue.length - 1 ? 'Nästa' : (reprise || !missed.length ? 'Se resultatet' : 'Repris: de du missade');
        }, () => { ok = false; G.feedback($('game-fb'), false, `${NO} Det svaret passar inte här. ${esc(t.why)} Prova ett annat svar.`); });
      }, 900);
    }, () => { ok = false; G.feedback($('game-fb'), false, `${NO} Nej. Tänk på vad som händer i chatten: <i lang="en">"${esc(t.msg)}"</i>. Prova igen!`); });
  };
  $('game-next').onclick = () => {
    i++;
    if (i < queue.length) { show(); return; }
    if (!reprise && missed.length) { reprise = true; queue = shuffle(missed); i = 0; line('', '<i>Next round</i>', 'sys'); show(); return; }
    done('game', got, n, resultText(got, n), '<p class="fine">Hamnar du i en otrevlig chatt: svara inte, blockera och rapportera.</p>');
  };
  show();
}

// ---------- Station 4: tone ----------
function startTone() {
  begin(); reset('tone');
  const n = 6; const mk = dots('tone-dots', n);
  // a mix: at least two of each kind
  const by = (k) => shuffle(TONE.filter((t) => t.tone === k));
  const items = shuffle([...by('sarc').slice(0, 2), ...by('pos').slice(0, 2), ...by('neg').slice(0, 2)]);
  let queue = items; let i = 0; let got = 0; let reprise = false; let answered = false; let hinted = false; const missed = [];
  const card = $('tone-card'); const bins = [...document.querySelectorAll('#tone-bins .bin')];
  const highlight = (t) => { let h = esc(t.comment); for (const s of t.sig) h = h.replace(esc(s), `<mark>${esc(s)}</mark>`); return h; };
  const accounts = ['daily.dev.news', 'kit.codes', 'bakeboss', 'runclub_k', 'gamer.patch', 'leo.skates', 'moviebuff22'];
  const show = () => {
    const t = queue[i]; answered = false; hinted = false;
    $('tone-count').textContent = reprise ? `repris ${i + 1}/${queue.length}` : `${i + 1}/${n}`;
    $('tone-post').innerHTML = `<header><span class="avatar" aria-hidden="true">${esc(accounts[i % accounts.length][0].toUpperCase())}</span><b>${esc(accounts[(i * 3) % accounts.length])}</b></header><p>${esc(t.post)}</p>`;
    card.innerHTML = `<small lang="sv">Kommentar</small><p>${esc(t.comment)}</p>`; card.style.transform = ''; card.classList.remove('settled');
    card.setAttribute('aria-label', `Kommentar: ${t.comment}`);
    bins.forEach((b) => { b.classList.remove('right', 'wrong', 'over'); b.disabled = false; });
    $('tone-fb').textContent = ''; $('tone-fb').className = 'feedback'; $('tone-next').hidden = true; $('tone-hint').hidden = false;
  };
  const choose = (bin) => {
    if (answered) return; answered = true; const t = queue[i]; const ok = bin === t.tone;
    if (!reprise) { mk(i, ok); if (ok) got++; else missed.push(t); }
    bins.forEach((b) => { b.disabled = true; if (b.dataset.bin === t.tone) b.classList.add('right'); else if (b.dataset.bin === bin) b.classList.add('wrong'); });
    card.querySelector('p').innerHTML = highlight(t); card.classList.add('settled');
    G.feedback($('tone-fb'), ok, ok ? `${OK} Rätt – ${TONE_BINS[t.tone].toLowerCase()}. ${esc(t.why)}` : `${NO} Det här är <b>${TONE_BINS[t.tone].toLowerCase()}</b>, inte ${TONE_BINS[bin].toLowerCase()}. Så här: ${esc(t.why)} Signalorden är markerade.`);
    $('tone-hint').hidden = true; $('tone-next').hidden = false;
    $('tone-next').textContent = i < queue.length - 1 ? 'Nästa' : (reprise || !missed.length ? 'Se resultatet' : 'Repris: de du missade');
  };
  bins.forEach((b) => { b.onclick = () => choose(b.dataset.bin); });
  draggable(card, () => bins, (b) => choose(b.dataset.bin), () => { $('tone-fb').className = 'feedback'; $('tone-fb').textContent = 'Dra kommentaren till ett fack – eller tryck på facket.'; }, () => !answered);
  $('tone-hint').onclick = () => {
    if (answered || hinted) return; hinted = true; sk('hint'); card.querySelector('p').innerHTML = highlight(queue[i]);
    $('tone-fb').className = 'feedback'; $('tone-fb').innerHTML = '💡 De markerade orden bär tonen. Fråga dig: <b>passar orden situationen i inlägget?</b> Positiva ord om något dåligt = ofta sarkasm. 🙄 🙃 😐 och "/s" är vanliga signaler.';
  };
  $('tone-next').onclick = () => {
    i++;
    if (i < queue.length) { show(); return; }
    if (!reprise && missed.length) { reprise = true; queue = shuffle(missed); i = 0; show(); return; }
    done('tone', got, n, resultText(got, n), '<p class="profile"><b>Diskutera:</b> Hur hörs sarkasm när någon pratar – och varför är den svårare att upptäcka i text?</p>');
  };
  show();
}

// ---------- Station 5: chat with Sam ----------
const AI_URL = 'https://api.shipholm.com/ai/slangsnack';
let aiDown = false;                      // after one failure, Sam stays on the script for this visit
// Sam's persona is the app's instruction on the platform (enable_web_ai), not sent from the page:
// the page sends only the chat itself, as turns.
function samTurns(history, wrap) {
  const msgs = history.slice(-10).map(([who, t]) => ({ role: who === 'Sam' ? 'assistant' : 'user', content: String(t).slice(0, 300) }));
  if (wrap && msgs.length && msgs[msgs.length - 1].role === 'user') msgs[msgs.length - 1].content += '\n\n(Sam: this is your last message – say politely that you have to go now.)';
  return msgs;
}
async function askAi(history, wrap) {
  if (aiDown || !window.fetch) throw new Error('offline');
  const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 9000);
  try {
    const r = await fetch(AI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: samTurns(history, wrap) }), signal: ctl.signal });
    if (!r.ok) throw new Error('status ' + r.status);
    const j = await r.json(); const text = typeof j?.text === 'string' ? j.text.trim() : '';
    if (!text) throw new Error('empty');
    return text.slice(0, 400);
  } catch (e) { aiDown = true; throw e; } finally { clearTimeout(timer); }
}
// what a typed reply does, as a strategy
function strategyOf(text, last) {
  const t = ` ${text.toLowerCase().replace(/[’]/g, "'")} `;
  if (/[åäö]|\b(jag|och|inte|vad|hej|tack|nej|är)\b/.test(t)) return 'swedish';
  if (/\b(idc|whatever|shut up|boring|stupid|trash|who cares)\b/.test(t)) return 'poor';
  if (/\b(bye|see you|see ya|cya|talk (to you )?later|ttyl|gotta go|got to go|have to go|nice (talking|chatting)|good ?night|night|take care)\b/.test(t)) return 'close';
  if (/what does|what do you mean|what('s| is) .{1,20} mean|\bmeaning\b|explain|sorry\?|say (it|that) again|\bmean\?/.test(t)) return 'clarify';
  if (t.includes('?')) return 'follow';
  const words = t.trim().split(/\s+/).filter((w) => /[a-z]/.test(w));
  if (/\b(cool|nice|wow|same|really|oh|haha|lol|great|awesome|i see|me too|sounds (fun|good|great|cool)|that's (cool|nice|great|sad|annoying|awful)|no way|oh no)\b/.test(t)) return 'confirm';
  if (words.length >= 3) return 'share';
  return 'poor';
}
const GENERIC = {
  confirm: 'Haha, right? 😄', follow: 'Hmm, good question! I\'d say it depends 😄', share: 'Oh cool, I didn\'t know that!',
  clarify: 'Oh sorry – I\'ll say it more simply.', close: 'Haha wait, don\'t go yet! 😄', poor: 'Um… okay 😅',
};
const COACH_TYPED = {
  confirm: 'Du bekräftade – Sam märker att du lyssnar.', follow: 'Du ställde en fråga – samtalet fortsätter.', share: 'Du berättade något eget – bra bidrag.',
  clarify: 'Du bad om en förklaring – en strategi alla använder.', close: 'Du avslutade artigt.',
  poor: 'Kort svar – Sam får svårt att fortsätta. Prova en följdfråga ("What about you?") eller berätta något eget.',
};
function startSam() {
  begin(); reset('sam');
  const turns = 5; let turn = 0; let good = 0; let busy = false; let aiMode = false;
  const used = new Set(); const history = [];
  const store = G.store; const lastTopic = store.get('samTopic', -1);
  let si = Math.floor(Math.random() * SCRIPTS.length); if (si === lastTopic) si = (si + 1) % SCRIPTS.length; store.set('samTopic', si);
  const S = SCRIPTS[si];
  const chat = $('sam-chat'); chat.innerHTML = ''; $('sam-coach').textContent = ''; $('sam-input').value = '';
  const goals = () => { $('sam-goals').innerHTML = Object.entries(STRATS).map(([k, [name, tip]]) => `<span class="goal ${used.has(k) ? 'on' : ''}" title="${esc(tip)}">${used.has(k) ? '✓' : '○'} ${name}</span>`).join(''); };
  goals(); $('sam-goals').hidden = false; $('sam-aim').hidden = false; $('sam-tiplist').hidden = true; $('sam-tips').setAttribute('aria-expanded', 'false');
  $('sam-tiplist').innerHTML = Object.values(STRATS).map(([name, tip]) => `<li><b>${esc(name)}:</b> ${esc(tip)}</li>`).join('');
  $('sam-tips').onclick = () => { const open = $('sam-tiplist').hidden; $('sam-tiplist').hidden = !open; $('sam-tips').setAttribute('aria-expanded', String(open)); if (open) sk('hint'); };
  const bubble = (who, text, ai) => {
    const d = document.createElement('div'); d.className = 'bubble ' + (who === 'you' ? 'me' : '');
    d.innerHTML = `<small lang="sv">${who === 'you' ? 'Du' : 'Sam'}${ai ? ' <b class="ai">AI</b>' : ''}</small><span></span>`;
    d.querySelector('span').textContent = text; chat.append(d);
    // only the latest messages stay on screen, so the chat never needs a scroll box of its own
    const all = [...chat.querySelectorAll('.bubble:not(.typing)')]; all.forEach((x, k) => { x.hidden = k < all.length - 5; });
    history.push([who === 'you' ? 'Pupil' : 'Sam', text]);
    if (who !== 'you') G.tone(700, 0.05, 0.07);
  };
  const typing = (on) => { chat.querySelector('.typing')?.remove(); if (on) { chat.insertAdjacentHTML('beforeend', '<div class="bubble typing" aria-label="Sam skriver"><span>Sam skriver…</span></div>'); } };
  const lock = (on) => { busy = on; $('sam-replies').querySelectorAll('button').forEach((b) => { b.disabled = on; }); $('sam-send').disabled = on; $('sam-input').disabled = on; $('sam-mic').disabled = on; };
  const count = () => { $('sam-count').textContent = `${Math.min(turn + 1, turns)}/${turns}`; };
  const replies = () => {
    const box = $('sam-replies'); box.innerHTML = ''; const last = turn === turns - 1;
    const opts = aiMode ? (last ? [FREE_CLOSE, ...FREE_REPLIES.slice(0, 2)] : FREE_REPLIES).map(([t, s]) => [t, s, null, null]) : shuffle(S.turns[turn].opts);
    for (const o of opts) { const b = document.createElement('button'); b.type = 'button'; b.textContent = o[0]; b.onclick = () => { if (!busy) answer(o[0], o[1], aiMode ? null : o); }; box.append(b); }
  };
  const coach = (ok, strat, text) => {
    const c = $('sam-coach'); c.className = 'coach ' + (ok ? 'ok' : 'no');
    c.innerHTML = `${ok ? OK : NO} ${ok && STRATS[strat] ? `<b>${STRATS[strat][0]}.</b> ` : ''}${esc(text)}`;
  };
  const end = () => {
    later(() => {
      const list = [...used].map((k) => STRATS[k][0]); $('sam-goals').hidden = true; $('sam-aim').hidden = true; $('sam-tiplist').hidden = true;
      done('sam', good, turns, 'svar som höll igång samtalet. ' + (good === turns ? 'Du är en riktig samtalspartner! 🏆' : 'Prova igen – Sam pratar om något annat nästa gång.'),
        `<p class="profile">Strategier du använde: ${list.length ? list.map(esc).join(', ') : 'inga än'}. ${list.length < 5 ? `Kvar att prova: ${Object.keys(STRATS).filter((k) => !used.has(k)).map((k) => STRATS[k][0]).join(', ')}.` : 'Alla fem! 🏆'}</p>`);
    }, 1600);
  };
  // after a reply: count it, then let Sam answer (AI when it works, else the script)
  async function answer(text, strat, opt) {
    if (busy) return;
    const last = turn === turns - 1;
    if (strat === 'swedish') { bubble('you', text); coach(false, null, 'Försök skriva på engelska – det gör inget om det blir fel!'); lock(true); typing(true); later(() => { typing(false); bubble('sam', 'Sorry, I don\'t speak Swedish 😅 Can you try in English?'); lock(false); }, 700); return; }
    bubble('you', text); lock(true); $('sam-replies').innerHTML = '';
    const ok = strat !== 'poor'; if (ok) { good++; used.add(strat); } else sk('hint');
    coach(ok, strat, opt ? opt[3] : COACH_TYPED[strat]); goals();
    typing(true);
    let reply = null; let ai = false;
    if (!opt || aiMode) { try { reply = await askAi(history, turn === turns - 2); ai = true; } catch { reply = null; } }
    const e = epoch; await new Promise((r) => setTimeout(r, ai ? 200 : 800)); if (e !== epoch) return;
    typing(false);
    if (ai) { aiMode = true; bubble('sam', reply, true); }
    else {
      aiMode = false;
      // a chip gets its own answer; a typed reply gets Sam's explanation of the slang, or a neutral answer
      const node = S.turns[turn]; const match = opt || (strat === 'clarify' ? node.opts.find((o) => o[1] === 'clarify') : null);
      bubble('sam', match ? match[2] : (last && strat === 'close' ? 'You too! Bye! 👋' : GENERIC[strat]));
    }
    turn++;
    if (last || turn >= turns) { end(); return; }
    count();
    if (!ai) { const e2 = epoch; await new Promise((r) => setTimeout(r, 700)); if (e2 !== epoch) return; bubble('sam', S.turns[turn].sam); }
    replies(); lock(false);
  }
  $('sam-form').onsubmit = (ev) => {
    ev.preventDefault(); const text = $('sam-input').value.trim(); if (!text || busy) return;
    $('sam-input').value = ''; answer(text, strategyOf(text, turn === turns - 1), null);
  };
  // speaking instead of typing (Shipholm Talk), only when it is there and allowed
  const mic = $('sam-mic'); const note = $('sam-micnote'); let rec = null;
  const talk = window.ShipholmTalk;
  mic.hidden = !talk; note.hidden = !talk; if (talk) note.textContent = talk.notice || 'När du pratar in skickas ljudet för att bli text och svar. Inget sparas.';
  mic.textContent = '🎤'; mic.setAttribute('aria-label', 'Prata in ett svar');
  mic.onclick = async () => {
    if (busy && !rec) return;
    if (!rec) {
      try { rec = await talk.start(); mic.textContent = '■'; mic.setAttribute('aria-label', 'Sluta prata och skicka'); mic.classList.add('rec'); }
      catch { rec = null; mic.hidden = true; note.hidden = false; note.textContent = 'Mikrofonen går inte att använda här – skriv ditt svar i stället.'; }
      return;
    }
    const r = rec; rec = null; mic.textContent = '🎤'; mic.classList.remove('rec'); mic.setAttribute('aria-label', 'Prata in ett svar'); lock(true); typing(true);
    const e = epoch;
    try {
      const res = await r.ask({ messages: samTurns(history, false), voice: 'alma', speed: 1, speak: true });
      if (e !== epoch) return; typing(false);
      const heard = (res?.heard || '').trim();
      if (!heard) { lock(false); note.textContent = 'Jag hörde inget – prova igen eller skriv.'; return; }
      lock(false); const strat = strategyOf(heard, turn === turns - 1);
      if (strat === 'swedish' || !res?.text) { answer(heard, strat, null); return; }
      // count the spoken turn, show Sam's spoken answer
      const last = turn === turns - 1; bubble('you', heard); const ok = strat !== 'poor'; if (ok) { good++; used.add(strat); } else sk('hint');
      coach(ok, strat, COACH_TYPED[strat]); goals(); aiMode = true; bubble('sam', String(res.text).slice(0, 400), true);
      if (res.audio && G.store.get('sound', true)) { try { (res.audio.play ? res.audio : new Audio(String(res.audio))).play().catch(() => {}); } catch { /* text is shown anyway */ } }
      turn++; if (last || turn >= turns) { lock(true); end(); return; }
      count(); replies();
    } catch {
      if (e !== epoch) return; typing(false); lock(false); note.textContent = 'Det gick inte att prata in just nu – skriv ditt svar i stället.';
    }
  };
  G.cleanups.push(() => { rec = null; });
  count(); lock(true); typing(true);
  later(() => { typing(false); bubble('sam', S.turns[0].sam); replies(); lock(false); }, 600);
}

// ---------- The final quiz: one try, an explanation every time, the missed ones come back ----------
function startQuiz() {
  begin(); reset('quiz');
  const n = 8; const mk = dots('q-dots', n); let queue = shuffle(QUIZ).slice(0, n); let i = 0; let got = 0; let reprise = false; const missed = [];
  const show = () => {
    const [q, ...rest] = queue[i]; const why = rest[3];
    $('q-count').textContent = reprise ? `repris ${i + 1}/${queue.length}` : `${i + 1}/${n}`; $('q-text').innerHTML = q; $('q-fb').textContent = ''; $('q-fb').className = 'feedback'; $('q-next').hidden = true;
    oneTry($('q-choices'), rest.slice(0, 3), (ok) => {
      if (!reprise) { mk(i, ok); if (ok) got++; else missed.push(queue[i]); }
      G.feedback($('q-fb'), ok, `${ok ? OK + ' Rätt!' : NO + ' Inte rätt – rätt svar är markerat med ✓.'} ${why}`);
      $('q-next').hidden = false; $('q-next').textContent = i < queue.length - 1 ? 'Nästa fråga' : (reprise || !missed.length ? 'Se resultatet' : 'Repris: de du missade');
    });
  };
  $('q-next').onclick = () => {
    i++; if (i < queue.length) { show(); return; }
    if (!reprise && missed.length) { reprise = true; queue = shuffle(missed); i = 0; show(); return; }
    done('quiz', got, n, resultText(got, n));
  };
  show();
}
