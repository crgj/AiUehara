// Hanabira • 88 bpm. Warm electric keys, muted bass, celesta and brushed drums.
(() => {
  const button=document.querySelector('.sound');
  const beat=60/88;
  // Bass, voicing, syncopated lead (in eighth notes). Two eight-bar phrases.
  const bars=[
    [38,[54,57,61,64],[[0,69],[3,73],[4,76],[7,73]]],
    [37,[52,57,59,64],[[1,71],[4,69],[6,64]]],
    [35,[50,54,57,61],[[0,66],[2,69],[3,71],[6,73]]],
    [33,[52,56,59,61],[[0,71],[3,68],[5,64]]],
    [38,[54,57,61,64],[[1,69],[3,73],[4,76],[6,78],[7,76]]],
    [37,[52,56,59,64],[[2,73],[5,71]]],
    [35,[50,54,57,61],[[0,69],[3,66],[5,64],[6,66]]],
    [40,[52,57,59,62],[[2,68],[4,71],[7,68]]],
    [33,[52,56,59,61],[[0,69],[4,76],[6,73]]],
    [40,[52,56,59,62],[[0,71],[2,68],[5,64],[7,68]]],
    [42,[52,57,61,68],[[0,69],[3,73],[4,76],[6,80]]],
    [37,[52,56,59,64],[[1,76],[4,73],[7,71]]],
    [38,[54,57,61,64],[[0,69],[2,66],[4,69],[7,73]]],
    [37,[52,57,61,64],[[0,76],[3,73],[4,71]]],
    [35,[50,54,57,61],[[0,69],[2,66],[5,64]]],
    [40,[50,56,59,64],[[1,62],[4,64],[6,68]]]
  ];
  let audio,transport,master,keys,brush,timer,nextBar=0;
  function instrument(){
    audio=new AudioContext();
    master=new GainNode(audio,{gain:0});
    keys=new BiquadFilterNode(audio,{type:'lowpass',frequency:3600,Q:.15});
    const room=audio.createBuffer(2,Math.round(audio.sampleRate*2.4),audio.sampleRate);
    let seed=126;
    function noise(){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/2147483648-1;
    }
    for(let ch=0;ch<2;ch++){
      const wave=room.getChannelData(ch);
      for(let i=0;i<wave.length;i++){
        const t=i/audio.sampleRate;
        wave[i]=noise()*Math.exp(-2.9*t)*Math.min(t/.025,1);
      }
    }
    brush=audio.createBuffer(1,Math.round(audio.sampleRate*.24),audio.sampleRate);
    const tap=brush.getChannelData(0);
    for(let i=0;i<tap.length;i++)tap[i]=noise();
    keys.connect(new ConvolverNode(audio,{buffer:room})).connect(new GainNode(audio,{gain:.30})).connect(master);
    keys.connect(new DelayNode(audio,{delayTime:.75*beat})).connect(new StereoPannerNode(audio,{pan:.54})).connect(new GainNode(audio,{gain:.12})).connect(master);
    keys.connect(master);
    master.connect(audio.destination);
  }
  function tone(t,f,peak,attack,duration,pan,bus=keys,end=0){
    const osc=new OscillatorNode(audio,{frequency:f}),amp=new GainNode(audio,{gain:0});
    const stereo=new StereoPannerNode(audio,{pan});
    if(end)osc.frequency.exponentialRampToValueAtTime(end,t+.105);
    amp.gain.setValueAtTime(0,t);
    amp.gain.linearRampToValueAtTime(peak,t+attack);
    amp.gain.exponentialRampToValueAtTime(peak*.31,t+duration*.34);
    amp.gain.exponentialRampToValueAtTime(.000015,t+duration);
    osc.connect(amp).connect(stereo).connect(bus);
    osc.onended=()=>{osc.disconnect();amp.disconnect();stereo.disconnect()};
    osc.start(t);osc.stop(t+duration+.01);
  }
  function note(t,n,gain,duration,pan,lead=false){
    const f=440*2**((n-69)/12);
    tone(t,f,gain,.019,duration,pan);
    tone(t,f*2.001,gain*.24,.009,duration*.64,pan);
    tone(t,f*(lead?3.012:1.004),gain*(lead?.105:.36),.023,duration*.49,-pan);
    if(lead)tone(t,f*5.04,gain*.052,.006,.39,pan);
  }
  function brushTap(t,snare,level){
    const src=new AudioBufferSourceNode(audio,{buffer:brush});
    const filter=new BiquadFilterNode(audio,{type:'bandpass',frequency:snare?1650:7300,Q:.88});
    const amp=new GainNode(audio,{gain:0});
    amp.gain.setValueAtTime(level,t);
    amp.gain.exponentialRampToValueAtTime(.00002,t+(snare?.2:.095));
    src.connect(filter).connect(amp).connect(master);
    src.start(t);
    src.onended=()=>{src.disconnect();filter.disconnect();amp.disconnect()};
  }
  function schedule(){
    const now=audio.currentTime;
    nextBar=Math.max(nextBar,Math.ceil((now-transport)/(4*beat)));
    while(transport+nextBar*4*beat<now+1.25){
      const k=nextBar++%bars.length;
      const [bass,chord,melody]=bars[k],t=transport+(nextBar-1)*4*beat;
      const at=i=>t+beat*(.5*i+(i%2?.045:0));
      chord.forEach((n,i)=>{
        note(t+.026*i,n,.043,3.25,i*.28-.47);
        if(k%4!==3)note(at(5)+.012*i,n,.019,1.46,.35-i*.24);
      });
      melody.forEach(([i,n],j)=>note(at(i)+.038,n,.078-.004*j,1.95,.15,true));
      for(const i of [0,4.5]){
        const hz=440*2**((bass-69)/12);
        tone(at(i),hz,.105,.04,1.8,0,master);
        tone(at(i),hz*2,.043,.026,.88,0,master);
      }
      if(k>1 && k<15){
        for(const i of [0,4])tone(at(i),129,.105,.005,.39,0,master,46);
        for(const i of [2,6])brushTap(at(i)+.022,true,.045);
        for(const i of [1,3,5,7])brushTap(at(i),false,i===5?.023:.013);
      }
    }
  }
  async function toggle() {
    button.disabled=true;
    try {
      if (!audio) instrument();
      if(timer) {
        clearInterval(timer); timer=null;
        window.aiMusicPhase=null;
        master.gain.setTargetAtTime(0,audio.currentTime,.06);
        await new Promise(resolve=>setTimeout(resolve,340));
        await audio.suspend();
      } else {
        await audio.resume();
        if(transport===undefined)transport=audio.currentTime+.12;
        master.gain.setTargetAtTime(.84,audio.currentTime,.16);
        schedule();
        timer=setInterval(schedule,430);
        window.aiMusicPhase=()=>Math.PI*(audio.currentTime-transport)/(4*beat);
      }
      button.setAttribute('aria-pressed',String(Boolean(timer)));
      button.dispatchEvent(new Event('musicchange'));
    } finally {
      button.disabled=false;
    }
  }
  button.addEventListener('click',toggle);
})();
