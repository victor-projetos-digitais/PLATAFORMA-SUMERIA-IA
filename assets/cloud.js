'use strict';
(()=>{
const cfg=window.SUMERIA_CONFIG, dialog=document.querySelector('#accountDialog'), status=document.querySelector('#accountStatus'), form=document.querySelector('#accountForm'), logout=document.querySelector('#logout');
const client=cfg.url&&cfg.publicKey&&window.supabase?window.supabase.createClient(cfg.url,cfg.publicKey):null;
let user=null, ready=false, queue=Promise.resolve();
const say=t=>status.textContent=t;
function display(){form.hidden=!!user||!client;logout.hidden=!user;say(!client?'Modo visitante. O administrador ainda precisa configurar o Supabase.':user?'Conta conectada. Progresso sincronizado quando disponível.':'Entre ou crie uma conta.');}
document.querySelector('#account').onclick=()=>{display();dialog.showModal()};document.querySelector('#accountClose').onclick=()=>dialog.close();
if(!client)return;
async function load(u){ready=false;user=u;display();if(!u)return;const {data,error}=await client.from('learning_state').select('completed,score').eq('user_id',u.id).maybeSingle();if(user?.id!==u.id)return;if(error){say('Não foi possível carregar o progresso: '+error.message);return;}done=data?.completed??false;score=data?.score??null;try{localStorage.removeItem('sumeria-v2-notes');localStorage.setItem('sumeria-v2-done',JSON.stringify(done));localStorage.setItem('sumeria-v2-score',JSON.stringify(score));}catch{}ready=true;render();}
client.auth.onAuthStateChange((event,session)=>{if(event==='TOKEN_REFRESHED')return;setTimeout(()=>load(session?.user??null),0)});
form.onsubmit=async e=>{e.preventDefault();const f=new FormData(form), credentials={email:f.get('email'),password:f.get('password')};try{const result=e.submitter?.value==='signup'?await client.auth.signUp({...credentials,options:{emailRedirectTo:location.href.split('#')[0]}}):await client.auth.signInWithPassword(credentials);say(result.error?result.error.message:result.data.session?'Conectado.':'Confira seu e-mail para confirmar a conta.');form.reset()}catch{say('Falha de conexão. Tente novamente.')}};
logout.onclick=async()=>{ready=false;await queue;const {error}=await client.auth.signOut();if(error){ready=true;say(error.message);return;}user=null;done=false;score=null;try{['sumeria-v2-done','sumeria-v2-score','sumeria-v2-notes','sumeria-aula01'].forEach(k=>localStorage.removeItem(k))}catch{}render();display()};
window.addEventListener('learning-change',e=>{if(!ready||!user||!['sumeria-v2-done','sumeria-v2-score'].includes(e.detail))return;const row={user_id:user.id,completed:done,score,updated_at:new Date().toISOString()};queue=queue.then(async()=>{if(user?.id!==row.user_id)return;const {error}=await client.from('learning_state').upsert(row);if(error)say('Falha ao sincronizar: '+error.message)}).catch(()=>say('Falha de conexão ao sincronizar.'))});
})();
