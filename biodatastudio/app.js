/* ---------- Template catalog (in a real build: /templates/catalog.json + one folder per template) ---------- */
const APP_SCRIPT_URL=new URL(document.currentScript&&document.currentScript.src?document.currentScript.src:'app.js',document.baseURI);
let TPL=[];
let BACKGROUNDS=[{id:'plain',name:'Plain background',path:''}];
// Colour palettes are independent of layouts. Every palette defines all text tones
// and accents; templates contribute only geometry, typography and decoration.
const PAL={
 '':['Classic Slate',{bg:'#ffffff',ink:'#2b2b2b',ac:'#3d4450',mut:'#777777'}],
 mar:['Classic Maroon',{bg:'#ffffff',ink:'#2a1a1a',ac:'#6e1423',mut:'#7a5a50'}],
 eme:['Royal Emerald',{bg:'#ffffff',ink:'#14281f',ac:'#0f5a43',mut:'#5f6a55'}],
 navy:['Navy Blue',{bg:'#ffffff',ink:'#1b2230',ac:'#1d3557',mut:'#667085'}],
 blush:['Floral Blush',{bg:'#ffffff',ink:'#3a2230',ac:'#a8456b',mut:'#8a6a78'}]
};
/* ---------- Form schema: [key,type,en,hi,opts] ; opts = [[en,hi],...] ---------- */
const MS=[['Never married','अविवाहित'],['Divorced','तलाकशुदा'],['Widowed','विधवा/विधुर']];
const S=[
{id:'basic',t:['Basic details','व्यक्तिगत विवरण'],f:[
 ['name','text','Full name','पूरा नाम'],['gender','sel','Gender','लिंग',[['Male','पुरुष'],['Female','महिला']]],
 ['dob','date','Date of birth','जन्म तिथि'],['height','text','Height (e.g. 5.8 or 5\'8" or 172 cm)','ऊँचाई'],
 ['marital','sel','Marital status','वैवाहिक स्थिति',MS],['religion','text','Religion','धर्म'],
 ['caste','text','Caste / community','जाति / समुदाय'],['tongue','text','Mother tongue','मातृभाषा'],
 ['city','text','Current city','वर्तमान शहर'],['native','text','Native place','मूल निवास']]},
{id:'edu',t:['Education & career','शिक्षा और व्यवसाय'],f:[
 ['qual','text','Highest qualification','उच्चतम शिक्षा'],['college','text','College / university','कॉलेज / विश्वविद्यालय'],
 ['prof','text','Profession / designation','व्यवसाय / पद'],['company','text','Company','कंपनी'],
 ['income','text','Annual income (optional)','वार्षिक आय'],
 ['ugDegree','text','Undergraduate degree','स्नातक डिग्री'],['ugCollege','text','Undergraduate college','स्नातक कॉलेज']]},
{id:'family',t:['Family details','पारिवारिक विवरण'],f:[
 ['father','text','Father\'s name','पिता का नाम'],['fatherOcc','text','Father\'s occupation','पिता का व्यवसाय'],
 ['mother','text','Mother\'s name','माता का नाम'],['motherOcc','text','Mother\'s occupation','माता का व्यवसाय'],
 ['bro','text','Brothers (number)','भाइयों की संख्या'],['sis','text','Sisters (number)','बहनों की संख्या'],
 ['brother1','text','Brother 1','भाई 1'],['brother2','text','Brother 2','भाई 2'],
 ['sister1','text','Sister 1','बहन 1'],['sister2','text','Sister 2','बहन 2'],
 ['sisterInLawOcc','text','Sister-in-law occupation','भाभी का व्यवसाय'],['brotherInLawOcc','text','Brother-in-law occupation','जीजा का व्यवसाय'],
 ['ftype','sel','Family type','परिवार का प्रकार',[['Nuclear','एकल'],['Joint','संयुक्त']]],['fplace','text','Family location','परिवार का स्थान']]},
{id:'within',t:['Within family details','परिवार के अन्य सदस्य'],f:[
 ['grandfather','text','Grandfather','दादा / नाना'],['grandmother','text','Grandmother','दादी / नानी'],
 ['maternalGrandfather','text','Maternal grandfather','नाना'],['maternalGrandmother','text','Maternal grandmother','नानी'],
 ['paternalUncle','text','Paternal uncle','चाचा / ताऊ'],['paternalAunt','text','Paternal aunt','चाची / ताई'],
 ['maternalUncle','text','Maternal uncle','मामा'],['maternalAunt','text','Maternal aunt','मामी']]},
{id:'life',t:['Lifestyle & about','जीवनशैली और परिचय'],f:[
 ['food','sel','Food preference','खान-पान',[
  ['Vegetarian','शाकाहारी'],
  ['Non-vegetarian','मांसाहारी'],
  ['Eggetarian','अंडाहारी'],
  ['Vegan','वीगन'],
  ['Jain vegetarian','जैन शाकाहारी'],
  ['Pescatarian','मछली खाने वाले'],
]],
 ['langs','text','Languages known','ज्ञात भाषाएँ'],['hobbies','text','Hobbies & interests','शौक'],
 ['intro','area','About me','मेरे बारे में']]},
{id:'horo',t:['Horoscope','कुंडली विवरण'],off:true,f:[
 ['tob','text','Time of birth','जन्म समय'],['pob','text','Place of birth','जन्म स्थान'],['rashi','text','Rashi','राशि'],
 ['nak','text','Nakshatra','नक्षत्र'],['gotra','text','Gotra','गोत्र'],
 ['manglik','sel','Manglik','मांगलिक',[['Yes','हाँ'],['No','नहीं'],['Anshik','आंशिक']]]]},
{id:'pref',t:['Partner preferences','अपेक्षाएँ'],off:true,f:[
 ['pAge','text','Preferred age','आयु'],['pHt','text','Preferred height','ऊँचाई'],['pEdu','text','Education','शिक्षा'],
 ['pLoc','text','Location','स्थान'],['pOther','area','Other expectations','अन्य अपेक्षाएँ']]},
{id:'contact',t:['Contact','संपर्क'],f:[
 ['cperson','text','Contact person','संपर्क व्यक्ति'],['crel','text','Relation with candidate','प्रत्याशी से संबंध'],
 ['mobile','tel','Mobile (10 digits)','मोबाइल'],['email','email','Email','ईमेल'],['addr','area','Address','पता']]}
];
/* ---------- State ---------- */
const KEY='biodata-studio-v1';
let D={},C={tpl:'',ui:'en',tr:false,trx:{},pal:'',shape:'rect',bord:'',lang:'en',heading:'marriage',headingLang:'bio',off:{horo:true,pref:true},photo:'',background:'plain',customBackgroundImage:'',customColors:{bg:'',ink:'',ac:'',mut:''},borderColor:'#6e1423'};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s){D=s.D||D;C=Object.assign(C,s.C);if(!C.background)C.background='plain';if(!C.customColors)C.customColors={bg:'',ink:'',ac:'',mut:''};}}catch(e){}
const $=id=>document.getElementById(id);
const tk=(n,p)=>{try{window.track&&track(n,p)}catch(e){}};
const _seen={};function progress(){const n=Object.values(D).filter(Boolean).length;if(!_seen.s){_seen.s=1;tk('form_start')}[5,15,30].forEach(t=>{if(n>=t&&!_seen[t]){_seen[t]=1;tk('form_progress',{fields_filled:t})}})}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LOCALE={en:'en-IN',hi:'hi-IN',pa:'pa-IN',gu:'gu-IN',mr:'mr-IN',bn:'bn-IN',ta:'ta-IN',te:'te-IN',kn:'kn-IN',ml:'ml-IN'};
const LOC={};const SF="'Noto Sans Devanagari','Noto Sans Gurmukhi','Noto Sans Gujarati','Noto Sans Bengali','Noto Sans Tamil','Noto Sans Telugu','Noto Sans Kannada','Noto Sans Malayalam'";
const stk=f=>f.replace(/,\s*(serif|sans-serif)$/,'')+','+SF+',sans-serif';
const N=v=>Number(v).toLocaleString(LOCALE[C.lang]);
async function loadLoc(l){if(l==='en'||LOC[l])return;if(window.BUNDLE&&BUNDLE.locales[l]){LOC[l]=BUNDLE.locales[l];return}try{LOC[l]=await (await fetch('locales/'+l+'.json')).json()}catch(e){LOC[l]={};note('Language file for '+l+' could not be loaded. Showing English.')}}
const U=(k,en)=>(LOC[C.ui]||{})[k]||en;
function applyUI(){document.documentElement.lang=C.ui;
 document.querySelectorAll('[data-u]').forEach(e=>{const en=e.dataset.en=e.dataset.en||e.textContent;let t=C.ui==='en'?en:U(e.dataset.u,en);if(C.ui!=='en'&&e.dataset.opt&&t!==en)t+=' '+U('ui.opt','(optional)');e.textContent=t})}
