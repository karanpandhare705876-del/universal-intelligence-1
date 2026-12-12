const $=s=>document.querySelector(s);
const views={chat:$("#chatView"),overview:$("#overviewView"),engines:$("#enginesView"),tools:$("#toolsView"),cosmic:$("#cosmicView")};
const titles={chat:"AI Assistant",overview:"Overview",engines:"Intelligence engines",tools:"Tools & modules",cosmic:"Cosmic Angel Queen"};
const engines=[["Reasoning engine","Planning, analysis, problem solving and verification."],["Knowledge engine","Structured knowledge domains and retrieval."],["Memory engine","User-controlled session and long-term memory."],["Multimodal engine","Text, image, audio, video and document adapters."],["Orchestration engine","Task routing, agents and workflow coordination."],["Safety engine","Permissions, privacy, guardrails and audit trails."]];
const tools=[["OMNINET","Web research, search and connected information sources."],["CONNECTX","Connectors and external service integrations."],["MASTER IDE","Browser-based coding workspace and Node.js runtime."],["Agent workspace","Task-specific agents with checkpoints and approval."],["Cosmic Angel Queen","Optional visual avatar and presence interface."],["Mobile & desktop control","Authorized device and computer workflows."]];
function cards(target,items){$(target).innerHTML=items.map(([name,desc])=>`<article class="module"><b>${name}</b><p>${desc}</p><p><small>PLANNED · ROADMAP</small></p></article>`).join("");}
cards("#engineGrid",engines);cards("#toolGrid",tools);
function showView(name){Object.entries(views).forEach(([key,node])=>node.classList.toggle("active",key===name));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$("#pageTitle").textContent=titles[name];$("#sidebar").classList.remove("open");}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
function addMessage(role,text){const row=document.createElement("div");row.className=`message ${role}`;const avatar=document.createElement("div");avatar.className="avatar";avatar.textContent=role==="user"?"Y":"✦";const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;row.append(avatar,bubble);$("#messages").append(row);$("#messages").scrollTop=$("#messages").scrollHeight;}
let history=[];
async function sendMessage(text){const message=text.trim();if(!message)return;$("#welcome").hidden=true;addMessage("user",message);history.push({role:"user",content:message});$("#sendBtn").disabled=true;try{const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message,history:history.slice(-12)})});const data=await res.json();if(!res.ok)throw new Error(data.error||"Request failed");addMessage("assistant",data.reply);history.push({role:"assistant",content:data.reply});}catch(e){addMessage("assistant",`Connection error: ${e.message}. Check that the AETHER server is running.`);}finally{$("#sendBtn").disabled=false;$("#messageInput").focus();}}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();sendMessage($("#messageInput").value);$("#messageInput").value="";});
$("#messageInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#chatForm").requestSubmit();}});
document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>sendMessage(b.dataset.prompt)));
$("#newChat").addEventListener("click",()=>{history=[];$("#messages").replaceChildren();$("#welcome").hidden=false;$("#messageInput").value="";showView("chat");});
async function health(){try{const r=await fetch("/api/health");const d=await r.json();$("#systemStatus").textContent=d.status==="ok"?"Core online":"Core unavailable";$("#providerStatus").textContent=d.modelConfigured?"Connected":"Demo mode";$("#overviewStatus").textContent=d.status==="ok"?"Online":"Offline";}catch{$("#systemStatus").textContent="Core unavailable";$("#overviewStatus").textContent="Offline";}}
health();
let installPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#installBtn").hidden=false;});
$("#installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#installBtn").hidden=true;});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));

const cosmicLines={
 calm:"“Be still. See clearly. Let wisdom guide your next step.”",
 creative:"“Every bright idea begins with a little wonder. What shall we create?”",
 guardian:"“Courage is calm strength. Protect what matters and choose with care.”"
};
const cosmicGreetings={
 calm:"“Welcome, friend. Take a breath, notice what is here, and let the next step become clear.”",
 creative:"“Welcome, creator. Bring me your wildest idea; we can shape it into something meaningful.”",
 guardian:"“Welcome. I stand for thoughtful choices, clear boundaries and the safety of what you build.”"
};
let cosmicMode="calm";
function setCosmicMode(mode){
 cosmicMode=mode;
 document.querySelectorAll("[data-mode]").forEach(item=>{
  const selected=item.dataset.mode===mode;
  item.classList.toggle("selected",selected);
  item.setAttribute("aria-pressed",String(selected));
 });
 $("#cosmicStage").dataset.mode=mode;
 $("#cosmicMessage").textContent=cosmicLines[mode];
 $("#cosmicGreet").dataset.greeted="false";
 $("#cosmicGreet").innerHTML='Meet the Queen <span>✧</span>';
}
document.querySelectorAll("[data-mode]").forEach(button=>button.addEventListener("click",()=>setCosmicMode(button.dataset.mode)));
$("#cosmicGreet").addEventListener("click",()=>{
 $("#cosmicMessage").textContent=cosmicGreetings[cosmicMode];
 $("#cosmicGreet").dataset.greeted="true";
 $("#cosmicGreet").innerHTML='A warm welcome <span>✧</span>';
});
setCosmicMode("calm");
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>showView(button.dataset.go)));
["engine","tool"].forEach(kind=>{
 const input=$("#"+kind+"Search"),grid=$("#"+kind+"Grid"),count=$("#"+kind+"Count");
 if(!input||!grid)return;
 input.addEventListener("input",()=>{
  const query=input.value.trim().toLowerCase();
  [...grid.children].forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(query));
  if(count)count.textContent=[...grid.children].filter(card=>!card.hidden).length+" shown";
 });
});
