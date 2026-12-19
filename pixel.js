(function(){
if(!window.fbq){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','359217615347501');fbq('track','PageView');}
var p=location.pathname.replace(/^\/Leads\/?/i,'').replace(/\/?(index\.html)?$/,'')||'accueil';
fbq('trackCustom','Vue_'+p.replace(/[^a-z0-9]+/gi,'_'),{page:p});

/* Repère d'origine : garde le lien d'entrée (utm_source, utm_medium, utm_campaign, utm_content) pour le formulaire. */
try{var q=new URLSearchParams(location.search),o={};['utm_source','utm_medium','utm_campaign','utm_content'].forEach(function(k){if(q.get(k))o[k]=q.get(k)});
if(Object.keys(o).length||q.get('fbclid')){o.entree=p;o.t=Date.now();localStorage.setItem('ds_source',JSON.stringify(o))}}catch(x){}
})();