const EXTRA_LABELS={
 hi:{'s.within':'परिवार के अन्य सदस्य',ugDegree:'स्नातक डिग्री',ugCollege:'स्नातक कॉलेज',brother1:'भाई 1',brother2:'भाई 2',sister1:'बहन 1',sister2:'बहन 2',sisterInLawOcc:'भाभी का व्यवसाय',brotherInLawOcc:'जीजा का व्यवसाय',grandfather:'दादा',grandmother:'दादी',maternalGrandfather:'नाना',maternalGrandmother:'नानी',paternalUncle:'चाचा / ताऊ',paternalAunt:'चाची / ताई',maternalUncle:'मामा',maternalAunt:'मामी'},
 pa:{'s.within':'ਪਰਿਵਾਰ ਦੇ ਹੋਰ ਮੈਂਬਰ',ugDegree:'ਅੰਡਰਗ੍ਰੈਜੂਏਟ ਡਿਗਰੀ',ugCollege:'ਅੰਡਰਗ੍ਰੈਜੂਏਟ ਕਾਲਜ',brother1:'ਭਰਾ 1',brother2:'ਭਰਾ 2',sister1:'ਭੈਣ 1',sister2:'ਭੈਣ 2',sisterInLawOcc:'ਭਾਬੀ ਦਾ ਕਿੱਤਾ',brotherInLawOcc:'ਜੀਜਾ ਦਾ ਕਿੱਤਾ',grandfather:'ਦਾਦਾ',grandmother:'ਦਾਦੀ',maternalGrandfather:'ਨਾਨਾ',maternalGrandmother:'ਨਾਨੀ',paternalUncle:'ਚਾਚਾ / ਤਾਇਆ',paternalAunt:'ਚਾਚੀ / ਤਾਈ',maternalUncle:'ਮਾਮਾ',maternalAunt:'ਮਾਮੀ'},
 gu:{'s.within':'પરિવારના અન્ય સભ્યો',ugDegree:'અંડરગ્રેજ્યુએટ ડિગ્રી',ugCollege:'અંડરગ્રેજ્યુએટ કોલેજ',brother1:'ભાઈ 1',brother2:'ભાઈ 2',sister1:'બહેન 1',sister2:'બહેન 2',sisterInLawOcc:'ભાભીનો વ્યવસાય',brotherInLawOcc:'જીજાજીનો વ્યવસાય',grandfather:'દાદા',grandmother:'દાદી',maternalGrandfather:'નાના',maternalGrandmother:'નાની',paternalUncle:'કાકા / મોટા કાકા',paternalAunt:'કાકી / મોટી કાકી',maternalUncle:'મામા',maternalAunt:'મામી'},
 mr:{'s.within':'कुटुंबातील इतर सदस्य',ugDegree:'पदवी शिक्षण',ugCollege:'पदवी महाविद्यालय',brother1:'भाऊ 1',brother2:'भाऊ 2',sister1:'बहीण 1',sister2:'बहीण 2',sisterInLawOcc:'वहिनींचा व्यवसाय',brotherInLawOcc:'मेहुण्याचा व्यवसाय',grandfather:'आजोबा',grandmother:'आजी',maternalGrandfather:'आजोबा (आईकडील)',maternalGrandmother:'आजी (आईकडील)',paternalUncle:'काका',paternalAunt:'काकू',maternalUncle:'मामा',maternalAunt:'मामी'},
 bn:{'s.within':'পরিবারের অন্যান্য সদস্য',ugDegree:'স্নাতক ডিগ্রি',ugCollege:'স্নাতক কলেজ',brother1:'ভাই ১',brother2:'ভাই ২',sister1:'বোন ১',sister2:'বোন ২',sisterInLawOcc:'বৌদির পেশা',brotherInLawOcc:'জামাইবাবুর পেশা',grandfather:'দাদু',grandmother:'দিদা',maternalGrandfather:'নানা',maternalGrandmother:'নানি',paternalUncle:'কাকা / জ্যাঠা',paternalAunt:'কাকি / জেঠি',maternalUncle:'মামা',maternalAunt:'মামি'},
 ta:{'s.within':'குடும்பத்தின் மற்ற உறுப்பினர்கள்',ugDegree:'இளங்கலை பட்டம்',ugCollege:'இளங்கலை கல்லூரி',brother1:'சகோதரர் 1',brother2:'சகோதரர் 2',sister1:'சகோதரி 1',sister2:'சகோதரி 2',sisterInLawOcc:'மைத்துனியின் தொழில்',brotherInLawOcc:'மைத்துனரின் தொழில்',grandfather:'தாத்தா',grandmother:'பாட்டி',maternalGrandfather:'தாய்வழித் தாத்தா',maternalGrandmother:'தாய்வழிப் பாட்டி',paternalUncle:'தந்தைவழி மாமா',paternalAunt:'தந்தைவழி அத்தை',maternalUncle:'தாய்வழி மாமா',maternalAunt:'தாய்வழி அத்தை'},
 te:{'s.within':'కుటుంబంలోని ఇతర సభ్యులు',ugDegree:'అండర్ గ్రాడ్యుయేట్ డిగ్రీ',ugCollege:'అండర్ గ్రాడ్యుయేట్ కళాశాల',brother1:'సోదరుడు 1',brother2:'సోదరుడు 2',sister1:'సోదరి 1',sister2:'సోదరి 2',sisterInLawOcc:'వదిన వృత్తి',brotherInLawOcc:'బావ వృత్తి',grandfather:'తాతయ్య',grandmother:'నానమ్మ',maternalGrandfather:'మాతామహుడు',maternalGrandmother:'మాతామహి',paternalUncle:'బాబాయి',paternalAunt:'పిన్ని',maternalUncle:'మామయ్య',maternalAunt:'అత్తయ్య'},
 kn:{'s.within':'ಕುಟುಂಬದ ಇತರ ಸದಸ್ಯರು',ugDegree:'ಪದವಿ ಶಿಕ್ಷಣ',ugCollege:'ಪದವಿ ಕಾಲೇಜು',brother1:'ಸಹೋದರ 1',brother2:'ಸಹೋದರ 2',sister1:'ಸಹೋದರಿ 1',sister2:'ಸಹೋದರಿ 2',sisterInLawOcc:'ಅತ್ತಿಗೆಯ ಉದ್ಯೋಗ',brotherInLawOcc:'ಭಾವನ ಉದ್ಯೋಗ',grandfather:'ಅಜ್ಜ',grandmother:'ಅಜ್ಜಿ',maternalGrandfather:'ತಾತ',maternalGrandmother:'ಅಜ್ಜಿ (ತಾಯಿಯ ಕಡೆಯ)',paternalUncle:'ಚಿಕ್ಕಪ್ಪ / ದೊಡ್ಡಪ್ಪ',paternalAunt:'ಚಿಕ್ಕಮ್ಮ / ದೊಡ್ಡಮ್ಮ',maternalUncle:'ಮಾವ',maternalAunt:'ಅತ್ತೆ'},
 ml:{'s.within':'കുടുംബത്തിലെ മറ്റ് അംഗങ്ങൾ',ugDegree:'ബിരുദം',ugCollege:'ബിരുദ കോളേജ്',brother1:'സഹോദരൻ 1',brother2:'സഹോദരൻ 2',sister1:'സഹോദരി 1',sister2:'സഹോദരി 2',sisterInLawOcc:'നാത്തൂന്റെ തൊഴിൽ',brotherInLawOcc:'അളിയന്റെ തൊഴിൽ',grandfather:'മുത്തച്ഛൻ',grandmother:'മുത്തശ്ശി',maternalGrandfather:'അമ്മൂപ്പൻ',maternalGrandmother:'അമ്മൂമ്മ',paternalUncle:'പിതൃസഹോദരൻ',paternalAunt:'പിതൃസഹോദരി',maternalUncle:'അമ്മാവൻ',maternalAunt:'അമ്മായി'}
};
function T(key,en){const p=(LOC[C.lang]||{})[key]||(EXTRA_LABELS[C.lang]||{})[key];if(C.lang==='en'||!p)return en;return C.bi?p+' / '+en:p}
const HEADINGS=[
 {id:'none',en:'No heading',hi:'कोई शीर्षक नहीं'},
 {id:'marriage',en:'Marriage Bio Data',hi:'मैरिज बायोडाटा'},
 {id:'vivah',en:'Profile for Marriage',hi:'विवाह हेतु परिचय'},
 {id:'vaivahik',en:'Matrimonial Profile',hi:'वैवाहिक परिचय'},
 {id:'var',en:'Groom Profile',hi:'वर परिचय'},
 {id:'kanya',en:'Bride Profile',hi:'कन्या परिचय'},
 {id:'om',en:'Om',hi:'॥ ॐ ॥',religious:true},
 {id:'ganeshaya',en:'Shri Ganeshaya Namah',hi:'॥ श्री गणेशाय नमः ॥',religious:true},
 {id:'jai-ganesh',en:'Jai Shri Ganesh',hi:'॥ जय श्री गणेश ॥',religious:true},
 {id:'shri-ganesh',en:'Shri Ganesh',hi:'॥ श्री गणेश ॥',religious:true},
 {id:'hari',en:'Shri Hari',hi:'॥ श्री हरिः ॥',religious:true},
 {id:'radhe-krishna',en:'Shri Radhe Krishna',hi:'॥ श्री राधे कृष्ण ॥',religious:true},
 {id:'jai-krishna',en:'Jai Shri Krishna',hi:'॥ जय श्री कृष्ण ॥',religious:true},
 {id:'shivaya',en:'Om Namah Shivaya',hi:'॥ ॐ नमः शिवाय ॥',religious:true},
 {id:'mata',en:'Jai Mata Di',hi:'॥ जय माता दी ॥',religious:true},
 {id:'sitaram',en:'Shri Sitaram',hi:'॥ श्री सीताराम ॥',religious:true},
 {id:'shubham',en:'Shubham Bhavatu',hi:'॥ शुभम् भवतु ॥',religious:true},
 {id:'vishnu',en:'Mangalam Bhagwan Vishnuh',hi:'॥ मंगलम भगवान विष्णुः ॥',religious:true}
];
function headingLanguage(){return C.headingLang==='bio'?C.lang:C.headingLang||'bio'}
// Explicit heading strings: these are fixed biodata labels, not user content.
// Keep them manually authored so script conversion cannot produce incorrect words.
const HEADING_LOCALES={
 pa:['ਕੋਈ ਸਿਰਲੇਖ ਨਹੀਂ','ਵਿਆਹ ਬਾਇਓਡਾਟਾ','ਵਿਆਹ ਲਈ ਜਾਣ-ਪਛਾਣ','ਵਿਆਹੁਤਾ ਜਾਣ-ਪਛਾਣ','ਵਰ ਦਾ ਪਰਿਚਯ','ਕਨਿਆ ਦਾ ਪਰਿਚਯ','॥ ੴ ॥','॥ ਸ਼੍ਰੀ ਗਣੇਸ਼ਾਯ ਨਮਃ ॥','॥ ਜੈ ਸ਼੍ਰੀ ਗਣੇਸ਼ ॥','॥ ਸ਼੍ਰੀ ਗਣੇਸ਼ ॥','॥ ਸ਼੍ਰੀ ਹਰਿ ॥','॥ ਸ਼੍ਰੀ ਰਾਧੇ ਕ੍ਰਿਸ਼ਨ ॥','॥ ਜੈ ਸ਼੍ਰੀ ਕ੍ਰਿਸ਼ਨ ॥','॥ ਓਮ ਨਮਃ ਸ਼ਿਵਾਯ ॥','॥ ਜੈ ਮਾਤਾ ਦੀ ॥','॥ ਸ਼੍ਰੀ ਸੀਤਾਰਾਮ ॥','॥ ਸ਼ੁਭਮ ਭਵਤੁ ॥','॥ ਮੰਗਲਮ ਭਗਵਾਨ ਵਿਸ਼ਨੁਃ ॥','ਧਾਰਮਿਕ ਅਤੇ ਮੰਗਲਮਈ ਸਿਰਲੇਖ'],
 gu:['કોઈ શીર્ષક નહીં','મેરેજ બાયોડેટા','લગ્ન માટે પરિચય','વૈવાહિક પરિચય','વર પરિચય','કન્યા પરિચય','॥ ૐ ॥','॥ શ્રી ગણેશાય નમઃ ॥','॥ જય શ્રી ગણેશ ॥','॥ શ્રી ગણેશ ॥','॥ શ્રી હરિઃ ॥','॥ શ્રી રાધે કૃષ્ણ ॥','॥ જય શ્રી કૃષ્ણ ॥','॥ ૐ નમઃ શિવાય ॥','॥ જય માતા દી ॥','॥ શ્રી સીતારામ ॥','॥ શુભમ્ ભવતુ ॥','॥ મંગલમ્ ભગવાન વિષ્ણુઃ ॥','ધાર્મિક અને મંગલમય શીર્ષકો'],
 mr:['शीर्षक नाही','मॅरेज बायोडाटा','विवाहासाठी परिचय','वैवाहिक परिचय','वर परिचय','वधू परिचय','॥ ॐ ॥','॥ श्री गणेशाय नमः ॥','॥ जय श्री गणेश ॥','॥ श्री गणेश ॥','॥ श्री हरिः ॥','॥ श्री राधे कृष्ण ॥','॥ जय श्री कृष्ण ॥','॥ ॐ नमः शिवाय ॥','॥ जय माता दी ॥','॥ श्री सीताराम ॥','॥ शुभम् भवतु ॥','॥ मंगलम् भगवान विष्णुः ॥','धार्मिक व मंगलमय शीर्षके'],
 bn:['কোনো শিরোনাম নয়','ম্যারেজ বায়োডাটা','বিবাহের জন্য পরিচয়','বৈবাহিক পরিচয়','বরের পরিচয়','কনের পরিচয়','॥ ওঁ ॥','॥ শ্রী গণেশায় নমঃ ॥','॥ জয় শ্রী গণেশ ॥','॥ শ্রী গণেশ ॥','॥ শ্রী হরিঃ ॥','॥ শ্রী রাধে কৃষ্ণ ॥','॥ জয় শ্রী কৃষ্ণ ॥','॥ ওঁ নমঃ শিবায় ॥','॥ জয় মাতা দি ॥','॥ শ্রী সীতারাম ॥','॥ শুভম্ ভবতু ॥','॥ মঙ্গলম্ ভগবান বিষ্ণুঃ ॥','ধর্মীয় ও মঙ্গলময় শিরোনাম'],
 ta:['தலைப்பு இல்லை','திருமண பயோடேட்டா','திருமணத்திற்கான அறிமுகம்','திருமண அறிமுகம்','மணமகன் அறிமுகம்','மணமகள் அறிமுகம்','॥ ஓம் ॥','॥ ஸ்ரீ கணேஷாய நமஹ ॥','॥ ஜெய் ஸ்ரீ கணேஷ் ॥','॥ ஸ்ரீ கணேஷ் ॥','॥ ஸ்ரீ ஹரி ॥','॥ ஸ்ரீ ராதே கிருஷ்ணா ॥','॥ ஜெய் ஸ்ரீ கிருஷ்ணா ॥','॥ ஓம் நம சிவாய ॥','॥ ஜெய் மாதா தி ॥','॥ ஸ்ரீ சீதாராம் ॥','॥ சுபம் பவது ॥','॥ மங்களம் பகவான் விஷ்ணு ॥','ஆன்மிக மற்றும் மங்களகரமான தலைப்புகள்'],
 te:['శీర్షిక లేదు','వివాహ బయోడేటా','వివాహ పరిచయం','వైవాహిక పరిచయం','వరుడి పరిచయం','వధువు పరిచయం','॥ ఓం ॥','॥ శ్రీ గణేశాయ నమః ॥','॥ జై శ్రీ గణేశ్ ॥','॥ శ్రీ గణేశ్ ॥','॥ శ్రీ హరిః ॥','॥ శ్రీ రాధే కృష్ణ ॥','॥ జై శ్రీ కృష్ణ ॥','॥ ఓం నమః శివాయ ॥','॥ జై మాతా దీ ॥','॥ శ్రీ సీతారామ్ ॥','॥ శుభం భవతు ॥','॥ మంగళం భగవాన్ విష్ణుః ॥','ఆధ్యాత్మిక మరియు శుభ శీర్షికలు'],
 kn:['ಶೀರ್ಷಿಕೆ ಇಲ್ಲ','ವಿವಾಹ ಬಯೋಡೇಟಾ','ವಿವಾಹಕ್ಕಾಗಿ ಪರಿಚಯ','ವೈವಾಹಿಕ ಪರಿಚಯ','ವರನ ಪರಿಚಯ','ವಧುವಿನ ಪರಿಚಯ','॥ ಓಂ ॥','॥ ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ ॥','॥ ಜಯ ಶ್ರೀ ಗಣೇಶ ॥','॥ ಶ್ರೀ ಗಣೇಶ ॥','॥ ಶ್ರೀ ಹರಿಃ ॥','॥ ಶ್ರೀ ರಾಧೆ ಕೃಷ್ಣ ॥','॥ ಜಯ ಶ್ರೀ ಕೃಷ್ಣ ॥','॥ ಓಂ ನಮಃ ಶಿವಾಯ ॥','॥ ಜಯ ಮಾತಾ ದೀ ॥','॥ ಶ್ರೀ ಸೀತಾರಾಮ್ ॥','॥ ಶುಭಂ ಭವತು ॥','॥ ಮಂಗಳಂ ಭಗವಾನ್ ವಿಷ್ಣುಃ ॥','ಧಾರ್ಮಿಕ ಮತ್ತು ಮಂಗಳಕರ ಶೀರ್ಷಿಕೆಗಳು'],
 ml:['തലക്കെട്ടില്ല','വിവാഹ ബയോഡാറ്റ','വിവാഹത്തിനായുള്ള പരിചയം','വൈവാഹിക പരിചയം','വരന്റെ പരിചയം','വധുവിന്റെ പരിചയം','॥ ഓം ॥','॥ ശ്രീ ഗണേശായ നമഃ ॥','॥ ജയ് ശ്രീ ഗണേശ് ॥','॥ ശ്രീ ഗണേശ് ॥','॥ ശ്രീ ഹരിഃ ॥','॥ ശ്രീ രാധേ കൃഷ്ണ ॥','॥ ജയ് ശ്രീ കൃഷ്ണ ॥','॥ ഓം നമഃ ശിവായ ॥','॥ ജയ് മാതാ ദി ॥','॥ ശ്രീ സീതാറാം ॥','॥ ശുഭം ഭവതു ॥','॥ മംഗളം ഭഗവാൻ വിഷ്ണുഃ ॥','ആത്മീയവും മംഗളകരവുമായ തലക്കെട്ടുകൾ']
};
function headingText(item){const l=headingLanguage();if(l==='en')return item.en;if(l==='hi')return item.hi;const a=HEADING_LOCALES[l];return a?a[HEADINGS.indexOf(item)]||item.en:item.en}
function headingGroupLabel(){const l=headingLanguage(),a=HEADING_LOCALES[l];return l==='en'?'Religious & auspicious headings':l==='hi'?'धार्मिक एवं मंगलमय शीर्षक':a?a[18]:'Religious & auspicious headings'}
function drawHeadingOptions(){
 const sel=$('headingChoice');if(!sel)return;
 sel.innerHTML=HEADINGS.filter(x=>!x.religious).map(x=>`<option value="${x.id}">${esc(headingText(x))}</option>`).join('')+
  `<optgroup label="${esc(headingGroupLabel())}">`+
  HEADINGS.filter(x=>x.religious).map(x=>`<option value="${x.id}">${esc(headingText(x))}</option>`).join('')+'</optgroup>';
 sel.value=C.heading||'marriage';
}
/* ---------- Build controls ---------- */
$('pal').innerHTML=Object.entries(PAL).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')+'<option value="custom">Custom</option>';
function syncColourControls(){
 const isCustom=C.pal==='custom',isCustomBg=C.background==='custom-color';
 ['customInkControl','customAccentControl','customMutedControl'].forEach(id=>{const el=$(id);el.hidden=!isCustom;el.style.display=isCustom?'':'none'});
 const bg=$('backgroundColorControl');bg.hidden=!isCustomBg;bg.style.display=isCustomBg?'':'none';
 const upload=$('customBackgroundUploadControl');if(upload){const showOwn=C.background==='own-artwork';upload.hidden=!showOwn;upload.style.display=showOwn?'':'none'}
 const border=$('borderColorControl');if(border){const show=C.bord!=='none';border.hidden=!show;border.style.display=show?'':'none'}
 const clear=$('clearCustomBackground');if(clear){const has=!!C.customBackgroundImage;clear.hidden=!has;clear.style.display=has?'':'none'}
}

