(function(){var h=document.querySelector('header');if(!h)return;var b=h.querySelector('.burger');if(!b)return;
function f(o){h.classList.toggle('ouvert',o);b.setAttribute('aria-expanded',o?'true':'false');var en=document.documentElement.lang.indexOf('en')===0;b.setAttribute('aria-label',o?(en?'Close the menu':'Fermer le menu'):(en?'Open the menu':'Ouvrir le menu'))}
b.addEventListener('click',function(){f(!h.classList.contains('ouvert'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape')f(false)});
h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){f(false)})});
window.addEventListener('resize',function(){if(innerWidth>980)f(false)});})();
