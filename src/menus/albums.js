/* 앨범 전체 보기: 모든 팀의 앨범을 연도별로 모아 보고 거름 */
(()=>{
const M=window.GG_MENUS=window.GG_MENUS||{};
let R=null,F={kind:"all",cty:"all",gen:"all",q:"",sort:"new"},lim=120;
const KINDS=["all","정규","미니","싱글","리패키지","모음"];
function build(C){
  R=[];const seen=new Set();
  for(const [gid,arr] of Object.entries(window.GG_ALBUMS||{})){const g=C.grp(gid);if(!g)continue;
    for(const a of arr){const k=gid+"|"+a.t+"|"+a.d;if(seen.has(k))continue;seen.add(k);R.push({g,a,y:/^\d{4}/.test(a.d||"")?+a.d.slice(0,4):0})}}
}
M.albums=function(el,C){
  const {esc}=C;if(!R)build(C);
  const chips=(key,list,lbl)=>`<div class="mn-chips" role="group"><b>${lbl}</b>${list.map(([v,l])=>`<button class="mn-chip${String(F[key])===String(v)?" on":""}" data-k="${key}" data-v="${v}" aria-pressed="${String(F[key])===String(v)}">${esc(l)}</button>`).join("")}</div>`;
  const paintCtl=()=>{el.querySelector("#ac").innerHTML=chips("kind",KINDS.map(k=>[k,k==="all"?"전체":k]),"종류")+chips("cty",[["all","전체"],["kr","국내"],["of","국외"]],"구분")+chips("gen",[["all","전체"],[1,"1세대"],[2,"2세대"],[3,"3세대"],[4,"4세대"],[5,"5세대"]],"세대")+chips("sort",[["new","최신순"],["old","오래된순"]],"정렬")};
  const paintRes=()=>{
    let r=R.filter(({g,a})=>(F.kind==="all"||a.k===F.kind)&&(F.cty==="all"||(F.cty==="kr")===!a.c)&&(F.gen==="all"||g.gen===+F.gen)&&(!F.q||(a.t+" "+g.ko+" "+g.en+" "+(a.tt||"")).toLowerCase().includes(F.q.toLowerCase())));
    const dir=F.sort==="new"?-1:1;
    r.sort((x,y)=>(!x.y)-(!y.y)||dir*(x.a.d||"").localeCompare(y.a.d||"")||C.ko.compare(x.a.t,y.a.t));
    const shown=r.slice(0,lim);let html="",py=null;
    for(const {g,a,y} of shown){
      if(y!==py){py=y;const n=r.filter(v=>v.y===y).length;html+=`<h3 class="yr">${y||"발매일 미상"} <small>${n.toLocaleString("ko-KR")}장</small></h3>`}
      const on=C.inTray(g.id,a.t);
      html+=`<div class="al-r"><span class="d">${esc(a.d||"-")}</span><span><b>${esc(a.t)}</b>${a.c?`<span class="badge">${esc(a.c)}</span>`:""}<small><button class="mn-link" data-go="${esc(g.id)}">${esc(g.ko)}</button> · ${esc(a.k)}${a.n?" "+a.n+"집":""}${a.tt?" · 타이틀 "+esc(a.tt):""}</small></span><button class="mn-add${on?" on":""}" data-add="${esc(g.id+"\t"+a.t)}" aria-label="${esc(a.t)} 담고 유튜브 뮤직에서 검색">${on?"✓":"＋"}</button></div>`;
    }
    el.querySelector("#ar").innerHTML=`<h2>앨범 <small>${r.length.toLocaleString("ko-KR")}장 / 전체 ${R.length.toLocaleString("ko-KR")}장</small></h2>`+(shown.length?html+(r.length>lim?`<p style="text-align:center;margin-top:12px"><button class="mn-btn pri" data-more="1">더 보기 (${(r.length-lim).toLocaleString("ko-KR")}장 남음)</button></p>`:""):'<p class="mn-empty">조건에 맞는 앨범이 없습니다.</p>');
  };
  el.innerHTML=`<div class="mn"><div class="top"><span>앨범 전체 보기</span><span>상세 프로필이 있는 ${C.D.length}팀 기준</span></div><h1 class="title">앨범 전체 보기</h1><div class="mn-b"><p><input class="mn-in" id="aq" type="search" placeholder="앨범·그룹·타이틀곡 검색" aria-label="앨범 검색" autocomplete="off" value="${esc(F.q)}"></p><div id="ac"></div><div id="ar"></div>
  <p class="mn-note">자료: 나무위키 '음반' 문서와 뮤직브레인즈. 발매일이 없는 앨범은 맨 아래 '발매일 미상'에 모았습니다. ＋는 그룹 화면과 같은 담은 곡 목록에 담고 유튜브 뮤직 검색을 엽니다.</p></div></div>`;
  paintCtl();paintRes();
  el.onclick=e=>{const t=e.target.closest("button");if(!t)return;
    if(t.dataset.k){F[t.dataset.k]=t.dataset.v;lim=120;paintCtl();paintRes()}
    else if(t.dataset.more){lim+=120;paintRes()}
    else if(t.dataset.go)C.goGroup(t.dataset.go);
    else if(t.dataset.add){const [g,n]=t.dataset.add.split("\t");C.addTray(g,n);paintRes()}};
  el.querySelector("#aq").oninput=e=>{F.q=e.target.value.trim();lim=120;paintRes()};
};
})();
