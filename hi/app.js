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
  if(Object.hasOwn({en:1,ko:1,es:1,de:1,fr:1,ja:1,zh:1,ar:1,hi:1},ret.language)&&ret.language!==locale){
    location.replace('/'+ret.language+'/'+(ret.write?'#write':''))
  }else if(ret.write)setTimeout(()=>compose(),0)
 }catch{}
}

const locale='hi'
const dictionary={"0":{"title":"दानेदार सल्फर · पेरू · चीन · 100,000 MT · CIF","area":"पेरू · चीन","summary":"पेरू का आयातक • चमकीले पीले दाने, 99.95% शुद्धता, 0.05% राख। अपठनीय तुलना चिह्न के साथ नमी को 0.5% के रूप में सूचीबद्ध किया गया है। विस्तृत अनुरोध CIF चीन को निर्दिष्ट करता है, जबकि लिस्टिंग हेडर में पेरू का उल्लेख है। पोर्ट अनिर्दिष्ट. भुगतान परक्राम्य. उद्धरण FOB या CIF, न्यूनतम लॉट, क्षमता और शिपिंग शर्तें। प्लेटफ़ॉर्म कोई आपूर्ति देश प्रतिबंध नहीं लगाता है।"},"1":{"title":"दानेदार सल्फर · इंडोनेशिया · 30,000 MT · CIF","area":"इंडोनेशिया","summary":"इंडोनेशिया का आयातक • उर्वरक उत्पादन. CIF इंडोनेशिया, बंदरगाह अनिर्दिष्ट। क्रेता अनुरोध 100% LC. मंच इसे अपरिवर्तनीय बताता है। उद्धरण FOB या CIF, न्यूनतम लॉट, क्षमता और शिपमेंट शर्तें। प्लेटफ़ॉर्म कोई आपूर्ति देश प्रतिबंध नहीं लगाता है।"},"4":{"title":"दानेदार सल्फर · जॉर्जिया · तुर्किये · न्यूनतम 50,000 MT · FOB / CIF","area":"जॉर्जिया · तुर्किये","summary":"Abylaikhan, Kazakhstan (#1038733) • पोटी, जॉर्जिया या मेर्सिन, तुर्किये में तत्काल डिलीवरी। शीर्षक सूची 100,000 MT है और खरीदार कम से कम 50,000 MT का अनुरोध करता है। प्रत्यक्ष विक्रेता या केवल भौतिक स्टॉक वाले मालिक। कोई दलाल, एजेंट, अधिदेश या कमीशन नहीं। उपलब्ध मात्रा, विशिष्टताएं, शुद्धता, सर्वोत्तम मूल्य प्रति MT, FOB/CIF आधार, लोडिंग पोर्ट, डिलीवरी शेड्यूल, स्टॉक का प्रमाण, कंपनी पंजीकरण और विक्रेता विवरण प्रदान करें।"},"5":{"title":"दानेदार सल्फर · चीन · 600 MT · CIF","area":"चीन","summary":"Yueqing YIN, China (#792600) • कृषि एवं रासायनिक उत्पादन. 50 किलोग्राम बुने हुए बैग या जंबो बैग में साफ, चमकीला पीला, मुक्त बहने वाला उर्वरक और औद्योगिक ग्रेड के दाने। तत्काल लोडिंग स्लॉट वाले प्रत्यक्ष उत्पादकों को शुद्धता रिपोर्ट और CIF पोर्ट उद्धरण प्रदान करना चाहिए।"},"6":{"title":"दानेदार सल्फर · यूनाइटेड किंगडम · 400 MT · CIF","area":"यूनाइटेड किंगडम","summary":"David Jason, UK (#733266) • मृदा संशोधन, स्प्रेडर्स और एसिड उत्पादन। शीर्षक 99.5% शुद्धता निर्दिष्ट करता है। कम धूल और नमी, समान कठोरता, 2–4 मिमी। बुने हुए 50 किग्रा PP बैग या 1 MT जंबो बैग। प्रत्यक्ष उत्पादकों या निर्यातकों को शुद्धता और छलनी विश्लेषण, SDS, CIF बंदरगाह उद्धरण और शिपिंग शेड्यूल भेजना चाहिए।"},"7":{"title":"दानेदार सल्फर · दक्षिण अफ़्रीका","area":"दक्षिण अफ़्रीका","summary":"Leon Goburdhan, South Africa (#1037358) • कृषि और औद्योगिक उपयोग के लिए स्टॉक की उपलब्धता और कीमत की मांग करना। शीर्षक में 99.5% की न्यूनतम शुद्धता। मात्रा, बंदरगाह, भुगतान और वितरण शर्तें निर्दिष्ट नहीं हैं।"},"8":{"title":"दानेदार सल्फर · बुल्गारिया · भारत · मासिक 40,000 MT · CIF","area":"बुल्गारिया · भारत","summary":"Yuriy Dudchenko, Bulgaria (#1024002) • 40,000 MT मासिक 12 महीनों के लिए, कुल 480,000 MT। पूर्ण या आंशिक मासिक क्षमता बताएं। शुद्धता 99.5–99.9%, न्यूनतम उपलब्ध राख। नवीनतम COA अधिकतम राख, नमी, अम्लता, कार्बन और कण आकार के साथ। FIBC आकार और क्षमता, निर्माता, लोडिंग और भारतीय डिस्चार्ज पोर्ट, जल्द से जल्द शिपमेंट, शेड्यूल और पारगमन समय निर्दिष्ट करें। कोटेशन निश्चित या इंडेक्स-लिंक्ड USD/MT बैग, लोडिंग, माल ढुलाई और बीमा को कवर करता है। स्वतंत्र प्री-शिपमेंट निरीक्षण। अपरिवर्तनीय वृत्तचित्र LC नजर में, कोई अग्रिम नहीं।"},"9":{"title":"दानेदार सल्फर · तंज़ानिया · न्यूनतम 1,000 MT · CIF","area":"तंज़ानिया","summary":"Lucy Shio • TOP METALS TANZANIA LIMITED, दिसंबर 2026. USD 950/MT, न्यूनतम 1,000 MT. मासिक अनुबंध, 25–30 दिन प्रतीक्षा करें। दार एस सलाम में निर्दिष्ट गोदाम में CIF के रूप में सूचीबद्ध। क्रेता मात्रा और स्वीकृति बताते हुए ICPO जमा करता है। विक्रेता समीक्षा, बातचीत और हस्ताक्षर के लिए SPA जारी करता है। दोनों पक्ष एक सहमत एस्क्रो खाता खोलते हैं, कागजी कार्रवाई पूरी करते हैं और खरीदार धनराशि जमा करता है। एक बार शर्तें पूरी हो जाने पर, विक्रेता शिपिंग दस्तावेज़ लोड करता है, साझा करता है और पारगमन के दौरान खरीदार को अपडेट करता है। गोदाम तक निकासी और अंतर्देशीय परिवहन पर सहमति। एस्क्रो SPA के तहत डिलीवरी और वजन और गुणवत्ता के स्वतंत्र सत्यापन के बाद भुगतान जारी करता है। info@topmetals.co.tz"},"10":{"title":"दानेदार सल्फर · कज़ाखस्तान · 8,000 MT · EXW","area":"कज़ाखस्तान","summary":"Gateway Services International (GATEWAY SERVICES LTD.) • कजाकिस्तान मूल. USD 610/MT, EXW पावलोडर ऑयल केमिस्ट्री रिफाइनरी (PNHZ). क्रेता सीधे संग्रह करता है और परिवहन और रसद की व्यवस्था करता है। खरीदार या अधिकृत ट्रेडिंग कंपनियां। उपलब्धता और वाणिज्यिक शर्तें पुष्टि के अधीन हैं। office@gatewaysvs.com"},"11":{"title":"दानेदार सल्फर · जॉर्जिया · मासिक न्यूनतम 25,000 MT · FOB / CIF","area":"जॉर्जिया","summary":"Neeraj Tomar • CIS तुर्कमेनिस्तान और कजाकिस्तान सहित मूल। शुद्धता 99.5% न्यूनतम. मासिक न्यूनतम 25,000 MT. FOB पोटी, जॉर्जिया या CIF. बाज़ार से जुड़ी छूट पुष्टि पर निर्भर है। SBLC या DLC आपसी समझौते और आपूर्तिकर्ता प्रक्रिया के अधीन। मात्रा, गंतव्य बंदरगाह, पसंदीदा शर्तों और कंपनी प्रोफ़ाइल के साथ LOI भेजें।"},"12":{"title":"दानेदार सल्फर · जॉर्जिया · 100,000 MT · CIF","area":"जॉर्जिया","summary":"Hüseyin KESKİN • ग्रेड 1, 99.95% न्यूनतम। CIF पोटी. खरीदार ने स्पष्ट किया कि सामग्री पोटी बंदरगाह या स्थानीय गोदाम में स्टॉक में होनी चाहिए। होल्डिंग कंपनी के लिए लघु वीडियो आवश्यक है। भौतिक निरीक्षण हस्ताक्षरित अनुबंध और प्रो फॉर्मा चालान का पालन करता है। निरीक्षण के बाद MT103 तक भुगतान। किसी वैकल्पिक प्रक्रिया का अनुरोध नहीं किया गया."},"13":{"title":"दानेदार सल्फर · जॉर्जिया · कज़ाखस्तान · 10,000 MT · FOB","area":"जॉर्जिया · कज़ाखस्तान","summary":"Future Exports FZ-LLC, UAE • पोस्ट के अनुसार डायरेक्ट सेलर। कजाकिस्तान तकनीकी गैस सल्फर, 99.95% न्यूनतम, GOST 127.1-93। शीघ्र थोक लॉट ±3%, FOB पोटी, जॉर्जिया, इन्कोटर्म्स 2020। विक्रेता लोडिंग पर SGS निरीक्षण का भुगतान करता है। USD 760/MT 2% अग्रिम और 98% अपरिवर्तनीय दृष्टि के साथ LC (MT700, UCP 600) रेल वेबिल्स बंदरगाह पर प्रेषण के बाद। वैकल्पिक USD 750/MT, 100% अग्रिम। केवल विक्रेता का UAE खाता, कोई तीसरा पक्ष या सॉफ्ट क्लॉज़ नहीं। ICPO और कंपनी प्रोफ़ाइल SCO और प्रक्रिया के लिए आवश्यक है। परीक्षण के बाद 10,000 MT मासिक का प्रस्तावित वार्षिक अनुबंध होगा। व्हाट्सएप +971 58 832 0949."},"14":{"title":"दानेदार सल्फर · ओमान · मासिक 25,000 MT · FOB","area":"ओमान","summary":"Sakthivel M, Zemiro Exim • खुला मूल, 99.50% न्यूनतम। 25,000 MT मासिक 12 महीने के लिए FOB सोहर, ओमान। आपूर्तिकर्ता या अधिकृत प्रतिनिधि के पास केवल भौतिक पहुंच है। कीमत, प्रक्रिया या ICPO से पहले, वीडियो में दिनांक, कार्यदिवस, हस्तलिखित खरीदार-चयनित कोड, वास्तविक कार्गो, नियंत्रण प्रदर्शित करने वाली सुविधाएं और परिवेश अवश्य दिखना चाहिए। स्टॉक, मासिक क्षमता और लोडिंग क्षमता की पुष्टि करें। आपसी सहमति से अंतिम स्थल का दौरा। प्रोफ़ाइल, विवरण, मूल, उपलब्ध मात्रा और FOB ऑफ़र प्रदान करें।"},"15":{"title":"दानेदार सल्फर · इराक · FOB","area":"इराक","summary":"Sun Resource Pte Ltd, Singapore • SUNSULPHUR इराक से. न्यूनतम 99.8%. FOB उम्म क़सर को प्राथमिकता। 1 MT जंबो बैग या थोक। जहाज की क्षमता 25,000–30,000 MT, दो जहाज एक साथ लोड कर सकते हैं। जहाज का आकार प्रस्तावित मात्रा नहीं है। अनुरोध पर कीमत, LC भुगतान। उत्पाद सूचीकरण."},"16":{"title":"सल्फर पाउडर · संयुक्त अरब अमीरात · न्यूनतम 300 MT","area":"संयुक्त अरब अमीरात","summary":"Marvel Bioscience FZE, UAE • रूसी मूल. न्यूनतम शुद्धता 99.9%, जाल आकार 200, 300 या 325। चिकित्सा, कृषि और औद्योगिक अनुप्रयोग। 300 MT न्यूनतम, 1 MT जंबो बैग। उत्पाद जानकारी अंतिम अद्यतन 14 जनवरी 2023। वर्तमान सूची अनिर्दिष्ट."},"17":{"title":"दानेदार सल्फर · कुवैत · चीन · 50,000 MT · FOB","area":"कुवैत · चीन","summary":"Ashraf Saleh, Kuwait • लक्ष्य USD 600/MT. गंतव्य तियानजिन / ज़िंगांग, चीन (TXG)। FOB लोडिंग पोर्ट निर्दिष्ट नहीं है। T/T भुगतान, 5-दिन का लीड टाइम।"},"18":{"title":"दानेदार सल्फर · इंडोनेशिया · 50,000 MT · CIF","area":"इंडोनेशिया","summary":"Samina, Indonesia • लक्ष्य USD 400/MT. CIF इंडोनेशिया, बंदरगाह निर्दिष्ट नहीं है। LC तक भुगतान। सर्वोत्तम प्रस्ताव, लीड समय और उपलब्ध प्रमाणपत्र प्रदान करें।"},"19":{"title":"दानेदार सल्फर · क़तर · ओमान · 25,000–50,000 MT · CIF ASWP","area":"क़तर · ओमान","summary":"Consultoría SYO COL SAS • दिसंबर 2026. केवल मध्यस्थ. क्रेता और विक्रेता सीधे अनुबंध करते हैं। मूल कतर या ओमान. रस लफ़्फ़न और सोहर सूचीबद्ध। USD 780/MT CIF ASWP. न्यूनतम 25,000 MT, अधिकतम 50,000 MT। गंतव्य पर, SBLC MT760 या DLC MT700, हस्तांतरणीय या गैर-हस्तांतरणीय। 50 किलोग्राम बुने हुए PP बैग या जंबो बैग। आयातकों, उर्वरक निर्माताओं, रसायन और औद्योगिक खरीदारों और योग्य मध्यस्थों के लिए खुला। info@consultoriasyocolsas.com • व्हाट्सएप +57 314 336 3442"},"20":{"title":"दानेदार सल्फर · कज़ाखस्तान · 30,000 MT · FOB / CIF","area":"कज़ाखस्तान","summary":"Mukesh Yadav, Jay Enterprises • कजाकिस्तान मूल. 99.5–99.8%. स्पॉट या दीर्घकालिक. LOI या आवश्यक विशिष्टताओं के साथ खरीद आदेश। पहले एकत्र की गई सूची, अब मूल पते पर पुष्टि के लिए उपलब्ध नहीं है।"},"21":{"title":"दानेदार सल्फर · केन्या · तंज़ानिया","area":"केन्या · तंज़ानिया","summary":"Syed Fakhruddin • कॉपर एनोड प्रसंस्करण और विनिर्माण के लिए थोक दानेदार सल्फर की आवश्यकता है, टन भार अनिर्दिष्ट है। रिफाइनरी उप-उत्पाद का उल्लेख किया गया। गंतव्य मोम्बासा, केन्या या दार एस सलाम, तंजानिया। लक्ष्य USD 650/MT. COA आवश्यक है. क्रेता बताई गई 50/50 अग्रिम व्यवस्था को स्वीकार नहीं करेगा। वैकल्पिक शब्द अनिर्दिष्ट।"},"22":{"title":"दानेदार सल्फर · ओमान · 30,000 MT · FOB","area":"ओमान","summary":"Chandrasekaran N, RSY Import and Exports • ओमान मूल. USD 745/MT FOB सोहर, जंबो बैग. विज्ञापनदाता का कहना है कि ICPO, खरीदार पासपोर्ट कॉपी और कंपनी पंजीकरण प्रमाण पत्र प्राप्त करने के बाद स्वतंत्र निरीक्षण की व्यवस्था की जाती है।"},"23":{"title":"दानेदार सल्फर · वेनेज़ुएला · कोलंबिया","area":"वेनेज़ुएला · कोलंबिया","summary":"Serge Choubiyi, LAKSARA LTD • वेनेजुएला या कोलम्बिया मूल। 90-दिन की उपयोगिता LC. sales@laksaraltd.uk • व्हाट्सएप +44 7476 968703"},"24":{"title":"दानेदार सल्फर · इंडोनेशिया · कज़ाखस्तान · 100,000 MT","area":"इंडोनेशिया · कज़ाखस्तान","summary":"Sheida Rastegari • कजाकिस्तान मूल, जकार्ता, इंडोनेशिया में उपलब्ध है। मूल्य 640 USDD के रूप में दर्ज किया गया है, जैसा कि लिखा गया है, इकाई अनिर्दिष्ट है, USD/MT में कोई रूपांतरण नहीं है। शिपिंग शेड्यूल और शर्तें अनिर्दिष्ट हैं।"}}
const localized=locale!=='ko'
const zone=localized?'America/New_York':'Asia/Seoul'
const stampFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'})
const timeFormat=new Intl.DateTimeFormat('en-US',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'})
function localDay(x){return x.publishedAt?stampFormat.format(new Date(x.publishedAt)):x.date||''}
function localClock(x){return timeFormat.format(new Date(x.publishedAt)).replace('GMT+9','KST')}
const countryNames=new Intl.DisplayNames([locale],{type:'region'})
const places={'오만':'OM','카타르':'QA','카자흐스탄':'KZ','조지아':'GE','튀르키예':'TR','이라크':'IQ','쿠웨이트':'KW','아랍에미리트':'AE','인도':'IN','중국':'CN','인도네시아':'ID','탄자니아':'TZ','케냐':'KE','남아프리카공화국':'ZA','영국':'GB','불가리아':'BG','페루':'PE','베네수엘라':'VE','콜롬비아':'CO'}
const place=name=>localized&&Object.hasOwn(places,name)?countryNames.of(places[name]):name
const words={"과립": "दानेदार", "분말": "पाउडर", "덩어리": "ठोस", "month": "मासिक", "min": "न्यूनतम", "item": "सल्फर"}
const product=name=>localized?(Object.hasOwn(words,name)?words[name]:name):name+'형'
const originalProduct=v=>Object.keys(words).find(k=>words[k]===v)||v
function adapt(x){
 if(!x.member){x.storedText=x.summary;x.storedTitle=x.title;x.storedArea=x.area}
 x.area=x.area.split(' · ').map(place).join(' · ')
 x.kind=product(x.kind)
 if(x.member)return x
 const details=x.edition||dictionary[x.id]
 if(details){x.amount=(x.amount||'').replace('월',words.month).replace('최소',words.min);x.summary=details.summary;x.title=details.title;x.area=details.area;x.prepared=true;return x}
 x.amount=(x.amount||'').replace('월',words.month).replace('최소',words.min)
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
 x.area=txPlaces.get(x.raw.area.toLowerCase())||x.raw.area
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
function flags(x){
 return '<span class="flagPair">'+x.area.split(' · ').map(a=>nation[a]?'<img src="/'+nation[a]+'.svg" alt="" title="'+esc(a)+'">':'').join('')+'</span>'
}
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
 return '<button class="pick '+(wide?'wide':'')+'" aria-label="'+esc(x.title)+' Compare" aria-pressed="'+selected.has(x.id)+'" onclick="toggleCompare('+x.id+','+wide+')">'+icon(selected.has(x.id)?'check-square':'square')+(wide?(selected.has(x.id)?'Remove':'तुलना में जोड़ें'):'')+'</button>'
}
function articleRow(x,key){
 const day=localDay(x)
 const clock=x.publishedAt?localClock(x):''
 const source=x.member?'<span class="memberSource">SULPHUR.BID</span>':mark(x)
 const stamp='<div class="when">'+(day?'<time datetime="'+esc(x.publishedAt||day)+'">'+esc(fmt(day))+'</time>'+(clock?'<span>'+clock+'</span>':''):'<span title="No publication date available">तिथि अज्ञात</span>')+'</div>'
 return '<article'+(x.member?' data-region-id="'+x.id+'"':'')+'>'+stamp+'<div class="label">'+badge(x)+'</div><div class="story"><button onclick="detail('+x.id+')">'+esc(x.title)+'</button><div class="meta"><span class="place">'+flags(x)+esc(x.area)+'</span><i></i><span>'+esc(x.kind)+'</span>'+(x.member?'<span>· '+esc(x.author)+'</span>':'')+'</div></div><div class="volume">'+esc(tons(x))+'<time>'+esc(x.term||'निर्दिष्ट नहीं')+'</time></div><div class="rowActions">'+compareBtn(x)+saveBtn(x)+'</div></article>'
}
function specs(x){
 return [['रूप',product(x.kind)],['मात्रा',tons(x)],['शर्तें',x.term||'निर्दिष्ट नहीं'],['स्रोत',x.source],[x.member?'Posted':'प्रकाशित',x.date?fmt(localDay(x))+(x.publishedAt?' '+localClock(x):''):'अज्ञात']].map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+esc(b)+'</dd></div>').join('')
}
function updateBasket(){
 const n=selected.size
 $('compN').textContent=n
 $('basket').hidden=!n
 $('basket').innerHTML='<span>Selected <b>'+n+' / 3</b></span><button class="resetChoice" onclick="selected.clear();draw()">Clear</button><button class="gold" onclick="compareView()">'+(n===1?'View listing':'तुलना')+'</button>'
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
 if(!posts.length){show('पोस्ट की तुलना','<p>Use the checkboxes to compare up to three listings.</p><div class="foot flex"><button class="gold" onclick="modal.close();go()">View listings</button></div>');return}
 show('पोस्ट की तुलना',(note?'<p>'+note+'</p>':'')+'<div class="compareGrid" style="--n:'+posts.length+'">'+posts.map(x=>'<section><div class="flex top">'+badge(x)+'<button onclick="selected.delete('+x.id+');draw();compareView()" aria-label="तुलना से हटाएँ">'+icon('minus-circle')+'Remove</button></div><h3>'+esc(x.title)+'</h3><div class="flags">'+flags(x)+esc(x.area)+'</div><dl class="specs">'+specs(x)+'</dl>'+tradeDetails(x)+'</section>').join('')+'</div>')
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
 const list=countries.map(name=>({name,count:feed.filter(r=>r.area.split(' · ').includes(name)).length})).filter(r=>r.count).sort((a,b)=>b.count-a.count)
 $('stats').innerHTML=[['खरीद',n,'','shopping-cart','choose(0)'],['बिक्री',total-n,'','package','choose(1)'],['देश',list.length,'','globe-2','mapView()'],['स्रोत',names.length,'','layers','sources()']].map(([name,v,unit,ic,action])=>'<button class="metric" onclick="'+action+'"><span class="im">'+icon(ic)+'</span><span>'+name+'</span><b>'+v+'<em>'+unit+'</em></b></button>').join('')
 $('rank').innerHTML=list.slice(0,6).map(({name,count})=>'<button onclick="region(this.dataset.name)" data-name="'+name+'">'+flags({area:name})+'<span>'+name+'</span><i style="--ratio:'+(100*count/list[0].count)+'%"></i><b>'+count+'</b></button>').join('')
 $('stats').insertAdjacentHTML('afterbegin','<div class="split" aria-hidden="true"><i style="width:'+(100*n/total)+'%"></i></div>')
 lucide.createIcons()
}

