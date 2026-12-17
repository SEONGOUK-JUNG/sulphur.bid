(() => {
  const canvas = document.querySelector('#vessel')
  const c = canvas.getContext('2d')
  const ship = new Image(), port = new Image()
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const logo=new Image();logo.src='/marks/original-night.svg'
  const duration = 54
  let w, h, ratio, previous=0, elapsed=0
  let running=!reduce.matches, visible=true
  ship.src='/outbound.png'
  port.src='/harbour.png'
  const hash=n=>{const a=Math.sin(n*76.431)*15952.1;return a-Math.floor(a)}
  const foam=Array.from({length:480},(_,i)=>[hash(i),hash(i+580),hash(i+910),hash(i+3200)])
  function resize(){
    w=canvas.clientWidth;h=canvas.clientHeight
    ratio=Math.min(2,devicePixelRatio)
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
    c.setTransform(ratio,0,0,ratio,0,0)
    render()
  }
  function render(){
    c.clearRect(0,0,w,h)
    const small=w<=740, t=elapsed
    // The stern starts off the quay. Keep clear water between it and the sulphur.
    const length=Math.min(w*(small?.679:.373),h*(small?.99:1.562))
    const height=length*ship.naturalHeight/ship.naturalWidth
    // Start fully visible. Wrap only after the stern has cleared the left edge.
    const start=small?(w-length)*.89:w*.606
    const span=w+length
    const bow=w-((w-start+span*((t%duration)/duration))%span)
    const stern=bow+length*.987
    const mid=bow+length*.50
    const base=h*(small?.625:.557)+Math.sin(t*1.13)*height*.003
    const y=base-height*.882
    const strength=.56
    // Sea shadow and reflected bow, broken up by short moving wavelets.
    c.save()
    c.translate(mid,base);c.scale(length*.54,height*.094)
    const shade=c.createRadialGradient(0,0,0,0,0,1)
    shade.addColorStop(0,'#020b18ef');shade.addColorStop(1,'#020c1900')
    c.fillStyle=shade;c.fillRect(-1,-1,2,2);c.restore()
    const band=Math.min(h-base,height*.36)
    for(let i=0;i<band;i+=1.4){
      const ripple=Math.sin(i*.68+t*1.55)+Math.sin(i*.13-t*2)+Math.sin(i*3.2+t*.29)
      c.globalAlpha=.30*(1-i/band)
      const sy=ship.naturalHeight*(.88-i/height)
      c.drawImage(ship,0,sy,ship.naturalWidth,ship.naturalHeight*1.55/height,bow+ripple*(.55+.057*i),base+i,length,1.5)
    }
    c.globalAlpha=1
    c.drawImage(ship,bow,y,length,height)
    // The same vector wordmark is fixed to the painted freeboard.
    const logoWidth=length*.241
    c.save()
    c.globalAlpha=.945
    c.drawImage(logo,bow+length*.37,y+height*.738,logoWidth,logoWidth/6)
    c.restore()
    for(const [a,b,d,f] of foam){
      const age=(a+t*(.042+.056*d))%1
      const wake=b>.55
      let x=wake?stern+length*(age*.34-.014):bow+length*(.042+.941*age)
      // Keep the previous wake on the left while the bow re-enters at right.
      if(wake&&x>=span)x-=span
      const swell=Math.sin(18*a+t*1.7)
      const offset=wake?(b-.76)*(.022+.047*age)+.008*age:((b-.19)*.014+.0016*swell)
      c.fillStyle='rgba(211,236,248,'+(strength*(wake?.46*(1-age):.27+.50*Math.pow(1-age,12))*f)+')'
      c.fillRect(x,base+length*offset,length*(.002+.018*d),.5+f*.92)
    }
    if(!small){
      c.save()
      c.beginPath()
      c.moveTo(w*.71,h*.76)
      c.lineTo(w*.86,h*.69)
      c.lineTo(w,h*.65)
      c.lineTo(w,h)
      c.lineTo(w*.71,h)
      c.clip()
      c.drawImage(port,0,0,w*1.17,h)
      c.restore()
    }
  }
  document.addEventListener('visibilitychange',()=>previous=performance.now())
  function frame(ms){
    requestAnimationFrame(frame)
    if(!running||!visible||document.hidden){previous=ms;return}
    if(ms-previous<33)return
    elapsed+=(ms-previous)/1000;previous=ms
    render()
  }
  new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(canvas)
  Promise.all([port.decode(),ship.decode(),logo.decode()]).then(()=>{
    window.addEventListener('resize',resize);resize();previous=performance.now();requestAnimationFrame(frame)
  })
})()


