function copyAccess(){return {
 en:['Continue with','or use email','Setup pending','Please try again later.'],
 ko:['계정으로 계속하기','또는 이메일로 계속하기','설정 중','잠시 후 다시 시도하세요.'],
 es:['Continuar con','o usar el correo','En preparación','Inténtelo de nuevo más tarde.'],
 fr:['Continuer avec','ou par e-mail','En préparation','Réessayez plus tard.'],
 de:['Weiter mit','oder per E-Mail','In Vorbereitung','Bitte später erneut versuchen.'],
 ja:['で続行','またはメールで続行','準備中','後でもう一度お試しください。'],
 zh:['使用','或使用电子邮箱','配置中','请稍后重试。'],
 hi:['से जारी रखें','या ईमेल से','तैयारी जारी','कृपया बाद में प्रयास करें।'],
 ar:['المتابعة باستخدام','أو عبر البريد الإلكتروني','قيد الإعداد','حاول مرة أخرى لاحقًا.']
}[locale]}
function providerPanel(){const accessCopy=copyAccess()
 const labels={google:'Google'}
 const marks={
 google:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.1 5.1 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.05-3.71 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.15a11 11 0 0 0 0 9.86Z"/><path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.6 10.6 0 0 0 12 1a11 11 0 0 0-9.85 6.07l3.69 2.84C6.71 7.31 9.14 5.38 12 5.38Z"/></svg>',
 }
 const panel=document.createElement('div')
 panel.className='identityPanel'
 for(const [key,label] of Object.entries(labels)){
  const button=document.createElement('button')
  button.type='button';button.disabled=true;button.dataset.idp=key
  const caption=['ko','ja','hi'].includes(locale)?label+(locale==='ja'?'':' ')+accessCopy[0]:accessCopy[0]+' '+label
  button.innerHTML=marks[key]+'<span>'+caption+'</span><small>…</small>'
  button.onclick=async()=>{
   button.disabled=true
   try{
    sessionStorage.setItem('sb-return',JSON.stringify({language:locale,write:pendingWrite,time:Date.now()}))
    const {error}=await sb.auth.signInWithOAuth({provider:key,options:{redirectTo:redirect,scopes:'openid email profile'}})
    if(error)throw error
   }catch{button.disabled=false;message(accessCopy[3])}
  }
  panel.append(button)
 }
 let divider=document.createElement('div')
 divider.textContent=accessCopy[1];panel.append(divider)
 $('authForm').before(panel)
 fetch(sb.supabaseUrl+'/auth/v1/settings',{headers:{apikey:sb.supabaseKey},cache:'no-store',signal:AbortSignal.timeout(9000)})
 .then(r=>{if(!r.ok)throw Error();return r.json()}).then(({external})=>{
  for(const button of panel.querySelectorAll('button')){
   if(external?.[button.dataset.idp]===true){button.disabled=false;button.querySelector('small').remove()}
   else button.querySelector('small').textContent=accessCopy[2]
  }
 }).catch(()=>{for(const b of panel.querySelectorAll('small'))b.textContent=accessCopy[3]})
}
function afterOAuth(session){
 try{
  const ret=JSON.parse(sessionStorage.getItem('sb-return')||'null')
  if(!ret)return
  if(Date.now()-ret.time>1800000){sessionStorage.removeItem('sb-return');return}
  if(!session)return
  sessionStorage.removeItem('sb-return')
  if(Object.hasOwn({en:1,ko:1,zh:1,ar:1},ret.language)&&ret.language!==locale){
    location.replace('/'+ret.language+'/'+(ret.write?'#write':''))
  }else if(ret.write)setTimeout(()=>compose(),0)
 }catch{}
}

