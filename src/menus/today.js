/* 오늘의 기록: 생일·발매·데뷔 기념일 + 월별 달력 */
(()=>{
const M=window.GG_MENUS=window.GG_MENUS||{};
const p2=n=>String(n).padStart(2,"0");
const WD=["일","월","화","수","목","금","토"];
let EV=null,SKIP=null,sel=null,vm=null;
function build(C){
  EV=[];SKIP={b:0,a:0,d:0};const seen=new Set();
  for(const f of [0,1])for(const g of C.D)for(const x of (f?g.f:g.m)){
    const k=C.pkey(x)||g.id+"|"+x[0];if(seen.has(k))continue;seen.add(k);
    if(!C.isFull(x[2])){SKIP.b++;continue}
    EV.push({t:"b",md:x[2].slice(5),y:+x[2].slice(0,4),g,x,f});
  }
  for(const g of C.D){if(C.isFull(g.debut))EV.push({t:"d",md:g.debut.slice(5),y:+g.debut.slice(0,4),g});else SKIP.d++}
  const sa=new Set();
  for(const [gid,arr] of Object.entries(window.GG_ALBUMS||{})){const g=C.grp(gid);if(!g)continue;
    for(const a of arr){const k=gid+"|"+a.t+"|"+a.d;if(sa.has(k))continue;sa.add(k);
      if(a.d&&a.d.length===10)EV.push({t:"a",md:a.d.slice(5),y:+a.d.slice(0,4),g,a});else SKIP.a++}}
}
const leap=y=>y%4===0&&(y%100!==0||y%400===0);
const on=(m,d,y)=>{const md=p2(m)+"-"+p2(d);return EV.filter(e=>e.md===md||(e.md==="02-29"&&md==="02-28"&&!leap(y)))};
M.today=function(el,C){
  const {esc,today:T}=C;
  if(!EV)build(C);
  if(!sel){sel={y:T.getFullYear(),m:T.getMonth()+1,d:T.getDate()};vm={y:sel.y,m:sel.m}}
  const day=on(sel.m,sel.d,sel.y);
  const isT=(y,m,d)=>y===T.getFullYear()&&m===T.getMonth()+1&&d===T.getDate();
  const wd=WD[new Date(sel.y,sel.m-1,sel.d).getDay()];
  const bs=day.filter(e=>e.t==="b").sort((a,b)=>C.ko.compare(a.x[0],b.x[0]));
  const as=day.filter(e=>e.t==="a").sort((a,b)=>b.y-a.y);
  const ds=day.filter(e=>e.t==="d").sort((a,b)=>a.y-b.y);
  const av=(g,x)=>{const s=C.picSrc(g,x);return s?`<img class="mn-av" loading="lazy" alt="" src="${esc(s)}" style="object-position:50% ${C.picY(g,x)}%">`:`<span class="mn-av" style="background:#888" aria-hidden="true">${esc(x[0][0])}</span>`};
  const bHtml=bs.length?bs.map(e=>{const n=sel.y-e.y;return `<div class="mn-row">${av(e.g,e.x)}<span class="g"><button class="mn-link" data-mem="${esc(e.g.id+"\t"+e.x[0])}"><b>${esc(e.x[0])}</b></button> · ${esc(e.g.ko)}${e.f?" (전 멤버)":""}<small>${esc(C.yy(e.x[2]))} 출생 · 만 ${n}세 생일${e.md==="02-29"&&e.md!==p2(sel.m)+"-"+p2(sel.d)?" (2/29생, 평년은 2/28 표시)":""}</small></span></div>`}).join(""):'<p class="mn-empty">이 날 생일인 멤버가 없습니다.</p>';
  const aHtml=as.length?as.map(e=>{const a=e.a,on2=C.inTray(e.g.id,a.t);return `<div class="mn-row"><span class="mn-sq" aria-hidden="true">💿</span><span class="g"><b>${esc(a.t)}</b> · <button class="mn-link" data-go="${esc(e.g.id)}">${esc(e.g.ko)}</button><small>${e.y}년 · ${esc([a.c,a.k].filter(Boolean).join(" · "))} · ${sel.y-e.y}년 전${a.tt?" · 타이틀 "+esc(a.tt):""}</small></span><button class="mn-add${on2?" on":""}" data-add="${esc(e.g.id+"\t"+a.t)}" aria-label="${esc(a.t)} 담고 유튜브 뮤직에서 검색">${on2?"✓":"＋"}</button></div>`}).join(""):'<p class="mn-empty">이 날 발매된 앨범이 없습니다.</p>';
  const dHtml=ds.length?ds.map(e=>{const n=sel.y-e.y;return `<div class="mn-row"><span class="mn-sq" aria-hidden="true">🎉</span><span class="g"><button class="mn-link" data-go="${esc(e.g.id)}"><b>${esc(e.g.ko)}</b></button> 데뷔 ${n>0?n+"주년":"당일"}<small>${esc(C.yy(e.g.debut))} 데뷔 · ${esc(C.stLabel(e.g))}</small></span></div>`}).join(""):'<p class="mn-empty">이 날 데뷔 기념일인 그룹이 없습니다.</p>';
  // 달력
  const first=new Date(vm.y,vm.m-1,1).getDay(),last=new Date(vm.y,vm.m,0).getDate();
  let cells=WD.map(w=>`<div class="h">${w}</div>`).join("");
  for(let i=0;i<first;i++)cells+='<div class="o"></div>';
  for(let d=1;d<=last;d++){const es=on(vm.m,d,vm.y),c={b:0,a:0,d:0};es.forEach(e=>c[e.t]++);
    const cls=[(sel.y===vm.y&&sel.m===vm.m&&sel.d===d)?"sel":"",isT(vm.y,vm.m,d)?"td":""].join(" ");
    cells+=`<button class="${cls}" data-day="${d}" aria-label="${vm.m}월 ${d}일 생일 ${c.b} 발매 ${c.a} 데뷔 ${c.d}"><b>${d}</b><span class="dots">${c.b?`<i class="dt-b">${c.b}</i>`:""}${c.a?`<i class="dt-a">${c.a}</i>`:""}${c.d?`<i class="dt-d">${c.d}</i>`:""}</span></button>`}
  const skip=[SKIP.b?`생일 미상 멤버 ${SKIP.b}명`:"",SKIP.a?`발매일(일 단위) 미상 앨범 ${SKIP.a}장`:"",SKIP.d?`데뷔일(일 단위) 미상 그룹 ${SKIP.d}팀`:""].filter(Boolean).join(" · ");
  el.innerHTML=`<div class="mn"><div class="top"><span>오늘의 기록</span><span>${isT(sel.y,sel.m,sel.d)?"오늘":"선택한 날"}</span></div>
  <h1 class="title">${sel.y}-${p2(sel.m)}-${p2(sel.d)} (${wd})</h1><div class="mn-b">
  <div class="cal-h"><button class="mn-btn" data-pm="-1" aria-label="이전 달">‹</button><b>${vm.y}년 ${vm.m}월</b><button class="mn-btn" data-pm="1" aria-label="다음 달">›</button><button class="mn-btn pri" data-now="1">오늘로</button></div>
  <div class="cal" role="group" aria-label="월별 달력">${cells}</div>
  <p class="lgd"><span><i class="dt-b"></i>생일</span><span><i class="dt-a"></i>앨범 발매</span><span><i class="dt-d"></i>데뷔 기념일</span></p>
  <h2>🎂 생일 <small>${bs.length}명</small></h2>${bHtml}
  <h2>💿 발매한 앨범 <small>${as.length}장</small></h2>${aHtml}
  <h2>🎉 데뷔 기념일 <small>${ds.length}팀</small></h2>${dHtml}
  <p class="mn-note">날짜가 일 단위까지 확인된 자료만 표시합니다. 제외: ${esc(skip||"없음")}. 상세 프로필이 있는 ${C.D.length}팀 기준입니다.</p></div></div>`;
  el.onclick=e=>{
    const t=e.target.closest("button");if(!t)return;
    if(t.dataset.day){sel={y:vm.y,m:vm.m,d:+t.dataset.day};return M.today(el,C)}
    if(t.dataset.pm){const d=new Date(vm.y,vm.m-1+(+t.dataset.pm),1);vm={y:d.getFullYear(),m:d.getMonth()+1};return M.today(el,C)}
    if(t.dataset.now){sel={y:T.getFullYear(),m:T.getMonth()+1,d:T.getDate()};vm={y:sel.y,m:sel.m};return M.today(el,C)}
    if(t.dataset.go)return C.goGroup(t.dataset.go);
    if(t.dataset.mem){const [g,n]=t.dataset.mem.split("\t");return C.openMember(g,n)}
    if(t.dataset.add){const [g,n]=t.dataset.add.split("\t");C.addTray(g,n);M.today(el,C)}
  };
};
})();