$('form').innerHTML=S.map(s=>`<details ${s.id==='basic'?'open':''}><summary><span data-u="s.${s.id}">${s.t[0]}</span><span class="sh">${s.off!==undefined||s.id!=='basic'?`<label><input type="checkbox" data-sec="${s.id}"> <span data-u="ui.show">Show</span></label>`:''}</span></summary><div class="fgrid">${s.f.map(f=>{
 const [k,ty,en,hi,o]=f,id='f_'+k,w=ty==='area'?' w':'';
 let c=ty==='sel'?`<select id="${id}" data-k="${k}"><option value=""></option>${o.map(x=>`<option value="${x[0]}" data-u="o.${x[0]}">${x[0]}</option>`).join('')}</select>`
  :ty==='area'?`<textarea id="${id}" rows="3" data-k="${k}"></textarea>`:`<input id="${id}" type="${ty}" data-k="${k}"${k==='mobile'?' placeholder="9876543210"':k==='height'?' placeholder="5.8 / 172 cm"':''}>`;
 return `<div class="fld${w}"><label for="${id}" data-u="${k}"${en.includes('(optional)')?' data-opt="1"':''}>${en}</label>${c}<div class="err" id="e_${k}"></div></div>`}).join('')}</div></details>`).join('');
function sync(){
 if(TPL.length)gallery();$('pal').value=C.pal;drawBackgrounds();$('background').value=C.background||'plain';$('backgroundColor').value=(C.customColors&&C.customColors.bg)||'#ffffff';$('customInk').value=(C.customColors&&C.customColors.ink)||'#2b2b2b';$('customAccent').value=(C.customColors&&C.customColors.ac)||'#3d4450';$('customMuted').value=(C.customColors&&C.customColors.mut)||'#777777';$('shape').value=C.shape;$('bord').value=C.bord||'thin';$('borderColor').value=C.borderColor||'#6e1423';syncColourControls();$('lang').value=C.lang;$('ui').value=C.ui;$('headingLang').value=C.headingLang||'bio';drawHeadingOptions();$('headingChoice').value=C.heading||'marriage';drawMP();$('tr').checked=!!C.tr;drawTR();$('bi').checked=!!C.bi;
 document.querySelectorAll('[data-k]').forEach(e=>e.value=D[e.dataset.k]||'');
 document.querySelectorAll('[data-sec]').forEach(e=>e.checked=!C.off[e.dataset.sec]);
}
/* ---------- Helpers ---------- */
const MON=C=>C;
function age(d){if(!d)return'';const b=new Date(d),n=new Date();let a=n.getFullYear()-b.getFullYear();const m=n.getMonth()-b.getMonth();if(m<0||(m===0&&n.getDate()<b.getDate()))a--;return a>=0&&a<100?a:''}
function fmtDate(d){if(!d)return'';const x=new Date(d);let r='';try{r=x.toLocaleDateString(LOCALE[C.lang],{day:'numeric',month:'long',year:'numeric'})}catch(e){}
 if(!r||/M\d/.test(r))r=[x.getDate(),x.getMonth()+1,x.getFullYear()].map(N).join('/');return r}