const locale='en'
const dictionary={"0":{"title":"Granular sulphur · Peru · China · 100,000 MT · CIF","area":"Peru · China","summary":"Peruvian importer • Bright yellow granules, 99.95% purity, 0.05% ash. Moisture is listed as 0.5% with an unreadable comparison sign. The detailed request specifies CIF China, while the listing header mentions Peru. Port unspecified. Payment negotiable. Quote FOB or CIF, minimum lot, capacity and shipping terms. The platform sets no supply country restriction."},"1":{"title":"Granular sulphur · Indonesia · 30,000 MT · CIF","area":"Indonesia","summary":"Indonesian importer • Fertilizer production. CIF Indonesia, port unspecified. Buyer requests 100% LC. The platform describes it as irrevocable. Quote FOB or CIF, minimum lot, capacity and shipment terms. The platform sets no supply country restriction."},"4":{"title":"Granular sulphur · Georgia · Türkiye · Min. 50,000 MT · FOB / CIF","area":"Georgia · Türkiye","summary":"Abylaikhan, Kazakhstan (#1038733) • Urgent delivery to Poti, Georgia or Mersin, Türkiye. The heading lists 100,000 MT and the buyer requests at least 50,000 MT. Direct sellers or owners with physical stock only. No brokers, agents, mandates or commissions. Provide available quantity, specs, purity, best price per MT, FOB/CIF basis, loading port, delivery schedule, proof of stock, company registration and seller details."},"5":{"title":"Granular sulphur · China · 600 MT · CIF","area":"China","summary":"Yueqing YIN, China (#792600) • Agricultural and chemical production. Clean, bright yellow, free-flowing fertilizer and industrial grade granules in 50 kg woven bags or jumbo bags. Direct producers with immediate loading slots should provide a purity report and CIF port quote."},"6":{"title":"Granular sulphur · United Kingdom · 400 MT · CIF","area":"United Kingdom","summary":"David Jason, UK (#733266) • Soil amendments, spreaders and acid production. The heading specifies 99.5% purity. Low dust and moisture, uniform hardness, 2–4 mm. Woven 50 kg PP bags or 1 MT jumbo bags. Direct producers or exporters should send purity and sieve analyses, SDS, CIF port quote and shipping schedule."},"7":{"title":"Granular sulphur · South Africa","area":"South Africa","summary":"Leon Goburdhan, South Africa (#1037358) • Seeking stock availability and price for agricultural and industrial use. Minimum purity of 99.5% in heading. Quantity, port, payment and delivery terms not specified."},"8":{"title":"Granular sulphur · Bulgaria · India · Monthly 40,000 MT · CIF","area":"Bulgaria · India","summary":"Yuriy Dudchenko, Bulgaria (#1024002) • 40,000 MT monthly for 12 months, total 480,000 MT. State full or partial monthly capacity. Purity 99.5–99.9%, lowest available ash. Recent COA with maximum ash, moisture, acidity, carbon and particle size. Specify FIBC size and capacity, manufacturer, loading and Indian discharge ports, earliest shipment, schedule and transit time. Quote fixed or index-linked USD/MT covering bags, loading, freight and insurance. Independent pre-shipment inspection. Irrevocable documentary LC at sight, no advance."},"9":{"title":"Granular sulphur · Tanzania · Min. 1,000 MT · CIF","area":"Tanzania","summary":"Lucy Shio • TOP METALS TANZANIA LIMITED, December 2026. USD 950/MT, minimum 1,000 MT. Monthly contract, 25–30 days wait. Listed as CIF to a designated warehouse in Dar es Salaam. Buyer submits ICPO stating quantity and acceptance. Seller issues SPA for review, negotiation and signature. Both parties open an agreed escrow account, complete paperwork and buyer deposits funds. Once conditions are met, seller loads, shares shipping documents and updates buyer during transit. Agreed clearance and inland transport to warehouse. Escrow releases payment after delivery and independent verification of weight and quality under the SPA. info@topmetals.co.tz"},"10":{"title":"Granular sulphur · Kazakhstan · 8,000 MT · EXW","area":"Kazakhstan","summary":"Gateway Services International (GATEWAY SERVICES LTD.) • Kazakhstan origin. USD 610/MT, EXW Pavlodar Oil Chemistry Refinery (PNHZ). Buyer collects directly and arranges transport and logistics. Buyers or authorized trading companies. Availability and commercial terms subject to confirmation. office@gatewaysvs.com"},"11":{"title":"Granular sulphur · Georgia · Monthly Min. 25,000 MT · FOB / CIF","area":"Georgia","summary":"Neeraj Tomar • CIS origin including Turkmenistan and Kazakhstan. Purity 99.5% minimum. Monthly minimum 25,000 MT. FOB Poti, Georgia or CIF. Market-linked discount subject to confirmation. SBLC or DLC subject to mutual agreement and supplier procedure. Send LOI with quantity, destination port, preferred terms and company profile."},"12":{"title":"Granular sulphur · Georgia · 100,000 MT · CIF","area":"Georgia","summary":"Hüseyin KESKİN • Grade 1, 99.95% minimum. CIF Poti. The buyer clarified that the material must be in stock at Poti port or a local warehouse. Short video for the holding company required. Physical inspection follows signed contract and pro forma invoice. Payment by MT103 after inspection. No alternative procedure requested."},"13":{"title":"Granular sulphur · Georgia · Kazakhstan · 10,000 MT · FOB","area":"Georgia · Kazakhstan","summary":"Future Exports FZ-LLC, UAE • Direct seller according to the post. Kazakhstan technical gas sulphur, 99.95% minimum, GOST 127.1-93. Prompt bulk lot ±3%, FOB Poti, Georgia, Incoterms 2020. Seller pays SGS inspection at loading. USD 760/MT with 2% advance and 98% irrevocable sight LC (MT700, UCP 600) after rail waybills show dispatch to port. Alternative USD 750/MT, 100% advance. Seller’s UAE account only, no third parties or soft clauses. ICPO and company profile required for SCO and procedure. Trial followed by a proposed annual contract of 10,000 MT monthly. WhatsApp +971 58 832 0949."},"14":{"title":"Granular sulphur · Oman · Monthly 25,000 MT · FOB","area":"Oman","summary":"Sakthivel M, Zemiro Exim • Open origin, 99.50% minimum. 25,000 MT monthly for 12 months FOB Sohar, Oman. Supplier or authorized representative with physical access only. Before price, procedure or ICPO, video must show date, weekday, handwritten buyer-selected code, actual cargo, facilities and surroundings demonstrating control. Confirm stock, monthly capacity and loading capability. Final site visit by mutual agreement. Provide profile, specs, origin, available quantity and FOB offer."},"15":{"title":"Granular sulphur · Iraq · FOB","area":"Iraq","summary":"Sun Resource Pte Ltd, Singapore • SUNSULPHUR from Iraq. Minimum 99.8%. FOB Umm Qasr preferred. 1 MT jumbo bags or bulk. Vessel capacity 25,000–30,000 MT, two ships can load simultaneously. Vessel size is not the offered quantity. Price on request, LC payment. Product listing."},"16":{"title":"Sulphur powder · United Arab Emirates · Min. 300 MT","area":"United Arab Emirates","summary":"Marvel Bioscience FZE, UAE • Russian origin. Minimum purity 99.9%, mesh sizes 200, 300 or 325. Medical, agricultural and industrial applications. 300 MT minimum, 1 MT jumbo bags. Product information last updated 14 January 2023. Current inventory unspecified."},"17":{"title":"Granular sulphur · Kuwait · China · 50,000 MT · FOB","area":"Kuwait · China","summary":"Ashraf Saleh, Kuwait • Target USD 600/MT. Destination Tianjin / Xingang, China (TXG). FOB loading port not specified. T/T payment, 5-day lead time."},"18":{"title":"Granular sulphur · Indonesia · 50,000 MT · CIF","area":"Indonesia","summary":"Samina, Indonesia • Target USD 400/MT. CIF Indonesia, port not specified. Payment by LC. Provide best offer, lead time and available certificates."},"19":{"title":"Granular sulphur · Qatar · Oman · 25,000–50,000 MT · CIF ASWP","area":"Qatar · Oman","summary":"Consultoría SYO COL SAS • December 2026. Intermediary only. Buyer and seller contract directly. Origin Qatar or Oman. Ras Laffan and Sohar listed. USD 780/MT CIF ASWP. Minimum 25,000 MT, maximum 50,000 MT. At destination, SBLC MT760 or DLC MT700, transferable or non-transferable. 50 kg woven PP bags or jumbo bags. Open to importers, fertilizer manufacturers, chemical and industrial buyers and qualified intermediaries. info@consultoriasyocolsas.com • WhatsApp +57 314 336 3442"},"20":{"title":"Granular sulphur · Kazakhstan · 30,000 MT · FOB / CIF","area":"Kazakhstan","summary":"Mukesh Yadav, Jay Enterprises • Kazakhstan origin. 99.5–99.8%. Spot or long-term. LOI or purchase order with required specifications. Previously collected listing, no longer available for confirmation at the original address."},"21":{"title":"Granular sulphur · Kenya · Tanzania","area":"Kenya · Tanzania","summary":"Syed Fakhruddin • Bulk granular sulphur required, tonnage unspecified, for copper anode processing and manufacturing. Refinery by-product mentioned. Destination Mombasa, Kenya or Dar es Salaam, Tanzania. Target USD 650/MT. COA required. Buyer would not accept the stated 50/50 advance arrangement. Alternative terms unspecified."},"22":{"title":"Granular sulphur · Oman · 30,000 MT · FOB","area":"Oman","summary":"Chandrasekaran N, RSY Import and Exports • Oman origin. USD 745/MT FOB Sohar, jumbo bags. Advertiser says independent inspection is arranged after receiving ICPO, buyer passport copy and company registration certificate."},"23":{"title":"Granular sulphur · Venezuela · Colombia","area":"Venezuela · Colombia","summary":"Serge Choubiyi, LAKSARA LTD • Venezuela or Colombia origin. 90-day usance LC. sales@laksaraltd.uk • WhatsApp +44 7476 968703"},"24":{"title":"Granular sulphur · Indonesia · Kazakhstan · 100,000 MT","area":"Indonesia · Kazakhstan","summary":"Sheida Rastegari • Kazakhstan origin, available in Jakarta, Indonesia. Price entered as 640 USDD, as written, unit unspecified, no conversion to USD/MT. Shipping schedule and terms unspecified."}}
const localized=locale!=='ko'
const zone=localized?'America/New_York':'Asia/Seoul'
const stampFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'})
const timeFormat=new Intl.DateTimeFormat('en-US',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'})
function localDay(x){return x.publishedAt?stampFormat.format(new Date(x.publishedAt)):x.date||''}
function localClock(x){return timeFormat.format(new Date(x.publishedAt)).replace('GMT+9','KST')}
const countryNames=new Intl.DisplayNames([locale],{type:'region'})
const places={'오만':'OM','카타르':'QA','카자흐스탄':'KZ','조지아':'GE','튀르키예':'TR','이라크':'IQ','쿠웨이트':'KW','아랍에미리트':'AE','인도':'IN','중국':'CN','인도네시아':'ID','탄자니아':'TZ','케냐':'KE','남아프리카공화국':'ZA','영국':'GB','불가리아':'BG','페루':'PE','베네수엘라':'VE','콜롬비아':'CO'}
const place=name=>localized&&Object.hasOwn(places,name)?countryNames.of(places[name]):name
const words={"과립": "Granular", "분말": "Powder", "덩어리": "Lump", "month": "Monthly", "min": "Min.", "item": "Sulphur"}
const product=name=>localized?(Object.hasOwn(words,name)?words[name]:name):name+'형'
const originalProduct=v=>Object.keys(words).find(k=>words[k]===v)||v
function adapt(x){
 if(!x.member){x.storedText=x.summary;x.storedTitle=x.title;x.storedArea=x.area}
 x.area=x.area.split(' · ').map(place).join(' · ')
 x.kind=product(x.kind)
 if(x.member)return x
 const details=x.edition||dictionary[x.id]
 if(details){x.amount=(x.amount||'').replace('월',words.month).replace('최소',vl[6]).replace('연',vl[3]).replace('최대',vl[7]);x.summary=details.summary;x.title=details.title;x.area=details.area;x.prepared=true;return x}
 x.amount=(x.amount||'').replace('월',words.month).replace('최소',vl[6]).replace('연',vl[3]).replace('최대',vl[7])
 x.keys=[x.keys,x.title].join(' ')
 x.title=[x.kind,words.item,'—',x.area,x.amount?'· '+x.amount+' MT':''].join(' ')
 return x
}
document.addEventListener('click',ev=>{if(!ev.target.closest('.langs'))document.querySelector('.langToggle').setAttribute('aria-expanded','false')})
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')document.querySelector('.langToggle').setAttribute('aria-expanded','false')})
const mobileBar=document.createElement('div')
mobileBar.className='mobileTools'
document.querySelector('.langWrap').append(mobileBar)
const barQuery=matchMedia('(max-width:740px)')
const headerEnd=document.querySelector('header .end')
const headerTools=[...headerEnd.querySelectorAll('.comparison,#savedButton,.postA')]
const geoLang=['en','ko','zh','ar'],geoLabels=geoLang.map(l=>new Intl.DisplayNames([l],{type:'region'}))
const geoNames=new Map(),geoCodes=new Map(),geoPoints=Object.create(null),geoRegions=new Set()
const normGeo=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function addGeo(name,pos,aliases,code){
 geoPoints[name]=pos
 if(code)geoCodes.set(name,code)
 else geoRegions.add(name)
 for(const v of [name,...aliases])if(v)geoNames.set(normGeo(v),name)
}
const extraGeo={US:['USA','U.S.A.','United States of America','미국'],GB:['UK','Britain','England','Great Britain','U.K.'],KR:['Korea','Republic of Korea','한국','대한민국','부산항','Busan'],CN:['PRC','China mainland','中国大陆','中國','Shanghai','Ningbo','Qingdao','Tianjin','Zhenjiang','Zhanjiang'],HK:['Hong Kong','홍콩','香港','هونغ كونغ'],MO:['Macau','Macao','마카오','澳门'],AE:['UAE','U.A.E.','Dubai','Abu Dhabi','Jebel Ali','Ruwais','아랍에미리트'],TR:['Turkey','터키','Mersin','메르신','메르신항'],IN:['Kandla','Mundra','Mumbai','Chennai','칸들라항'],OM:['Sohar','Salalah','소하르','소하르항'],QA:['Ras Laffan','라스라판'],GE:['Poti','포티','포티항','Batumi'],SA:['KSA','Saudi','Jeddah','사우디'],MA:['Jorf Lasfar','Casablanca'],IQ:['Basrah','Basra','Umm Qasr'],NL:['Rotterdam'],BE:['Antwerp'],KE:['Mombasa'],CA:['Vancouver'],VN:['Vietnam'],CZ:['Czech Republic'],ZA:['남아공'],IR:['Iran'],RU:['Russia'],ID:['Jakarta'],BR:['Santos'],PL:['Gdansk'],EG:['Alexandria port'],DZ:['Algiers'],PK:['Karachi']}
for(const [code,[pos,...aliases]] of Object.entries(worldData[0])){
 const name=countryNames.of(code)
 addGeo(name,pos,[...aliases,...geoLabels.map(f=>f.of(code)),...(extraGeo[code]||[])],code)
}
for(const [pos,names,syn] of worldData[1])addGeo(names[geoLang.indexOf(locale)]||names[0],pos,[...names,...syn])
for(const code of Object.keys(worldData[0]))for(const dl of geoLabels)geoNames.set(normGeo(dl.of(code)),countryNames.of(code))
for(const [k,code] of Object.entries(places))geoNames.set(normGeo(k),countryNames.of(code))
const geoCache=new Map()
function geoParse(input){
 const raw=String(input||'').trim()
 if(geoCache.has(raw))return geoCache.get(raw)
 const found=new Set()
 for(const part of raw.split(/[·/;；、|\n]+/)){
  const s=normGeo(part)
  if(!s)continue
  if(geoNames.has(s)){found.add(geoNames.get(s));continue}
  if(/^[A-Z]{2}$/.test(part.trim())&&Object.hasOwn(worldData[0],part.trim())){found.add(countryNames.of(part.trim()));continue}
  const candidates=[]
  for(const [key,name] of geoNames){
   if(key.length<2||!s.includes(key))continue
   const start=s.indexOf(key),end=start+key.length
   if(!/[\u3400-\u9fff가-힣]/.test(key)&&((start&&s[start-1]!==' ')||(end<s.length&&s[end]!==' ')))continue
   candidates.push({start,end,name})
  }
  const kept=[]
  for(const m of candidates.sort((a,b)=>(b.end-b.start)-(a.end-a.start))){
   if(!kept.some(v=>v.start<m.end&&m.start<v.end))kept.push(m)
  }
  const seas=new Set(worldData[1].slice(0,23).map(v=>v[1][geoLang.indexOf(locale)]||v[1][0]))
  const specific=kept.some(v=>!geoRegions.has(v.name)||seas.has(v.name))
  for(const v of kept)if(!specific||!geoRegions.has(v.name)||seas.has(v.name))found.add(v.name)
 }
 const names=[...found]
 if(geoCache.size>1500)geoCache.clear()
 geoCache.set(raw,names)
 return names
}
const geoOther=({ko:'기타',en:'Other',ar:'أخرى',zh:'其他'})[locale]||'Other'
for(const alias of ['기타','Other','أخرى','其他'])geoNames.set(normGeo(alias),geoOther)
function geoFor(x){
 const keys=geoParse(x.raw?.area||x.storedArea||x.area)
 return keys.length?keys:[geoOther]
}
function geoFlag(x){
 return '<span class="flagPair">'+geoFor(x).map(name=>{
 if(name===geoOther)return '<span class="isoMark">···</span>'
 const code=geoCodes.get(name)
 if(!code)return '<span aria-hidden="true" class="seaMark">◎</span>'
 const old=Object.values(nation).includes(code.toLowerCase())
 return old?'<img src="/'+code.toLowerCase()+'.svg" alt="" title="'+esc(name)+'">':'<span class="isoMark" title="'+esc(name)+'">'+code+'</span>'
 }).join('')+'</span>'
}
const volLabels={
 en:['Volume period','One-time','Monthly','Annual','Quantity basis','Exact','Min.','Max.','Map','Add a country or region for the map','Countries & regions'],
 ko:['물량 기준 기간','일회성','월','연','수량 조건','정량','최소','최대','지도 표시','지도에 표시할 국가나 지역을 함께 입력하세요','국가·지역'],
 zh:['数量周期','单次','每月','每年','数量条件','固定','最低','最高','地图','请输入国家或地区以便在地图显示','国家和地区'],
 ar:['فترة الكمية','مرة واحدة','شهرياً','سنوياً','حد الكمية','محددة','حد أدنى','حد أقصى','الخريطة','أضف البلد أو المنطقة لإظهار الموقع','الدول والمناطق']
}
const vl=volLabels[locale]||volLabels.en
function qtyString(n,p,b,l=vl){
 return [p?l[1+p]:'',b?l[5+b]:'',Number(n).toLocaleString('en-US')].filter(Boolean).join(' ')
}
function readVolume(r){
 if(!r)return [0,0]
 const part=r.title.split(' · ').reverse().find(v=>v.endsWith(' MT'))||''
 for(const labels of Object.values(volLabels))for(let p=0;p<3;p++)for(let b=0;b<3;b++)
 if(part===qtyString(r.qty,p,b,labels)+' MT')return [p,b]
 return [0,0]
}
function volumeFields(row,x){
 const fields=document.createElement('div')
 fields.className='periodFields'
 const sel=[0,4].map((i,j)=>{
  const label=document.createElement('label'),s=document.createElement('select')
  label.textContent=vl[i]
  for(let k=0;k<3;k++)s.add(new Option(vl[i+1+k],k))
  s.selectedIndex=readVolume(x?.raw)[j]
  label.append(s);fields.append(label);return s
 })
 row.after(fields)
 return n=>qtyString(n,+sel[0].value,+sel[1].value)
}


const txLabels={
 ko:['자동 번역','원문 보기','번역 보기','번역 중…','번역할 수 없어 원문을 표시합니다.','다시 시도','수집본 보기','공개한 지역과 본문은 Google 번역으로 자동 번역될 수 있습니다.'],
 en:['Auto-translated','Show original','Show translation','Translating…','Translation unavailable. Showing original.','Retry','Show collected text','Public locations and text may be translated using Google Translate.'],
 es:['Traducción automática','Ver original','Ver traducción','Traduciendo…','Traducción no disponible. Se muestra el original.','Reintentar','Ver texto recopilado','Google Translate puede traducir la ubicación y el texto públicos.'],
 fr:['Traduction automatique','Voir l’original','Voir la traduction','Traduction…','Traduction indisponible. Original affiché.','Réessayer','Voir le texte recueilli','Google Traduction peut traduire le lieu et le texte publics.'],
 de:['Automatisch übersetzt','Original anzeigen','Übersetzung anzeigen','Wird übersetzt…','Übersetzung nicht verfügbar. Original wird angezeigt.','Erneut versuchen','Erfassten Text anzeigen','Öffentliche Orte und Texte können mit Google Übersetzer übersetzt werden.'],
 zh:['自动翻译','查看原文','查看翻译','正在翻译…','无法翻译，已显示原文。','重试','查看收录内容','公开的地点和正文可能会使用 Google 翻译进行翻译。'],
 ja:['自動翻訳','原文を表示','翻訳を表示','翻訳中…','翻訳できないため原文を表示しています。','再試行','収録内容を表示','公開される地域と本文は Google 翻訳で翻訳されることがあります。'],
 hi:['स्वचालित अनुवाद','मूल देखें','अनुवाद देखें','अनुवाद जारी है…','अनुवाद उपलब्ध नहीं है। मूल पाठ दिखाया गया है।','फिर प्रयास करें','संग्रहित पाठ देखें','सार्वजनिक स्थान और विवरण का अनुवाद Google Translate से हो सकता है।'],
 ar:['ترجمة آلية','عرض الأصل','عرض الترجمة','جارٍ الترجمة…','الترجمة غير متاحة. يتم عرض الأصل.','إعادة المحاولة','عرض النص المجمّع','قد تتم ترجمة الموقع والنص المنشورين باستخدام ترجمة Google.']
}[locale]
const txPending=new Map(), txQueue=[]
let txBusy=0
function txRun(){
 while(txBusy<3 && txQueue.length){
  txBusy++
  txQueue.shift()().finally(()=>{txBusy--;txRun()})
 }
}
const txKeep=/https?:\/\/[^\s<>]+|[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:[+＋$€£¥₹₩±<>≤≥~-]\s*)?\p{N}+(?:[.,:/–-]\p{N}+)*(?:\s*[%％°])?|(?<![a-z])(?:FOB|CIF|CFR|FCA|EXW|CPT|CIP|DAP|DDP|DPU|FAS|LC|L\/C|SBLC|DLC|USD|EUR|SGS|MT|LOI|ICPO|TT|T\/T|SPA|COA|RFQ|MOQ|B\/L|ASWP|NCNDA|IMFPA)(?![a-z])|⟦|⟧/giu
async function txRequest(input){
 const protectedParts=[]
 const encoded=input.replace(txKeep,v=>'⟦'+(protectedParts.push(v)-1)+'⟧')
 if(!/\p{L}/u.test(encoded))return input
 const params=new URLSearchParams({client:'gtx',sl:'auto',tl:locale==='zh'?'zh-CN':locale,dt:'t',q:encoded})
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000)
 try{
  const response=await fetch('https://translate.googleapis.com/translate_a/single?'+params,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:ctrl.signal})
  if(!response.ok)throw Error('Translation unavailable')
  const data=await response.json()
  if(data[2]?.split('-')[0]===locale)return input
  const result=data[0].map(z=>z[0]).join('').trim()
  const seen=new Set()
  const restored=result.replace(/⟦\s*([0-9]+)\s*⟧/g,(_,ix)=>{
   if(!protectedParts[+ix]||seen.has(+ix))throw Error('Invalid marker')
   seen.add(+ix)
   return protectedParts[+ix]
  })
  if(!restored||seen.size!==protectedParts.length||/\p{N}/u.test(result.replace(/⟦\s*[0-9]+\s*⟧/g,'')))throw Error('Check figures')
  return restored
 }finally{clearTimeout(timer)}
}
function txOne(input){
 if(!input.trim())return Promise.resolve(input)
 if(txPending.has(input))return txPending.get(input)
 const result=new Promise((resolve,reject)=>{
  txQueue.push(async()=>{try{resolve(await txRequest(input))}catch(err){txPending.delete(input);reject(err)}})
  txRun()
 })
 txPending.set(input,result)
 if(txPending.size>350)txPending.delete(txPending.keys().next().value)
 return result
}
async function txText(input){
 const pieces=[]
 let buf=''
 for(const part of input.split(/(\n+)/)){
  if(!part)continue
  if(buf.length+part.length>560){pieces.push(buf);buf=''}
  buf+=part
  while(buf.length>560){
   let pos=Math.max(buf.lastIndexOf(' ',550),buf.lastIndexOf('。',550)+1)
   if(pos<200)pos=Array.from(buf.slice(0,530)).slice(0,-1).join('').length
   pieces.push(buf.slice(0,pos));buf=buf.slice(pos)
  }
 }
 pieces.push(buf)
 return (await Promise.all(pieces.map(async p=>p.trim()?p.match(/^\s*/)[0]+await txOne(p.trim())+p.match(/\s*$/)[0]:p))).join('')
}
const txPlaces=new Map()
for(const lang of ['ko','en','es','fr','de','zh','ja','hi','ar']){
 const regions=new Intl.DisplayNames([lang],{type:'region'})
 for(const [k,code] of Object.entries(places)){
  txPlaces.set(regions.of(code).toLowerCase(),place(k))
  txPlaces.set(k,place(k))
 }
}
function txTitle(x){
 const names={en:['Granular sulphur','Sulphur powder','Lump sulphur'],es:['Azufre granulado','Azufre en polvo','Azufre en terrones'],fr:['Soufre granulé','Soufre en poudre','Soufre en morceaux'],de:['Schwefelgranulat','Schwefelpulver','Stückschwefel'],zh:['颗粒硫磺','硫磺粉','块状硫磺'],ja:['粒状硫黄','粉末硫黄','塊状硫黄'],ar:['كبريت حبيبي','مسحوق الكبريت','كبريت مقطوع']}
 const material=names[locale]?.[['과립','분말','덩어리'].indexOf(x.raw.kind)]||x.kind+' '+words.item
 return [material,x.area,x.amount+' MT',x.term].filter(Boolean).join(' · ')
}
function txPrepare(x){
 if(!x.member)return x
 x.area=geoNames.get(normGeo(x.raw.area))||txPlaces.get(x.raw.area.toLowerCase())||x.raw.area
 if(geoNames.has(normGeo(x.raw.area)))x.txArea=true
 x.title=txTitle(x)
 return x
}
async function txLocation(x){
 if(!x.member||txPlaces.has(x.raw.area.toLowerCase())||x.txArea)return
 const value=await txOne(x.raw.area)
 x.txArea=true
 if(value===x.area)return
 x.area=value;x.title=txTitle(x)
 if(feed.includes(x)){rebuildMap();draw();renderStats()}
}
const txObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  txObserver.unobserve(e.target)
  const x=feed.find(v=>v.id===+e.target.dataset.regionId)
  if(x)txLocation(x).catch(()=>{})
 }
}):null
function txRows(){
 txObserver?.disconnect()
 for(const el of $('results').querySelectorAll('[data-region-id]')){
  if(txObserver)txObserver.observe(el)
  else {const x=feed.find(v=>v.id===+el.dataset.regionId);if(x)txLocation(x).catch(()=>{})}
 }
}
function txSlot(x){return '<div class="txBox" data-tx="'+x.id+'"></div>'}
function txMount(){
 for(const box of modal.querySelectorAll('[data-tx]')){
  const x=feed.find(v=>v.id===+box.dataset.tx)
  if(!x)continue
  const root=box.closest('section')||modal
  const title=root.querySelector('.storyTitle,h3'),area=root.querySelector('.flags')
  const orig=x.member?x.raw:{title:x.storedTitle||x.title,area:x.storedArea||x.area,body:x.storedText||x.summary}
  const body=orig.body||''
  let original=false,working=true,failed=false,translated='',editorial=false
  function paint(){
   if(!box.isConnected)return
   const raw=original||failed||working
   title.textContent=raw?orig.title:x.title
   title.dir='auto'
   area.innerHTML=(x.member?esc(x.author)+' · ':raw?'':flags(x))+'<bdi>'+esc(raw?orig.area:x.area)+'</bdi>'
   const toggle=original?txLabels[2]:x.member?txLabels[1]:txLabels[6]
   const status=failed?txLabels[4]:working?txLabels[3]:original||editorial||translated===body?'':txLabels[0]+' · Google Translate'
   const controls=working||failed||original||translated!==body||orig.title!==x.title||orig.area!==x.area
   box.innerHTML=(controls?'<div class="txBar"><span role="status">'+esc(status)+'</span>'+(!working?'<button type="button">'+esc(failed?txLabels[5]:toggle)+'</button>':'')+'</div>':'')+
    (x.member?'<p dir="auto" class="bodyText"></p>':formatTerms({...x,summary:raw?body:translated}))
   if(x.member)box.querySelector('p').textContent=raw?body:translated
   const b=box.querySelector('button')
   if(b)b.onclick=()=>{if(failed){run();return}original=!original;paint();box.querySelector('button')?.focus({preventScroll:true})}
  }
  async function run(){
   working=true;failed=false;paint()
   try{
    editorial=!x.member
    const values=await Promise.all([txLocation(x),editorial?x.summary:txText(body)])
    translated=values[1]
   }catch{failed=true}
   working=false;paint()
  }
  run()
 }
}

