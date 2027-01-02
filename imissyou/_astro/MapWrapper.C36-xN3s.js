const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/TicketMap.DScgtfEA.js","_astro/rolldown-runtime.BLXQ4ufn.js","_astro/installCanvasRenderer.CiAr9hUF.js","_astro/react.BtYpAJzN.js","_astro/urlUtils.D4t9dA_X.js","_astro/blog.config.CB4-M2bM.js","_astro/ticketUtils.DYaxcVP9.js","_astro/jsx-runtime.B9XkST9B.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.BtYpAJzN.js";import{n}from"./index.esm.BKSFp9aL.js";import{n as i,r,t as l}from"./jsx-runtime.B9XkST9B.js";import{o,t as m}from"./preload-helper.dF1dpgFn.js";import{t as u}from"./useEditorAuth.DoR8Iw4z.js";import{a,c,n as d,o as f,r as p,s,t as h}from"./ticketUtils.DYaxcVP9.js";import{n as g,t as _}from"./travels.C4jIHvH1.js";var v=e(t(),1),y=l(),b=`▸`,x={plane:`translation:travel.transportPlane`,train:`translation:travel.transportTrain`,"high-speed-train":`translation:travel.transportHighSpeedTrain`,subway:`translation:travel.transportSubway`,car:`translation:travel.transportCar`,ship:`translation:travel.transportShip`},S=({records:e,activeId:t,onHover:n,onPick:i})=>{let{t:l}=r(),o=v.useMemo(()=>{let t=[...e].sort((e,t)=>new Date(t.date).getTime()-new Date(e.date).getTime()),n=[];return t.forEach(e=>{let t=(e.date||``).slice(0,4)||`—`,i=n.find(e=>e.year===t);i?i.items.push(e):n.push({year:t,items:[e]})}),n},[e]);return y.jsx(`div`,{className:`tk-list`,children:o.map(e=>y.jsxs(`section`,{className:`tk-year`,children:[y.jsxs(`header`,{className:`tk-yhead`,children:[y.jsx(`span`,{className:`tk-y`,children:e.year}),y.jsx(`span`,{className:`tk-c`,children:e.items.length})]}),e.items.map(e=>{let r=h(e),o=c(e),m=a(e),u=t===e.id,s=f(e),g=!!e.visits?.length,_=s[s.length-1]||e.date,S=g?s.slice(0,-1):[];return y.jsxs(`article`,{"data-id":e.id,className:`tk-card${u?` is-on`:``}`,onMouseEnter:()=>n(e.id),onMouseLeave:()=>n(null),onClick:()=>i(e.id),children:[y.jsxs(`div`,{className:`tk-main`,children:[y.jsx(`div`,{className:`tk-row1`,children:r.map((e,t)=>y.jsxs(v.Fragment,{children:[t>0&&y.jsx(`span`,{className:`tk-sep`,children:`/`}),y.jsx(`span`,{className:e.up?`tk-up`:`tk-nm`,children:e.text})]},t))}),o&&y.jsxs(`div`,{className:`tk-row2`,children:[b,` `,l(x[o]||`translation:travel.transportOther`)]}),S.length>0&&y.jsxs(`div`,{className:`tk-row2 tk-more`,children:[l(`translation:travel.more`,{n:S.length}),y.jsx(`span`,{className:`tk-mdots`,children:S.map(e=>e.slice(5).replace(`-`,`.`)).join(` · `)})]}),m&&y.jsx(`p`,{className:`tk-p`,children:m})]}),y.jsxs(`div`,{className:`tk-stub`,children:[y.jsx(`span`,{className:`tk-date`,children:p(_)}),y.jsx(`span`,{className:`tk-stay`,children:s.length>1?l(`translation:travel.times`,{n:s.length}):l(`translation:travel.stay`,{n:d(e)})})]})]},e.id)})]},e.year))})},C=v.lazy(()=>m(()=>import(`./TicketMap.DScgtfEA.js`),__vite__mapDeps([0,1,2,3,4,5,6,7]))),w={plane:`translation:travel.transportPlane`,train:`translation:travel.transportTrain`,"high-speed-train":`translation:travel.transportHighSpeedTrain`,subway:`translation:travel.transportSubway`,car:`translation:travel.transportCar`,ship:`translation:travel.transportShip`},T=`
.tk-page{
  --tk-bg:#ffffff; --tk-fg:#111111; --tk-muted:#8b8b8b; --tk-line:#e4e4e4; --tk-visited:#d8d8d8;
  --tk-serif:"Songti SC","Noto Serif SC","Source Han Serif SC",Georgia,"Times New Roman",serif;
  --tk-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
  background:var(--tk-bg); color:var(--tk-fg);
}
.dark .tk-page{
  --tk-bg:#0a0a0a; --tk-fg:#ededed; --tk-muted:#8a8a8a; --tk-line:#242424; --tk-visited:#242424;
}
.tk-bar{
  display:flex; align-items:center; gap:14px; height:42px; padding:0 20px;
  border-bottom:1px solid var(--tk-line);
  font:10px/1 var(--tk-mono); letter-spacing:.12em; color:var(--tk-muted);
}
.tk-bar-nums{display:flex; gap:16px; align-items:baseline; margin-left:auto}
.tk-bar-nums b{font:400 12px/1 var(--tk-serif); color:var(--tk-fg); margin-right:4px}
.tk-edit{
  margin-left:16px; padding:5px 9px; border:1px solid var(--tk-line); background:none;
  color:var(--tk-muted); font:9px/1 var(--tk-mono); letter-spacing:.12em; cursor:pointer;
}
.tk-edit:hover{color:var(--tk-fg); border-color:var(--tk-fg)}

