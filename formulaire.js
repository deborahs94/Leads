/* Formulaire Deborah.S (remplace Brevo). Les réponses arrivent par e-mail via FormSubmit.
   Utilisation : <div class="dsf" data-page="Nom de la page" data-bouton="Texte du bouton"></div>
   puis DSForm(element, function(){ ...déblocage... }) */
(function(){
var URL='https://formsubmit.co/ajax/deboseb26.ds@gmail.com';
var css='.dsf{max-width:420px;margin:14px auto 0;text-align:left}.dsf form{display:flex;flex-direction:column;gap:10px;background:#fffdf9;border:1px solid #e6dcd6;border-radius:16px;padding:18px 16px;box-shadow:0 6px 20px rgba(0,0,0,.08);color:#2a2224}'+
'.dsf label{font-size:13px;font-weight:600;color:#2a2224!important;letter-spacing:0;text-transform:none;display:flex;flex-direction:column;gap:4px}'+
'.dsf input,.dsf select{font:inherit;font-size:16px;padding:12px 14px;border:1px solid #d9cfc9;border-radius:10px;background:#fff;color:#2a2224;width:100%;box-sizing:border-box}'+
'.dsf input:focus,.dsf select:focus{outline:2px solid #6B1526;outline-offset:1px;border-color:#6B1526}'+
'.dsf button{font:inherit;font-weight:700;font-size:16px;padding:14px;border:0;border-radius:999px;background:#6B1526!important;color:#fff!important;cursor:pointer;margin-top:4px}'+
'.dsf button[disabled]{opacity:.6}.dsf .dsf-n{font-size:11.5px;color:#7a6e70!important;line-height:1.4;margin:2px 0 0;text-align:center}'+
'.dsf .dsf-n a{color:inherit;display:inline;padding:0;margin:0;border:0;background:none;box-shadow:none;font-size:inherit;text-decoration:underline}.dsf .dsf-e{color:#a3122a;font-size:13px;text-align:center;margin:0}.dsf .hp{display:none}.cta>.dsf{margin-left:16px;margin-right:16px}';
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
window.DSSource=function(){try{var o=JSON.parse(localStorage.getItem('ds_source')||'{}');return [o.utm_source,o.utm_medium,o.utm_campaign,o.utm_content].filter(Boolean).join(' / ')+(o.entree?' (entrée : '+o.entree+')':'')}catch(x){return ''}};
window.DSEnvoi=function(page,body){var d={};
 if(body&&body.forEach){body.forEach(function(v,k){d[k]=v})}else{for(var k in body)d[k]=body[k]}
 if(d.email_address_check)return Promise.resolve();delete d.email_address_check;delete d.locale;
 d.page=page;d.adresse=location.href;d.source=DSSource();d._subject='Nouveau contact : '+(d.PRENOM||d.prenom||'')+' ('+page+')';d._template='table';d._captcha='false';
 return fetch(URL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)}).catch(function(){});
};
window.DSForm=function(el,onOk){
 var page=el.getAttribute('data-page')||document.title,bt=el.getAttribute('data-bouton')||'Je débloque';
 el.innerHTML='<form novalidate>'+
 '<label>Ton prénom<input name="prenom" autocomplete="given-name" required></label>'+
 '<label>Ton téléphone<input name="telephone" type="tel" autocomplete="tel" inputmode="tel" required placeholder="06 12 34 56 78"></label>'+
 '<label>Ton e-mail<input name="email" type="email" autocomplete="email" required></label>'+
 '<label>Tu es…<select name="profil"><option>Future praticienne, je me lance</option><option>Déjà esthéticienne ou praticienne</option><option>Cliente, je cherche un soin</option></select></label>'+
 '<input class="hp" name="_honey" tabindex="-1" autocomplete="off">'+
 '<button type="submit">'+bt+'</button><p class="dsf-e" hidden></p>'+
 '<p class="dsf-n">Tes coordonnées servent uniquement à Deborah pour te recontacter. <a href="https://deborahs94.github.io/Leads/confidentialite/">Confidentialité</a></p></form>';
 var f=el.querySelector('form'),b=f.querySelector('button'),er=f.querySelector('.dsf-e');
 f.addEventListener('submit',function(e){e.preventDefault();
  var d={};new FormData(f).forEach(function(v,k){d[k]=String(v).trim()});
  if(d._honey)return;
  if(!d.prenom||d.telephone.replace(/\D/g,'').length<9||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)){er.textContent='Vérifie ton prénom, ton téléphone et ton e-mail 🙂';er.hidden=false;return}
  er.hidden=true;b.disabled=true;b.textContent='Envoi…';
  d.page=page;d.adresse=location.href;d.source=DSSource();d._subject='Nouveau contact guides : '+d.prenom+' ('+page+')';d._template='table';d._captcha='false';
  var fini=false,ok=function(){if(fini)return;fini=true;try{localStorage.setItem('ds_contact',JSON.stringify({p:d.prenom,t:Date.now()}))}catch(x){}onOk&&onOk(d)};
  fetch(URL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)}).then(ok,ok);
  setTimeout(ok,6000);
 });
};
})();