;
let sourceFilter=''
const $=k=>document.getElementById(k),icon=n=>'<i data-lucide="'+n+'"></i>',esc=s=>String(s).replace(/[<>&"']/g,v=>'&#'+v.charCodeAt(0)+';')
const q=$('query'),kind=$('kind'),sort=$('sorter'),modal=$('modal')
let saved=[],tab=-1
try{saved=JSON.parse(localStorage.getItem('sb-reads')||'[]')}catch{}
const names=[...new Set(feed.map(x=>x.source))].sort(),labels=['खरीद','बिक्री','सहेजी गई पोस्ट']
const fmt=d=>d?d.replaceAll('-','.'):'दिनांक 미상'
const quantities={16:'न्यूनतम 300',0:'100,000',1:'30,000',4:'न्यूनतम 50,000',5:'600',6:'400',8:'मासिक 40,000',9:'न्यूनतम 1,000',10:'8,000',17:'50,000',11:'मासिक न्यूनतम 25,000',12:'100,000',13:'10,000',14:'मासिक 25,000',18:'50,000',19:'25,000–50,000',20:'30,000',22:'30,000',24:'100,000'}
const tons=x=>x.amount?x.amount+' MT':quantities[x.id]?quantities[x.id]+' MT':'निर्दिष्ट नहीं'
const minimum=x=>parseInt((x.amount||quantities[x.id]||'').replace(/[^0-9~–]/g,''))||0
const mark=x=>'<span class="pub p'+names.indexOf(x.source)+'"><b>'+({LinkedIn:'in',Freshdi:'F',EximNext:'E',Tradewheel:'T',Globy:'G',go4WorldBusiness:'g4'}[x.source]||esc(x.source[0]))+'</b>'+esc(x.source)+'</span>'
function tradeDetails(x){return txSlot(x)}
function formatTerms(x){
 if(!x.member&&!x.summary.includes('|'))return '<p class="bodyText" dir="auto">'+esc(x.summary)+'</p>';if(x.member&&!x.summary)return '';if(x.member)return '<h4>Listing text</h4><p class="bodyText">'+esc(x.summary)+'</p>'
 const fields=x.summary.split(String.fromCharCode(10)).filter(v=>v.trim()).map(v=>{
  const j=v.indexOf('|')
  return '<div><dt>'+esc(j>0?v.slice(0,j):'Details')+'</dt><dd>'+esc(j>0?v.slice(j+1):v)+'</dd></div>'
 }).join('')
 return '<h4>व्यापार शर्तें</h4><dl class="tradeTerms">'+fields+'</dl>'
}
const badge=x=>'<span class="tag '+(x.type?'sell':'buy')+'">'+labels[x.type]+'</span>'
const saveBtn=x=>'<button class="save '+(saved.includes(x.url)?'saved':'')+'" aria-label="'+(saved.includes(x.url)?'हटाएँ':'सहेजें')+'" onclick="save('+x.id+')">'+icon('bookmark')+'</button>'
for(let [field,items,label] of [[kind,[...new Set(feed.map(x=>x.kind))],'उत्पाद']]){
field.add(new Option(label,''));for(let item of items)field.add(new Option(item,item))
field.onchange=draw
}
sort.onchange=draw
$('terms').onchange=draw

shiftReport(0)

$('count').textContent='स्रोत '+names.length+' · Info'
$('stamp').textContent='न्यूयॉर्क समय'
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
let subset=feed.filter(x=>(!term||x.term.includes(term))&&(!area||x.area.split(' · ').includes(area))&&(!sourceFilter||x.source===sourceFilter)&&(!kind.value||x.kind===kind.value)&&words.every(w=>[x.author||'',x.raw?.title,x.raw?.area,x.title,tons(x),String(minimum(x)),x.summary,x.term,x.area,x.source,x.keys,x.kind,'सल्फर sulphur sulfur',({'दानेदार':'granular','पाउडर':'powder','ठोस':'lump'})[x.kind]||''].join(' ').toLowerCase().includes(w)))
let match=(x,i)=>i===-1||x.type===i||i===2&&saved.includes(x.url)
$('tabs').innerHTML=['सभी',...labels.slice(0,2)].map((a,i)=>'<button aria-pressed="'+(tab===i-1)+'" onclick="tab='+(i-1)+';draw()">'+a+' <b>'+subset.filter(x=>match(x,i-1)).length+'</b></button>').join('')
let rows=subset.filter(x=>match(x,tab))
const latest=(a,b)=>localDay(b).localeCompare(localDay(a))||((Date.parse(b.publishedAt)||0)-(Date.parse(a.publishedAt)||0))||a.id-b.id
rows.sort((a,b)=>(sort.selectedIndex===1?minimum(b)-minimum(a):0)||latest(a,b))
$('active').innerHTML=q.value||sourceFilter||kind.value||area||term||tab===2||sort.selectedIndex===1?'<div class="criteria">'+esc([tab===2?'सहेजी गई पोस्ट':'',area,q.value,sourceFilter,kind.value,term,sort.selectedIndex===1?'Ranges use the lower figure. Monthly volumes cover one month.':''].filter(Boolean).join(' · '))+'　'+rows.length+' <button onclick="clearAll()">रीसेट '+icon('x')+'</button></div>':''
$('results').innerHTML=rows.map(x=>articleRow(x)).join('')||'<div class="empty">'+(tab===2?'No saved listings. Select the bookmark icon to save a listing in this browser.':'कोई परिणाम नहीं।')+'<br><br><button class="border" onclick="clearAll()">सभी देखें</button></div>'
lucide.createIcons();txRows()
}
function show(title,content){
modal.lang='hi';modal.className=title==='व्यापार विवरण'?'drawer':'';modal.innerHTML='<div class="flex top"><h2>'+title+'</h2><button onclick="modal.close()" aria-label="बंद करें">'+icon('x')+'</button></div>'+content
if(!modal.open)modal.showModal()
modal.scrollTop=0;lucide.createIcons();txMount()
}
modal.onclick=e=>{let r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()}
function detail(id){
 if(id<0)return memberView(id)
 const x=feed.find(o=>o.id===id)
 show('व्यापार विवरण', '<div class="byline">'+badge(x)+mark(x)+saveBtn(x)+'</div><h3 class="storyTitle">'+esc(x.title)+'</h3><div class="flags">'+flags(x)+esc(x.area)+'</div><dl class="specs">'+specs(x)+'</dl>'+tradeDetails(x)+'<div class="flex foot">'+compareBtn(x,true)+'</div>')
}
function filterBy(s){clearAll();sourceFilter=names[s];modal.close();go()}
function sources(){
show('स्रोत और पद्धति','<p>Select a source to see its listings.</p>'+names.map((name,i)=>{let posts=feed.filter(x=>x.source===name);return '<button class="sourceline" onclick="filterBy('+i+')">'+mark(posts[0])+'<span>'+posts.length+' '+icon('chevron-right')+'</span></button>'}).join('')+'<h3>Publication dates</h3><p>Original publication dates are shown newest first. Times use New York time where available. Undated listings appear last.</p><p>A product page does not confirm current stock. Confirm prices and terms with the author.</p><p>SULPHUR.BID publishes information and is not a party to transactions.</p>')
}
draw()



migrateBookmarks()
;
const coords={'오만':[21,57],'카타르':[25,51],'카자흐스탄':[48,67],'조지아':[42,43],'튀르키예':[39,34],'이라크':[33,44],'쿠웨이트':[29,48],'아랍에미리트':[24,54],'인도':[21,78],'중국':[34,106],'인도네시아':[-4,117],'탄자니아':[-7,35],'케냐':[0,38],'남아프리카공화국':[-29,25],'영국':[54,-3],'불가리아':[43,25],'페루':[-10,-76],'베네수엘라':[7,-66],'콜롬비아':[4,-74]}
for(const [key,value] of Object.entries(coords)){delete coords[key];coords[place(key)]=value}
const countries=Object.keys(coords).sort((a,b)=>a.localeCompare(b,'ko'))
const country=$('country'),canvas=$('globe'),radian=Math.PI/180
let lon=70,lat=22,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches,drag=null,inside=false,mapLabels=[],points=[],dirty=true
function spinUI(){$('spin').innerHTML=icon(auto?'pause':'play');$('spin').ariaLabel=auto?'Pause rotation':'Resume rotation';lucide.createIcons()}
function toggleSpin(){auto=!auto;spinUI()}
function manual(){if(auto)toggleSpin();dirty=true}
function mapView(){$('map').scrollIntoView({block:'center'});canvas.focus({preventScroll:true})}
function region(name){
 country.value=name;manual()
 if(name){[lat,lon]=coords[name]}else{lat=22;lon=70}
 go()
}
country.onchange=()=>region(country.value)
function rebuildMap(){
 const prev=country.value
 mapLabels=[];country.length=1;$('pins').replaceChildren()
 for(const name of countries){
 const count=feed.filter(x=>x.area.split(' · ').includes(name)).length
 if(!count)continue
 country.add(new Option(name+'  ·  '+count+'',name))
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
 b.hidden=z<.13||placed.some(p=>Math.hypot(p.x-x,p.y-y)<33)
 if(b.hidden)continue
 b.style.left=x/6.4+'%';b.style.top=y/5.64+'%'
 let tag=placed.filter(p=>p.tag).length<3&&x>104&&x<530&&y>75&&!placed.some(p=>Math.abs(x-p.x)<205&&Math.abs(y-p.y)<93)
 b.className=(tag?'tagged ':'')+(country.value===m.name?'chosen':'')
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
  const title=pick?(on?'तुलना से हटाएँ':'तुलना में जोड़ें'):(on?'हटाएँ':'सहेजें')
  const body=pick?'अधिकतम 3 पोस्ट चुनें।':(on?'Remove this listing from your bookmarks.':'Save in this browser and open from the bookmark in the header.')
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
 me=user
 document.querySelector('.joinNow').hidden=!!user
 const b=document.querySelector('header .account')
 b.ariaLabel=user?'खाता':'लॉग इन'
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
  show('खाता','<div class="access"><p>'+esc(me.email||'')+'</p><button class="gold" onclick="compose()">New listing</button><h3>My listings · '+mine.length+'</h3>'+(mine.map(x=>'<button class="border mine" onclick="detail('+x.id+')">'+esc(x.title)+'</button>').join('')||'<p>No listings yet.</p>')+statusBox+'<button onclick="logout()">लॉग आउट</button></div>')
  return
 }
 const title={login:'लॉग इन',join:'खाता बनाएँ',forgot:'पासवर्ड भूल गए',reset:'Change password'}[mode]
 show(title,'<form id="authForm" class="access">'+(pendingWrite?'<p>Sign in to post a listing.</p>':'')+
 (mode==='reset'?'':'<label>ईमेल<input required type="email" name="email" autocomplete="email" placeholder="name@company.com"></label>')+
 (mode==='forgot'?'':'<label>पासवर्ड<input type="password" name="pass" required '+(mode==='login'?'autocomplete="current-password"':'autocomplete="new-password" minlength="10" placeholder="At least 10 characters"')+'></label>')+
 (['join','reset'].includes(mode)?'<label>पासवर्ड की पुष्टि<input type="password" name="repeat" autocomplete="new-password" required></label>':'')+
 (['join','forgot'].includes(mode)?'<p class="notice">Email registration currently supports project team addresses only. Open the confirmation link in this browser.</p>':'')+
 statusBox+'<button class="gold">'+(mode==='forgot'?'Send reset link':title)+'</button></form><div class="authLinks">'+(mode==='login'?'<button onclick="account(&quot;join&quot;)">खाता बनाएँ</button><button onclick="account(&quot;forgot&quot;)">पासवर्ड भूल गए</button>':'<button onclick="account()">Back to sign in</button>')+'</div>')
 if(mode==='login'||mode==='join')providerPanel()
 $('authForm').onsubmit=async ev=>{
  ev.preventDefault()
  const form=ev.currentTarget,v=Object.fromEntries(new FormData(form)),btn=form.querySelector('button')
  if(v.repeat!==undefined&&v.pass!==v.repeat)return message('Passwords do not match.')
  if(location.protocol==='file:')return message('회원 기능은 로컬 웹 पूर्वावलोकन 주소에서 사용해 주세요.')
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
 const roleButtons=Array.from(bar.querySelectorAll('button'))
 function update(){
  const i=+field('side').value
  roleButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  qty.firstChild.nodeValue=w[2+i]+' (MT)'
  area.firstChild.nodeValue=w[4+i]
  field('area').placeholder=w[11+i]
  const num=field('qty').valueAsNumber
  const placeText=field('area').value.trim()
  const material=locale==='ko'?field('kind').value+' 유황':field('kind').value+' '+words.item
  field('title').value=[material,placeText,Number.isInteger(num)&&num>0?num.toLocaleString('en-US')+' MT':'',field('term').value].filter(Boolean).join(' · ')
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
 show(x?'Edit listing':'नई पोस्ट','<form id="memberForm" class="access"><p class="notice">Your name and listing will be public. Share only business details you want published. Your login email stays private.</p><label>नाम या कंपनी<input name="author_name" maxlength="60" required></label><label>शीर्षक<input name="title" maxlength="120" required></label><div class="formPair"><label>प्रकार<select name="side"><option value="0">खरीद</option><option value="1">बिक्री</option></select></label><label>उत्पाद<select name="kind">'+options(['दानेदार','पाउडर','ठोस'])+'</select></label><label>मात्रा (MT)<input type="number" min="1" max="999999999" required name="qty"></label><label>शर्तें<select name="term">'+options(['FOB','CIF','CFR','FCA','EXW'])+'</select></label></div><label>देश<input required name="area" maxlength="80" placeholder="Oman" list="locations"></label><datalist id="locations">'+options(countries)+'</datalist><label>विवरण<textarea name="body" required maxlength="3000" placeholder="Port, purity, loading window and business contact"></textarea></label>'+statusBox+'<button type="button" class="border" id="pre">पूर्वावलोकन</button><section hidden id="proof"></section><button class="gold">'+(x?'Save changes':'प्रकाशित करें')+'</button></form>')
 const f=$('memberForm')
 if(x)for(const [k,v] of Object.entries(x.raw))if(f.elements.namedItem(k))f.elements.namedItem(k).value=k==='kind'&&localized?product(v):v
 mountWriter(f,x)
 f.querySelector('.notice').append(' '+txLabels[7])
 const values=()=>{const v=Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,k==='body'?v:v.trim()]));v.author_name=v.author_name||writerLabels[10];return v}
 $('pre').onclick=()=>{if(!f.reportValidity())return;const v=values();$('proof').textContent=[v.title,v.author_name,labels[+v.side]+' · '+v.kind+' · '+v.area+' · '+v.qty+' MT'+(v.term?' · '+v.term:''),v.body].join('\n');$('proof').hidden=false}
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
 show('व्यापार विवरण','<div class="byline">'+badge(x)+'<span class="memberSource">SULPHUR.BID · सदस्य</span>'+saveBtn(x)+'</div><h3 class="storyTitle">'+esc(x.title)+'</h3><div class="flags">'+esc(x.author)+' · '+esc(x.area)+'</div><dl class="specs">'+specs(x).replace('Collection date','Posted')+'</dl>'+txSlot(x)+'<div class="flex foot">'+compareBtn(x,true)+(own?'<button class="border" onclick="compose('+id+')">संपादित करें</button><button class="border" onclick="confirmRemoval('+id+')">हटाएँ</button>':'')+'</div>')
}
function confirmRemoval(id){
 const x=feed.find(o=>o.id===id&&o.owner===me?.id)
 if(!x)return
 show('Delete listing','<p>'+esc(x.title)+'</p><p>Deletion is permanent.</p>'+statusBox+'<div class="flex foot"><button class="border" onclick="detail('+id+')">रद्द करें</button><button class="gold" id="removePost">Delete listing</button></div>')
 $('removePost').onclick=async e=>{
  const b=e.currentTarget;b.disabled=true
  const {error}=await sb.from('member_posts').delete().eq('id',-id).select('id').single()
  if(error){b.disabled=false;return message(explain(error))}
  modal.close();await refreshBoard(true)
 }
}
function fromMember(r){
 const day=new Date(Date.parse(r.created_at)+32400000).toISOString().slice(0,10)
 return {id:-r.id,member:true,owner:r.author_id,author:r.author_name,raw:r,source:memberLabel,amount:r.qty.toLocaleString('en-US'),type:r.side,area:r.area,title:r.title,term:r.term,kind:r.kind,summary:r.body,keys:'सदस्य',date:day,publishedAt:r.created_at,collected:day,url:'#member-'+r.id}
}
function fromSource(r){
 return {edition:r.translations?.[locale],id:r.id,type:r.side,publishedAt:r.published_at,date:r.posted_on||'',relative:r.relative_label?esc(r.relative_label):'',collected:r.collected,title:r.title,summary:r.summary,area:r.area,keys:r.keywords,term:r.term,kind:r.kind,url:'#post-'+r.id,source:r.source,amount:r.quantity}
}
async function fetchAll(table){
 const rows=[]
 for(let offset=0;;offset+=500){
  const {data,error}=await sb.from(table).select(table==='collected_posts'?'id,side,kind,area,source,quantity,title,term,keywords,posted_on,published_at,relative_label,collected,summary,translations':'*').order('id',{ascending:false}).range(offset,offset+499)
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
 const [ex,us]=await Promise.allSettled([fetchAll('collected_posts'),fetchAll('member_posts')])
 const ext=ex.status==='fulfilled'?ex.value.map(fromSource).map(adapt):feed.filter(x=>!x.member)
 const personal=us.status==='fulfilled'?us.value.map(fromMember).map(adapt):feed.filter(x=>x.member)
 feed.splice(0,feed.length,...personal.map(txPrepare),...ext)
 for(let id of selected)if(!feed.some(x=>x.id===id))selected.delete(id)
 names.splice(0,names.length,...[...new Set(ext.map(x=>x.source))].sort())
 if(!names.includes(sourceFilter))sourceFilter=''
 resetChoices(kind,[...new Set(feed.map(x=>x.kind))],'उत्पाद')
 $('count').textContent='स्रोत '+names.length+' · Info'
 $('stamp').textContent='न्यूयॉर्क समय'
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
refreshBoard()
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

;renderStats();