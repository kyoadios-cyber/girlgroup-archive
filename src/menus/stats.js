/* 통계: 소속사별 팀 수, 연도별 데뷔 수, 국적 분포, 세대별 팀 수 */
(()=>{
const M=window.GG_MENUS=window.GG_MENUS||{};
const nf=n=>n.toLocaleString("ko-KR");
const agency=s=>String(s||"").split(/\s*[→(]/)[0].trim()||"미상";
M.stats=function(el,C){
  const {esc,today:T}=C;
  const ag={};C.D.forEach(g=>{const a=agency(g.ag);ag[a]=(ag[a]||0)+1});
  const ags=Object.entries(ag).sort((a,b)=>b[1]-a[1]||C.ko.compare(a[0],b[0]));
  const top=ags.filter(a=>a[1]>1),one=ags.length-top.length;
  const yr={};C.G.forEach(g=>{const y=+String(g.debut||"").slice(0,4);if(y>=1990)yr[y]=(yr[y]||0)+1});
  const y0=Math.min(...Object.keys(yr).map(Number)),y1=T.getFullYear(),ys=[];for(let y=y0;y<=y1;y++)ys.push([y,yr[y]||0]);
  const ymax=Math.max(...ys.map(v=>v[1]),1);
  const seen=new Set(),nat={};let people=0;
  for(const f of [0,1])for(const g of C.D)for(const x of (f?g.f:g.m)){const k=C.pkey(x)||g.id+"|"+x[0]+f;if(seen.has(k))continue;seen.add(k);people++;
    const t=(x[3]||"").split("·").map(s=>s.trim()).filter(Boolean);(t.length?t:["미상"]).forEach(v=>nat[v]=(nat[v]||0)+1)}
  const nats=Object.entries(nat).sort((a,b)=>(a[0]==="미상")-(b[0]==="미상")||b[1]-a[1]);
  const gens={};C.G.forEach(g=>gens[g.gen]=(gens[g.gen]||0)+1);
  let albums=0;const sa=new Set();for(const [gid,arr] of Object.entries(window.GG_ALBUMS||{}))for(const a of arr)sa.add(gid+"|"+a.t+"|"+a.d);albums=sa.size;
  const bar=(label,n,max)=>`<div class="hbar"><span title="${esc(label)}">${esc(label)}</span><i style="width:${Math.max(1,n/max*100).toFixed(1)}%"></i><b>${nf(n)}</b></div>`;
  el.innerHTML=`<div class="mn"><div class="top"><span>통계</span><span>${T.getFullYear()}-${String(T.getMonth()+1).padStart(2,"0")}-${String(T.getDate()).padStart(2,"0")} 기준</span></div><h1 class="title">통계</h1><div class="mn-b">
  <div class="kpis2"><div><b>${nf(C.G.length)}</b><span>수록 그룹 (상세 ${C.D.length}팀)</span></div><div><b>${nf(people)}</b><span>멤버 (상세 프로필 기준)</span></div><div><b>${nf(albums)}</b><span>앨범</span></div></div>
  <h2>소속사별 그룹 수 <small>상세 ${C.D.length}팀 · 이적 표기는 첫 소속사 기준</small></h2>
  ${top.map(a=>bar(a[0],a[1],Math.max(top[0][1],one))).join("")}${one?bar("그 외 "+one+"곳 (각 1팀)",one,Math.max(top[0][1],one)):""}
  <h2>연도별 데뷔 그룹 수 <small>목록 전체 ${nf(C.G.length)}팀 기준</small></h2>
  <div class="vbars" role="img" aria-label="연도별 데뷔 그룹 수 막대 그래프">${ys.map(([y,n])=>`<div style="height:${(n/ymax*100).toFixed(1)}%" title="${y}년 ${n}팀">${n?`<span>${n}</span>`:""}</div>`).join("")}</div>
  <div class="vax" aria-hidden="true">${ys.map(([y])=>`<span>${(y-y0)%5===0?String(y).slice(2):""}</span>`).join("")}</div>
  <h2>멤버 국적 분포 <small>복수 국적은 각각 집계 · 미상은 자료 없음</small></h2>
  ${nats.map(a=>bar(a[0],a[1],nats[0][1])).join("")}
  <h2>세대별 그룹 수 <small>목록 전체 기준</small></h2>
  ${[0,1,2,3,4,5].filter(k=>gens[k]).map(k=>bar(C.GEN[k][0]+" ("+C.GEN[k][1]+")",gens[k],Math.max(...Object.values(gens)))).join("")}
  <p class="mn-note">자료: 나무위키 걸그룹 목록·그룹별 프로필. 상세 프로필이 없는 그룹은 소속사·멤버·국적 통계에 포함되지 않습니다.</p></div></div>`;
};
})();
