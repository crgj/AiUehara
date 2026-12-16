// Decorative sparks have no pointer capture or influence on the orbit controller.
(() => {
  const field=document.querySelector('#field'), rail=document.querySelector('#portraits');
  const canvas=document.createElement('canvas');
  canvas.id='stardust';
  canvas.setAttribute('aria-hidden','true');
  document.body.append(canvas);
  const ctx=canvas.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const tau=Math.PI*2;
  const heart=new Path2D('M0 .98 C-.3 .65 -1 .2 -1 -.32 C-1 -.96 -.31 -1.07 0 -.52 C.31 -1.07 1 -.96 1 -.32 C1 .2 .3 .65 0 .98');
  const star=new Path2D('M0 -1 Q.06 -.12 .72 0 Q.06 .12 0 1 Q-.06 .12 -.72 0 Q-.06 -.12 0 -1Z');
  const colors=['#e44886','#ff89b8','#e1a561','#c490f7','#ffe4a8'];
  let sparks=[],waves=[],anim=0,press,last=0;
  function resize(){
    const s=Math.min(1.6,devicePixelRatio);
    canvas.width=Math.round(innerWidth*s);
    canvas.height=Math.round(innerHeight*s);
    ctx.setTransform(s,0,0,s,0,0);
  }
  addEventListener('resize',resize);
  resize();
  function jewel(x,y,size,angle,isHeart,color,alpha){
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.scale(size,size);
    ctx.globalAlpha=alpha;
    ctx.fillStyle=isHeart?color:'#fffcf5';
    ctx.strokeStyle=isHeart?'#fff8f6':color;
    ctx.lineWidth=.11;
    const shape=isHeart?heart:star;
    ctx.shadowColor=color;
    ctx.shadowBlur=7;
    ctx.fill(shape);
    ctx.shadowBlur=0;
    ctx.stroke(shape);
    if(isHeart){
      ctx.fillStyle='#fff9';
      ctx.beginPath();ctx.ellipse(-.53,-.52,.24,.11,-.69,0,tau);ctx.fill();
    }
    ctx.restore();
  }
  function point(t,r,x,y){
    const s=Math.sin(t);
    return [x+r*s*s*s,y-r*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+2)/16];
  }
  function bloom(w,age){
    const r=w.r*(.14+.9*(1-(1-age)**4));
    const opacity=Math.min(1,age*8,(1-age)*1.8);
    ctx.save();
    ctx.lineJoin='round';
    for(let j=0;j<2;j++){
      ctx.beginPath();
      for(let k=0;k<=128;k++)ctx.lineTo(...point(tau*k/128,r*(1-j*.073),w.x,w.y));
      ctx.globalAlpha=opacity*(j?.63:1);
      ctx.strokeStyle=j?'#ffe7a9':'#f470a0';
      ctx.lineWidth=j?1.5:3;
      ctx.shadowColor='#ff70a9';
      ctx.shadowBlur=14;
      ctx.stroke();
      ctx.strokeStyle='#fffdf8';ctx.lineWidth=1.15;ctx.stroke();
    }
    ctx.restore();
    for(let i=0;i<36;i++){
      const t=tau*(i/36+.15*age);
      const [x,y]=point(t,r,w.x,w.y);
      jewel(x,y,3+(i%5===0?11:4)*(.5+.5*Math.sin(13*age+i)),t*.28,false,colors[i%3],opacity);
    }
  }
  function frame(now){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    if(reduced.matches||document.hidden){sparks=[];waves=[]}
    waves=waves.filter(w=>now<w.start+1430);
    sparks=sparks.filter(s=>now<s.start+s.life);
    for(const w of waves)bloom(w,Math.max(0,(now-w.start)/1430));
    for(const s of sparks){
      const u=Math.max(0,(now-s.start)/s.life);
      const d=1-(1-u)**3;
      const r=s.r*(.38+.62*Math.sin((u*.75+.21)*Math.PI));
      jewel(s.x+s.dx*d,s.y+s.dy*d-28*u*u,r,s.spin*(.25+u),s.heart,s.color,Math.min(1,(1-u)*2));
    }
    anim=sparks.length||waves.length?requestAnimationFrame(frame):0;
  }
  function scatter(x,y,count,distance,ring=false){
    if(reduced.matches)return;
    const start=performance.now();
    if(ring){
      waves.push({x,y,start,r:distance*.72});
      waves=waves.slice(-3);
    }
    for(let i=0;i<count;i++){
      const t=Math.random()*tau, length=distance*(.3+.7*Math.random());
      sparks.push({x,y,dx:Math.cos(t)*length,dy:Math.sin(t)*length,start,life:460+Math.random()*650,
        r:4+Math.random()*(ring?10:7),heart:Math.random()<.35,color:colors[i%colors.length],spin:Math.random()*1.6-.8});
    }
    if(sparks.length>104)sparks.splice(0,sparks.length-104);
    if(!anim)anim=requestAnimationFrame(frame);
  }
  field.addEventListener('pointerdown',e=>{
    press=e.isPrimary && !e.button && !e.shiftKey && !e.ctrlKey && !e.metaKey && window.gaussianMorph?.presented
      ? {id:e.pointerId,x:e.clientX,y:e.clientY}:null;
    if(press){waves=[];sparks=[]}
  },true);
  field.addEventListener('pointermove',e=>{
    if(press && Math.hypot(e.clientX-press.x,e.clientY-press.y)>6)press=null;
    if(e.buttons||e.pointerType==='touch'||!window.gaussianMorph?.presented)return;
    if(performance.now()-last>29){
      scatter(e.clientX,e.clientY,3,38);
      last=performance.now();
    }
  },true);
  field.addEventListener('pointerenter',e=>{
    if(!e.buttons&&e.pointerType==='mouse'&&window.gaussianMorph?.presented)scatter(e.clientX,e.clientY,7,44);
  });
  addEventListener('pointerup',e=>{
    if(press?.id===e.pointerId && Math.hypot(e.clientX-press.x,e.clientY-press.y)<=6)
      scatter(e.clientX,e.clientY,45,Math.min(174,innerWidth*.29,innerHeight*.21),true);
    press=null;
  },true);
  addEventListener('pointercancel',()=>{press=null},true);
  addEventListener('blur',()=>{press=null});
  for(const b of rail.querySelectorAll('button')){
    function flash(n){
      const rect=b.getBoundingClientRect();
      scatter(rect.x+rect.width/2,rect.y+rect.height/2,n,rect.width*1.4);
    }
    b.addEventListener('pointerenter',()=>{if(!b.disabled)flash(13)});
    b.addEventListener('click',()=>flash(26));
    b.addEventListener('pointermove',e=>{
      const rect=b.getBoundingClientRect();
      b.style.setProperty('--lean',((e.clientX-rect.left)/rect.width-.5)*13+'deg');
    });
    b.addEventListener('pointerleave',()=>b.style.removeProperty('--lean'));
  }
})();