function placeActions(){
 if(barQuery.matches)mobileBar.append(...headerTools)
 else{headerEnd.prepend(headerTools[0],headerTools[1]);headerEnd.append(headerTools[2])}
 mobileBar.hidden=!barQuery.matches
}
placeActions()
barQuery.addEventListener('change',placeActions)

;
let currentReport=0
const selected=new Set()
const nation={'오만':'om','카타르':'qa','카자흐스탄':'kz','조지아':'ge','튀르키예':'tr','이라크':'iq','쿠웨이트':'kw','아랍에미리트':'ae','인도':'in','중국':'cn','인도네시아':'id','탄자니아':'tz','케냐':'ke','남아프리카공화국':'za','영국':'gb','불가리아':'bg','페루':'pe','베네수엘라':'ve','콜롬비아':'co'}
for(const [key,value] of Object.entries(nation)) nation[place(key)]=value
feed.forEach(adapt)
function flags(x){return geoFlag(x)}
function reportCard(r,i){
 return '<button class="reportCard" onclick="readReport('+i+')"><span>'+esc(r.feature?'Feature · Korea':r.topic)+'<time>'+esc(r.media)+' · '+fmt(r.date)+'</time></span><strong>'+esc(r.title)+'</strong></button>'
}
function pressList(){
 show('Latest News','<div class="dates">Sulphur market coverage · Updated '+fmt(reports[0].date)+'</div>'+reports.map(reportCard).join(''))
 englishDialog()
}
function readReport(i){
 const r=reports[i]
 show('Market News',photo(i,'leadImage')+'<div class="byline"><span class="tag">'+esc(r.topic)+'</span>'+esc(r.media)+' · '+fmt(r.date)+'</div><h3 class="storyTitle">'+esc(r.title)+'</h3><div class="reading">'+esc(r.body).split('\n\n').map(p=>'<p>'+p+'</p>').join('')+'</div><div class="credit">'+(r.feature?'English summary by SULPHUR.BID · Original in Korean':r.media==='Mysteel'?'English summary by SULPHUR.BID · Original in Chinese':'Summary by SULPHUR.BID')+'</div><div class="flex foot"><button class="border" onclick="pressList()">All news</button><a class="out" target="_blank" rel="noopener noreferrer" href="'+esc(r.url)+'">Read source '+icon('external-link')+'</a></div>')
 englishDialog()
}
function englishDialog(){
 modal.lang='en';modal.className='english';modal.querySelector('.top button').ariaLabel='Close'
}
function compareBtn(x,wide=false){
 return '<button class="pick '+(wide?'wide':'')+'" aria-label="'+esc(x.title)+' Compare" aria-pressed="'+selected.has(x.id)+'" onclick="toggleCompare('+x.id+','+wide+')">'+icon(selected.has(x.id)?'check-square':'square')+(wide?(selected.has(x.id)?'Remove':'Add to comparison'):'')+'</button>'
}
function articleRow(x,key){
 const day=localDay(x)
 const clock=x.publishedAt?localClock(x):''
 const source=x.member?'<span class="memberSource">SULPHUR.BID</span>':mark(x)
 const stamp='<div class="when">'+(day?'<time datetime="'+esc(x.publishedAt||day)+'">'+esc(fmt(day))+'</time>'+(clock?'<span>'+clock+'</span>':''):'<span title="No publication date available">Undated</span>')+'</div>'
 return '<article'+(x.member?' data-region-id="'+x.id+'"':'')+'>'+stamp+'<div class="label">'+badge(x)+'</div><div class="story"><button onclick="detail('+x.id+')">'+esc(x.title)+'</button><div class="meta"><span class="place">'+flags(x)+esc(x.area)+'</span><i></i><span>'+esc(x.kind)+'</span>'+(x.member?'<span>· '+esc(x.author)+'</span>':'')+'</div></div><div class="volume">'+esc(tons(x))+'<time>'+esc(x.term||'Unspecified')+'</time></div><div class="rowActions">'+compareBtn(x)+saveBtn(x)+'</div></article>'
}
function specs(x){
 return [['Form',product(x.kind)],['Volume',tons(x)],['Terms',x.term||'Unspecified'],['Source',x.source],[x.member?'Posted':'Published',x.date?fmt(localDay(x))+(x.publishedAt?' '+localClock(x):''):'Unknown']].map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+esc(b)+'</dd></div>').join('')
}
function updateBasket(){
 const n=selected.size
 $('compN').textContent=n
 $('basket').hidden=!n
 $('basket').innerHTML='<span>Selected <b>'+n+' / 3</b></span><button class="resetChoice" onclick="selected.clear();draw()">Clear</button><button class="gold" onclick="compareView()">'+(n===1?'View listing':'Compare')+'</button>'
}
function toggleCompare(id,wide){
 if(selected.has(id))selected.delete(id)
 else if(selected.size<3)selected.add(id)
 else return compareView('Remove one listing before adding another. Maximum 3.')
 draw()
 if(wide)detail(id)
}
function compareView(note=''){
 const posts=Array.from(selected,id=>feed.find(x=>x.id===id))
 if(!posts.length){show('Compare listings','<p>Use the checkboxes to compare up to three listings.</p><div class="foot flex"><button class="gold" onclick="modal.close();go()">View listings</button></div>');return}
 show('Compare listings',(note?'<p>'+note+'</p>':'')+'<div class="compareGrid" style="--n:'+posts.length+'">'+posts.map(x=>'<section><div class="flex top">'+badge(x)+'<button onclick="selected.delete('+x.id+');draw();compareView()" aria-label="Remove from comparison">'+icon('minus-circle')+'Remove</button></div><h3>'+esc(x.title)+'</h3><div class="flags">'+flags(x)+esc(x.area)+'</div><dl class="specs">'+specs(x)+'</dl>'+tradeDetails(x)+'</section>').join('')+'</div>')
 modal.className='comparing'
}