function height(h){if(!h)return'';const m=h.match(/(\d)\s*['’.]\s*(\d{0,2})/);if(m){const cm=Math.round((+m[1]*12+(+m[2]||0))*2.54);return`${m[1]}′ ${m[2]||0}″ (${cm} cm)`}
 const c=h.match(/(\d{3})\s*cm/i);if(c){const i=Math.round(c[1]/2.54);return`${Math.floor(i/12)}′ ${i%12}″ (${c[1]} cm)`}return h}
function phone(p){const d=(p||'').replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');return d.length===10?`+91 ${d.slice(0,5)} ${d.slice(5)}`:p}
function opt(f,v){const o=f[4];if(!o||!v)return v;const x=o.find(a=>a[0]===v);return x?T('o.'+x[0],x[0]):v}
/* ---------- Render preview ---------- */
function render(){
 const empty=!Object.values(D).some(Boolean),E=empty?SAMPLE:D;
 const t=TPL.find(x=>x.id===C.tpl)||TPL[0];if(!t)return;const baseCol=PAL[C.pal]&&PAL[C.pal][1]||PAL[''][1],custom=C.customColors||{},useCustom=C.pal==='custom',col={bg:C.background==='custom-color'?(custom.bg||'#ffffff'):baseCol.bg,ink:useCustom?(custom.ink||baseCol.ink):baseCol.ink,ac:useCustom?(custom.ac||baseCol.ac):baseCol.ac,mut:useCustom?(custom.mut||baseCol.mut):baseCol.mut};
 const sh=$('sheet');
 sh.className='b-'+(C.bord||'thin')+' tpl-'+t.id+(empty?' ghost':'');ensureCSS(t);
 // Apply all colour variables after resetting inline styles. This keeps custom
 // colours active regardless of the selected background artwork or template.
 sh.style.cssText=`--bg2:${col.bg};--ink2:${col.ink};--ac:${col.ac};--mut2:${col.mut};--hf:${stk(t.fonts.h)};--bf:${stk(t.fonts.b)};--border-color:${C.borderColor||'#6e1423'};font-family:${stk(t.fonts.b)};color:${col.ink};background-color:${col.bg}`;
 // Re-assert palette values at the element level so a late-loading template
 // stylesheet cannot temporarily override the selected text colours.
 sh.style.setProperty('--bg2',col.bg,'important');
 sh.style.setProperty('--ink2',col.ink,'important');
 sh.style.setProperty('--ac',col.ac,'important');
 sh.style.setProperty('--mut2',col.mut,'important');
 sh.style.setProperty('color',col.ink,'important');
 sh.style.setProperty('background-color',col.bg,'important');
 const selectedBackground=C.background==='custom-color'?null:BACKGROUNDS.find(x=>x.id===C.background);
 const selectedBackgroundUrl=selectedBackground&&selectedBackground.path
  ?new URL(selectedBackground.path,selectedBackground._assetBase||new URL('backgrounds/'+(selectedBackground.folder||selectedBackground.id)+'/',APP_SCRIPT_URL)).href:'';
 // A custom-colour background must be a solid fill, not covered by previously
 // uploaded artwork. Keep the uploaded image in state so it can be selected again.
 const customArtwork=C.background==='own-artwork'?(C.customBackgroundImage||''):'';
 sh.style.backgroundImage=customArtwork?`url("${customArtwork}")`:selectedBackgroundUrl?`url("${selectedBackgroundUrl}")`:'none';
 if(customArtwork||selectedBackgroundUrl){
  if(selectedBackground&&selectedBackground.fit==='cover'){sh.style.backgroundSize='cover';sh.style.backgroundPosition='center top';sh.style.backgroundRepeat='no-repeat'}
  else{sh.style.backgroundSize='100% '+PH+'px';sh.style.backgroundPosition='left top';sh.style.backgroundRepeat='repeat-y'}
 }
 const photo=C.photo?`<img class="ph ${C.shape}" src="${C.photo}" alt="">`:'';
 const sub=[age(E.dob)!==''?N(age(E.dob))+' '+T('years','years'):'',height(E.height),xl('city',E.city)].filter(Boolean).join('  |  ');
 const selectedHeading=HEADINGS.find(x=>x.id===(C.heading||'marriage'));const headingMarkup=selectedHeading&&selectedHeading.id!=='none'?`<div class="biodata-opening-heading">${esc(headingText(selectedHeading))}</div>`:'';
 let h=`<div class="hd ${t.layout.header==='top'?'top':''}">${t.layout.header==='top'?photo:''}<div>${headingMarkup}<h1>${esc(xl('name',E.name)||T('yourName','Your name'))}</h1><div class="sub">${esc(sub)}</div></div>${t.layout.header==='top'?'':photo}</div>`;
 ordered(t).forEach(s=>{
  if(C.off[s.id])return;
  const rows=[];
  s.f.forEach(f=>{
   let v=E[f[0]];if(!v)return;
   if(f[0]==='dob'){rows.push([T('dob','Date of birth'),fmtDate(v)+(age(v)!==''?` (${N(age(v))} ${T('yrs','yrs')})`:'')]);return}
   if(f[0]==='height')v=height(v);else if(f[0]==='mobile')v=phone(v);else v=xl(f[0],opt(f,v));
   rows.push([T(f[0],f[2].replace(/ \(.*\)/,'')),v]);
  });
  if(rows.length)h+=`<div class="sec"><h2>${T('s.'+s.id,s.t[0])}</h2>${rows.map(r=>`<div class="r"><b>${esc(r[0])}</b><span>${esc(r[1]).replace(/\n/g,'<br>')}</span></div>`).join('')}</div>`;
 });
 sh.innerHTML=h+mph()+`<div class="ft">${T('created','Created with Biodata Studio')}</div>`;
 layout();if(C.tr)mtQueue();
}
const SAMPLE={name:'Aarav Sharma',gender:'Male',dob:'1997-08-15',height:'5.8',marital:'Never married',religion:'Hindu',city:'Mumbai',qual:'B.Tech',prof:'Software Engineer',father:'Rajesh Sharma',fatherOcc:'Businessman',mother:'Sunita Sharma',food:'Vegetarian',hobbies:'Reading, travel, cricket',mobile:'9876543210'};
const PH=1123,PM=120;
function paginate(){const sh=$('sheet');sh.querySelectorAll('.bgpg,.mobile-page-borders').forEach(e=>e.remove());sh.style.isolation='';sh.querySelectorAll('.pgl').forEach(e=>e.remove());sh.style.height='';
 // Clear only the spacing adjustments made by the previous pagination pass.
 // Use margins rather than padding on headings: some templates draw a left
 // accent border on h2, and padding would stretch that decorative bar across
 // the newly-created page gap.
 sh.querySelectorAll('[data-pg]').forEach(e=>{e.style.marginTop='';e.removeAttribute('data-pg')});
 const B=[];[...sh.children].forEach(c=>{if(c.classList.contains('sec')){const h=c.querySelector('h2'),r=[...c.querySelectorAll('.r')];B.push(r.length?[h,r[0]]:[h]);r.slice(1).forEach(x=>B.push([x]))}else B.push([c])});
 B.forEach(b=>{const f=b[0],l=b[b.length-1],t=f.offsetTop,e=l.offsetTop+l.offsetHeight;if(e-t>PH-2*PM)return;
  const p=Math.floor(t/PH);let d=0;if(e>(p+1)*PH-PM)d=(p+1)*PH+PM-t;else if(p>0&&t<p*PH+PM)d=p*PH+PM-t;
  if(d>0){const target=f.tagName==='H2'&&f.parentElement&&f.parentElement.classList.contains('sec')?f.parentElement:f;target.style.marginTop=(parseFloat(getComputedStyle(target).marginTop)||0)+d+'px';target.setAttribute('data-pg','1')}});
 const n=Math.max(1,Math.ceil(sh.offsetHeight/PH));sh.style.height=n*PH+'px';
 // On mobile, draw a real DOM frame for every A4 page. CSS outline alone is
 // inconsistently captured by html2canvas, which caused borders to disappear
 // from exported PDFs and images. These frames are included in both exports.
 if(document.body.classList.contains('biodata-mobile')&&C.bord!=='none'){
  const frames=document.createElement('div');frames.className='mobile-page-borders';frames.setAttribute('aria-hidden','true');
  const style=C.bord==='double'?'3px double':(C.bord==='thick2'?'2pt solid':(C.bord==='thick1'?'1pt solid':'1px solid'));
  for(let k=0;k<n;k++){const f=document.createElement('div');f.className='mobile-page-border';f.style.cssText=`position:absolute;left:22px;right:22px;top:${k*PH+22}px;height:${PH-44}px;box-sizing:border-box;border:${style} ${C.borderColor||'#6e1423'};pointer-events:none`;frames.appendChild(f)}
  sh.appendChild(frames);
 }
 for(let k=1;k<n;k++){const g=document.createElement('div');g.className='pgl';g.setAttribute('data-html2canvas-ignore','');g.style.top=k*PH+'px';sh.appendChild(g)}}
function layout(){paginate();fit()}
function a4(f,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const W=1654,H=2339,c=document.createElement('canvas');c.width=W;c.height=H;const k=Math.max(W/im.width,H/im.height),w=im.width*k,h=im.height*k,x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,(W-w)/2,(H-h)/2,w,h);cb(c.toDataURL('image/jpeg',.9))};im.src=r.result};r.readAsDataURL(f)}
function shrink(f,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1800/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.95))};im.src=r.result};r.readAsDataURL(f)}
const mph=()=>(C.more&&C.more.length)?`<div class="mph">${C.more.map(s=>`<img src="${s}" alt="">`).join('')}</div>`:'';
function drawMP(){$('mp').innerHTML=(C.more||[]).map((s,i)=>`<span style="position:relative"><img src="${s}" alt="" style="width:54px;height:54px;object-fit:cover;border-radius:6px;border:1px solid var(--line)"><button data-rm="${i}" aria-label="Remove photo ${i+1}" style="position:absolute;top:-8px;right:-8px;min-height:0;width:22px;height:22px;padding:0;border-radius:50%;line-height:1;background:#fff">×</button></span>`).join('')}
$('more').addEventListener('change',e=>{C.more=C.more||[];const fs=[...e.target.files].slice(0,6-C.more.length);let n=fs.length;fs.forEach(f=>shrink(f,d=>{C.more.push(d);if(--n===0){drawMP();render();persist();tk('photo_added',{extra:true})}}));e.target.value=''});
$('mp').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b)return;C.more.splice(+b.dataset.rm,1);drawMP();render();persist()});
/* ---------- Translation: rule-based sound conversion (no translation service) ---------- */
const EXC=['email','mobile','height','dob'],LONG=['intro','hobbies','pOther'],MT={};
const EX={business:'व्यवसाय',service:'सर्विस',homemaker:'गृहिणी',housewife:'गृहिणी',teacher:'शिक्षक',student:'विद्यार्थी',engineer:'इंजीनियर',doctor:'डॉक्टर',software:'सॉफ्टवेयर',manager:'मैनेजर',private:'प्राइवेट',limited:'लिमिटेड',company:'कंपनी',bank:'बैंक',school:'स्कूल',college:'कॉलेज',university:'यूनिवर्सिटी',hindu:'हिंदू',muslim:'मुस्लिम',sikh:'सिख',jain:'जैन',christian:'ईसाई',brahmin:'ब्राह्मण',dr:'डॉ',mr:'श्री',mrs:'श्रीमती',shri:'श्री',smt:'श्रीमती',delhi:'दिल्ली',mumbai:'मुंबई',bhopal:'भोपाल',indore:'इंदौर',pune:'पुणे',jaipur:'जयपुर',lucknow:'लखनऊ',nagpur:'नागपुर',kolkata:'कोलकाता',chennai:'चेन्नई',bangalore:'बैंगलोर',bengaluru:'बेंगलुरु',hyderabad:'हैदराबाद',ahmedabad:'अहमदाबाद',gurgaon:'गुरुग्राम',noida:'नोएडा',faridabad:'फरीदाबाद',haryana:'हरियाणा',punjab:'पंजाब',gujarat:'गुजरात',maharashtra:'महाराष्ट्र',india:'भारत',english:'अंग्रेजी',hindi:'हिंदी',punjabi:'पंजाबी',gujarati:'गुजराती',marathi:'मराठी',bengali:'बंगाली',tamil:'तमिल',telugu:'तेलुगु',kannada:'कन्नड',malayalam:'मलयालम'};
const LN={A:'ए',B:'बी',C:'सी',D:'डी',E:'ई',F:'एफ',G:'जी',H:'एच',I:'आई',J:'जे',K:'के',L:'एल',M:'एम',N:'एन',O:'ओ',P:'पी',Q:'क्यू',R:'आर',S:'एस',T:'टी',U:'यू',V:'वी',W:'डब्ल्यू',X:'एक्स',Y:'वाई',Z:'जेड'};
const CN={ksh:'क्ष',chh:'छ',ch:'च',sh:'श',kh:'ख',gh:'घ',th:'थ',dh:'ध',ph:'फ',bh:'भ',jh:'झ',k:'क',g:'ग',c:'क',j:'ज',t:'त',d:'द',n:'न',p:'प',b:'ब',m:'म',y:'य',r:'र',l:'ल',v:'व',w:'व',s:'स',h:'ह',f:'फ',z:'ज',q:'क',x:'क्स'};
const VW={aa:'आा',ai:'ऐै',au:'औौ',ee:'ईी',ii:'ईी',oo:'ऊू',uu:'ऊू',a:'अ',i:'इि',u:'उु',e:'एे',o:'ओो'};
function wd(w){let o='',i=0,pc=false;
 while(i<w.length){const s=CN[w.substr(i,3)]?3:(CN[w.substr(i,2)]||VW[w.substr(i,2)])?2:1,t=w.substr(i,s),nx=w[i+s];
  if((t==='n'||t==='m')&&nx&&nx!==t&&CN[nx]&&nx!=='h'&&nx!=='y'){o+='ं';pc=false}
  else if(CN[t]){if(pc)o+='्';o+=CN[t];pc=true}
  else if(VW[t]){const a=VW[t];if(pc)o+=(t==='a'&&i+s>=w.length)?'ा':(a[1]||'');else o+=a[0];pc=false}
  else{o+=t;pc=false}
  i+=s}
 return o}
