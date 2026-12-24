/* 멤버 찾기: 전체 멤버를 사진 카드로 보고 조건으로 거름 */
(()=>{
const M=window.GG_MENUS=window.GG_MENUS||{};
let P=null,F={gen:"all",nat:"all",pos:"all",by:"all",st:"all",photo:false,q:"",sort:"name"},lim=60;
const NAT=[["all","전체"],["kr","한국"],["jp","일본"],["cn","중국"],["ot","그 외 외국"],["un","미상"]];
const POS=[["all","전체"],["보컬","보컬"],["댄서","댄서"],["래퍼","래퍼"],["리더","리더"],["비주얼","비주얼"],["막내","막내"],["센터","센터"]];
const BY=[["all","전체"],["0","~1989"],["1","1990~94"],["2","1995~99"],["3","2000~04"],["4","2005~"]];
const byOf=y=>y<=1989?"0":y<=1994?"1":y<=1999?"2":y<=2004?"3":"4";
const toks=n=>(n||"").split("·").map(s=>s.trim()).filter(Boolean);
function build(C){
  P=[];const m=new Map();
  for(const f of [0,1])for(const g of C.D)for(const x of (f?g.f:g.m)){
    const k=C.pkey(x);
    if(k&&m.has(k)){m.get(k).gs.push(g);continue}
    const p={g,x,f,gs:[g],pic:!!C.picSrc(g,x),y:+(x[2]||"").slice(0,4)||0,t:toks(x[3])};
    if(k)m.set(k,p);P.push(p);
  }
}
const bk=b=>b?(b.length===4?b+"-12-31":b.length===7?b+"-31":b):"9999";
function match(p){
  if(F.gen!=="all"&&p.g.gen!==+F.gen)return false;
  if(F.st!=="all"&&(F.st==="cur")===!!p.f)return false;
  if(F.photo&&!p.pic)return false;
  if(F.nat!=="all"){const t=p.t;const ok=F.nat==="un"?!t.length:F.nat==="kr"?t.includes("대한민국"):F.nat==="jp"?t.includes("일본"):F.nat==="cn"?t.includes("중국"):t.some(v=>!["대한민국","일본","중국"].includes(v));if(!ok)return false}
  if(F.pos!=="all"){const s=p.x[4]||"";if(!(F.pos==="래퍼"?/래퍼|랩/.test(s):F.pos==="보컬"?/보컬/.test(s):s.includes(F.pos)))return false}
  if(F.by!=="all"&&(!p.y||byOf(p.y)!==F.by))return false;
  if(F.q){const q=F.q.toLowerCase();if(![p.x[0],p.x[1],...p.gs.map(g=>g.ko+" "+g.en)].join(" ").toLowerCase().includes(q))return false}
  return true;
}
M.members=function(el,C){
  const {esc}=C;if(!P)build(C);
  const chips=(key,list)=>`<div class="mn-chips" role="group"><b>${{gen:"세대",nat:"국적",pos:"포지션",by:"출생연도",st:"상태"}[key]}</b>${list.map(([v,l])=>`<button class="mn-chip${String(F[key])===String(v)?" on":""}" data-k="${key}" data-v="${v}" aria-pressed="${String(F[key])===String(v)}">${esc(l)}</button>`).join("")}</div>`;
  const paintCtl=()=>{el.querySelector("#mc").innerHTML=chips("gen",[["all","전체"],[1,"1세대"],[2,"2세대"],[3,"3세대"],[4,"4세대"],[5,"5세대"]])+chips("st",[["all","전체"],["cur","현재 멤버"],["old","탈퇴 멤버"]])+chips("nat",NAT)+chips("pos",POS)+chips("by",BY)+`<div class="mn-chips"><button class="mn-chip${F.photo?" on":""}" data-tg="photo" aria-pressed="${F.photo}">사진 있는 멤버만</button><button class="mn-chip${F.sort==="name"?" on":""}" data-k="sort" data-v="name">이름순</button><button class="mn-chip${F.sort==="age"?" on":""}" data-k="sort" data-v="age">나이 많은 순</button></div>`};
  const paintRes=()=>{
    const r=P.filter(match);
    r.sort(F.sort==="age"?(a,b)=>bk(a.x[2]).localeCompare(bk(b.x[2]))||C.ko.compare(a.x[0],b.x[0]):(a,b)=>C.ko.compare(a.x[0],b.x[0]));
    const shown=r.slice(0,lim);
    el.querySelector("#mr").innerHTML=`<h2>조건에 맞는 멤버 <small>${r.length.toLocaleString("ko-KR")}명 / 전체 ${P.length.toLocaleString("ko-KR")}명</small></h2>`+(shown.length?`<div class="mcards">${shown.map((p,i)=>{const s=C.picSrc(p.g,p.x);
      return `<button class="mcard" data-mem="${esc(p.g.id+"\t"+p.x[0])}" aria-label="${esc(p.x[0])} 프로필 열기">${s?`<img class="ph" loading="lazy" alt="" src="${esc(s)}" style="object-position:50% ${C.picY(p.g,p.x)}%">`:`<span class="ph" style="background:${C.HUES[i%C.HUES.length]}" aria-hidden="true">${esc(p.x[0][0])}</span>`}<div><b>${esc(p.x[0])}</b><small>${esc(p.gs.map(g=>g.ko).join(" · "))}${p.f?" (전 멤버)":""}</small><small>${p.x[2]?esc(C.yy(p.x[2])):"생년월일 미확인"}</small></div></button>`}).join("")}</div>${r.length>lim?`<p style="text-align:center"><button class="mn-btn pri" data-more="1">더 보기 (${(r.length-lim).toLocaleString("ko-KR")}명 남음)</button></p>`:""}`:'<p class="mn-empty">조건에 맞는 멤버가 없습니다. 조건을 줄여 보세요.</p>');
  };
  el.innerHTML=`<div class="mn"><div class="top"><span>멤버 찾기</span><span>상세 프로필이 있는 ${C.D.length}팀 기준</span></div><h1 class="title">멤버 찾기</h1><div class="mn-b">
   <p><input class="mn-in" id="mq" type="search" placeholder="이름·본명·그룹 검색" aria-label="멤버 검색" autocomplete="off" value="${esc(F.q)}"></p><div id="mc"></div><div id="mr"></div>
   <p class="mn-note">카드를 누르면 멤버 프로필이 열립니다. 여러 그룹에서 활동한 같은 사람(본명·생년월일 일치)은 한 번만 표시하고, 복수 국적은 해당 항목에 모두 포함합니다.</p></div></div>`;
  paintCtl();paintRes();
  el.onclick=e=>{const t=e.target.closest("button");if(!t)return;
    if(t.dataset.k){F[t.dataset.k]=t.dataset.v;lim=60;paintCtl();paintRes()}
    else if(t.dataset.tg){F.photo=!F.photo;lim=60;paintCtl();paintRes()}
    else if(t.dataset.more){lim+=60;paintRes()}
    else if(t.dataset.mem){const [g,n]=t.dataset.mem.split("\t");C.openMember(g,n)}};
  el.querySelector("#mq").oninput=e=>{F.q=e.target.value.trim();lim=60;paintRes()};
};
})();
