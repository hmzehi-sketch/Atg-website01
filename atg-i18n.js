/* ATG shared i18n: Persian source text -> English / Arabic. Add entries with ATG_I18N.add({...}) per page. */
(function(){
var D={}; // fa -> [en, ar]
window.ATG_I18N={add:function(o){for(var k in o)D[k]=o[k];keys=null;apply(document.body)},lang:function(){return L}};
var L='fa';try{L=localStorage.getItem('atg_lang')||'fa'}catch(e){}
if(['fa','en','ar'].indexOf(L)<0)L='fa';
var keys=null,orig=new WeakMap(),busy=false;
function K(){return keys||(keys=Object.keys(D).sort(function(a,b){return b.length-a.length}))}
function tr(s){if(L==='fa'||!s)return s;var i=L==='en'?0:1,o=s,ks=K();for(var j=0;j<ks.length;j++){if(o.indexOf(ks[j])>-1)o=o.split(ks[j]).join(D[ks[j]][i])}return o}
function node(n){if(n.nodeType===3){var v=n.nodeValue;if(!/[؀-ۿ]/.test(v)&&!orig.has(n))return;var o=orig.has(n)&&orig.get(n).t===v?orig.get(n).o:v;var t=tr(o);if(t!==v){orig.set(n,{o:o,t:t});n.nodeValue=t}else if(L==='fa'&&orig.has(n)){orig.delete(n)}}
 else if(n.nodeType===1){if(/^(SCRIPT|STYLE)$/.test(n.tagName))return;['placeholder','title','aria-label'].forEach(function(a){var v=n.getAttribute&&n.getAttribute(a);if(v){var k='_o_'+a,o=n[k]&&n[k].t===v?n[k].o:v,t=tr(o);if(t!==v){n[k]={o:o,t:t};n.setAttribute(a,t)}}});for(var c=n.firstChild;c;c=c.nextSibling)node(c)}}
function apply(r){busy=true;try{node(r||document.body)}finally{busy=false}}
function setDir(){var h=document.documentElement;h.lang=L;h.dir=L==='en'?'ltr':'rtl'}
var mo=new MutationObserver(function(m){if(busy)return;busy=true;try{m.forEach(function(x){if(x.type==='characterData')node(x.target);x.addedNodes.forEach(node)})}finally{busy=false}});
function set(l){L=l;try{localStorage.setItem('atg_lang',l)}catch(e){}setDir();keys=null;
 // re-translate from originals
 (function w(n){if(n.nodeType===3&&orig.has(n)){var p=orig.get(n);if(n.nodeValue===p.t)n.nodeValue=p.o}else if(n.nodeType===1&&!/^(SCRIPT|STYLE)$/.test(n.tagName)){['placeholder','title','aria-label'].forEach(function(a){var k='_o_'+a;if(n[k]&&n.getAttribute(a)===n[k].t)n.setAttribute(a,n[k].o)});for(var c=n.firstChild;c;c=c.nextSibling)w(c)}})(document.body);
 apply(document.body);var s=document.getElementById('atg-lang');if(s)s.value=l;document.dispatchEvent(new Event('atg-lang'))}
var _a=window.alert,_c=window.confirm;window.alert=function(m){return _a.call(window,tr(String(m)))};window.confirm=function(m){return _c.call(window,tr(String(m)))};
function init(){setDir();var s=document.createElement('select');s.id='atg-lang';s.style.cssText='background:#0C1A2E;color:#C9A84C;border:1px solid #A07830;border-radius:6px;padding:4px 6px;font:inherit;font-size:12px;';
 s.innerHTML='<option value="fa">فارسی</option><option value="en">English</option><option value="ar">العربية</option>';s.value=L;s.onchange=function(){set(s.value)};var hd=document.querySelector('header,.hdr,.top,nav');if(hd){hd.appendChild(s)}else{s.style.cssText+='position:fixed;top:8px;left:8px;z-index:9999';document.body.appendChild(s)}
 apply(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