const OFF={pa:0x100,gu:0x180,bn:0x80,ta:0x280,te:0x300,kn:0x380,ml:0x400};
const FOLD={ta:{ख:'क',ग:'क',घ:'क',छ:'च',झ:'ज',ठ:'ट',ड:'ट',ढ:'ट',थ:'त',द:'त',ध:'त',फ:'प',ब:'प',भ:'प'},bn:{व:'ब',ळ:'ल'},pa:{ष:'श'}};
function conv(s,l){if(l==='hi'||l==='mr'||!OFF[l])return s;const f=FOLD[l]||{};let r='';
 for(const ch of s){const c=ch==='ॉ'?'ो':ch==='ऑ'?'ओ':(f[ch]||ch),cp=c.codePointAt(0);r+=(cp>=0x900&&cp<=0x97F)?String.fromCharCode(cp+OFF[l]):c}
 if(l==='ml')r=r.replace(/[ണനരലള](?=$|[^\u0D00-\u0D7F])/g,m=>({'ണ':'ൺ','ന':'ൻ','ര':'ർ','ല':'ൽ','ള':'ൾ'}[m]));
 if(l==='ta')r=r.replace(/([\u0B95-\u0BB9])(?=$|[^\u0B80-\u0BFF])/g,'$1\u0BCD');
 return r}
