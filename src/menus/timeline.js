/* 세대 연표: 팀별 데뷔~해체(또는 현재) 활동 기간을 막대로 비교 */
(()=>{
const M=window.GG_MENUS=window.GG_MENUS||{};
let F={gen:"all",st:"all"};
const frac=s=>{if(!s||!/^\d{4}/.test(s))return null;const p=s.split("-");return +p[0]+((+p[1]||1)-1)/12};
M.timeline=function(el,C){
  const {esc,today:T}=C;const now=T.getFullYear()+T.getMonth()/12;
  const rows=C.D.map(g=>{const s=frac(g.debut),e=frac(g.end);return{g,s,e:e!=null?e:(g.st==="활동"?now:null)}}).filter(r=>r.s!=null&&(F.gen==="all"||r.g.gen===+F.gen)&&(F.st==="all"||r.g.st===F.st)).sort((a,b)=>a.s-b.s||C.ko.compare(a.g.ko,b.g.ko));
  const min=1995,max=Math.ceil(now)+1,span=max-min,pc=v=>((v-min)/span*100).toFixed(2)+"%";
  const ticks=[];for(let y=1995;y<=max;y+=5)ticks.push(y);
  const chips=(key,list,lbl)=>`<div class="mn-chips" role="group"><b>${lbl}</b>${list.map(([v,l])=>`<button class="mn-chip${String(F[key])===String(v)?" on":""}" data-k="${key}" data-v="${v}" aria-pressed="${String(F[key])===String(v)}">${l}</button>`).join("")}</div>`;
  el.innerHTML=`<div class="mn"><div class="top"><span>세대 연표</span><span>${rows.length}팀</span></div><h1 class="title">세대 연표</h1><div class="mn-b">
  ${chips("gen",[["all","전체"],[1,"1세대"],[2,"2세대"],[3,"3세대"],[4,"4세대"],[5,"5세대"]],"세대")}${chips("st",[["all","전체"],["활동","활동"],["중단","중단"],["해체","해체"]],"상태")}
  <div class="tl-r"><span></span><div class="tl-ax" aria-hidden="true">${ticks.map(y=>`<span style="left:${pc(y)}">${y}</span>`).join("")}</div></div>
  ${rows.length?rows.map(({g,s,e})=>{const cls=C.dotCls(g)||"",bar=e!=null?`<i class="${cls}" style="left:${pc(s)};width:${Math.max(0.8,(e-s)/span*100).toFixed(2)}%"></i>`:`<i class="unk" style="left:${pc(s)}"></i>`;
    const yrs=e!=null?Math.max(0,Math.round(e-s)):null;
    return `<div class="tl-r"><button class="tl-g" data-go="${esc(g.id)}" title="${esc(g.ko)} 프로필로 이동">${esc(g.ko)}<small>${g.gen}세대</small></button><div class="tl-t" title="${esc(g.ko)}: ${esc(C.yy(g.debut))} ~ ${g.end?esc(C.yy(g.end)):(g.st==="활동"?"현재":"종료 시점 미확인")}${yrs!=null?" (약 "+yrs+"년)":""}">${bar}</div></div>`}).join(""):'<p class="mn-empty">조건에 맞는 그룹이 없습니다.</p>'}
  <p class="lgd"><span><i style="background:var(--on)"></i>활동</span><span><i style="background:var(--pause)"></i>중단</span><span><i style="background:#555"></i>해체</span><span><i style="border:2px solid #555"></i>종료 시점 미확인(데뷔만 표시)</span></p>
  <p class="mn-note">상세 프로필이 있는 ${C.D.length}팀 기준입니다. 막대에 마우스를 올리면 기간이 보이고, 이름을 누르면 그룹 프로필로 이동합니다.</p></div></div>`;
  el.onclick=e=>{const t=e.target.closest("button");if(!t)return;if(t.dataset.k){F[t.dataset.k]=t.dataset.v;M.timeline(el,C)}else if(t.dataset.go)C.goGroup(t.dataset.go)};
};
})();