;
const newsTitles=[
 'China’s granular sulphur prices steady as buyers bid lower',
 'Gulf sulphur prices fall 22–26%. What will Korean buyers save?',
 'China’s port sulphur stocks fall 50.6% year on year',
 'CME plans January launch for China sulphur futures',
 'Indonesia’s sulphur prices slip below January levels',
 'Sulphur prices fall as supply improves and buyers wait'
]
function photo(i,extra=''){
 return '<div class="photo '+extra+'" role="img" aria-label="AI-generated illustration"><div style="background-position:'+((i%3)*50)+'% '+(i>2?100:0)+'%"></div></div>'
}
function shiftReport(step){
 currentReport=(currentReport+step+reports.length)%reports.length
 const i=currentReport,r=reports[i]
 $('page').textContent=(i+1)+' / '+reports.length
 $('ticker').innerHTML='<button class="bulletin" onclick="readReport('+i+')">'+photo(i)+'<span>'+newsTitles[i]+'</span><time>'+r.media+' · '+r.date.slice(5).replace('-','.')+'</time></button>'
}
function renderStats(){
 const total=feed.length,n=feed.filter(r=>!r.type).length
 const list=countries.map(name=>({name,count:feed.filter(r=>geoFor(r).includes(name)).length})).filter(r=>r.count).sort((a,b)=>b.count-a.count)
 $('stats').innerHTML=[['Buy',n,'','shopping-cart','choose(0)'],['Sell',total-n,'','package','choose(1)'],[vl[10],list.length,'','globe-2','mapView()'],['Sources',names.length,'','layers','sources()']].map(([name,v,unit,ic,action])=>'<button class="metric" onclick="'+action+'"><span class="im">'+icon(ic)+'</span><span>'+name+'</span><b>'+v+'<em>'+unit+'</em></b></button>').join('')
 $('rank').innerHTML=list.map(({name,count})=>'<button onclick="region(this.dataset.name)" data-name="'+name+'">'+flags({area:name})+'<span>'+name+'</span><i style="--ratio:'+(100*count/list[0].count)+'%"></i><b>'+count+'</b></button>').join('')
 $('stats').insertAdjacentHTML('afterbegin','<div class="split" aria-hidden="true"><i style="width:'+(100*n/total)+'%"></i></div>')
 lucide.createIcons()
}