function tlit(v,l){return conv(String(v).replace(/[A-Za-z]+/g,(m,o,s)=>{
 if(/^[A-Z]{1,3}$/.test(m)&&(m.length>1||s[o+1]==='.'))return[...m].map(c=>LN[c]).join('');
 const k=m.toLowerCase();return EX[k]||wd(k)}),l)}
const autoTr=(k,v)=>LONG.includes(k)?(MT[C.lang+'|'+v]||v):tlit(v,C.lang);
function xl(k,v){if(!C.tr||C.lang==='en'||!v||EXC.includes(k))return v;const o=(C.trx[C.lang]||{})[k];return o!=null?o:autoTr(k,v)}
function drawTR(){const b=$('trp');b.hidden=!(C.tr&&C.lang!=='en');if(b.hidden)return;
 $('trl').innerHTML=S.flatMap(s=>s.f).filter(f=>f[1]!=='sel'&&!EXC.includes(f[0])&&D[f[0]]&&/[A-Za-z]/.test(D[f[0]])).map(f=>`<div class="fld"><label for="x_${f[0]}">${esc(f[2].replace(/ \(.*\)/,''))}: <small>${esc(String(D[f[0]]).slice(0,50))}</small></label><input id="x_${f[0]}" data-x="${f[0]}" lang="${C.lang}" value="${esc(xl(f[0],D[f[0]]))}"></div>`).join('')||'<p style="color:var(--mut)">—</p>'}
let _trs={},_mt;
async function getTr(l){if(_trs[l]!==undefined)return _trs[l];_trs[l]=null;try{const o={sourceLanguage:'en',targetLanguage:l};if(await Translator.availability(o)!=='unavailable')_trs[l]=await Translator.create(o)}catch(e){}return _trs[l]}
function mtQueue(){clearTimeout(_mt);_mt=setTimeout(async()=>{if(!C.tr||C.lang==='en'||!self.Translator)return;const t=await getTr(C.lang);if(!t)return;let ch=0;
 for(const k of LONG){const v=D[k];if(v&&/[A-Za-z]/.test(v)&&!MT[C.lang+'|'+v]){try{MT[C.lang+'|'+v]=await t.translate(v);ch=1}catch(e){}}}if(ch){render();drawTR()}},900)}
$('tr').addEventListener('change',e=>{C.tr=e.target.checked;render();drawTR();persist();tk('translate_toggle',{on:C.tr,lang:C.lang})});
$('trl').addEventListener('input',e=>{const k=e.target.dataset.x;if(!k)return;const o=C.trx[C.lang]=C.trx[C.lang]||{},v=e.target.value;if(v===''||v===autoTr(k,D[k]))delete o[k];else o[k]=v;render();persist()});
function fit(){const w=$('wrap'),sh=$('sheet'),s=(w.clientWidth/794)||1;sh.style.transform=`scale(${s})`;w.style.height=sh.offsetHeight*s+'px'}
addEventListener('resize',fit);
/* ---------- Events ---------- */
let tm;function persist(){clearTimeout(tm);tm=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify({D,C}))}catch(e){}},400)}
function validate(k,v){const e=$('e_'+k);if(!e)return;
 if(k==='mobile')e.textContent=v&&!/^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g,''))?U('ui.errMobile','Enter a valid 10-digit Indian mobile number'):'';
 if(k==='email')e.textContent=v&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)?U('ui.errEmail','Enter a valid email address'):''}
$('form').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;D[k]=e.target.value;validate(k,e.target.value);render();persist();progress();drawTR()});
$('form').addEventListener('change',e=>{const s=e.target.dataset.sec;if(!s)return;C.off[s]=!e.target.checked;render();persist();tk('section_toggle',{section:s,shown:!C.off[s]})});
[['pal','pal'],['shape','shape'],['bord','bord']].forEach(([i,k])=>$(i).addEventListener('change',e=>{C[k]=e.target.value;if(k==='pal'){if(C.pal!=='custom'){const p=PAL[C.pal]&&PAL[C.pal][1];if(p){C.customColors=C.customColors||{};C.borderColor=p.ac;}}}syncColourControls();$('borderColor').value=C.borderColor||'#6e1423';render();persist();tk('customise',{control:k,value:C[k]})}));
$('background').addEventListener('change',e=>{C.background=e.target.value;syncColourControls();render();persist();tk('customise',{control:'background',value:C.background})});
 $('borderColor').addEventListener('input',e=>{C.borderColor=e.target.value;render();persist();tk('customise',{control:'border_colour',value:C.borderColor})});
 function updateCustomColor(key,value){C.customColors=C.customColors||{};C.customColors[key]=value;render();persist();tk('customise',{control:'custom_colour',key,value})}
 $('backgroundColor').addEventListener('input',e=>updateCustomColor('bg',e.target.value));
 $('customInk').addEventListener('input',e=>updateCustomColor('ink',e.target.value));
 $('customAccent').addEventListener('input',e=>updateCustomColor('ac',e.target.value));
 $('customMuted').addEventListener('input',e=>updateCustomColor('mut',e.target.value));
 $('customBackgroundImage').addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(!f)return;a4(f,data=>{C.customBackgroundImage=data;C.background='own-artwork';$('background').value=C.background;syncColourControls();render();persist();tk('customise',{control:'custom_background_artwork'})});e.target.value=''});
 $('clearCustomBackground').addEventListener('click',()=>{C.customBackgroundImage='';$('customBackgroundImage').value='';if(C.background==='own-artwork')C.background='plain';$('background').value=C.background;syncColourControls();render();persist()});

