(function(){
const fmt=n=>n.toLocaleString('es-GT');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function bar(c,acc,W,H){const m={l:70,r:20,t:34,b:50},iw=W-m.l-m.r,ih=H-m.t-m.b,max=Math.max(...c.values)*1.12,n=c.values.length,bw=iw/n*.62;let s='';
 for(let i=0;i<=4;i++){const y=m.t+ih-ih*i/4;s+=`<line x1="${m.l}" x2="${W-m.r}" y1="${y}" y2="${y}" stroke="#d6dde3"/><text x="${m.l-10}" y="${y+6}" text-anchor="end" font-size="17" fill="#5b6773">${fmt(Math.round(max*i/4))}</text>`}
 c.values.forEach((v,i)=>{const h=ih*v/max,x=m.l+iw/n*i+(iw/n-bw)/2,y=m.t+ih-h;s+=`<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="4" fill="${acc}"/><text x="${x+bw/2}" y="${y-8}" text-anchor="middle" font-size="${n>6?17:20}" font-weight="700" fill="#303B46">${fmt(v)}</text><text x="${x+bw/2}" y="${H-18}" text-anchor="middle" font-size="18" fill="#303B46">${esc(c.labels[i])}</text>`});
 return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${s}</svg>`}
function hbar(c,acc,W,H){const m={l:360,r:130,t:10,b:10},n=c.values.length,rh=(H-m.t-m.b)/n,max=Math.max(...c.values),iw=W-m.l-m.r;let s='';
 c.values.forEach((v,i)=>{const y=m.t+rh*i+rh*.2,h=rh*.6,w=iw*v/max;s+=`<text x="${m.l-14}" y="${y+h/2+7}" text-anchor="end" font-size="20" fill="#303B46">${esc(c.labels[i])}</text><rect x="${m.l}" y="${y}" width="${w}" height="${h}" rx="4" fill="${acc}"/><text x="${m.l+w+10}" y="${y+h/2+7}" font-size="20" font-weight="700" fill="#303B46">${fmt(v)}</text>`});
 return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${s}</svg>`}
function donut(c,acc,W,H){const cols=[acc,'#10243A','#C5A66A','#8aa3b8','#21A6A6'],tot=c.values.reduce((a,b)=>a+b,0),nw=W<560,n=c.values.length,R=nw?Math.min(W*.3,110):Math.min(W*.4,H*.46)-10,r=R*.58,cx=nw?W/2:R+16,cy=nw?R+10:H/2,HH=nw?cy+R+24+n*32+8:H;let a0=-Math.PI/2,s='';
 c.values.forEach((v,i)=>{const a1=a0+2*Math.PI*v/tot,lg=a1-a0>Math.PI?1:0,p=(rr,a)=>[cx+rr*Math.cos(a),cy+rr*Math.sin(a)];const [x0,y0]=p(R,a0),[x1,y1]=p(R,a1),[x2,y2]=p(r,a1),[x3,y3]=p(r,a0);
  s+=`<path d="M${x0} ${y0}A${R} ${R} 0 ${lg} 1 ${x1} ${y1}L${x2} ${y2}A${r} ${r} 0 ${lg} 0 ${x3} ${y3}Z" fill="${cols[i%5]}" stroke="#fff" stroke-width="2"/>`;a0=a1;
  const ly=nw?cy+R+36+i*32:cy-(n*30)/2+i*34+14,lx=nw?8:cx+R+34;s+=`<rect x="${lx}" y="${ly-15}" width="18" height="18" rx="3" fill="${cols[i%5]}"/><text x="${lx+28}" y="${ly}" font-size="19" fill="#303B46">${esc(c.labels[i])}: <tspan font-weight="700">${fmt(c.values[i])}</tspan> (${(100*c.values[i]/tot).toFixed(1)}%)</text>`});
 return `<svg viewBox="0 0 ${W} ${HH}" width="${W}" height="${HH}">${s}</svg>`}
window.drawChart=function(c,acc,W,H){return({bar,hbar,donut})[c.type](c,acc,W,H)};
})();