/* 멤버 퀴즈: 사진을 보고 이름 맞히기 (사진이 있는 멤버만 출제) */
(()=>{
const M=window.GG_MENUS=window.GG_MENUS||{};
const N=10;
let gen="all",S=null;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const best=()=>{try{return +localStorage.getItem("ggquizbest")||0}catch(e){return 0}};
const setBest=v=>{try{localStorage.setItem("ggquizbest",String(v))}catch(e){}};
function pool(C){const out=[];for(const g of C.D)for(const x of [...g.m,...g.f]){const s=C.picSrc(g,x);if(s)out.push({g,x,s})}return out}
function start(C){
  const all=pool(C),use=all.filter(p=>gen==="all"||p.g.gen===+gen);
  const seen=new Set(),uniq=use.filter(p=>!seen.has(p.x[0])&&seen.add(p.x[0]));
  const qs=shuf(uniq).slice(0,N).map(p=>{
    const same=uniq.filter(o=>o.x[0]!==p.x[0]&&o.g.gen===p.g.gen&&o.x[0]!==p.x[0]),rest=uniq.filter(o=>o.x[0]!==p.x[0]);
    const names=new Set();const pickFrom=[...shuf(same),...shuf(rest)];
    for(const o of pickFrom){if(names.size>=3)break;names.add(o.x[0])}
    return{p,opts:shuf([p.x[0],...names])};
  });
  S={qs,i:0,score:0,ans:null,total:uniq.length};
}
M.quiz=function(el,C){
  const {esc}=C;
  const chips=`<div class="mn-chips" role="group"><b>범위</b>${[["all","전체"],[1,"1세대"],[2,"2세대"],[3,"3세대"],[4,"4세대"],[5,"5세대"]].map(([v,l])=>`<button class="mn-chip${String(gen)===String(v)?" on":""}" data-gen="${v}" aria-pressed="${String(gen)===String(v)}">${l}</button>`).join("")}</div>`;
  let body;
  if(!S)body=`${chips}<p style="margin:16px 0">사진을 보고 멤버 이름을 맞혀 보세요. 한 판은 ${N}문제입니다. 지난 최고 점수: <b>${best()}</b>점</p><button class="mn-btn pri" data-start="1">시작하기</button>`;
  else if(!S.qs.length)body=`${chips}<p class="mn-empty">이 범위에는 사진이 있는 멤버가 부족합니다.</p>`;
  else if(S.i>=S.qs.length){const b=best(),nb=S.score>b;if(nb)setBest(S.score);
    body=`<div class="qz"><p class="big">${S.score} / ${S.qs.length}</p><p>${nb?"최고 점수를 새로 세웠어요!":"최고 점수 "+b+"점"}</p><button class="mn-btn pri" data-start="1">다시 하기</button> <button class="mn-btn" data-reset="1">범위 바꾸기</button></div>`}
  else{const q=S.qs[S.i],p=q.p;
    body=`<div class="qz"><p><b>${S.i+1} / ${S.qs.length}</b> · 정답 ${S.score}</p><div class="pic" role="img" aria-label="맞혀야 할 멤버 사진" style="background-image:url(${esc(p.s)});background-position:50% ${C.picY(p.g,p.x)}%"></div>
    <div class="opts2">${q.opts.map((o,k)=>`<button data-o="${esc(o)}" ${S.ans!==null?"disabled":""} class="${S.ans!==null?(o===p.x[0]?"ok":o===S.ans?"no":""):""}">${k+1}. ${esc(o)}</button>`).join("")}</div>
    ${S.ans!==null?`<p style="margin-top:12px">${S.ans===p.x[0]?"정답!":"아쉬워요."} <b>${esc(p.x[0])}</b> · <button class="mn-link" data-go="${esc(p.g.id)}">${esc(p.g.ko)}</button></p>${C.photoCredit(p.g,p.x)}<button class="mn-btn pri" data-next="1">${S.i+1>=S.qs.length?"결과 보기":"다음 문제"}</button>`:'<p class="mn-note">숫자 키 1~4로도 고를 수 있습니다.</p>'}</div>`}
  el.innerHTML=`<div class="mn"><div class="top"><span>멤버 퀴즈</span><span>사진이 있는 멤버만 출제</span></div><h1 class="title">멤버 퀴즈</h1><div class="mn-b">${body}<p class="mn-note">사진은 위키미디어 커먼즈 자료이며 출처·라이선스는 정답 공개 때 표시합니다. 기록은 이 브라우저에만 저장됩니다.</p></div></div>`;
  const again=()=>M.quiz(el,C);
  const pick=o=>{if(!S||S.ans!==null||S.i>=S.qs.length)return;S.ans=o;if(o===S.qs[S.i].p.x[0])S.score++;again()};
  el.onclick=e=>{const t=e.target.closest("button");if(!t)return;
    if(t.dataset.gen){gen=t.dataset.gen;S=null;again()}
    else if(t.dataset.start){start(C);again()}
    else if(t.dataset.reset){S=null;again()}
    else if(t.dataset.next){S.i++;S.ans=null;again()}
    else if(t.dataset.o!==undefined)pick(t.dataset.o);
    else if(t.dataset.go)C.goGroup(t.dataset.go)};
  el.tabIndex=-1;
  M.quiz.key=e=>{if(!S||e.ctrlKey||e.metaKey||e.altKey||e.target.closest("input,textarea"))return;const k=+e.key;if(k>=1&&k<=4&&S.qs[S.i]&&S.qs[S.i].opts[k-1]!==undefined)pick(S.qs[S.i].opts[k-1])};
};
})();
