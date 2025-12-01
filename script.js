
(function(){
  const chapterSelect = document.getElementById('chapterSelect');
  const startBtn = document.getElementById('startBtn');
  const quizSection = document.getElementById('quiz');
  const setupSection = document.getElementById('setup');
  const questionText = document.getElementById('questionText');
  const optionsDiv = document.getElementById('options');
  const currentNum = document.getElementById('currentNum');
  const totalNum = document.getElementById('totalNum');
  const nextBtn = document.getElementById('nextBtn');
  const quitBtn = document.getElementById('quitBtn');
  const resultsSection = document.getElementById('results');
  const scoreText = document.getElementById('scoreText');
  const restartBtn = document.getElementById('restartBtn');
  const reviewDiv = document.getElementById('review');
  const highscoreContainer = document.getElementById('highscoreContainer');
  const studentNameInput = document.getElementById('studentName');
  const leaderboardContainer = document.getElementById('leaderboardContainer');
  const leaderboardResults = document.getElementById('leaderboardResults');
  const progressContainer = document.getElementById('progress');

  /* create progress bar */
  const progressBar = document.createElement('div');
  progressBar.className = 'progressBar';
  progressBar.innerHTML = '<div class="progressFill" id="progressFill"></div>';
  if (progressContainer) progressContainer.appendChild(progressBar);
  const progressFill = document.getElementById('progressFill');

  /* confetti canvas created dynamically so no HTML edits required */
  const confettiCanvas = document.createElement('canvas');
  confettiCanvas.id = 'confettiCanvas';
  document.body.appendChild(confettiCanvas);
  const confettiCtx = confettiCanvas.getContext ? confettiCanvas.getContext('2d') : null;
  function resizeCanvas(){ confettiCanvas.width = window.innerWidth; confettiCanvas.height = window.innerHeight; }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  /* data */
  const data = window.QUIZ_DATA && window.QUIZ_DATA.chapters ? window.QUIZ_DATA.chapters : [];
  if (!data.length) {
    chapterSelect.innerHTML = '<option>No chapters found</option>';
    startBtn.disabled = true;
    return;
  }

  /* populate chapters */
  data.forEach((ch, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = `${ch.title} (${ch.questions.length} q)`;
    chapterSelect.appendChild(opt);
  });

  /* state */
  let state = { chapterIndex:0, questionIndex:0, score:0, answers:[], studentName:'' };

  /* WebAudio helpers (tiny synth sounds) */
  const AudioSys = (function(){
    let ctx = null;
    function ensure(){ if(!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); return ctx; }
    function tone(freq=440, duration=0.08, type='sine', gain=0.06, when=0){
      const c = ensure();
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.value = gain;
      o.connect(g); g.connect(c.destination);
      o.start(c.currentTime + when); o.stop(c.currentTime + when + duration);
    }
    function burst(freqs=[420,540,660], duration=0.28){ const c = ensure(); freqs.forEach((f,i)=>{ const o=c.createOscillator(); const g=c.createGain(); o.type='sine'; o.frequency.value=f; g.gain.value=0.07; o.connect(g); g.connect(c.destination); o.start(c.currentTime + i*0.02); o.stop(c.currentTime + duration + i*0.02); }); }
    function buzz(duration=0.18){ const c=ensure(); const o=c.createOscillator(); const g=c.createGain(); o.type='triangle'; o.frequency.value=120; g.gain.value=0.16; o.connect(g); g.connect(c.destination); o.start(); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration); o.stop(c.currentTime + duration + 0.02); }
    return { tone, burst, buzz };
  })();

  /* confetti system */
  let confetti = [];
  function spawnConfetti(amount=80){
    if(!confettiCtx) return;
    for(let i=0;i<amount;i++){
      confetti.push({
        x: Math.random()*confettiCanvas.width,
        y: Math.random()*-confettiCanvas.height*0.25,
        vx: (Math.random()-0.5)*3,
        vy: 2 + Math.random()*4,
        size: 6 + Math.random()*8,
        angle: Math.random()*360,
        angularVel: (Math.random()-0.5)*0.2,
        color: `hsl(${Math.floor(Math.random()*360)}, 85%, 60%)`
      });
    }
  }
  function drawConfetti(){
    if(!confettiCtx) return;
    confettiCtx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
    for(let i=confetti.length-1;i>=0;i--){
      const p = confetti[i];
      p.x += p.vx; p.y += p.vy; p.angle += p.angularVel;
      confettiCtx.save();
      confettiCtx.translate(p.x,p.y);
      confettiCtx.rotate(p.angle);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
      confettiCtx.restore();
      if(p.y > confettiCanvas.height + 20) confetti.splice(i,1);
    }
  }
  (function loop(){ requestAnimationFrame(loop); drawConfetti(); })();

  /* highscore & leaderboard helpers (per-chapter) */
  function loadHighScore(idx){ try{ const v = localStorage.getItem(`highscore_ch_${idx}`); return v?Number(v):null; }catch(e){ return null; } }
  function showHighScore(idx){ const v = loadHighScore(idx); highscoreContainer.textContent = v!==null ? `Highscore: ${v}/${data[idx].questions.length}` : ''; showLeaderboard(idx); }
  function loadLeaderboard(idx){ try{ const raw = localStorage.getItem(`leaderboard_ch_${idx}`); return raw? JSON.parse(raw): []; }catch(e){ return []; } }
  function saveLeaderboard(idx, arr){ try{ localStorage.setItem(`leaderboard_ch_${idx}`, JSON.stringify(arr)); }catch(e){} }
  function showLeaderboard(idx){
    if(!leaderboardContainer) return;
    const arr = loadLeaderboard(idx);
    if(!arr.length){ leaderboardContainer.textContent = 'No top scores yet.'; return; }
    leaderboardContainer.innerHTML = '<strong>Top scores</strong>';
    const ol = document.createElement('ol');
    arr.slice(0,5).forEach(item=>{
      const li = document.createElement('li');
      li.textContent = `${item.name} — ${item.score}`;
      ol.appendChild(li);
    });
    leaderboardContainer.appendChild(ol);
  }
  function showLeaderboardResults(idx){
    if(!leaderboardResults) return;
    const arr = loadLeaderboard(idx);
    leaderboardResults.innerHTML = '';
    if(!arr.length){ leaderboardResults.textContent = 'No scores yet.'; return; }
    arr.forEach((item,i)=>{
      const div = document.createElement('div');
      div.className = 'leaderItem';
      const date = new Date(item.date);
      div.innerHTML = `<strong>${i+1}. ${item.name}</strong> — ${item.score} <span style="float:right;opacity:.7;font-size:.85rem">${date.toLocaleString()}</span>`;
      leaderboardResults.appendChild(div);
    });
  }

  /* populate initial highscore */
  showHighScore(0);
  chapterSelect.addEventListener('change', ()=> showHighScore(Number(chapterSelect.value)));

  /* event listeners */
  startBtn.addEventListener('click', ()=>{
    const name = studentNameInput.value.trim();
    if(!name){ alert('Please enter your name'); studentNameInput.focus(); return; }
    state.studentName = name;
    startQuiz(Number(chapterSelect.value));
    AudioSys.tone(660, .08, 'sine', .06);
  });

  quitBtn.addEventListener('click', ()=>{
    if(confirm('Quit the quiz and return to chapters?')) resetToSetup();
  });

  restartBtn.addEventListener('click', resetToSetup);

  nextBtn.addEventListener('click', ()=> {
    animateQuestionOut().then(()=>{
      const chapter = data[state.chapterIndex];
      if(state.questionIndex < chapter.questions.length - 1){
        state.questionIndex++;
        renderQuestion();
      } else {
        finishQuiz();
      }
    });
  });

  /* start/reset */
  function startQuiz(idx){
    state.chapterIndex = idx;
    state.questionIndex = 0;
    state.score = 0;
    state.answers = [];
    setupSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    quizSection.classList.remove('hidden');
    renderQuestion();
  }
  function resetToSetup(){
    quizSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    setupSection.classList.remove('hidden');
    showHighScore(Number(chapterSelect.value));
  }

  /* render with entrance animation */
  function renderQuestion(){
    const chapter = data[state.chapterIndex];
    const q = chapter.questions[state.questionIndex];

    // progress UI
    currentNum.textContent = state.questionIndex + 1;
    totalNum.textContent = chapter.questions.length;
    const percent = Math.round(((state.questionIndex) / Math.max(1, chapter.questions.length)) * 100);
    if(progressFill) progressFill.style.width = `${percent}%`;

    // question card animation
    const card = document.getElementById('questionCard');
    card.style.opacity = 0;
    card.style.transform = 'translateY(8px) scale(.996)';
    setTimeout(()=>{ card.style.opacity = 1; card.style.transform = 'translateY(0) scale(1)'; }, 18);

    questionText.textContent = q.question;
    optionsDiv.innerHTML = '';

    q.options.forEach((opt,i)=>{
      const b = document.createElement('button');
      b.className = 'optionBtn';
      b.textContent = opt;
      b.dataset.index = i;
      b.addEventListener('click', ()=> selectAnswer(i, b));
      b.style.opacity = 0;
      b.style.transform = 'translateX(-10px)';
      optionsDiv.appendChild(b);
      setTimeout(()=>{ b.style.opacity = 1; b.style.transform = 'translateX(0)'; }, 80 + i*60);
    });

    nextBtn.disabled = true;
    // focus first
    setTimeout(()=> { const f = optionsDiv.querySelector('button'); if(f) f.focus(); }, 220);
  }

  /* animate out before next question */
  function animateQuestionOut(){
    return new Promise(res=>{
      const card = document.getElementById('questionCard');
      card.style.transition = 'transform .28s ease, opacity .22s ease';
      card.style.transform = 'translateX(-12px) scale(.99)';
      card.style.opacity = 0;
      setTimeout(()=>{ card.style.transition=''; card.style.transform=''; card.style.opacity=''; res(); }, 260);
    });
  }

  /* select answer logic */
  function selectAnswer(selectedIndex, btnEl){
    const chapter = data[state.chapterIndex];
    const q = chapter.questions[state.questionIndex];
    const correctIndex = q.answer;

    const optionButtons = Array.from(optionsDiv.querySelectorAll('button'));
    optionButtons.forEach(b=>{ b.disabled = true; b.setAttribute('aria-disabled','true') });

    if(selectedIndex === correctIndex){
      btnEl.classList.add('correct');
      state.score++;
      AudioSys.burst([560,720,900], .28);
      spawnConfetti(16);
    } else {
      btnEl.classList.add('wrong');
      const corr = optionButtons.find(b=>Number(b.dataset.index)===correctIndex);
      if(corr) corr.classList.add('correct');
      AudioSys.buzz(.22);
    }

    state.answers[state.questionIndex] = { selected: selectedIndex, correct: correctIndex, q };

    // enable next
    nextBtn.disabled = false;

    // progress to next step
    const chapterLen = chapter.questions.length;
    const nextPercent = Math.round(((state.questionIndex + 1) / chapterLen) * 100);
    setTimeout(()=> { if(progressFill) progressFill.style.width = `${nextPercent}%`; }, 160);

    AudioSys.tone(760, .04, 'sine', .05);
  }

  /* finish quiz */
  function finishQuiz(){
    quizSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');
    const chapter = data[state.chapterIndex];
    scoreText.textContent = `You scored ${state.score} out of ${chapter.questions.length}`;

    // save highscore per chapter
    try{
      const key = `highscore_ch_${state.chapterIndex}`;
      const prev = loadHighScore(state.chapterIndex);
      if(prev === null || state.score > prev) localStorage.setItem(key, String(state.score));
    }catch(e){}

    // update leaderboard: store {name, score, date}
    try{
      const idx = state.chapterIndex;
      const list = loadLeaderboard(idx);
      list.push({ name: state.studentName || 'Anonymous', score: state.score, date: Date.now() });
      list.sort((a,b)=> b.score - a.score || b.date - a.date);
      saveLeaderboard(idx, list.slice(0,20));
    }catch(e){}

    // show leaderboard & results
    showLeaderboard(state.chapterIndex);
    showLeaderboardResults(state.chapterIndex);

    // review UI
    reviewDiv.innerHTML = '';
    state.answers.forEach((ans,i)=>{
      const w = document.createElement('div'); w.className = 'reviewItem';
      const h = document.createElement('h3'); h.textContent = `${i+1}. ${ans.q.question}`;
      w.appendChild(h);
      ans.q.options.forEach((opt,j)=>{
        const d = document.createElement('div'); d.textContent = opt;
        d.style.padding = '.3rem';
        if(j === ans.correct) d.style.background = 'rgba(16,185,129,0.12)';
        if(j === ans.selected && j !== ans.correct) d.style.background = 'rgba(239,68,68,0.08)';
        w.appendChild(d);
      });
      reviewDiv.appendChild(w);
    });

    showHighScore(state.chapterIndex);

    // celebration & final progress
    const passRatio = state.score / chapter.questions.length;
    if(passRatio >= 0.5){
      spawnConfetti(140);
      AudioSys.burst([420,540,720,880], .85);
    } else {
      spawnConfetti(40);
      AudioSys.buzz(.45);
    }
    if(progressFill) progressFill.style.width = '100%';
  }

  /* keyboard accessibility for options */
  document.addEventListener('keydown', e=>{
    if(quizSection.classList.contains('hidden')) return;
    const opts = Array.from(optionsDiv.querySelectorAll('button:not([disabled])'));
    if(!opts.length) return;
    const active = document.activeElement;
    const idx = opts.indexOf(active);
    if(e.key === 'ArrowDown'){ e.preventDefault(); opts[(idx+1) % opts.length].focus(); }
    if(e.key === 'ArrowUp'){ e.preventDefault(); opts[(idx-1+opts.length) % opts.length].focus(); }
    if(e.key === 'Enter' && active && active.classList.contains('optionBtn')) active.click();
  });

  /* INIT UI */
  showHighScore(0);
})();