$('headingLang').addEventListener('change',e=>{C.headingLang=e.target.value;drawHeadingOptions();render();persist()});
$('headingChoice').addEventListener('change',e=>{C.heading=e.target.value;render();persist()});
$('lang').addEventListener('change',async e=>{C.lang=e.target.value;await loadLoc(C.lang);await loadLoc(C.ui);if(C.headingLang==='bio'){drawHeadingOptions();}render();persist();tk('biodata_language',{lang:C.lang});drawTR()});
$('ui').addEventListener('change',async e=>{C.ui=e.target.value;await loadLoc(C.ui);applyUI();persist();tk('ui_language',{lang:C.ui})});
$('bi').addEventListener('change',e=>{C.bi=e.target.checked;render();persist();tk('bilingual',{on:C.bi})});
$('photo').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const m=1800,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);C.photo=c.toDataURL('image/jpeg',.95);render();persist();tk('photo_added')};im.src=r.result};r.readAsDataURL(f)});
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.body.dataset.v=b.dataset.t;document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));setTimeout(fit,0)});
$('reset').onclick=()=>{if(confirm(U('ui.confirmNew','Clear everything and start a new biodata?'))){tk('new_biodata');D={};C.photo='';C.more=[];C.off={horo:true,pref:true};sync();render();persist()}};
$('save').onclick=()=>{tk('save_local');try{localStorage.setItem(KEY,JSON.stringify({D,C}));note(U('ui.nSaved','Saved on this device.'))}catch(e){note(U('ui.nFail','Something went wrong. Please try again.'))}};
/* ---------- Export ---------- */
function note(m){$('note').textContent=m}
function dl(b,n){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
const fname=()=>((D.name||'biodata').trim().replace(/\s+/g,'-')+'-biodata');
let BGWARN=false;
const blobData=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(b)});
function loadBgScript(bg,base){return new Promise((res,rej)=>{if(window.BGDATA&&BGDATA[bg.id])return res(BGDATA[bg.id]);const sc=document.createElement('script');sc.src=new URL('background.js',base).href;
 sc.onload=()=>window.BGDATA&&BGDATA[bg.id]?res(BGDATA[bg.id]):rej(new Error('background.js has no data for '+bg.id));sc.onerror=()=>rej(new Error('background.js not found for '+bg.id));document.head.appendChild(sc)})}
async function bgDataUrl(bg){
 const base=bg._assetBase||new URL('backgrounds/'+(bg.folder||bg.id)+'/',APP_SCRIPT_URL),asset=new URL(bg.path,base),emb=window.BUNDLE&&BUNDLE.artwork&&BUNDLE.artwork[bg.id];
 if(location.protocol==='file:'&&emb)return emb;
 if(location.protocol!=='file:'){
  try{const r=await fetch(asset.href,{credentials:'same-origin',cache:'force-cache'});if(!r.ok)throw new Error('HTTP '+r.status);return await blobData(await r.blob())}catch(e){console.warn('fetch of artwork failed',e)}
  try{return await new Promise((res,rej)=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{try{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);res(c.toDataURL('image/png'))}catch(x){rej(x)}};im.onerror=()=>rej(new Error('image load failed'));im.src=asset.href})}catch(e){console.warn('canvas read of artwork failed',e)}
 }
 return emb||loadBgScript(bg,base)
}
function flowLayout(sh){sh.querySelectorAll('.pgl,.bgpg,.mobile-page-borders').forEach(e=>e.remove());sh.querySelectorAll('[data-pg]').forEach(e=>{e.style.marginTop='';e.removeAttribute('data-pg')});sh.style.isolation='';sh.style.height='';paginate()}
function placeArtwork(sh,data){
 sh.style.backgroundImage='none';sh.style.isolation='isolate';
 const n=Math.max(1,Math.ceil(sh.offsetHeight/PH));
 for(let k=n-1;k>=0;k--){const im=new Image();im.className='bgpg';im.alt='';im.src=data;im.style.cssText='position:absolute;left:0;top:'+k*PH+'px;width:794px;height:'+PH+'px;z-index:-1;pointer-events:none';sh.insertBefore(im,sh.firstChild)}
}
async function embedSelectedBackground(sh){
 if(C.background==='own-artwork'){if(C.customBackgroundImage)placeArtwork(sh,C.customBackgroundImage);else sh.style.backgroundImage='none';return}
 if(C.background==='custom-color'){sh.style.backgroundImage='none';return}
 const bg=BACKGROUNDS.find(x=>x.id===C.background);
 if(!bg||!bg.path){sh.style.backgroundImage='none';return}
 try{const data=await bgDataUrl(bg);if(bg.fit==='cover')sh.style.backgroundImage='url("'+data+'")';else placeArtwork(sh,data)}
 catch(e){console.warn('Background artwork not embedded:',e);sh.style.backgroundImage='none';BGWARN=true}
}
/* Export helpers. On phones the live preview sits inside a clipped, fixed-height box and a 4x canvas can
   exceed the browser's memory. body.exporting lifts the clipping (see mobile.css) and phones render at a
   lower scale, falling back to smaller scales if a render fails. Desktop output is unchanged. */
const IS_MOBILE=()=>window.matchMedia('(max-width: 860px)').matches;
const exportMode=on=>document.body.classList.toggle('exporting',!!on);
const opaque=c=>(!c||c==='transparent'||/rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)/.test(c))?'#ffffff':c;
const tick=()=>new Promise(r=>setTimeout(r,30));
async function snap(sc){if($('sheet').classList.contains('ghost'))throw new Error('empty');await window.libsReady;if(!window.html2canvas)throw new Error('html2canvas not loaded');
 const sh=$('sheet'),oldBg=sh.style.backgroundImage;sh.style.transform='none';$('wrap').style.height='auto';exportMode(true);
 try{await document.fonts.ready;flowLayout(sh);
  await embedSelectedBackground(sh);
  const H=sh.offsetHeight,mob=IS_MOBILE();
  let s=Math.min(sc||(mob?2:4),14000/H);if(mob)s=Math.min(s,Math.sqrt(12e6/(794*H)));
  const bg=opaque(getComputedStyle(sh).backgroundColor);let cv,lastErr;
  for(const k of(mob?[1,.7]:[1])){
   try{cv=await html2canvas(sh,{scale:s*k,useCORS:true,allowTaint:false,backgroundColor:bg,logging:false,imageTimeout:20000});break}
   catch(e){lastErr=e;console.warn('Image render failed at scale '+(s*k),e)}
  }
  if(!cv)throw lastErr||new Error('Image could not be built');
  cv.pages=Math.max(1,Math.round(H/PH));return cv
 }finally{sh.style.backgroundImage=oldBg;exportMode(false);layout()}}
async function makePDF(){
 if($('sheet').classList.contains('ghost'))throw new Error('empty');
 await window.libsReady;if(!window.html2canvas)throw new Error('html2canvas not loaded');
 const sh=$('sheet'),oldBg=sh.style.backgroundImage,oldTransform=sh.style.transform;
 sh.style.transform='none';$('wrap').style.height='auto';exportMode(true);
 try{
  await document.fonts.ready;paginate();
  await embedSelectedBackground(sh);
  const pages=Math.max(1,Math.ceil(sh.offsetHeight/PH)),{jsPDF}=window.jspdf,mob=IS_MOBILE(),bg=opaque(getComputedStyle(sh).backgroundColor);
  // Desktop: 4x the 794px layout width (~384 DPI on A4), PNG, one page at a time.
  // Phones: 2.5x (~240 DPI) as JPEG, dropping to 2x / 1.5x if the device runs out of memory.
  let lastErr;
  for(const sc of(mob?[2.5,2,1.5]:[4])){
   try{
    const pdf=new jsPDF('p','mm','a4');
    for(let i=0;i<pages;i++){
     const page=await html2canvas(sh,{x:0,y:i*PH,width:794,height:PH,scale:sc,
      useCORS:true,allowTaint:false,backgroundColor:bg,
      logging:false,imageTimeout:20000,removeContainer:true});
     if(i)pdf.addPage();
     pdf.addImage(mob?page.toDataURL('image/jpeg',.92):page.toDataURL('image/png'),mob?'JPEG':'PNG',0,0,210,297);
     page.width=1;page.height=1;
     if(mob)await tick();
    }
    return pdf;
   }catch(e){lastErr=e;console.warn('PDF render failed at scale '+sc,e)}
  }
  throw lastErr||new Error('PDF could not be built');
 }finally{sh.style.backgroundImage=oldBg;sh.style.transform=oldTransform;exportMode(false);layout()}
}
async function busy(fn,m){note(m);try{await fn();if(BGWARN){BGWARN=false;setTimeout(()=>{$('note').textContent+=' Background artwork could not be included: re-run tools/build-bundle.py once (it embeds the artwork in bundle.js), or open the site over http(s).'},500)}}catch(e){console.error(e);tk('export_error');note(e&&e.message==='empty'?U('ui.nEmpty','Please fill in some details first.'):U('ui.nFail','Something went wrong. Please try again.')+' ('+String(e&&e.message||e).slice(0,80)+')')}}
$('pdf').onclick=()=>busy(async()=>{const p=await makePDF();p.save(fname()+'.pdf');tk('export_pdf',{template:C.tpl,lang:C.lang,pages:p.getNumberOfPages()});note(U('ui.nDone','Done.'))},U('ui.nPrep','Preparing your file…'));
$('png').onclick=()=>busy(async()=>{const c=await snap();c.toBlob(b=>{dl(b,fname()+'.png');tk('export_png',{template:C.tpl,lang:C.lang});note(U('ui.nDone','Done.'))})},U('ui.nPrep','Preparing your file…'));
/* Funnel: count every tap on Download PDF / Download image (the export_pdf / export_png events below fire only when the file was actually built). */
['pdf','png'].forEach(id=>{const h=$(id).onclick;$(id).onclick=function(e){tk('export_click',{format:id==='png'?'image':'pdf'});return h.call(this,e)}});
$('wa').onclick=()=>busy(async()=>{
 const c=await snap(),b=await new Promise(r=>c.toBlob(r)),f=new File([b],fname()+'.png',{type:'image/png'}),txt=T('title','Marriage Biodata')+': '+(D.name||'');
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:txt});note(U('ui.nShare','Share sheet opened. Choose WhatsApp to send.'));tk('share_whatsapp',{method:'native',template:C.tpl});return}catch(e){if(e.name==='AbortError'){note('');return}}}
 dl(b,f.name);tk('share_whatsapp',{method:'download_fallback',template:C.tpl});
 note(U('ui.nFallback','Downloaded. Your browser can’t send files to WhatsApp directly: open WhatsApp and attach the downloaded image.'));
 const a=document.createElement('a');a.href='https://wa.me/?text='+encodeURIComponent(txt);a.target='_blank';a.rel='noopener';a.onclick=()=>tk('share_whatsapp',{method:'wa_me'});a.textContent=' '+U('ui.nOpenWa','Open WhatsApp with a message');$('note').appendChild(a)},U('ui.nPrep','Preparing your file…'));
