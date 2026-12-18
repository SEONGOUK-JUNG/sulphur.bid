(()=>{
 if(location.hostname!=='sulphur.bid'||!/^\/(?:index\.html|(?:en|ar|zh|ko)(?:\/(?:index\.html)?)?)?$/.test(location.pathname))return
 function record(){
  const day=new Date(Date.now()+32400000).toISOString().slice(0,10)
  const key='sb-visit-day'
  let id=crypto.randomUUID()
  for(const type of ['localStorage','sessionStorage']){
   try{
    const storage=window[type]
    const previous=storage.getItem(key)||''
    if(previous.startsWith(day+':')&&previous.length===47)id=previous.slice(11)
    else storage.setItem(key,day+':'+id)
    break
   }catch{}
  }
  fetch('/api/stats/visit',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({visitor:id})}).catch(()=>{})
 }
 if(navigator.locks)navigator.locks.request('sb-visits',record).catch(()=>{})
 else record()
})()
