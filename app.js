const $ = id => document.getElementById(id);
const log = msg => { const p=document.createElement('p'); p.textContent=msg; $('logList').prepend(p); while($('logList').children.length>5)$('logList').lastChild.remove(); };
function updateClock(){const d=new Date();$('clock').textContent=d.toLocaleTimeString([], {hour12:false});$('dateLabel').textContent=d.toLocaleDateString([], {month:'short',day:'2-digit',year:'numeric'});}
updateClock();setInterval(updateClock,1000);
if('getBattery' in navigator){navigator.getBattery().then(b=>{$('batteryLabel').textContent=Math.round(b.level*100)+'%';b.addEventListener('levelchange',()=> $('batteryLabel').textContent=Math.round(b.level*100)+'%');}).catch(()=> $('batteryLabel').textContent='UNAVAILABLE');}else $('batteryLabel').textContent='UNAVAILABLE';
if('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

const endpointKey='jarvis_ai_endpoint';
function getEndpoint(){try{return localStorage.getItem(endpointKey)||''}catch(e){return ''}}
function updateConnection(){const connected=!!getEndpoint();$('aiStatus').textContent=connected?'ENDPOINT SET':'NOT CONNECTED';$('aiStatus').className=connected?'cyan':'amber';$('aiMeter').style.width=connected?'85%':'12%';$('chatConnection').textContent=connected?'Secure backend URL configured.':'Connect a secure AI backend to enable intelligent replies.';$('linkState').textContent=connected?'READY':'IDLE';}
updateConnection();

function openChat(){ $('chatPanel').classList.add('open');$('chatPanel').setAttribute('aria-hidden','false');setTimeout(()=>$('chatInput').focus(),80);}
function closeChat(){ $('chatPanel').classList.remove('open');$('chatPanel').setAttribute('aria-hidden','true');}
$('chatOpen').onclick=openChat;$('dockChat').onclick=openChat;$('chatClose').onclick=closeChat;
$('settingsBtn').onclick=$('dockSettings').onclick=()=>{$('apiEndpoint').value=getEndpoint();$('settingsModal').classList.add('open');};
$('settingsClose').onclick=()=> $('settingsModal').classList.remove('open');
$('saveEndpoint').onclick=()=>{const v=$('apiEndpoint').value.trim();try{localStorage.setItem(endpointKey,v)}catch(e){}updateConnection();$('settingsModal').classList.remove('open');log(v?'AI endpoint saved locally.':'AI endpoint cleared.');};
$('clearEndpoint').onclick=()=>{$('apiEndpoint').value='';};
function addMessage(who,text){const div=document.createElement('div');div.className='message '+(who==='YOU'?'user':'jarvis');const b=document.createElement('b');b.textContent=who;const p=document.createElement('p');p.textContent=text;div.append(b,p);$('messages').append(div);$('messages').scrollTop=$('messages').scrollHeight;return p;}
async function ask(message){message=message.trim();if(!message)return;addMessage('YOU',message);$('activityText').textContent='Processing a new request.';$('systemStatus').textContent='PROCESSING';$('linkState').textContent='ACTIVE';$('chatSend').disabled=true;
 const endpoint=getEndpoint();
 if(!endpoint){addMessage('JARVIS','The interface is ready, sir, but my AI brain is not connected yet. A trusted adult can help set up the secure backend using the instructions in the project’s worker folder.');log('AI request waiting: backend not configured.');$('chatSend').disabled=false;$('systemStatus').textContent='SYSTEM STANDBY';$('linkState').textContent='IDLE';return;}
 const replyNode=addMessage('JARVIS','Connecting to secure AI service…');
 try{const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message})});if(!res.ok)throw new Error('Service returned '+res.status);const data=await res.json();const reply=typeof data.reply==='string'?data.reply:'I received a response, but it was not in the expected format.';replyNode.textContent=reply;log('AI response received.');if(window.speechSynthesis && window.jarvisSpeak)window.jarvisSpeak(reply);}
 catch(err){replyNode.textContent='I could not reach the AI service. Check the backend URL and deployment, then try again.';log('AI connection failed.');}
 finally{$('chatSend').disabled=false;$('systemStatus').textContent='SYSTEM STANDBY';$('linkState').textContent='IDLE';$('activityText').textContent='Last request processed.';}
}
$('chatSend').onclick=()=>{const v=$('chatInput').value;$('chatInput').value='';ask(v);};
$('chatInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('chatSend').click();}});
$('sendQuick').onclick=()=>{const v=$('quickInput').value;$('quickInput').value='';openChat();ask(v);};
$('quickInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('sendQuick').click();});
document.querySelectorAll('[data-prompt]').forEach(b=>b.onclick=()=>{openChat();ask(b.dataset.prompt);});
function voice(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){addMessage('JARVIS','Voice recognition is not supported in this browser. You can still type commands.');openChat();return;}const rec=new SR();rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=1;$('voiceState').textContent='LISTENING';$('systemStatus').textContent='LISTENING';log('Voice input activated.');rec.onresult=e=>{const t=e.results[0][0].transcript;openChat();ask(t);};rec.onerror=()=>{addMessage('JARVIS','I could not hear that clearly. Please try again or type your command.');openChat();};rec.onend=()=>{$('voiceState').textContent='READY';$('systemStatus').textContent='SYSTEM STANDBY';};rec.start();}
$('voiceBtn').onclick=voice;$('dockVoice').onclick=voice;
window.jarvisSpeak=text=>{if(!window.speechSynthesis)return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=1;window.speechSynthesis.speak(u);};
$('dockLog').onclick=()=>{document.querySelector('.side.left .compact').scrollIntoView({behavior:'smooth',block:'center'});log('System log viewed.');};
$('systemStatus').textContent='SYSTEM ONLINE';log('JARVIS interface online.');