;
let sourceFilter=''
const $=k=>document.getElementById(k),icon=n=>'<i data-lucide="'+n+'"></i>',esc=s=>String(s).replace(/[<>&"']/g,v=>'&#'+v.charCodeAt(0)+';')
const q=$('query'),kind=$('kind'),sort=$('sorter'),modal=$('modal')
let saved=[],tab=-1
try{saved=JSON.parse(localStorage.getItem('sb-reads')||'[]')}catch{}
const names=[...new Set(feed.map(x=>x.source))].sort(),labels=['Buy','Sell','Saved']
const fmt=d=>d?d.replaceAll('-','.'):'Posted 미상'
const quantities={16:'Min. 300',0:'100,000',1:'30,000',4:'Min. 50,000',5:'600',6:'400',8:'Monthly 40,000',9:'Min. 1,000',10:'8,000',17:'50,000',11:'Monthly Min. 25,000',12:'100,000',13:'10,000',14:'Monthly 25,000',18:'50,000',19:'25,000–50,000',20:'30,000',22:'30,000',24:'100,000'}
const tons=x=>x.amount?x.amount+' MT':quantities[x.id]?quantities[x.id]+' MT':'Unspecified'
const minimum=x=>parseInt((x.amount||quantities[x.id]||'').replace(/[^0-9~–]/g,''))||0
const mark=x=>'<span class="pub p'+names.indexOf(x.source)+'"><b>'+({LinkedIn:'in',Freshdi:'F',EximNext:'E',Tradewheel:'T',Globy:'G',go4WorldBusiness:'g4'}[x.source]||esc(x.source[0]))+'</b>'+esc(x.source)+'</span>'
function tradeDetails(x){return txSlot(x)}
function formatTerms(x){
 if(!x.member&&!x.summary.includes('|'))return '<p class="bodyText" dir="auto">'+esc(x.summary)+'</p>';if(x.member&&!x.summary)return '';if(x.member)return '<h4>Listing text</h4><p class="bodyText">'+esc(x.summary)+'</p>'
 const fields=x.summary.split(String.fromCharCode(10)).filter(v=>v.trim()).map(v=>{
  const j=v.indexOf('|')
  return '<div><dt>'+esc(j>0?v.slice(0,j):'Details')+'</dt><dd>'+esc(j>0?v.slice(j+1):v)+'</dd></div>'
 }).join('')
 return '<h4>Commercial terms</h4><dl class="tradeTerms">'+fields+'</dl>'
}
const badge=x=>'<span class="tag '+(x.type?'sell':'buy')+'">'+labels[x.type]+'</span>'
const saveBtn=x=>'<button class="save '+(saved.includes(x.url)?'saved':'')+'" aria-label="'+(saved.includes(x.url)?'Unsave':'Save listing')+'" onclick="save('+x.id+')">'+icon('bookmark')+'</button>'
for(let [field,items,label] of [[kind,[...new Set(feed.map(x=>x.kind))],'Products']]){
field.add(new Option(label,''));for(let item of items)field.add(new Option(item,item))
field.onchange=draw
}
sort.onchange=draw
$('terms').onchange=draw

shiftReport(0)

$('count').textContent='Sources '+names.length+' · Info'
$('stamp').textContent='New York time'
function go(){draw();$('board').scrollIntoView()}
document.querySelectorAll('.quick button').forEach(b=>b.onclick=()=>{clearAll();q.value=b.textContent;go()})
function clearAll(){tab=-1;q.value=sourceFilter=kind.value=$('terms').value=$('country').value='';sort.selectedIndex=0;draw()}
function choose(i){clearAll();tab=i;go()}
async function migrateBookmarks(){
 if(!crypto.subtle)return
 for(const key of saved.slice()){
  if(!key.startsWith('https://'))continue
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))
  const hash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
  if(previousKeys[hash])saved=saved.map(v=>v===key?previousKeys[hash]:v)
 }
 try{localStorage.setItem('sb-reads',JSON.stringify(saved))}catch{}
 draw()
}
function save(id){
if(!feed.some(o=>o.id===id))return;
let x=feed.find(x=>x.id===id);saved=saved.includes(x.url)?saved.filter(v=>v!==x.url):[x.url,...saved]
try{localStorage.setItem('sb-reads',JSON.stringify(saved))}catch{alert('Saved for this session only.')}
draw();if(modal.open)detail(id)
}
function draw(){
let area=$('country').value,term=$('terms').value;updateBasket()
$('savedN').textContent=saved.filter(url=>feed.some(x=>x.url===url)).length
$('siteList').innerHTML=names.map((n,i)=>'<button onclick="filterBy('+i+')" class="sourceline">'+mark(feed.find(x=>x.source===n))+'<span>'+feed.filter(x=>x.source===n).length+'</span></button>').join('')
let words=q.value.trim().toLowerCase().split(/\s+/)
let subset=feed.filter(x=>(!term||x.term.includes(term))&&(!area||geoFor(x).includes(area))&&(!sourceFilter||x.source===sourceFilter)&&(!kind.value||x.kind===kind.value)&&words.every(w=>[x.author||'',x.raw?.title,x.raw?.area,x.title,tons(x),String(minimum(x)),x.summary,x.term,x.area,x.source,x.keys,x.kind,'Sulphur sulphur sulfur',({'Granular':'granular','Powder':'powder','Lump':'lump'})[x.kind]||''].join(' ').toLowerCase().includes(w)))
let match=(x,i)=>i===-1||x.type===i||i===2&&saved.includes(x.url)
$('tabs').innerHTML=['All',...labels.slice(0,2)].map((a,i)=>'<button aria-pressed="'+(tab===i-1)+'" onclick="tab='+(i-1)+';draw()">'+a+' <b>'+subset.filter(x=>match(x,i-1)).length+'</b></button>').join('')
let rows=subset.filter(x=>match(x,tab))
const latest=(a,b)=>localDay(b).localeCompare(localDay(a))||((Date.parse(b.publishedAt)||0)-(Date.parse(a.publishedAt)||0))||a.id-b.id
rows.sort((a,b)=>(sort.selectedIndex===1?minimum(b)-minimum(a):0)||latest(a,b))
$('active').innerHTML=q.value||sourceFilter||kind.value||area||term||tab===2||sort.selectedIndex===1?'<div class="criteria">'+esc([tab===2?'Saved':'',area,q.value,sourceFilter,kind.value,term,sort.selectedIndex===1?'Ranges use the lower figure. Monthly volumes cover one month.':''].filter(Boolean).join(' · '))+'　'+rows.length+' <button onclick="clearAll()">Reset '+icon('x')+'</button></div>':''
$('results').innerHTML=rows.map(x=>articleRow(x)).join('')||'<div class="empty">'+(tab===2?'No saved listings. Select the bookmark icon to save a listing in this browser.':'No matching listings.')+'<br><br><button class="border" onclick="clearAll()">View all</button></div>'
lucide.createIcons();txRows()
}
function show(title,content){
modal.lang='en';modal.className=title==='Listing details'?'drawer':'';modal.innerHTML='<div class="flex top"><h2>'+title+'</h2><button onclick="modal.close()" aria-label="Close">'+icon('x')+'</button></div>'+content
if(!modal.open)modal.showModal()
modal.scrollTop=0;lucide.createIcons();txMount();mountComments();postSync()
}
modal.onclick=e=>{let r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()}
function detail(id){
 if(id<0)return memberView(id)
 const x=feed.find(o=>o.id===id)
 show('Listing details', '<div class="byline">'+badge(x)+mark(x)+saveBtn(x)+'</div><h3 class="storyTitle">'+esc(x.title)+'</h3><div class="flags">'+flags(x)+esc(x.area)+'</div><dl class="specs">'+specs(x)+'</dl>'+tradeDetails(x)+'<div class="flex foot">'+compareBtn(x,true)+'</div>')
}
function filterBy(s){clearAll();sourceFilter=names[s];modal.close();go()}
function sources(){
show('Sources & methodology','<p>Select a source to see its listings.</p>'+names.map((name,i)=>{let posts=feed.filter(x=>x.source===name);return '<button class="sourceline" onclick="filterBy('+i+')">'+mark(posts[0])+'<span>'+posts.length+' '+icon('chevron-right')+'</span></button>'}).join('')+'<h3>Publication dates</h3><p>Original publication dates are shown newest first. Times use New York time where available. Undated listings appear last.</p><p>A product page does not confirm current stock. Confirm prices and terms with the author.</p><p>SULPHUR.BID publishes information and is not a party to transactions.</p>')
}
draw()



migrateBookmarks()
;
const coords=geoPoints
const countries=Object.keys(coords).sort((a,b)=>a.localeCompare(b,locale))
countries.push(geoOther)
const country=$('country'),canvas=$('globe'),radian=Math.PI/180
let lon=70,lat=22,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches,drag=null,inside=false,mapLabels=[],points=[],dirty=true
function spinUI(){$('spin').innerHTML=icon(auto?'pause':'play');$('spin').ariaLabel=auto?'Pause rotation':'Resume rotation';lucide.createIcons()}
function toggleSpin(){auto=!auto;spinUI()}
function manual(){if(auto)toggleSpin();dirty=true}
function mapView(){$('map').scrollIntoView({block:'center'});canvas.focus({preventScroll:true})}
function region(name){
 country.value=name;manual()
 if(name&&coords[name]){[lat,lon]=coords[name]}else{lat=22;lon=70}
 go()
}
country.onchange=()=>region(country.value)
function rebuildMap(){
 const prev=country.value
 mapLabels=[];country.length=1;$('pins').replaceChildren()
 for(const name of countries){
 const count=feed.filter(x=>geoFor(x).includes(name)).length
 if(!count&&name!==geoOther)continue
 country.add(new Option(name+'  ·  '+count+'',name))
 if(name===geoOther)continue
 let button=document.createElement('button')
 button.title=name+' '+count+'';button.ariaLabel=button.title;button.onclick=()=>region(name)
 $('pins').appendChild(button)
 mapLabels.push({name,button,count,pos:cart(...coords[name])})
}
 country.value=prev;dirty=true
}
rebuildMap()
function cart(a,b){a*=radian;b*=radian;return [Math.cos(a)*Math.sin(b),Math.sin(a),Math.cos(a)*Math.cos(b)]}
let render
async function init(){
 await atlas.decode()
 const tmp=document.createElement('canvas').getContext('2d');tmp.drawImage(atlas,0,0)
 const land=tmp.getImageData(0,0,256,128).data
 for(let a=-75;a<85;a+=1.38)for(let b=-180;b<180;b+=1.38/Math.cos(a*radian)){
 if(land[4*(Math.floor((90-a)*128/180)*256+Math.floor((180+b)*256/360))]>120)points.push(cart(a,b))
 }
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(gl&&window.THREE){
 const renderer=new THREE.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1.25,1.25,1.102,-1.102,.1,15);cam.position.z=4
 const sphere=new THREE.Mesh(new THREE.SphereGeometry(.998,96,64),new THREE.MeshPhongMaterial({color:0x124476,shininess:18,specular:0x173764}))
 const light=new THREE.DirectionalLight(0xbceaff,2.4);light.position.set(-2,3,4)
 const group=new THREE.Group()
 const dots=new THREE.Points(new THREE.BufferGeometry().setFromPoints(points.map(p=>new THREE.Vector3(...p))),new THREE.PointsMaterial({color:0x76bbeb,size:3.3,sizeAttenuation:false}))
 group.add(sphere,dots);scene.add(group,light,new THREE.AmbientLight(0x7da3ff,1.1))
 render=()=>{group.rotation.set(lat*radian,-lon*radian,0,'XYZ');renderer.render(scene,cam)}
 }else{
 let c=canvas.getContext('2d')
 render=proj=>{
 c.clearRect(0,0,640,564)
 let g=c.createRadialGradient(220,135,0,320,282,256);g.addColorStop(0,'#255889');g.addColorStop(1,'#06162f')
 c.fillStyle=g;c.beginPath();c.arc(320,282,256,0,7);c.fill()
 c.fillStyle='#78bced';c.beginPath()
 for(let p of points){let [x,y,z]=proj(p);if(z>0)c.rect(x-1.65,y-1.65,3.3,3.3)}c.fill()
 }
 }
 spinUI();requestAnimationFrame(tick)
}
let last=0
function tick(t){
 requestAnimationFrame(tick)
 if(t-last<40)return
 const dt=Math.min(100,t-last);last=t
 const rect=canvas.getBoundingClientRect()
 if(rect.bottom<0||rect.top>innerHeight)return
 if(auto&&!drag&&!inside&&!modal.open){lon+=dt*.0028;dirty=true}
 if(!dirty)return
 dirty=false
 const v=lon*radian,h=lat*radian,cv=Math.cos(v),sv=Math.sin(v),ch=Math.cos(h),sh=Math.sin(h)
 function proj([x,y,z]){let Z=sv*x+cv*z;return [320+256*(cv*x-sv*z),282-256*(ch*y-sh*Z),sh*y+ch*Z]}
 render(proj)
 const placed=[]
 for(let m of mapLabels.slice().sort((a,b)=>Number(b.name===country.value)-Number(a.name===country.value)||b.count-a.count)){
 let [x,y,z]=proj(m.pos),b=m.button
 b.hidden=z<.13
 const dense=placed.some(p=>Math.hypot(p.x-x,p.y-y)<25)
 if(b.hidden)continue
 b.style.left=x/6.4+'%';b.style.top=y/5.64+'%'
 let tag=!dense&&placed.filter(p=>p.tag).length<3&&x>104&&x<530&&y>75&&!placed.some(p=>Math.abs(x-p.x)<205&&Math.abs(y-p.y)<93)
 b.className=(dense?'dense ':'')+(tag?'tagged ':'')+(country.value===m.name?'chosen':'')
 b.dataset.title=m.name+' '+m.count;placed.push({x,y,tag})
 }
}
$('space').onmouseenter=()=>inside=true
$('space').onmouseleave=()=>inside=false
canvas.onpointerdown=e=>{manual();drag=[e.clientX,e.clientY,lon,lat];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(!drag)return;lon=drag[2]-(e.clientX-drag[0])*.48;lat=Math.min(76,Math.max(-76,drag[3]+(e.clientY-drag[1])*.48));dirty=true}
canvas.onlostpointercapture=()=>drag=null
canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();manual();lon+=e.key==='ArrowRight'?12:e.key==='ArrowLeft'?-12:0;lat=Math.min(76,Math.max(-76,lat+(e.key==='ArrowUp'?10:e.key==='ArrowDown'?-10:0)))}
init()