.tk-stage{
  display:grid; grid-template-columns:minmax(0,1fr) 348px;
  height:calc(100dvh - 136px); min-height:520px;
}
.tk-mapwrap{position:relative; overflow:hidden}
.tk-mapwrap::before{
  content:""; position:absolute; inset:0; pointer-events:none;
  background-image:
    linear-gradient(to right, var(--tk-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--tk-line) 1px, transparent 1px);
  background-size:92px 92px; opacity:.45;
}
.tk-canvas{position:absolute; inset:0; z-index:1}
.tk-readout{
  position:absolute; left:24px; top:20px; z-index:2; pointer-events:none;
  max-width:min(520px,58%);
}
.tk-ro-place{font:400 30px/1.15 var(--tk-serif); letter-spacing:.01em}
.tk-ro-meta{
  margin-top:9px; font:9px/1.6 var(--tk-mono); letter-spacing:.12em;
  color:var(--tk-muted); text-transform:uppercase;
}
.tk-ro-note{
  margin-top:12px; max-width:46ch; color:var(--tk-muted);
  font:12.5px/1.85 var(--tk-serif);
  display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden;
}
.tk-ro-note:empty{display:none}

.tk-index{
  border-left:1px solid var(--tk-line); overflow-y:auto; overscroll-behavior:contain;
  scrollbar-width:thin;
}
.tk-yhead{
  position:sticky; top:0; z-index:2; display:flex; align-items:baseline;
  justify-content:space-between; padding:18px 18px 10px; background:var(--tk-bg);
}
.tk-y{font:400 26px/1 var(--tk-serif)}
.tk-c{font:9px/1 var(--tk-mono); letter-spacing:.1em; color:var(--tk-muted)}

.tk-card{
  display:grid; grid-template-columns:minmax(0,1fr) 76px; min-height:104px;
  margin:0 16px 12px; border:1px solid var(--tk-line); background:var(--tk-bg);
  cursor:pointer; transition:border-color .16s ease;
}
.tk-card:hover,.tk-card.is-on{border-color:var(--tk-fg)}
.tk-main{padding:13px 14px 14px; min-height:74px}
.tk-row1{font:400 19px/1.25 var(--tk-serif)}
.tk-row1 .tk-up{color:var(--tk-muted)}
.tk-sep{opacity:.38; margin:0 6px}
.tk-row2{
  margin-top:7px; font:9.5px/1.5 var(--tk-mono); letter-spacing:.1em;
  color:var(--tk-muted); text-transform:uppercase;
}
.tk-more{text-transform:none; letter-spacing:.02em; font-size:9px}
.tk-mdots{margin-left:6px; opacity:.72}
.tk-p{
  margin:8px 0 0; color:var(--tk-muted); font:12px/1.8 var(--tk-serif);
  display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;
}
.tk-stub{
  border-left:1px dashed var(--tk-line); padding:13px 10px;
  display:flex; flex-direction:column; align-items:flex-end;
  justify-content:space-between; text-align:right;
}
.tk-date{font:9px/1.5 var(--tk-mono); letter-spacing:.04em; color:var(--tk-muted)}
.tk-stay{font:9px/1.5 var(--tk-mono); letter-spacing:.08em; color:var(--tk-muted); white-space:nowrap}

