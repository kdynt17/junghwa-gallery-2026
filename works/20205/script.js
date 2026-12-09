(() => {
  const $ = (selector) => document.querySelector(selector);
  const localDate = new Date();
  const todayKey = `${localDate.getFullYear()}-${String(localDate.getMonth() + 1).padStart(2, '0')}-${String(localDate.getDate()).padStart(2, '0')}`;
  const storageKey = 'focusmate-v1';
  const defaults = { goal: 120, day: todayKey, seconds: 0, sessions: 0 };
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { saved = {}; }
  const state = { ...defaults, ...saved };
  if (state.day !== todayKey) { state.day = todayKey; state.seconds = 0; state.sessions = 0; }

  let elapsed = 0;
  let startedAt = 0;
  let tickHandle = null;
  let audioContext = null;
  let soundSource = null;
  let soundGain = null;
  let soundEnabled = false;
  let selectedSound = 'rain';
  let micStream = null;
  let analyser = null;
  let micContext = null;
  let noiseSince = 0;
  let sessionCounted = false;
  let toastHandle = null;

  const date = new Date();
  $('#todayDate').textContent = new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }).format(date);
  $('#goalInput').value = state.goal;
  $('#sideGoal').textContent = `${state.goal >= 60 ? `${Math.floor(state.goal / 60)}시간${state.goal % 60 ? ` ${state.goal % 60}분` : ''}` : `${state.goal}분`} 집중하기`;

  function persist() { localStorage.setItem(storageKey, JSON.stringify(state)); }
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastHandle);
    toastHandle = setTimeout(() => toast.classList.remove('show'), 2500);
  }
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}<span>:</span>${String(secs).padStart(2, '0')}`;
  }
  function currentSeconds() { return elapsed + (startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0); }
  function goalSeconds() { return Math.max(10, Number(state.goal) || 120) * 60; }
  function render() {
    const current = currentSeconds();
    const total = state.seconds + current;
    const percent = Math.min(100, Math.floor(total / goalSeconds() * 100));
    $('#timerDisplay').innerHTML = formatTime(current);
    $('#todayFocus').textContent = `${Math.floor(total / 60)}분`;
    $('#goalSummary').textContent = `${state.goal}분`;
    $('#goalPercent').textContent = `${percent}%`;
    $('#progressFill').style.width = `${percent}%`;
    const remaining = Math.max(0, state.goal - Math.floor(total / 60));
    $('#goalRemaining').textContent = remaining ? `목표까지 ${remaining}분 남았어요` : '오늘의 목표를 달성했어요!';
    $('#statsTime').innerHTML = `${Math.floor(total / 60)}<span>분</span>`;
    $('#sessionCount').innerHTML = `${state.sessions + (current > 0 && sessionCounted ? 1 : 0)}<span>회</span>`;
    $('#rewardPoints').textContent = Math.min(state.goal, Math.floor(total / 60));
    $('#seedFill').style.width = `${percent}%`;
    $('#todayBar').style.height = `${Math.max(8, Math.min(100, percent))}%`;
    $('#rewardMessage').innerHTML = percent >= 100 ? '오늘의 목표를 해냈어요. 정말 잘했어요! <span>♡</span>' : (current > 0 || total > 0 ? '집중의 씨앗이 조금씩 자라고 있어요 <span>♡</span>' : '집중을 시작하면 씨앗이 자라요 <span>♡</span>');
    const degrees = Math.min(360, Math.round((current % 3600) / 3600 * 360));
    $('#timerRing').style.background = `conic-gradient(#8ba58c ${degrees}deg,#eaf0e9 ${degrees}deg 360deg)`;
  }
  function updateTimerUI(running) {
    $('body').classList.toggle('is-running', running);
    $('#startLabel').textContent = running ? '집중 중' : (currentSeconds() ? '집중 이어하기' : '집중 시작');
    $('#startBtn').querySelector('.play-icon').textContent = running ? '●' : '▶';
    $('#pauseBtn').hidden = !running;
    $('#timerStatus').textContent = running ? 'FOCUSING NOW' : (currentSeconds() ? 'SESSION PAUSED' : 'READY TO FOCUS');
    $('#timerCaption').textContent = running ? '좋아요, 지금 흐름을 이어가요' : (currentSeconds() ? '잠시 쉬고 다시 이어가도 괜찮아요' : '집중할 시간을 만들어보세요');
  }
  function finishSession() {
    const current = currentSeconds();
    if (current >= 60 && !sessionCounted) { state.sessions += 1; sessionCounted = true; }
    state.seconds += current;
    elapsed = 0;
    sessionCounted = false;
    persist();
    render();
  }
  function stopMic() {
    if (micStream) micStream.getTracks().forEach((track) => track.stop());
    micStream = null;
    analyser = null;
    if (micContext) micContext.close().catch(() => {});
    micContext = null;
    noiseSince = 0;
  }
  async function beginMicMonitor() {
    if (!navigator.mediaDevices?.getUserMedia) return;
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: false });
      micContext = new (window.AudioContext || window.webkitAudioContext)();
      const input = micContext.createMediaStreamSource(micStream);
      analyser = micContext.createAnalyser();
      analyser.fftSize = 512;
      input.connect(analyser);
      monitorNoise();
    } catch {
      showToast('마이크 권한이 없어 소리 감지를 사용할 수 없어요. 타이머는 계속 작동해요.');
    }
  }
  function monitorNoise() {
    if (!analyser || !startedAt) return;
    const samples = new Uint8Array(analyser.fftSize);
    analyser.getByteTimeDomainData(samples);
    let sum = 0;
    for (const sample of samples) { const value = (sample - 128) / 128; sum += value * value; }
    const rms = Math.sqrt(sum / samples.length);
    if (Date.now() - startedAt > 2000 && rms > 0.18) {
      if (!noiseSince) noiseSince = Date.now();
      if (Date.now() - noiseSince >= 1800) {
        pauseTimer(true);
        return;
      }
    } else noiseSince = 0;
    requestAnimationFrame(monitorNoise);
  }
  async function startTimer() {
    if (startedAt) return;
    startedAt = Date.now();
    if (elapsed === 0) sessionCounted = false;
    updateTimerUI(true);
    tickHandle = setInterval(render, 250);
    beginMicMonitor();
    if (!navigator.mediaDevices?.getUserMedia) showToast('이 브라우저에서는 소리 감지를 사용할 수 없어 타이머만 시작했어요.');
  }
  function pauseTimer(byNoise = false) {
    if (!startedAt) return;
    elapsed = currentSeconds();
    startedAt = 0;
    clearInterval(tickHandle);
    tickHandle = null;
    stopMic();
    if (elapsed >= 60 && !sessionCounted) { state.sessions += 1; sessionCounted = true; persist(); }
    updateTimerUI(false);
    render();
    if (byNoise) {
      $('#soundAlert').hidden = false;
      showToast('큰 소리가 감지되어 집중 시간을 잠시 멈췄어요.');
    } else {
      $('#soundAlert').hidden = true;
      showToast('집중 시간을 기록했어요. 잠시 쉬어가세요.');
    }
  }
  function resetTimer() {
    if (startedAt) pauseTimer(false);
    else if (elapsed >= 60 && !sessionCounted) { state.sessions += 1; sessionCounted = true; }
    finishSession();
    $('#soundAlert').hidden = true;
    updateTimerUI(false);
    showToast('이번 집중 시간을 오늘 기록에 저장했어요.');
  }
  $('#startBtn').addEventListener('click', startTimer);
  $('#pauseBtn').addEventListener('click', () => pauseTimer(false));
  $('#resetBtn').addEventListener('click', resetTimer);
  $('#saveGoal').addEventListener('click', () => {
    const goal = Math.min(720, Math.max(10, Math.round((Number($('#goalInput').value) || 120) / 10) * 10));
    state.goal = goal;
    $('#goalInput').value = goal;
    $('#sideGoal').textContent = `${goal >= 60 ? `${Math.floor(goal / 60)}시간${goal % 60 ? ` ${goal % 60}분` : ''}` : `${goal}분`} 집중하기`;
    persist(); render(); showToast('오늘의 공부 목표를 저장했어요.');
  });
  $('#goalInput').addEventListener('keydown', (event) => { if (event.key === 'Enter') $('#saveGoal').click(); });

  function makeNoiseBuffer(context, length) {
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }
  function stopAmbience() {
    if (soundSource) { try { soundSource.stop(); } catch {} soundSource.disconnect(); }
    soundSource = null;
    if (soundGain) soundGain.disconnect();
    soundGain = null;
  }
  async function startAmbience() {
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === 'suspended') await audioContext.resume();
      stopAmbience();
      const source = audioContext.createBufferSource();
      source.buffer = makeNoiseBuffer(audioContext, audioContext.sampleRate * 3);
      source.loop = true;
      const filter = audioContext.createBiquadFilter();
      const gain = audioContext.createGain();
      if (selectedSound === 'rain') { filter.type = 'lowpass'; filter.frequency.value = 850; gain.gain.value = 0.42; }
      else if (selectedSound === 'fire') { filter.type = 'lowpass'; filter.frequency.value = 1200; gain.gain.value = 0.27; }
      else { filter.type = 'lowpass'; filter.frequency.value = 310; gain.gain.value = 0.16; }
      const volume = Number($('#volumeSlider').value) / 100;
      soundGain = audioContext.createGain();
      soundGain.gain.value = volume * gain.gain.value;
      source.connect(filter); filter.connect(soundGain); soundGain.connect(audioContext.destination);
      source.start(); soundSource = source;
      soundEnabled = true;
      $('#soundToggle').setAttribute('aria-pressed', 'true');
      $('#soundToggle').classList.add('active');
      $('#soundToggleText').textContent = '소리 켜짐';
      $('.sound-wave').style.opacity = '1';
      const labels = { rain: '빗소리가 공간을 채우고 있어요', fire: '잔잔한 불멍 소리를 재생 중이에요', quiet: '고요한 분위기를 재생 중이에요' };
      $('#ambienceLabel').textContent = labels[selectedSound];
    } catch { showToast('이 브라우저에서는 분위기 소리를 재생할 수 없어요.'); }
  }
  function silenceAmbience() {
    soundEnabled = false;
    stopAmbience();
    $('#soundToggle').setAttribute('aria-pressed', 'false');
    $('#soundToggle').classList.remove('active');
    $('#soundToggleText').textContent = '소리 켜기';
    $('.sound-wave').style.opacity = '.45';
    $('#ambienceLabel').textContent = '분위기 소리가 꺼져 있어요';
  }
  $('#soundToggle').addEventListener('click', () => soundEnabled ? silenceAmbience() : startAmbience());
  document.querySelectorAll('.ambience-option').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('.ambience-option').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    selectedSound = button.dataset.sound;
    if (soundEnabled) startAmbience();
  }));
  $('#volumeSlider').addEventListener('input', (event) => {
    const value = Number(event.target.value);
    $('.volume-value').textContent = `${value}%`;
    if (soundGain) soundGain.gain.value = value / 100 * ({ rain: .42, fire: .27, quiet: .16 }[selectedSound]);
  });

  render();
  updateTimerUI(false);
})();