;
(()=>{
 const tip=document.getElementById('actionHint')
 let active
 function hide(){
  if(active)active.removeAttribute('aria-describedby')
  active=null;tip.hidden=true
 }
 function showHint(e){
  if(e.pointerType==='touch')return
  const btn=e.target.closest('.rowActions button.pick,.rowActions button.save')
  if(!btn||active===btn)return
  hide()
  active=btn
  const pick=btn.classList.contains('pick'),on=pick?btn.getAttribute('aria-pressed')==='true':btn.classList.contains('saved')
  const title=pick?(on?'Remove from comparison':'Add to comparison'):(on?'Unsave':'Save listing')
  const body=pick?'Select up to 3 listings to compare.':(on?'Remove this listing from your bookmarks.':'Save in this browser and open from the bookmark in the header.')
  tip.innerHTML='<strong>'+title+'</strong>'+body
  btn.setAttribute('aria-describedby',tip.id)
  tip.hidden=false
  const r=btn.getBoundingClientRect(),cx=r.left+r.width/2
  const left=Math.max(10,Math.min(cx-tip.offsetWidth/2,document.documentElement.clientWidth-tip.offsetWidth-10))
  const below=r.top<tip.offsetHeight+14
  tip.classList.toggle('below',below)
  tip.style.left=left+'px';tip.style.top=(below?r.bottom+10:r.top-tip.offsetHeight-10)+'px'
  tip.style.setProperty('--arrow',cx-left+'px')
 }
 for(const type of ['pointerover','focusin'])document.addEventListener(type,showHint)
 for(const type of ['pointerout','focusout'])document.addEventListener(type,e=>{if(active&&active.contains(e.target)&&!active.contains(e.relatedTarget))hide()})
 document.addEventListener('click',hide,true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
 window.addEventListener('scroll',hide,true)
 window.addEventListener('resize',hide)
})()

;
const sb=window.supabase.createClient('https://gntpwfspmsjmumhnsvms.supabase.co','sb_publishable_TWDejos8l-CZIQ2pytMrqQ_RJdPGa31',{auth:{flowType:'pkce'}})
const localURL='http://127.0.0.1:8144/C.html'
const redirect=location.protocol==='https:'?'https://sulphur.bid/':localURL
const memberLabel='SULPHUR.BID'
let me=null, pendingWrite=false
function setUser(user){
 const oldAccount=me?.id;me=user
 if(oldAccount!==me?.id)window.dispatchEvent(new Event('sb-session'))
 document.querySelector('.joinNow').hidden=!!user
 const b=document.querySelector('header .account')
 b.ariaLabel=user?'Account':'Sign in'
 b.innerHTML=icon('circle-user-round')+b.ariaLabel
 lucide.createIcons()
}
function message(msg){if($('msg'))$('msg').textContent=msg}
function explain(e){
 const m=e.message||''
 if(/invalid login/i.test(m))return 'Check your email and password.'
 if(/not confirmed/i.test(m))return 'Confirm your email before signing in.'
 if(/rate limit/i.test(m))return 'Please try again later.'
 if(/email.*(authorized|send|sending)|sending.*email/i.test(m))return 'Email delivery is not available for this address.'
 if(/invalid.*email|email.*invalid/i.test(m))return 'Check your email address.'
 if(/password/i.test(m))return 'Check password requirements.'
 if(/already registered/i.test(m))return 'Email already registered. Please sign in.'
 if(/jwt|session|policy/i.test(m))return 'Please sign in again.'
 return 'Request failed. Check your connection and try again.'
}
const statusBox='<div role="status" id="msg"></div>'
function account(mode='login'){
 if(me&&mode!=='reset'){
  const mine=feed.filter(x=>x.member&&x.owner===me.id)
  show('Account','<div class="access"><p>'+esc(me.email||'')+'</p><button class="gold" onclick="compose()">New listing</button><h3>My listings · '+mine.length+'</h3>'+(mine.map(x=>'<button class="border mine" onclick="detail('+x.id+')">'+esc(x.title)+'</button>').join('')||'<p>No listings yet.</p>')+statusBox+'<button onclick="logout()">Sign out</button></div>')
  return
 }
 const title={login:'Sign in',join:'Sign up',forgot:'Forgot password',reset:'Change password'}[mode]
 show(title,'<form id="authForm" class="access">'+(pendingWrite?'<p>Sign in to post a listing.</p>':'')+
 (mode==='reset'?'':'<label>Email<input required type="email" name="email" autocomplete="email" placeholder="name@company.com"></label>')+
 (mode==='forgot'?'':'<label>Password<input type="password" name="pass" required '+(mode==='login'?'autocomplete="current-password"':'autocomplete="new-password" minlength="10" placeholder="At least 10 characters"')+'></label>')+
 (['join','reset'].includes(mode)?'<label>Confirm password<input type="password" name="repeat" autocomplete="new-password" required></label>':'')+
 (['join','forgot'].includes(mode)?'<p class="notice">Email registration currently supports project team addresses only. Open the confirmation link in this browser.</p>':'')+
 statusBox+'<button class="gold">'+(mode==='forgot'?'Send reset link':title)+'</button></form><div class="authLinks">'+(mode==='login'?'<button onclick="account(&quot;join&quot;)">Sign up</button><button onclick="account(&quot;forgot&quot;)">Forgot password</button>':'<button onclick="account()">Back to sign in</button>')+'</div>')
 if(mode==='login'||mode==='join')providerPanel()
 $('authForm').onsubmit=async ev=>{
  ev.preventDefault()
  const form=ev.currentTarget,v=Object.fromEntries(new FormData(form)),btn=form.querySelector('button')
  if(v.repeat!==undefined&&v.pass!==v.repeat)return message('Passwords do not match.')
  if(location.protocol==='file:')return message('회원 기능은 로컬 웹 Preview 주소에서 사용해 주세요.')
  btn.disabled=true;message('Please wait…')
  try{
   const {data,error}=await (mode==='login'?sb.auth.signInWithPassword({email:v.email,password:v.pass}):mode==='join'?sb.auth.signUp({email:v.email,password:v.pass,options:{emailRedirectTo:redirect}}):mode==='reset'?sb.auth.updateUser({password:v.pass}):sb.auth.resetPasswordForEmail(v.email,{redirectTo:redirect}))
   if(error)throw error
   if(!form.isConnected)return
   if(mode==='forgot'||(mode==='join'&&!data.session)){form.reset();message('Check your inbox and spam folder for a confirmation link.');return}
   const resumeWrite=pendingWrite;setUser(data.user);modal.close()
   await refreshBoard()
   if(resumeWrite)compose();else account()
  }catch(e){message(explain(e))}finally{btn.disabled=false}
 }
}
async function logout(){
 const {error}=await sb.auth.signOut({scope:'local'})
 if(error)return message(explain(error))
 pendingWrite=false;setUser(null);modal.close()
}
const writerLabels={
 ko:['구매자','판매자','희망 물량','공급 가능 물량','도착 국가 또는 도착항','원산지 또는 선적항','게시판 제목 · 자동 생성','추가 내용','선택','순도, 포장, 결제, 일정 등 필요한 내용을 자유롭게 작성하세요.','회원','예시 · 인도 뭄바이','예시 · 오만 소하르'],
 en:['Buyer','Seller','Requested quantity','Available quantity','Destination country or port','Origin or loading port','Automatic listing title','Additional details','Optional','Add specifications, packaging, payment terms, timing or any other details.','Member','e.g. Mumbai, India','e.g. Sohar, Oman'],
 es:['Comprador','Vendedor','Cantidad solicitada','Cantidad disponible','País o puerto de destino','Origen o puerto de carga','Título automático','Detalles adicionales','Opcional','Escriba las especificaciones, condiciones de pago y plazos.','Miembro','Mumbai, India','Sohar, Omán'],
 fr:['Acheteur','Vendeur','Quantité demandée','Quantité disponible','Pays ou port de destination','Origine ou port de chargement','Titre automatique','Détails supplémentaires','Facultatif','Indiquez librement vos conditions, spécifications et délais.','Membre','Mumbai, Inde','Sohar, Oman'],
 de:['Käufer','Verkäufer','Bedarfsmenge','Liefermenge','Zielland oder Zielhafen','Herkunft oder Ladehafen','Automatischer Titel','Weitere Angaben','Optional','Spezifikationen, Zahlung und Termine frei beschreiben.','Mitglied','Mumbai, Indien','Sohar, Oman'],
 zh:['买家','卖家','需求量','供应量','目的国或目的港','原产地或装运港','自动生成标题','补充信息','选填','可自由填写纯度、包装、付款条件和交货时间。','会员','印度孟买','阿曼苏哈尔'],
 ja:['買い手','売り手','希望数量','供給可能数量','仕向国または到着港','原産地または積出港','自動生成タイトル','補足情報','任意','純度、梱包、支払い、納期などを自由に記入してください。','会員','インド ムンバイ','オマーン ソハール'],
 hi:['खरीदार','विक्रेता','आवश्यक मात्रा','उपलब्ध मात्रा','गंतव्य देश या बंदरगाह','मूल देश या लदान बंदरगाह','स्वचालित शीर्षक','अन्य विवरण','वैकल्पिक','गुणवत्ता, पैकिंग, भुगतान और समय का विवरण लिखें।','सदस्य','मुंबई, भारत','सोहार, ओमान'],
 ar:['مشتري','بائع','الكمية المطلوبة','الكمية المتاحة','بلد أو ميناء الوصول','المنشأ أو ميناء التحميل','عنوان تلقائي','تفاصيل إضافية','اختياري','اكتب المواصفات والتعبئة والدفع والمواعيد بحرية.','عضو','مومباي، الهند','صحار، عُمان']
}[locale]
function mountWriter(f,x){
 const w=writerLabels,field=k=>f.elements.namedItem(k)
 const label=k=>field(k).closest('label')
 const row=f.querySelector('.formPair'),name=label('author_name'),title=label('title'),side=label('side')
 const body=label('body'),area=label('area'),qty=label('qty')
 f.classList.add('writer')
 side.hidden=true
 const bar=document.createElement('div')
 bar.className='sideSelect'
 bar.innerHTML=[0,1].map(i=>'<button type="button" data-side="'+i+'">'+w[i]+'</button>').join('')
 row.before(bar)
 row.after(area,name,title)
 row.append(label('term'))
 row.after(label('term'))
 name.firstChild.nodeValue+=' · '+w[8]
 field('author_name').required=false
 field('body').required=false
 field('body').placeholder=w[9]
 body.firstChild.nodeValue=w[7]+' · '+w[8]
 field('term').add(new Option(w[8],''),0)
 field('term').value=x?.term||''
 label('term').firstChild.nodeValue+=' · '+w[8]
 field('title').readOnly=true
 title.firstChild.nodeValue=w[6]
 title.className='autoTitle'
 field('area').maxLength=65
 const formatVolume=volumeFields(row,x)
 const hint=document.createElement('small')
 hint.className='mapPreview'
 hint.setAttribute('aria-live','polite')
 area.append(hint)
 const locationMenu=document.createElement('select')
 const locationLabel=document.createElement('label')
 const geoForm=({ko:['국가·지역 선택','기타 지역 또는 항구 직접 입력','국가·지역','해역·광역권'],en:['Select country or region','Enter another location or port','Countries and territories','Seas and regions'],ar:['اختر الدولة أو المنطقة','أدخل موقعاً آخر أو ميناء','الدول والأقاليم','البحار والمناطق'],zh:['选择国家或地区','输入其他地点或港口','国家和地区','海域及区域']})[locale]
 locationLabel.textContent=geoForm[0]
 locationMenu.className='locationMenu'
 locationMenu.add(new Option(geoForm[0],''))
 locationMenu.add(new Option(geoOther,geoOther))
 for(const isRegion of [false,true]){
  const group=document.createElement('optgroup')
  group.label=geoForm[isRegion?3:2]
  for(const n of countries)if(n!==geoOther&&geoRegions.has(n)===isRegion)group.append(new Option(n,n))
  locationMenu.append(group)
 }
 locationLabel.append(locationMenu)
 area.before(locationLabel)
 const placeField=field('area')
 placeField.removeAttribute('list')
 function matchLocation(){
  const val=placeField.value.trim(),names=geoParse(val)
  locationMenu.value=!val?'':names.length===1?names[0]:names.length?'':geoOther
 }
 matchLocation()
 placeField.addEventListener('input',matchLocation)
 locationMenu.onchange=()=>{
  placeField.value=locationMenu.value
  update()
  if(locationMenu.value===geoOther){placeField.focus();placeField.select()}
 }

 const roleButtons=Array.from(bar.querySelectorAll('button'))
 function update(){
  const i=+field('side').value
  roleButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  qty.firstChild.nodeValue=w[2+i]+' (MT)'
  area.firstChild.nodeValue=w[4+i]
  field('area').placeholder=locationMenu.value===geoOther?geoForm[1]:w[11+i]
  const num=field('qty').valueAsNumber
  const placeText=field('area').value.trim()
  const pins=geoParse(placeText)
  hint.textContent=placeText?(pins.length?vl[8]+' · '+pins.join(' · '):geoOther+' · '+vl[9]):''
  hint.classList.toggle('missing',!!placeText&&!pins.length)
  const material=locale==='ko'?field('kind').value+' 유황':field('kind').value+' '+words.item
  field('title').value=[material,placeText,Number.isInteger(num)&&num>0?formatVolume(num)+' MT':'',field('term').value].filter(Boolean).join(' · ')
  $('proof').hidden=true
 }
 roleButtons.forEach((b,i)=>b.onclick=()=>{field('side').value=String(i);update()})
 f.oninput=update
 f.onchange=update
 update()
}

function compose(id){
 if(!me){pendingWrite=true;account();return}
 pendingWrite=false
 const x=id?feed.find(o=>o.id===id&&o.owner===me.id):null
 if(id&&!x)return
 const options=items=>items.map((t,i)=>'<option value="'+esc(t)+'">'+esc(t)+'</option>').join('')
 show(x?'Edit listing':'New listing','<form id="memberForm" class="access"><p class="notice">Your name and listing will be public. Share only business details you want published. Your login email stays private.</p><label>Name or company<input name="author_name" maxlength="60" required></label><label>Title<input name="title" maxlength="120" required></label><div class="formPair"><label>Side<select name="side"><option value="0">Buy</option><option value="1">Sell</option></select></label><label>Product<select name="kind">'+options(['Granular','Powder','Lump'])+'</select></label><label>Volume (MT)<input type="number" min="1" max="999999999" required name="qty"></label><label>Terms<select name="term">'+options(['FOB','CIF','CFR','FCA','EXW'])+'</select></label></div><label>Country<input required name="area" maxlength="80" placeholder="Oman" list="locations"></label><datalist id="locations">'+options(countries)+'</datalist><label>Details<textarea name="body" required maxlength="3000" placeholder="Port, purity, loading window and business contact"></textarea></label>'+statusBox+'<button type="button" class="border" id="pre">Preview</button><section hidden id="proof"></section><button class="gold">'+(x?'Save changes':'Publish')+'</button></form>')
 const f=$('memberForm')
 if(x)for(const [k,v] of Object.entries(x.raw))if(f.elements.namedItem(k))f.elements.namedItem(k).value=k==='kind'&&localized?product(v):v
 mountWriter(f,x)
 f.querySelector('.notice').append(' '+txLabels[7])
 const values=()=>{const v=Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,k==='body'?v:v.trim()]));v.author_name=v.author_name||writerLabels[10];return v}
 $('pre').onclick=()=>{if(!f.reportValidity())return;const v=values();$('proof').textContent=[v.title,v.author_name,labels[+v.side]+' · '+v.kind+' · '+v.area+' · '+qtyString(v.qty,...readVolume(v))+' MT'+(v.term?' · '+v.term:''),v.body].join('\n');$('proof').hidden=false}
 f.onsubmit=async e=>{
  e.preventDefault();const v=values()
  if(!v.area||!v.qty||!v.kind||!v.title)return message('Complete all fields.')
  v.kind=originalProduct(v.kind);v.side=Number(v.side);v.qty=Number(v.qty)
  const b=f.querySelector('.gold');b.disabled=true
  try{
   const query=sb.from('member_posts')
   const {data,error}=await (x?query.update(v).eq('id',-id):query.insert(v)).select('id').single()
   if(error)throw error
   modal.close();clearAll();await refreshBoard(true);go()
   if(feed.some(o=>o.id===-data.id))memberView(-data.id)
  }catch(e){message(explain(e))}finally{b.disabled=false}
 }
}
function memberView(id){
 const x=feed.find(o=>o.id===id)
 if(!x)return
 const own=x.owner===me?.id
 show('Listing details','<div class="byline">'+badge(x)+'<span class="memberSource">SULPHUR.BID · Member</span>'+saveBtn(x)+'</div><h3 class="storyTitle">'+esc(x.title)+'</h3><div class="flags">'+esc(x.author)+' · '+esc(x.area)+'</div><dl class="specs">'+specs(x).replace('Collection date','Posted')+'</dl>'+txSlot(x)+'<div class="flex foot">'+compareBtn(x,true)+(own?'<button class="border" onclick="compose('+id+')">Edit</button><button class="border" onclick="confirmRemoval('+id+')">Delete</button>':'')+'</div>')
}
function confirmRemoval(id){
 const x=feed.find(o=>o.id===id&&o.owner===me?.id)
 if(!x)return
 show('Delete listing','<p>'+esc(x.title)+'</p><p>Deletion is permanent.</p>'+statusBox+'<div class="flex foot"><button class="border" onclick="detail('+id+')">Cancel</button><button class="gold" id="removePost">Delete listing</button></div>')
 $('removePost').onclick=async e=>{
  const b=e.currentTarget;b.disabled=true
  const {error}=await sb.from('member_posts').delete().eq('id',-id).select('id').single()
  if(error){b.disabled=false;return message(explain(error))}
  modal.close();await refreshBoard(true)
 }
}
function fromMember(r){
 const day=new Date(Date.parse(r.created_at)+32400000).toISOString().slice(0,10)
 return {id:-r.id,member:true,owner:r.author_id,author:r.author_name,raw:r,source:memberLabel,amount:qtyString(r.qty,...readVolume(r)),type:r.side,area:r.area,title:r.title,term:r.term,kind:r.kind,summary:r.body,keys:'Member',date:day,publishedAt:r.created_at,collected:day,url:'#member-'+r.id}
}
function fromSource(r){
 return {edition:r.translations?.[locale],id:r.id,type:r.side,publishedAt:r.published_at,date:r.posted_on||'',relative:r.relative_label?esc(r.relative_label):'',collected:r.collected,title:r.title,summary:r.summary,area:r.area,keys:r.keywords,term:r.term,kind:r.kind,url:'#post-'+r.id,source:r.source,amount:r.quantity}
}
async function fetchAll(table){
 const rows=[]
 for(let offset=0;;offset+=500){
  const {data,error}=await sb.from(table).select('*').order('id',{ascending:false}).range(offset,offset+499)
  if(error)throw error
  rows.push(...data)
  if(data.length<500)return rows
 }
}
function resetChoices(field,list,label){
 const prev=field.value;field.replaceChildren(new Option(label,''))
 for(const item of list)field.add(new Option(item,item))
 if(list.includes(prev))field.value=prev
}
let loading
async function refreshBoard(force=false){
 if(loading){await loading;if(!force)return}
 loading=(async()=>{
 const status=$('boardInfo')
 const memberLoad=Promise.allSettled([fetchAll('member_posts')])
 const [ex]=await Promise.allSettled([fetch('/listings.json',{cache:'no-cache',signal:AbortSignal.timeout(12000)}).then(async response=>{
   if(!response.ok)throw Error()
   const rows=await response.json()
   if(!Array.isArray(rows)||!rows.length)throw Error()
   return rows
 })])
 const ext=ex.status==='fulfilled'?ex.value.map(fromSource).map(adapt):feed.filter(x=>!x.member)
 if(ex.status==='fulfilled'){
   feed.splice(0,feed.length,...feed.filter(r=>r.member),...ext)
   names.splice(0,names.length,...[...new Set(ext.map(x=>x.source))].sort())
   rebuildMap();draw();renderStats()
 }
 const [us]=await memberLoad
 const personal=us.status==='fulfilled'?us.value.map(fromMember).map(adapt):feed.filter(x=>x.member)
 feed.splice(0,feed.length,...personal.map(txPrepare),...ext)
 for(let id of selected)if(!feed.some(x=>x.id===id))selected.delete(id)
 names.splice(0,names.length,...[...new Set(ext.map(x=>x.source))].sort())
 if(!names.includes(sourceFilter))sourceFilter=''
 resetChoices(kind,[...new Set(feed.map(x=>x.kind))],'Products')
 $('count').textContent='Sources '+names.length+' · Info'
 $('stamp').textContent='New York time'
 rebuildMap();draw();renderStats()
 status.textContent=[ex.status==='rejected'?'Offline listing snapshot':'',us.status==='rejected'?'Member listings unavailable':''].filter(Boolean).join(' / ')
 if(status.textContent){const retry=document.createElement('button');retry.textContent='Retry';retry.onclick=()=>refreshBoard();status.append(retry)}
 })().catch(()=>{$('boardInfo').textContent='Unable to refresh listings. Please reload.'})
 try{await loading}finally{loading=null}
}
sb.auth.onAuthStateChange((event,session)=>{
 setUser(session?.user||null)
 if(session){afterOAuth(session);if(location.hash==='#write'){history.replaceState(null,'',location.pathname);setTimeout(()=>compose(),0)}}
 if(event==='PASSWORD_RECOVERY')account('reset')
 if(event==='SIGNED_OUT'&&modal.open)modal.close()
})
modal.addEventListener('close',()=>{pendingWrite=false})
refreshBoard().then(openLinkedPost)
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!modal.open)refreshBoard()})
setInterval(()=>{if(!document.hidden&&!modal.open)refreshBoard()},300000)
;function openRegistration(){
 if(['#signup','#login'].includes(location.hash)){
   account(location.hash==='#signup'?'join':'login')
   history.replaceState(null,'',location.pathname+location.search)
 }
}
window.addEventListener('hashchange',openRegistration)
openRegistration()