.tk-legend{display:flex; align-items:center; gap:16px}
.tk-legend span{display:inline-flex; align-items:center; gap:6px}
.tk-lg-dot{width:5px; height:5px; border-radius:50%; background:var(--tk-fg)}
.tk-lg-area{width:9px; height:9px; background:var(--tk-visited); border:1px solid var(--tk-line)}
.tk-lg-ring{width:9px; height:9px; border-radius:50%; border:1px solid var(--tk-fg)}

.tk-foot{
  display:flex; align-items:center; justify-content:space-between; gap:16px; padding:9px 20px;
  border-top:1px solid var(--tk-line);
  font:9px/1.4 var(--tk-mono); letter-spacing:.08em; color:var(--tk-muted);
}
.tk-foot a{color:inherit; text-decoration:none; border-bottom:1px solid var(--tk-line)}
.tk-foot a:hover{color:var(--tk-fg)}

.tk-fallback{position:absolute; inset:0; display:grid; place-items:center}

@media (max-width:900px){
  .tk-bar{height:38px; padding:0 14px; gap:12px}
  .tk-bar-nums{gap:12px; margin-left:0}
  .tk-stage{display:block; height:auto; min-height:0}
  .tk-mapwrap{
    position:sticky; top:64px; z-index:5; height:40vh; min-height:240px;
    border-bottom:1px solid var(--tk-line); background:var(--tk-bg);
  }
  .tk-index{border-left:0; overflow:visible}
  .tk-readout{left:14px; top:12px; max-width:calc(100% - 28px)}
  .tk-ro-place{font-size:24px}
  .tk-ro-note{display:none}
  .tk-yhead{position:static; padding:14px 14px 8px}
  .tk-y{font-size:21px}
  .tk-card{grid-template-columns:minmax(0,1fr); min-height:0; margin:0 12px 10px}
  .tk-main{min-height:62px; padding:12px 13px 11px}
  .tk-row1{font-size:18px}
  .tk-stub{
    border-left:0; border-top:1px dashed var(--tk-line);
    flex-direction:row; align-items:baseline; justify-content:space-between;
    padding:7px 13px 8px; text-align:left;
  }
  .tk-foot{padding:7px 12px; gap:10px; font-size:8px; letter-spacing:.04em}
  .tk-legend{gap:11px; flex:none}
  .tk-legend span{white-space:nowrap; gap:5px}
  .tk-src{white-space:nowrap; flex:none}
  .tk-src-pre,.tk-src-post{display:none}
}
`,E=()=>{let{t:e}=r(),[t]=v.useState(()=>{let e=_.default||_;return Array.isArray(e)?e:[]}),n=u(),i=v.useMemo(()=>t.filter(e=>e.visible!==!1&&f(e).length>0),[t]),l=v.useMemo(()=>s(i),[i]),m=v.useMemo(()=>[...i].sort((e,t)=>new Date(t.date).getTime()-new Date(e.date).getTime())[0]?.id??null,[i]),[b,x]=v.useState(m),[E,D]=v.useState(null),O=v.useRef(null);v.useEffect(()=>{x(m)},[m]);let k=v.useCallback(e=>{x(e),D(t=>t===e?null:e)},[]),A=v.useCallback(e=>{e&&x(e)},[]);v.useEffect(()=>{let e=0,t=()=>{e=0;let t=O.current?.querySelectorAll(`.tk-card`);if(!t||t.length===0)return;let n=window.matchMedia(`(max-width: 900px)`).matches,i;i=n?(document.querySelector(`.tk-mapwrap`)?.getBoundingClientRect().bottom??0)+8:(O.current?.getBoundingClientRect().top??0)+8;let r=null;if(t.forEach(e=>{e.getBoundingClientRect().top<=i&&(r=e.dataset.id??null)}),r){let e=r;x(t=>t===e?t:e),D(e=>e===null?e:null)}},n=()=>{e||=requestAnimationFrame(t)};window.addEventListener(`scroll`,n,{passive:!0});let i=O.current;return i?.addEventListener(`scroll`,n,{passive:!0}),()=>{window.removeEventListener(`scroll`,n),i?.removeEventListener(`scroll`,n),e&&cancelAnimationFrame(e)}},[]);let j=v.useMemo(()=>i.find(e=>e.id===b)||null,[i,b]),M=j?h(j):[],N=j?c(j):null,P=j?f(j):[],F=P[P.length-1]||j?.date||``,I=j?[P.length>1?e(`translation:travel.times`,{n:P.length}):e(`translation:travel.stay`,{n:d(j)}),p(F),M[0]?.text,N?e(w[N]):null].filter(Boolean).join(` · `):``;return y.jsxs(`div`,{className:`tk-page`,children:[y.jsx(`style`,{children:T}),y.jsxs(`div`,{className:`tk-bar`,children:[y.jsxs(`div`,{className:`tk-bar-nums`,children:[y.jsxs(`span`,{children:[y.jsx(`b`,{children:l.places}),e(`translation:travel.statPlaces`)]}),y.jsxs(`span`,{children:[y.jsx(`b`,{children:l.provinces}),e(`translation:travel.statProvinces`)]}),y.jsxs(`span`,{children:[y.jsx(`b`,{children:l.years}),e(`translation:travel.statYears`)]})]}),n&&y.jsx(`button`,{className:`tk-edit`,onClick:()=>{window.location.href=o()},children:e(`translation:travel.editTravel`)})]}),y.jsxs(`div`,{className:`tk-stage`,children:[y.jsxs(`section`,{className:`tk-mapwrap`,children:[y.jsxs(`div`,{className:`tk-readout`,children:[y.jsx(`div`,{className:`tk-ro-place`,children:j?.location.name||`—`}),y.jsx(`div`,{className:`tk-ro-meta`,children:I}),j&&a(j)&&y.jsx(`p`,{className:`tk-ro-note`,children:a(j)})]}),y.jsx(v.Suspense,{fallback:y.jsx(`div`,{className:`tk-fallback`,children:y.jsx(g,{variant:`radar`})}),children:y.jsx(C,{records:i,activeId:b,focusId:E,onPick:k,onHover:A})})]}),y.jsx(`aside`,{className:`tk-index`,ref:O,children:y.jsx(S,{records:i,activeId:b,onHover:A,onPick:k})})]}),y.jsxs(`div`,{className:`tk-foot`,children:[y.jsxs(`div`,{className:`tk-legend`,children:[y.jsxs(`span`,{children:[y.jsx(`i`,{className:`tk-lg-dot`}),e(`translation:travel.footprints`)]}),y.jsxs(`span`,{children:[y.jsx(`i`,{className:`tk-lg-area`}),e(`translation:travel.visitedProvince`)]}),y.jsxs(`span`,{children:[y.jsx(`i`,{className:`tk-lg-ring`}),e(`translation:travel.currentPoint`)]})]}),y.jsxs(`span`,{className:`tk-src`,children:[y.jsx(`span`,{className:`tk-src-pre`,children:`地图数据 `}),y.jsx(`a`,{href:`https://datav.aliyun.com/portal/school/atlas/area_selector`,target:`_blank`,rel:`noopener noreferrer`,children:`DataV.GeoAtlas`}),y.jsx(`span`,{className:`tk-src-post`,children:` · 感谢阿里云`})]})]})]})},D=()=>y.jsx(n,{children:y.jsx(i,{children:y.jsx(E,{})})});export{D as default};