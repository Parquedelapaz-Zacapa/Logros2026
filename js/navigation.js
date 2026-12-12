window.Nav=function(total,show){let i=0;const go=n=>{i=Math.max(0,Math.min(total-1,n));show(i);history.replaceState(null,'','#'+(i+1))};
 const fs=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();
 addEventListener('keydown',e=>{const k=e.key;if(['ArrowRight','ArrowDown','PageDown',' ','Spacebar'].includes(k)){e.preventDefault();go(i+1)}else if(['ArrowLeft','ArrowUp','PageUp'].includes(k)){e.preventDefault();go(i-1)}else if(k==='Home'){e.preventDefault();go(0)}else if(k==='End'){e.preventDefault();go(total-1)}else if(k==='f'||k==='F'){fs()}});
 document.getElementById('prev').onclick=()=>go(i-1);document.getElementById('next').onclick=()=>go(i+1);document.getElementById('fs').onclick=fs;
 document.getElementById('bar').onclick=e=>go(Math.round(e.clientX/innerWidth*(total-1)));
 addEventListener('hashchange',()=>go((parseInt(location.hash.slice(1))||1)-1));
 go((parseInt(location.hash.slice(1))||1)-1);return{go}};