function mountComments(){
 const target=modal.querySelector('.txBox')
 if(!target||modal.querySelector('.compareGrid'))return
 const id=Number(target.dataset.tx)
 const t=({ko:['댓글','로그인 없이 작성할 수 있습니다. 이름과 댓글은 공개됩니다.','닉네임 또는 회사명','댓글을 입력하세요','댓글 등록','등록했습니다.','잠시 후 다시 시도해 주세요.','중복 댓글이거나 등록이 너무 잦습니다.','더 보기'],en:['Comments','No sign-in needed. Your name and comment will be public.','Display name or company','Write a comment','Post comment','Posted.','Please try again later.','Duplicate comment or too many requests.','Show more'],zh:['评论','无需登录。昵称和评论将公开显示。','昵称或公司名','输入评论','发表评论','已发布。','请稍后重试。','重复评论或提交过于频繁。','更多'],ar:['التعليقات','لا يلزم تسجيل الدخول. سيظهر اسمك وتعليقك للجميع.','الاسم المستعار أو الشركة','اكتب تعليقاً','نشر التعليق','تم النشر.','يرجى المحاولة لاحقاً.','تعليق مكرر أو طلبات كثيرة.','المزيد']})[locale]
 if(!t)return
 const box=document.createElement('section')
 box.className='publicComments'
 box.innerHTML='<h3>'+t[0]+' <span></span></h3><p>'+t[1]+'</p><form><input required maxlength="40" dir="auto" placeholder="'+t[2]+'" aria-label="'+t[2]+'"><textarea dir="auto" maxlength="1200" rows="3" required placeholder="'+t[3]+'" aria-label="'+t[3]+'"></textarea><button class="gold">'+t[4]+'</button><small role="status"></small></form><div></div><button hidden class="border">'+t[8]+'</button>'
 modal.append(box)
 const form=box.querySelector('form'),nick=form.querySelector('input'),body=form.querySelector('textarea'),status=form.querySelector('small'),send=form.querySelector('button'),list=box.querySelector('div'),more=box.lastElementChild
 const d=({ko:['댓글 삭제','이 댓글을 삭제할까요? 삭제 후에는 복구할 수 없습니다.','삭제했습니다.','삭제 권한이 없거나 이미 삭제된 댓글입니다.'],en:['Delete comment','Delete this comment permanently?','Comment deleted.','No permission or already deleted.'],zh:['删除评论','确定永久删除这条评论吗？','已删除。','没有权限或已删除。'],ar:['حذف التعليق','هل تريد حذف التعليق نهائياً؟','تم الحذف.','لا توجد صلاحية أو تم الحذف بالفعل.']})[locale]
 const storageKey=cid=>'sb-comment-key-'+cid
 function ownKey(cid){try{return localStorage.getItem(storageKey(cid))}catch{return null}}
 let seq=0
 async function load(offset=0){
  const request=++seq
  const {data,error,count}=await sb.from('listing_comments').select('id,nickname,body,created_at',{count:'exact'}).eq(id<0?'member_id':'collected_id',Math.abs(id)).order('id',{ascending:false}).range(offset,offset+19)
  const allowed=new Set()
  if(data?.length&&me){
   const result=await sb.rpc('my_comment_ids',{post_key:id})
   for(const cid of result.data||[])allowed.add(String(cid))
  }
  if(request!==seq)return
  if(error){status.textContent=t[6];return}
  box.querySelector('span').textContent=count
  if(!offset)list.replaceChildren()
  for(const r of data){
   const entry=document.createElement('div')
   entry.innerHTML='<strong dir="auto">'+esc(r.nickname)+'</strong> <time>'+esc(new Date(r.created_at).toLocaleString(locale,{timeZone:zone,dateStyle:'short',timeStyle:'short'}))+'</time><p dir="auto">'+esc(r.body)+'</p>'
   if(allowed.has(String(r.id))||ownKey(r.id)){
    const del=document.createElement('button')
    del.className='commentDelete';del.type='button';del.textContent=d[0]
    del.onclick=async()=>{
     if(!window.confirm(d[1]))return
     del.disabled=true
     try{
      const result=await sb.rpc('remove_listing_comment',{cid:r.id,device_key:ownKey(r.id)})
      if(result.error)throw result.error
      status.textContent=result.data?d[2]:d[3]
      try{localStorage.removeItem(storageKey(r.id))}catch{}
      if(result.data)entry.remove()
      await load()
     }catch{status.textContent=t[6];del.disabled=false}
    }
    entry.querySelector('time').after(del)
   }
   list.append(entry)
  }
  more.hidden=offset+data.length>=count
 }
 more.onclick=()=>load(list.children.length)
 form.onsubmit=async event=>{
  event.preventDefault()
  if(send.disabled)return
  if(!nick.value.trim()||!body.value.trim()){(!nick.value.trim()?nick:body).focus();return}
  send.disabled=true;status.textContent='…'
  try{
   const secret=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('')
   const {data:cid,error}=await sb.rpc('post_removable_comment',{post_key:id,device_key:secret,nick:nick.value.trim(),message:body.value.trim()})
   if(error){status.textContent=error.message.includes('slow_down')?t[7]:t[6];return}
   if(!me&&cid){try{localStorage.setItem(storageKey(cid),secret)}catch{}}
   body.value='';status.textContent=t[5];await load()
  }catch{status.textContent=t[6]}finally{send.disabled=false}
 }
 const sync=()=>{if(!box.isConnected){window.removeEventListener('sb-session',sync);return}load()}
 window.addEventListener('sb-session',sync)
 modal.addEventListener('close',()=>window.removeEventListener('sb-session',sync),{once:true})
 load()
}

