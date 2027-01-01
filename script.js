if(window.IntersectionObserver&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
document.documentElement.className='js';
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll('.rv').forEach(function(e){o.observe(e)})}
addEventListener('scroll',function(){var m=document.documentElement.scrollHeight-innerHeight;document.getElementById('bar').style.transform='scaleX('+(m>0?scrollY/m:0)+')';
var c='';document.querySelectorAll('[id]').forEach(function(s){if(s.getBoundingClientRect().top<200&&s.id!='bar')c=s.id});
document.querySelectorAll('nav a').forEach(function(a){a.classList.toggle('on',a.hash=='#'+c)})},{passive:true});


var bs=document.querySelectorAll('.filters button');bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('.case').forEach(function(c){c.hidden=!!b.dataset.f&&c.dataset.c.indexOf(b.dataset.f)<0;c.classList.add('in')})}});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
var w=['SIEM monitoring','incident handling','log analysis','network security'],k=0,n=w[0].length,d=-1,el=document.getElementById('typed');
(function t(){n+=d;el.textContent=w[k].slice(0,n);var p=d<0?40:80;if(n==0){d=1;k=(k+1)%w.length}else if(n==w[k].length){d=-1;p=1800}setTimeout(t,p)})();
document.querySelectorAll('[data-n]').forEach(function(s){var m=+s.dataset.n,i=0;var id=setInterval(function(){s.textContent=++i;if(i>=m)clearInterval(id)},1200/m)})}

// mobile menu
var menu=document.getElementById('menu'),links=document.querySelector('header nav');
menu.onclick=function(){menu.setAttribute('aria-expanded',links.classList.toggle('open'))};
links.onclick=function(){links.classList.remove('open');menu.setAttribute('aria-expanded',false)};
