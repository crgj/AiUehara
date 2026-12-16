// The renderer owns the WebGL context, particle dynamics and orbit controls.
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const canvas = $('#field'), pause = $('#pause-button'), sound = $('.sound');
  const fullscreen = $('#fullscreen'), startup = $('.startup'), body = document.body;
  const gallery = $('#portraits'), home = $('#heart');
  const portraits = window.gaussianCatalog || [];
  const edition = $('#edition'), plates = new Map();
  const cameo = $('.cameo svg');
  const number = n => String(n).padStart(2,'0');
  const profile=$('#profile');
  const copy = {
    ja: {
      beauty:'ソフト美肌', fullPose:'全身を見る', turntable:'ドラッグで360°回転', swipe:'スワイプで360°回転',
      about:'プロフィール', close:'閉じる', origin:'福岡県出身',
      born:'生年月', birthplace:'出身地', place:'日本・福岡県', interests:'好きなこと', likes:'美容、サウナ',
      food:'好きな食べ物', favorite:'焼肉',
      basics:'基本情報', life:'素顔', journey:'これまで',
      bio:'福岡生まれ、東京育ち。美容が好きで、自分のサロンを開いた。YouTubeやnoteでは、日々の暮らしや新しい仕事に挑戦した経験を語っている。',
      nickname:'愛称', sign:'星座', scorpio:'さそり座', roles:'活動', work:'タレント・経営者・YouTuber',
      swimTitle:'プールで育った負けず嫌い',
      swimStory:'子どもの頃は競泳の選手コースに通っていた。目標を決めたらとことん頑張る負けず嫌いな性格は、水泳で培ったという。',
      saunaTitle:'サウナに夢中になったきっかけ',
      saunaStory:'きっかけはYouTubeの撮影。週に二度通うほど夢中になり、やがて自分で熱風を送るためにタオルを振る練習も始めた。',
      salonTitle:'初めての店、UPU',
      salonStory:'自分のお店を持ちたいという思いから始めた美容サロン。スタッフの採用も育成も初めてで、店を開いてからのほうが学ぶことは多かったと振り返る。',
      debut:'セクシー女優としてデビュー。', retirement:'5月にセクシー女優を引退。',
      channel:'YouTube「あいちゃんねる」を開設。スタイルブック『Renatus』を出版。',
      award:'講談社主催の「ミスiD2021」で実行委員長特別賞を受賞。',
      saunaEvent:'熱波師検定に合格。淡路島で開催されるサウナフェスへの出演が決定。',
      salonNews:'5年間経営してきた美容サロンUPUの目黒への移転を発表。',
      dedication:'愛をこめて', name:'上原亜衣', view:'大きく見る', retry:'再読み込み', exit:'元に戻る',
      gallery:'ポートレートを選択', heart:'ハートに戻る',
      loading:'読み込み中', retryModel:'再試行', missing:'モデルを読み込めませんでした。もう一度お試しください。',
      language:'言語', music:'音楽', on:'オン', off:'オフ', track:'花びら · Hanabira', full:'全画面', shrink:'全画面を終了',
      controls:'表示の操作', pause:'一時停止', resume:'再生', reset:'視点を戻す',
      orbit:'ドラッグで回転', click:'クリックで散らす', tap:'タップで散らす', zoom:'ホイールで拡大・縮小', pinch:'ピンチでズーム',
      portraitClick:'クリックでハート', portraitTap:'タップでハート',
      field:'粒子のハート。背景をドラッグして回転、粒子をドラッグして引き伸ばし、クリックで散らします。',
      portrait:'立体ポートレート。左右にドラッグして回転、クリックでハートが広がり、ホイールで拡大・縮小できます。',
      touchPortrait:'立体ポートレート。スワイプで回転、タップでハートが広がり、ピンチで拡大・縮小できます。',
      timeout:'読み込みに時間がかかっています。ブラウザのグラフィック設定を確認してください。',
      webgl:'WebGL 2 とハードウェア アクセラレーションを有効にしてください。',
      lost:'描画が中断されました。再読み込みしてください。', engine:'描画エンジンを読み込めませんでした。'
    },
    'zh-CN': {
      beauty:'柔光美颜', fullPose:'查看全身', turntable:'拖动旋转 360°', swipe:'滑动旋转 360°',
      about:'个人简介', close:'关闭', origin:'日本福冈县',
      born:'出生年月', birthplace:'出生地', place:'日本福冈县', interests:'兴趣爱好', likes:'美容、蒸桑拿',
      food:'喜欢的食物', favorite:'日式烤肉',
      basics:'基本资料', life:'生活点滴', journey:'个人经历',
      bio:'出生于福冈，在东京长大。她把对美容的喜爱变成了自己的第一家店，也在 YouTube 和 note 上分享日常生活与转行创业的经历。',
      nickname:'昵称', sign:'星座', scorpio:'天蝎座', roles:'职业', work:'艺人、创业者、视频创作者',
      swimTitle:'从小在泳池里练出的好胜心',
      swimStory:'小时候，她参加过竞技游泳训练。她说，自己一旦定下目标就会全力以赴，这股不服输的劲头是在泳池里练出来的。',
      saunaTitle:'从一次拍摄开始的桑拿爱好',
      saunaStory:'拍摄 YouTube 节目让她迷上了桑拿。她一度每周去两次，后来还专门练习挥动毛巾，为客人送出阵阵热风。',
      salonTitle:'第一家店 UPU',
      salonStory:'因为一直想拥有一家自己的店，她开了美容沙龙 UPU。回忆这段经历时，她说开店后才真正开始学习怎么招人、怎么带团队。',
      debut:'以成人影片演员身份出道。', retirement:'5 月，结束成人影片演员生涯。',
      channel:'开设 YouTube 频道「あいちゃんねる」，同年出版个人风格书《Renatus》。',
      award:'获得讲谈社「ミスiD2021」执行委员会主席特别奖。',
      saunaEvent:'通过桑拿热波师资格考试，受邀参加淡路岛桑拿节。',
      salonNews:'宣布将经营了五年的美容沙龙 UPU 迁往东京目黑。',
      dedication:'献上我的爱', name:'上原亚衣', view:'沉浸观赏', retry:'重新加载', exit:'退出沉浸观赏',
      gallery:'选择三维肖像', heart:'返回粒子心形',
      loading:'加载中', retryModel:'点击重试', missing:'模型加载失败，请重新选择。',
      language:'语言', music:'音乐', on:'开', off:'关', track:'花瓣 · Hanabira', full:'全屏', shrink:'退出全屏',
      controls:'观赏控制', pause:'暂停', resume:'继续播放', reset:'重置视角',
      orbit:'拖动旋转', click:'点击散开', tap:'轻点散开', zoom:'滚轮缩放', pinch:'双指缩放',
      portraitClick:'点击绽放心形', portraitTap:'轻点绽放心形',
      field:'三维粒子心形。拖动背景旋转，拖动光点拉伸，点击散开，右键按住聚拢。',
      portrait:'三维肖像。左右拖动旋转，点击绽放心形，滚轮缩放。',
      touchPortrait:'三维肖像。左右滑动旋转，轻点绽放心形，双指缩放。',
      timeout:'加载超时，请检查浏览器的图形加速设置。', webgl:'无法启动三维画面，请启用 WebGL 2 和图形加速。',
      lost:'绘图中断，请重新加载。', engine:'加载三维引擎失败，请检查 spore 文件夹。'
    }
  };
  let lang = 'ja';
  try { if (localStorage.getItem('ai.language') === 'zh-CN') lang = 'zh-CN'; } catch {}
  let selected = null, displayed = null, request = null, notice = '', error = '', dismissal;
  const choices = new Map([[null,home]]);
  let opening = null;
  const rings = new Map();
  const dwell = { heart:8000, portrait:12000 };
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let fitDistance=0;
  let lastTurn=0;
  function turnLight(){
    const orbit=window.app.controls;
    const range=orbit.orbitRange;
    const arc=range && range[1]-range[0];
    let turn=0;
    if(displayed && arc && !reduced.matches){
      const shift=arc>=2*Math.PI-1e-6 ? .67*Math.sin(orbit.orbitYaw) : orbit.orbitYaw/arc;
      turn=Math.round(1000*shift)/1000;
    }
    if(turn===lastTurn)return;
    lastTurn=turn;
    // Parallax affects the photograph and the foil, never the face geometry.
    edition.style.setProperty('--echo-x',(-3.6*turn)+'vw');
    cameo.style.transform='rotate('+(turn*17)+'deg)';
  }
  let elapsed=0, previous=0, nextIndex=0, currentRing;
  const pointers=new Set();
  const panel=$('#beauty-panel'), beauty=$('#beauty'), filterButton=$('#beauty-toggle');
  function toggleBeauty(open){
    panel.hidden=!open;
    filterButton.setAttribute('aria-expanded',String(open));
    if(open) beauty.focus({preventScroll:true});
  }
  filterButton.onclick=()=>toggleBeauty(panel.hidden);
  beauty.oninput=()=>{panel.querySelector('output').value=beauty.value+'%'};
  document.addEventListener('pointerdown',event=>{
    if(!event.target.closest('.beauty')) toggleBeauty(false);
  },true);
  document.addEventListener('focusin',event=>{
    if(!event.target.closest('.beauty')) toggleBeauty(false);
  });
  function restartClock(){
    elapsed=0;
    previous=performance.now();
    currentRing?.style.removeProperty('--sweep');
    currentRing?.setAttribute('aria-valuenow','0');
    currentRing=rings.get(selected);
  }
  function advance(now) {
    if(error) return;
    requestAnimationFrame(advance);
    const dt=Math.max(0,now-previous);
    previous=now;
    turnLight();
    if(fitDistance){
      const {camera,controls}=window.app;
      const ray=camera.position.sub(controls.target);
      const diff=ray.length()-fitDistance;
      const left=reduced.matches ? 0 : diff*Math.exp(-dt/88);
      const complete=Math.abs(left)<.001;
      ray.setLength(fitDistance+(complete?0:left)).add(controls.target);
      if(complete)fitDistance=0;
    }
    const morph=window.gaussianMorph;
    if(!portraits.length || document.hidden || profile.open || !panel.hidden || pointers.size ||
       body.classList.contains('paused') || body.classList.contains('immersive') ||
       (selected ? morph.presented!==selected.id : morph.engaged)) return;
    const duration=selected ? dwell.portrait : dwell.heart;
    elapsed+=dt;
    const ratio=Math.min(1,elapsed/duration);
    currentRing.style.setProperty('--sweep',(ratio*360).toFixed(1)+'deg');
    const percent=String(Math.floor(ratio*100));
    if(currentRing.getAttribute('aria-valuenow')!==percent)currentRing.setAttribute('aria-valuenow',percent);
    if(elapsed<duration) return;
    if(selected) return select(null);
    for(let step=0;step<portraits.length;step++){
      const next=portraits[(nextIndex+step)%portraits.length];
      if(isReady(next)) return select(next);
    }
  }
  // A gesture buys a full viewing interval. Never rotate away during a drag.
  canvas.addEventListener('pointerdown',event=>{
    pointers.add(event.pointerId);
    manualView();
  },true);
  for(const type of ['pointerup','pointercancel']) {
    window.addEventListener(type,event=>pointers.delete(event.pointerId),true);
  }
  window.addEventListener('blur',()=>pointers.clear());
  document.addEventListener('visibilitychange',()=>{previous=performance.now();pointers.clear()});
  function manualView(){fitDistance=0;restartClock()}
  canvas.addEventListener('wheel',manualView,{passive:true,capture:true});
  $('.reset-view').addEventListener('click',manualView);
  const profileTabs=Array.from(profile.querySelectorAll('[role=tab]'));
  function showProfileTab(current) {
    for (const tab of profileTabs) {
      const active=tab===current;
      tab.tabIndex=active ? 0 : -1;
      tab.setAttribute('aria-selected',String(active));
      document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;
    }
  }
  for (const tab of profileTabs) tab.onclick=()=>showProfileTab(tab);
  function navigateProfile(e) {
    const index=profileTabs.indexOf(e.target);
    if(index<0) return;
    const count=profileTabs.length;
    const next={Home:0,End:count-1,ArrowLeft:(index+count-1)%count,ArrowRight:(index+1)%count}[e.key];
    if (!Number.isInteger(next)) return;
    e.preventDefault();
    showProfileTab(profileTabs[next]);
    profileTabs[next].focus();
  }
  $('#open-profile').onclick=()=>{
    showProfileTab(profileTabs[0]);
    profile.showModal();
    profile.scrollTop=0;
  };
  $('#close-profile').onclick=()=>profile.close();
  profile.addEventListener('click',e=>{
    const box=profile.getBoundingClientRect();
    if(e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) profile.close();
  });
  function label(button,text) {
    button.title = text;
    button.setAttribute('aria-label',text);
  }
  function syncPause() {
    label(pause,copy[lang][body.classList.contains('paused') ? 'resume' : 'pause']);
  }
  function syncFullscreen() {
    label(fullscreen,copy[lang][document.fullscreenElement ? 'shrink' : 'full']);
  }
  function syncMusic() {
    const t = copy[lang], playing = sound.getAttribute('aria-pressed') === 'true';
    label(sound,t.music);
    sound.title = t.track;
    $('.music-text').textContent = t.music+' '+(playing ? t.on : t.off);
  }
  function render() {
    const t = copy[lang];
    document.documentElement.lang = lang;
    document.title = t.name+' · Ai Uehara — '+t.dedication;
    label($('#close-profile'),t.close);
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = t[el.dataset.text];
    if (selected) {
      $('.hints [data-text=click]').textContent = t.portraitClick;
      $('.hints [data-text=tap]').textContent = t.portraitTap;
    }
    $('.languages').setAttribute('aria-label',t.language);
    for (const el of document.querySelectorAll('.languages button')) el.setAttribute('aria-pressed',String(lang === el.lang));
    const caption = displayed;
    if(caption?.full)$('#enter [data-text=view]').textContent=t.fullPose;
    $('.title .dedication span').textContent = t.dedication;
    $('.title .dedication').hidden = !!caption;
    $('.folio').hidden = !caption;
    $('.title p').textContent = caption ? caption.titles[lang] : t.name;
    $('.title h1').hidden = !!caption;
    $('.title h2').hidden = !caption;
    $('.title h2').textContent = caption?.title || '';
    $('.folio span').textContent = caption ? number(portraits.indexOf(caption)+1)+' / '+number(portraits.length) : '';
    body.classList.toggle('portrait',!!caption);
    body.classList.toggle('full-length',!!caption?.full);
    if (caption) {
      const [ink,tint]=caption.view.palette;
      body.style.setProperty('--tone',ink);
      body.style.setProperty('--tint',tint);
    }
    for (const [item,plate] of plates) plate.classList.toggle('current',item===caption);
    for (const [item,button] of choices) {
      labelChoice(item,button);
      button.setAttribute('aria-pressed',String(selected === item));
    }
    gallery.setAttribute('aria-label',t.gallery);
    const touch=matchMedia('(pointer:coarse)').matches;
    const portraitLabel = touch ? t.touchPortrait : t.portrait;
    canvas.setAttribute('aria-label',selected ? portraitLabel : t.field);
    const [low,high]=caption?.framing?.orbitDegrees || [0,0];
    $('#rotate').textContent = high-low===360 ? (touch ? t.swipe : t.turntable) : t.orbit;
    $('nav').setAttribute('aria-label',t.controls);
    $('#status').textContent = t[error || 'dedication'];
    $('#notice').textContent = t[notice] || '';
    $('#notice').hidden = !notice;
    label($('.reset-view'),t.reset);
    label(filterButton,t.beauty);
    label($('#exit'),t.exit);
    syncMusic();
    syncFullscreen();
    syncPause();
  }
  for (const el of document.querySelectorAll('.languages button')) {
    el.onclick = () => {
      lang = el.lang;
      try { localStorage.setItem('ai.language',lang); } catch {}
      render();
    };
  }
  sound.addEventListener('musicchange',syncMusic);
  new MutationObserver(syncPause).observe(body,{attributeFilter:['class']});
  function updateNotice(key) {
    clearTimeout(dismissal);
    notice = key;
    if (key === 'missing') dismissal = setTimeout(()=>updateNotice(''),5200);
    render();
  }
  // Only the most recent selection can own the renderer, including during decode.
  async function select(item) {
    if (item && !isReady(item)) return;
    opening = null;
    toggleBeauty(false);
    if (selected === item) return restartClock();
    request?.abort();
    selected = item;
    restartClock();
    if(item)nextIndex=(portraits.indexOf(item)+1)%portraits.length;
    const morph = window.gaussianMorph;
    if (!item) {
      morph.clear();
      window.app.controls.reset();
      updateNotice('');
      return;
    }
    request = new AbortController();
    const {signal} = request;
    updateNotice('');
    try {
      await morph.select(item,signal);
    } catch {
      if (signal.aborted) return;
      await select(null);
      updateNotice('missing');
    }
  }
  // A late photograph can only reveal its own plate.
  function preparePhoto(item) {
    if (plates.has(item)) return;
    const plate=document.createElement('div'), photo=new Image();
    const [x,y,scale]=item.focus;
    plate.className='plate';
    photo.alt='';
    photo.decoding='async';
    photo.style.width='calc(var(--face) * '+scale+')';
    photo.style.transform='translate('+(-100*x)+'%,'+(-100*y)+'%)';
    photo.onload=()=>plate.classList.add('loaded');
    photo.onerror=()=>{ plate.remove(); plates.delete(item); };
    plate.append(photo);
    edition.append(plate);
    plates.set(item,plate);
    photo.src='gaussian/sog/'+item.id+'.photo.webp';
  }
  for (const item of portraits) {
    const button = document.createElement('button'), image = new Image();
    image.src = 'gaussian/sog/'+item.id+'.webp';
    image.alt = '';
    image.draggable = false;
    button.append(image);
    gallery.append(button);
    choices.set(item,button);
  }
  for (const [item,button] of choices) {
    // The heart and last portrait anchor the two ends of a shallow arc.
    const row = (portraits.indexOf(item)+1) / Math.max(1,portraits.length);
    button.style.setProperty('--inset',4*row*(1-row));
    const ring=document.createElement('span');
    ring.className='duration-ring';
    ring.setAttribute('role','progressbar');
    ring.setAttribute('aria-valuenow','0');
    rings.set(item,ring);
    button.append(ring);
    if(item) setLoadState(item,'loading');
    button.onclick = () => isFailed(button) ? preparePortrait(item) : select(item);
  }
  function isFailed(button) {
    return button.dataset.state === 'failed';
  }
  function isReady(item) {
    return choices.get(item).dataset.state === 'ready';
  }
  function labelChoice(item,button) {
    const t = copy[lang], name = item ? item.titles[lang] : t.heart;
    const suffix = button.disabled ? t.loading : isFailed(button) ? t.retryModel : '';
    button.setAttribute('aria-label',suffix ? name+' · '+suffix : name);
    rings.get(item).setAttribute('aria-label',name);
  }
  function setLoadState(item,state) {
    const button = choices.get(item);
    button.dataset.state = state;
    button.disabled = state === 'loading';
    button.setAttribute('aria-busy',String(button.disabled));
    labelChoice(item,button);
  }
  function loadFailed(item) {
    setLoadState(item,'failed');
    if (item === opening) updateNotice('missing');
  }
  async function revealAvatar(item,avatar) {
    let timer;
    try {
      const timeout = new Promise((_,reject) => {timer=setTimeout(reject,30000)});
      await Promise.race([avatar.decode(),timeout]);
      setLoadState(item,'ready');
      if (item === opening && !error) select(item);
    } catch {
      loadFailed(item);
    } finally {
      clearTimeout(timer);
    }
  }
  async function preparePortrait(item) {
    const button = choices.get(item);
    const avatar = button.querySelector('img');
    if (isFailed(button)) {
      setLoadState(item,'loading');
      if (!avatar.naturalWidth) avatar.src = avatar.src;
    }
    preparePhoto(item);
    try {
      await window.gaussianMorph.prepare(item);
    } catch {
      loadFailed(item);
      return;
    }
    // Waiting for an icon must never occupy either model download slot.
    void revealAvatar(item,avatar);
  }
  function startGallery() {
    const options = new URLSearchParams(location.search);
    const first = portraits.find(item => item.key === options.get('look')) || portraits[0];
    if (!first) return;
    if (!options.has('reference')) {
      opening = first;
      if (!body.classList.contains('paused')) pause.click();
    }
    // Start the opening look first. A second lane can still make progress
    // when an individual response is slow.
    const queue = [first,...portraits.filter(item => item !== first)];
    async function loadNext() {
      while (queue.length && !error) {
        await preparePortrait(queue.shift());
      }
    }
    loadNext();
    loadNext();
  }
  // The thumbnail follows the request. The spread follows the renderer, even
  // if another model is requested during the outgoing flight.
  let heartMotion=null;
  function tuneDrag(){
    const controls=window.app?.controls;
    if(!controls)return;
    if(!displayed){
      if(heartMotion){
        controls.rotateSpeed=heartMotion.rotateSpeed;
        controls.dampingFactor=heartMotion.dampingFactor;
        controls.up0.copy(heartMotion.up);
      }
      heartMotion=null;
      return;
    }
    const [low,high]=displayed.framing.orbitDegrees;
    heartMotion??={rotateSpeed:controls.rotateSpeed,dampingFactor:controls.dampingFactor,up:controls.up0.clone()};
    // A reset must rotate about screen-up, as it does on the first bind.
    const back=controls.position0.clone().sub(controls.target0).normalize();
    controls.up0.copy(heartMotion.up).projectOnPlane(back).normalize();
    // A 55%-width drag turns a full turntable 90 degrees. A limited arc
    // retains the original fine adjustment distance.
    // The renderer applies the damped remainder on every frame, with
    // total gain (1-d)/d over the complete gesture.
    const d=.32;
    const width=high-low===360 ? 2.2*innerWidth : .46*Math.min(innerWidth,innerHeight);
    controls.dampingFactor=d;
    controls.rotateSpeed=(high-low)/360*innerHeight/width*(controls.enableDamping?d/(1-d):1);
  }
  window.addEventListener('resize',tuneDrag);
  function syncCaption(event) {
    const item=event.detail===null ? null : portraits.find(model=>model.id===event.detail);
    if (item===undefined || item===displayed) return;
    displayed=item;
    tuneDrag();
    render();
  }
  window.addEventListener('portraitbound',syncCaption);
  window.addEventListener('portraitready',syncCaption);
  const timeout = setTimeout(() => fail('timeout'),30000);
  function fail(key) {
    profile.close();
    clearTimeout(timeout);
    error = key;
    request?.abort();
    body.classList.remove('ready','immersive');
    $('#exit').hidden = true;
    gallery.inert = $('nav').inert = true;
    canvas.tabIndex = -1;
    startup.hidden = false;
    canvas.setAttribute('aria-busy','false');
    $('#status').hidden = false;
    $('#retry').hidden = false;
    render();
    $('#retry').focus({preventScroll:true});
  }
  canvas.addEventListener('scene-ready', () => {
    clearTimeout(timeout);
    body.classList.add('ready');
    restartClock();
    requestAnimationFrame(advance);
    canvas.tabIndex = 0;
    gallery.inert = $('nav').inert = false;
    $('#status').hidden = true;
    $('#retry').hidden = true;
    canvas.setAttribute('aria-busy','false');
    for (const button of [pause, $('.reset-view'), $('#enter')]) button.disabled = false;
    setTimeout(() => { if (body.classList.contains('ready')) startup.hidden = true; },530);
    startGallery();
  },{once:true});
  canvas.addEventListener('scene-error', () => fail('webgl'));
  canvas.addEventListener('webglcontextlost', () => fail('lost'));
  $('script[data-scene]').addEventListener('error', () => fail('engine'));
  $('#retry').onclick = () => location.reload();
  function immerse(on) {
    toggleBeauty(false);
    fitDistance=0;
    if(on && displayed?.full){
      // Finish pending wheel input, then restore distance without losing yaw.
      const {controls}=window.app;
      const damp=controls.enableZoomDamping;
      controls.enableZoomDamping=false;
      controls.update();
      controls.enableZoomDamping=damp;
      fitDistance=controls.position0.distanceTo(controls.target0);
    }
    body.classList.toggle('immersive',on);
    $('#exit').hidden = !on;
    (on ? canvas : $('#enter')).focus({preventScroll:true});
  }
  $('#enter').onclick = () => immerse(true);
  $('#exit').onclick = () => immerse(false);
  window.addEventListener('keydown',e => {
    if(!panel.hidden){
      if(e.key==='Escape'){toggleBeauty(false);filterButton.focus()}
      e.stopImmediatePropagation();
      return;
    }
    if (profile.open) {
      navigateProfile(e);
      e.stopImmediatePropagation();
      return;
    }
    if (e.code === 'Tab' || (e.code==='Space' && e.target.closest?.('button'))) e.stopImmediatePropagation();
    if (e.key==='Escape' && !document.fullscreenElement) {
      if (body.classList.contains('immersive')) immerse(false);
      else if (selected) select(null);
    }
  },true);
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      if (body.classList.contains('ready')) immerse(true);
    }
  };
  document.addEventListener('fullscreenchange',syncFullscreen);
  render();
})();