;function postText(){
 return ({ko:['링크 복사','복사됨','거래글을 찾을 수 없습니다.','주소를 복사하세요','거래글을 불러오지 못했습니다. 새로고침해 주세요.'],en:['Copy link','Copied','Listing not found.','Copy this address','Could not load this listing. Please refresh.'],zh:['复制链接','已复制','未找到交易信息。','复制此地址','加载失败，请刷新。'],ar:['نسخ الرابط','تم النسخ','الإعلان غير موجود.','انسخ الرابط','تعذر تحميل الإعلان. يرجى التحديث.']})[locale]
}
function postLangLinks(key){
 document.querySelectorAll('#languageList a').forEach(a=>{
  const dest=new URL(a.href)
  if(key)dest.searchParams.set('post',key)
  else dest.searchParams.delete('post')
  a.href=dest.href
 })
}
function postClear(){
 const u=new URL(location.href)
 if(!u.searchParams.has('post'))return
 u.searchParams.delete('post')
 history.replaceState(null,'',u)
 postLangLinks(null)
}
function postSync(){
 const box=modal.querySelector('.txBox')
 if(!box||modal.querySelector('.compareGrid')){postClear();return}
 const id=Number(box.dataset.tx),key=id<0?'m'+(-id):String(id)
 const url=new URL(location.href)
 if(url.searchParams.get('post')!==key){
  url.searchParams.set('post',key)
  history.pushState(null,'',url)
 }
 postLangLinks(key)
 const copy=document.createElement('button'),t=postText()
 copy.type='button';copy.className='postCopy';copy.textContent=t[0];copy.setAttribute('aria-live','polite')
 const bar=modal.querySelector('.top')
 bar.querySelector('button').before(copy)
 copy.onclick=async()=>{
  const share=location.origin+'/'+locale+'/?post='+key
  try{await navigator.clipboard.writeText(share);copy.textContent=t[1];setTimeout(()=>copy.textContent=t[0],1800)}
  catch{window.prompt(t[3],share)}
 }
}
function openLinkedPost(){
 const key=new URL(location.href).searchParams.get('post')
 postLangLinks(key)
 if(key===null){if(modal.open&&modal.querySelector('.postCopy'))modal.close();return}
 const id=/^m[1-9]\d*$/.test(key)?-Number(key.slice(1)):/^\d+$/.test(key)?Number(key):NaN
 if(feed.some(x=>x.id===id))detail(id)
 else show(postText()[$('boardInfo').textContent?4:2],'')
}
modal.addEventListener('close',()=>{if(!modal.open)postClear()})
window.addEventListener('popstate',openLinkedPost)

;renderStats();