/* ---------- Resilient template engine
   1) bundle.js provides guaranteed built-in templates.
   2) catalog.json can add/override templates without rebuilding bundle.js.
   3) If catalog/config fetch fails, bundled defaults remain available. ---------- */
const ordered=t=>{const o=(t.sectionOrder||[]).slice();if(!o.length)return S;if(!o.includes('within')){const i=o.indexOf('family');o.splice(i>=0?i+1:o.length,0,'within')}return o.map(id=>S.find(s=>s.id===id)).filter(Boolean).concat(S.filter(s=>!o.includes(s.id)))};
function ensureCSS(t){
 if(document.getElementById('css-'+t.id))return;
 [[t.fontUrl,'f'],[t.css&&((t._dir||'')+t.css),'c']].forEach(([h,k])=>{
  if(!h)return;
  const l=document.createElement('link');l.rel='stylesheet';l.id=(k==='c'?'css-':'font-')+t.id;l.href=h;
  l.onerror=()=>{if(k==='c')console.warn('Template stylesheet could not be loaded:',h)};
  document.head.appendChild(l)
 })
}
function drawBackgrounds(){
 const el=$('background');if(!el)return;
 const plain=BACKGROUNDS.find(b=>b.id==='plain')||{id:'plain',name:'Plain background'};
 const templates=BACKGROUNDS.filter(b=>b.id!=='plain');
 el.innerHTML=`<option value="plain">${esc(plain.name||'Plain background')}</option>`+
  (templates.length?`<optgroup label="Templates">${templates.map(b=>`<option value="${esc(b.id)}">${esc(b.name||b.id)}</option>`).join('')}</optgroup>`:'')+
  '<option value="own-artwork">Select your own</option><option value="custom-color">Custom colour</option>';
 if(!['plain','own-artwork','custom-color'].includes(C.background)&&!templates.some(b=>b.id===C.background))C.background='plain';
 el.value=C.background;
}
async function readBackgroundCatalog(){
 const plain={id:'plain',name:'Plain background',path:''};
 const floralFallback={id:'floral-rose',name:'Floral Rose',folder:'floral-rose',path:'background.png',preview:'preview.png',active:true,fit:'page',_assetBase:new URL('backgrounds/floral-rose/',APP_SCRIPT_URL).href};
 let raw=null,why='';
 try{
  const catalogUrl=new URL('backgrounds/catalog.json',APP_SCRIPT_URL);
  const response=await fetch(catalogUrl.href,{cache:'no-cache'});
  if(!response.ok)throw new Error('HTTP '+response.status+' loading '+catalogUrl.href);
  const data=await response.json();
  if(!data||!Array.isArray(data.backgrounds))throw new Error('backgrounds/catalog.json has no "backgrounds" list (is the templates catalogue in the wrong folder?)');
  raw=data.backgrounds
 }catch(error){why=error.message;console.warn('Background catalogue not fetched:',error)}
 // bundle.js (built by tools/build-bundle.py) is the fallback when fetch is unavailable, e.g. file://
 if(!raw&&window.BUNDLE&&Array.isArray(BUNDLE.backgrounds))raw=BUNDLE.backgrounds;
 const list=[plain];
 (raw||[]).forEach(b=>{
  if(!b||b.active===false||!b.id||!(b.path||b.folder))return;
  const folder=b.folder||b.path||b.id;
  list.push(Object.assign({},b,{folder,path:b.image||'background.png',_assetBase:new URL('backgrounds/'+folder+'/',APP_SCRIPT_URL).href}))
 });
 if(!raw){list.push(floralFallback);note('Could not read backgrounds/catalog.json ('+why+'). Run tools/build-bundle.py, or check the backgrounds folder. Only Floral Rose is shown.')}
 BACKGROUNDS=list;
 if(!['custom-color','own-artwork'].includes(C.background)&&!BACKGROUNDS.some(b=>b.id===C.background))C.background='plain';
 drawBackgrounds();
}
function gallery(){
 $('gal').innerHTML=TPL.map(t=>`<button class="tc" data-id="${esc(t.id)}" aria-pressed="${t.id===C.tpl}">
 <img src="${esc((t._dir||'')+(t.preview||''))}" alt="" onerror="this.style.display='none'">
 <span>${esc(t.label||t.name||t.id)}</span></button>`).join('')
}
$('gal').addEventListener('click',e=>{
 const b=e.target.closest('.tc');if(!b)return;
 C.tpl=b.dataset.id;gallery();render();persist();tk('template_change',{template:C.tpl})
});
function validTemplate(t){
 return !!(t&&typeof t.id==='string'&&t.id.trim()&&t.colors&&t.fonts&&t.layout);
}
async function readCatalogTemplates(){
 const response=await fetch('templates/catalog.json',{cache:'no-cache'});
 if(!response.ok)throw new Error('catalog HTTP '+response.status);
 const catalog=await response.json();
 if(!catalog||!Array.isArray(catalog.templates))throw new Error('no "templates" list; is the backgrounds catalogue in this folder by mistake?');
 const loaded=[];
 for(const entry of catalog.templates){
  if(!entry||entry.active===false||!entry.id||!entry.path)continue;
  try{
   const response=await fetch('templates/'+entry.path+'/config.json',{cache:'no-cache'});
   if(!response.ok)throw new Error('config HTTP '+response.status);
   const config=await response.json();
   if(config.active===false)continue;
   config._dir='templates/'+entry.path+'/';
   if(!validTemplate(config))throw new Error('Template config is missing required fields');
   // The catalogue ID is authoritative; this also prevents accidental ID drift.
   if(config.id!==entry.id)console.warn('Template ID differs from catalog entry:',entry.id,config.id);
   config.id=entry.id;
   config.label=entry.label||config.name||config.id;
   loaded.push(config)
  }catch(error){
   console.warn('Skipping unavailable template:',entry.id,error)
  }
 }
 return loaded
}
async function boot(){
 const bundled=(window.BUNDLE&&Array.isArray(window.BUNDLE.templates)?window.BUNDLE.templates:[])
  .filter(validTemplate)
  .filter(t=>!['floral-rose-real','floral-rose'].includes(t.id))
  .map(t=>Object.assign({},t));
 // Always begin with bundled templates. They remain usable if catalog.json or
 // any individual template folder is unavailable.
 const byId=new Map(bundled.map(t=>[t.id,t]));
 TPL=Array.from(byId.values());
 try{
  const catalogTemplates=await readCatalogTemplates();
  // A valid catalog version replaces a bundled version with the same ID.
  // New catalog entries are appended. A failed entry never removes a default.
  catalogTemplates.filter(t=>!['floral-rose-real','floral-rose'].includes(t.id)).forEach(t=>byId.set(t.id,t));
  TPL=Array.from(byId.values());
 }catch(error){
  console.warn('Template catalogue unavailable; using bundled defaults.',error);
  if(location.protocol!=='file:')note('Could not read templates/catalog.json ('+error.message+'). Showing built-in templates only.');
 }
 if(!TPL.length){
  note('No templates are available. Please check bundle.js or restore the built-in template package.');
  return
 }
 const q=new URLSearchParams(location.search).get('tpl');if(q&&TPL.find(t=>t.id===q))C.tpl=q;
 if(!TPL.find(t=>t.id===C.tpl))C.tpl=TPL[0].id;
 if(C.lang==='bi'){C.lang='hi';C.bi=true}
 await readBackgroundCatalog();
 await loadLoc(C.lang);
 sync();applyUI();render();tk('studio_open',{template:C.tpl,lang:C.lang});document.fonts&&document.fonts.ready.then(layout)}
boot();
