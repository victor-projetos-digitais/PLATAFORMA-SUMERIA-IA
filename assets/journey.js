'use strict';
(()=>{
const original=render;
const stop=()=>window.speechSynthesis?.cancel();
function enhance(){
 const p=location.hash.slice(1)||'inicio';
 if(p==='painel'){
 const xp=(done?100:0)+(score??0)*20;
 const section=document.createElement('section');section.className='card section journey';
 section.innerHTML=`<span class="tag">MINHA JORNADA</span><h2>${xp>=150?'Explorador digital':'Aprendiz digital'}</h2><div class="grid"><div><small>PONTOS XP</small><div class="stat">${xp}</div></div><div><small>CONQUISTAS</small><div class="stat">${Number(done)+Number(score===3)}/2</div></div></div><progress max="160" value="${xp}"></progress><p>${done?'✓ Primeiro passo':'○ Conclua a primeira aula'} · ${score===3?'✓ Domínio inicial':'○ Acerte todas as questões'}</p><small>XP calculado pelo progresso atual, sem pontos repetidos por tentativas.</small>`;
 main.prepend(section);
 }
 if(p==='aula'){
 const box=document.createElement('section');box.className='card section';box.innerHTML='<h2>Revisão acessível</h2><p id="reviewText">A escrita permitiu registrar informações e transmitir conhecimento. Na Mesopotâmia, escribas registravam informações em tabuletas de argila. Hoje, utilizar inteligência artificial exige formular perguntas, interpretar respostas e verificar informações. A IA pode cometer erros.</p><button id="listen">Ouvir resumo</button> <button id="stopSpeech">Parar leitura</button><p id="speechStatus" role="status"></p>';main.insertBefore(box,main.querySelector('iframe'));
 $('#listen').onclick=()=>{if(!window.speechSynthesis){$('#speechStatus').textContent='Leitura não disponível neste navegador.';return;}stop();const u=new SpeechSynthesisUtterance($('#reviewText').textContent);u.lang='pt-BR';u.onerror=()=>$('#speechStatus').textContent='Não foi possível iniciar a leitura.';speechSynthesis.speak(u);};$('#stopSpeech').onclick=stop;
 }
}
render=function(){stop();original();enhance()};
const b=document.createElement('button');b.textContent='A+';b.setAttribute('aria-label','Alternar tamanho do texto');b.setAttribute('aria-pressed',String(read('sumeria-large',false)));document.body.classList.toggle('large-text',read('sumeria-large',false));b.onclick=()=>{const on=document.body.classList.toggle('large-text');b.setAttribute('aria-pressed',String(on));write('sumeria-large',on)};document.querySelector('.topright').prepend(b);
render();
})();
