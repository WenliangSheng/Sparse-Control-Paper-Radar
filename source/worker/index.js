// All records and run history are persisted to the owner-private Site D1 database.
const topics=[
 {id:"all",name:"全部方向"},
 {id:"sparse",name:"稀疏与结构化控制",query:"sparse feedback control"},
 {id:"gain",name:"增益约束与稳定性",query:"feedback gain constraints stability"},
 {id:"budget",name:"输出反馈与测量预算",query:"static output feedback sensor selection"},
 {id:"network",name:"网络化与分布式控制",query:"distributed networked control"},
 {id:"resilience",name:"鲁棒性与链路失效",query:"resilient networked control link failure"},
 {id:"optimization",name:"非凸与近端优化",query:"nonconvex proximal ADMM"}
];
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function iso(d){return d.toISOString().slice(0,10)}
function offset(d,n){const x=new Date(d+"T12:00:00Z");x.setUTCDate(x.getUTCDate()+n);return iso(x)}
function cleanText(html){return String(html||"").replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim().slice(0,18000)}
function classify(title,abstract){const s=(title+" "+abstract).toLowerCase(),found=[];const has=(r)=>r.test(s);if(has(/(sparse|sparsity|structured|structure.constraint).{0,70}(feedback|controller|control|lqr)|(feedback|controller|control|lqr).{0,70}(sparse|sparsity|structured)/))found.push("sparse");if(has(/(gain|controller|feedback).{0,50}(bound|constraint|stabili[sz])|(gain constraint|stability.preserving)/))found.push("gain");if(has(/static output feedback|sensor selection|actuator selection|measurement budget|measurement selection|output feedback|sensing budget/))found.push("budget");if(has(/networked control|distributed control|decentralized control|decentralised control|communication topology|multi.agent control/))found.push("network");if(has(/link failure|communication failure|resilient control|fault.tolerant control|packet loss|robust control/))found.push("resilience");if(has(/(nonconvex|non.convex|nonsmooth|non.smooth|weakly convex).{0,120}(proximal|admm|palm|splitting|optimization)|(proximal|admm|palm).{0,120}(nonconvex|non.convex|nonsmooth|weakly convex)/))found.push("optimization");return found}
function methods(text){const patterns=[["ADMM",/\badmm\b|alternating direction method/i],["Proximal",/proximal/i],["PALM",/\bpalm\b|alternating linearized minimization/i],["LQR",/\blqr\b|linear.quadratic regulator/i],["LMI",/linear matrix inequalit|\blmi\b/i],["H₂",/h2|h₂/i],["L₀",/ℓ0|l0 norm/i],["Inertial",/inertial/i],["Policy search",/policy search|policy gradient/i]];return patterns.filter(([_,r])=>r.test(text)).map(([label])=>label)}
function normalizeCrossref(w){const title=cleanText(w.title?.[0]);const desc=cleanText(w.abstract);const tt=classify(title,desc);if(!title||!w.DOI||!tt.length)return null;const dp=w.published?.["date-parts"]?.[0]||w["published-online"]?.["date-parts"]?.[0]||w["published-print"]?.["date-parts"]?.[0];if(!dp?.[0])return null;const published=dp.map((n,i)=>i?String(n).padStart(2,"0"):String(n)).join("-");const au=(w.author||[]).map(a=>[a.given,a.family].filter(Boolean).join(" ")).filter(Boolean).join(", ");return {id:w.DOI.toLowerCase(),title,authors:au||"作者未收录",published,source:"期刊",venue:cleanText(w["container-title"]?.[0])||"Crossref 期刊元数据",topics:tt,methods:methods(title+" "+desc),level:"discovered",kind:"auto",guide:"依据标题或摘要与研究关键词进行匹配，尚未进行人工精读。",why:"匹配方向："+tt.map(t=>topics.find(x=>x.id===t)?.name).join("、")+"。建议先核对原文并判断与当前研究问题的实际关系。",abstract:desc,url:"https://doi.org/"+w.DOI,added:today()}}
function normalizeDataCite(row){const a=row.attributes||{},title=cleanText(a.titles?.[0]?.title),desc=cleanText((a.descriptions||[]).find(d=>d.descriptionType==="Abstract")?.description);const id=String(a.doi||row.id||"").match(/10\.48550\/arxiv\.(\d{4}\.\d{4,5})/i)?.[1];const tt=classify(title,desc);if(!id||!title||!tt.length)return null;const au=(a.creators||[]).map(c=>c.name||[c.givenName,c.familyName].filter(Boolean).join(" ")).filter(Boolean).join("; ");const pub=(a.dates||[]).find(d=>d.dateType==="Submitted")?.date||(a.dates||[]).find(d=>d.dateType==="Issued")?.date||String(a.publicationYear||"");return {id,title,authors:au||"作者未收录",published:pub.slice(0,10),source:"arXiv",venue:"arXiv · DataCite 元数据",topics:tt,methods:methods(title+" "+desc),level:"discovered",kind:"auto",guide:"通过 arXiv DOI 元数据的关键词匹配获得，尚未进行人工精读。",why:"匹配方向："+tt.map(t=>topics.find(x=>x.id===t)?.name).join("、")+"。请阅读原始预印本核对研究内容。",abstract:desc,url:"https://arxiv.org/abs/"+id,added:today()}}
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8"};
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const dateRE=/^\d{4}-\d{2}-\d{2}$/;
const curatedIds=new Set(curatedPapers.map(p=>p.id.toLowerCase()));
function normalizeRecord(p){if(!p||typeof p.id!=="string"||p.id.length>500||typeof p.title!=="string"||!p.title.trim()||typeof p.published!=="string"||!Array.isArray(p.topics)||!Array.isArray(p.methods))return null;let url;try{url=new URL(p.url);if(!["https:","http:"].includes(url.protocol))return null}catch{return null}
const string=(v,n=18000)=>String(v||"").slice(0,n);
return {id:p.id.toLowerCase(),title:string(p.title,1000),authors:string(p.authors,4000),published:string(p.published,30),source:p.source==="arXiv"?"arXiv":"期刊",venue:string(p.venue,500),topics:p.topics.filter(t=>topics.some(x=>x.id===t&&t!=="all")),methods:p.methods.filter(x=>typeof x==="string").slice(0,30).map(x=>x.slice(0,100)),level:["core","related","discovered"].includes(p.level)?p.level:"discovered",kind:p.kind==="curated"?"curated":"auto",guide:string(p.guide),why:string(p.why),abstract:string(p.abstract),url:url.href,added:dateRE.test(p.added||"")?p.added:today()}}
async function insert(db,papers){let count=0;const unique=new Map();for(const row of papers){const p=normalizeRecord(row);if(p&&!unique.has(p.id))unique.set(p.id,p)}const vals=[...unique.values()];for(let i=0;i<vals.length;i+=40){const batch=vals.slice(i,i+40).map(p=>db.prepare("INSERT OR IGNORE INTO papers(id,added,body) VALUES(?,?,?)").bind(p.id,p.added,JSON.stringify(p)));const results=await db.batch(batch);count+=results.reduce((n,x)=>n+(x.meta?.changes??0),0)}return count}
async function getStatus(db){const count=await db.prepare("SELECT COUNT(*) AS total FROM papers").first();const run=await db.prepare("SELECT * FROM refresh_runs ORDER BY started_at DESC LIMIT 1").first();const latest=await db.prepare("SELECT MAX(added) AS latest FROM papers").first();return {total:Number(count?.total||0),latest:latest?.latest||null,run:run||null,schedule:"每天北京时间 08:00",timezone:"Asia/Shanghai"}}
async function fetchJSON(url,accept){const signal=AbortSignal.timeout(13000);const r=await fetch(url,{signal,headers:{Accept:accept}});if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}
async function refresh(db){const started=new Date().toISOString(),runId=crypto.randomUUID();await db.prepare("INSERT INTO refresh_runs(id,started_at,status) VALUES(?,?,?)").bind(runId,started,"running").run();const queries=topics.slice(1).map(t=>t.query);const arxivQueries=['((sparse OR structured OR distributed OR networked OR resilient) AND (control OR feedback))','((nonconvex OR nonsmooth) AND (proximal OR ADMM OR PALM))','("output feedback" OR "sensor selection" OR "gain constraints" OR "link failure")'];let added=0,journal=0,arxiv=0,detail=[];
try{await insert(db,curatedPapers);const dt=today(),from=offset(dt,-30);
const jobs=queries.map(q=>async()=>{const u=new URL("https://api.crossref.org/works");u.searchParams.set("query.bibliographic",q);u.searchParams.set("filter","from-pub-date:"+from+",until-pub-date:"+dt+",type:journal-article");u.searchParams.set("rows","12");u.searchParams.set("sort","relevance");u.searchParams.set("select","DOI,title,author,abstract,container-title,published,published-online,published-print");const data=await fetchJSON(u,"application/json");if(!Array.isArray(data.message?.items))throw Error("invalid result");return {source:"journal",papers:data.message.items.map(normalizeCrossref).filter(Boolean)}}).concat(arxivQueries.map(q=>async()=>{const u=new URL("https://api.datacite.org/dois");u.searchParams.set("query","prefix:10.48550 AND created:["+from+" TO "+dt+"] AND titles.title:"+q);u.searchParams.set("page[size]","25");u.searchParams.set("sort","-created");const data=await fetchJSON(u,"application/vnd.api+json");if(!Array.isArray(data.data))throw Error("invalid result");return {source:"arxiv",papers:data.data.map(normalizeDataCite).filter(Boolean)}}));
for(let i=0;i<jobs.length;i+=3){const results=await Promise.allSettled(jobs.slice(i,i+3).map(f=>f()));for(const r of results){if(r.status==="fulfilled"){if(r.value.source==="journal")journal++;else arxiv++;added+=await insert(db,r.value.papers.filter(p=>!curatedIds.has(p.id.toLowerCase())))}else detail.push(String(r.reason?.message||"Source failed").slice(0,180))}}
const status=journal+arxiv===jobs.length?"success":journal+arxiv>0?"partial":"failed";await db.prepare("UPDATE refresh_runs SET completed_at=?,status=?,added=?,journal_ok=?,arxiv_ok=?,detail=? WHERE id=?").bind(new Date().toISOString(),status,added,journal,arxiv,detail.join("; "),runId).run();return {...await getStatus(db),added,journal_ok:journal,arxiv_ok:arxiv,status,run_id:runId}}
catch(e){await db.prepare("UPDATE refresh_runs SET completed_at=?,status=?,added=?,journal_ok=?,arxiv_ok=?,detail=? WHERE id=?").bind(new Date().toISOString(),"failed",added,journal,arxiv,String(e.message||e).slice(0,500),runId).run();return {...await getStatus(db),added,journal_ok:journal,arxiv_ok:arxiv,status:"failed",run_id:runId}}}
// Historical initialization is separate from the 30-day daily refresh.
// A request covers at most 92 days. Results are screened for research relevance;
// the collection date is still today, never the paper's publication date.
const historicalQueries=[
 ["journal","sparse structured feedback optimal control"],
 ["journal","elementwise feedback gain constraints control"],
 ["journal","static output feedback sensor selection actuator selection"],
 ["journal","networked distributed decentralized optimal control"],
 ["journal","resilient networked control link failure"],
 ["journal","nonconvex proximal gradient ADMM optimization"],
 ["arxiv",'(("sparse feedback" OR "sparse control" OR "structured control" OR "structured feedback" OR "sparse LQR" OR "gain constraints" OR "output feedback") AND (control OR feedback OR LQR))'],
 ["arxiv",'(("networked control" OR "distributed control" OR "decentralized control" OR "fault tolerant control" OR "resilient control" OR "sensor selection" OR "actuator selection") AND (control OR controller OR feedback))'],
 ["arxiv",'((nonconvex OR nonsmooth OR "weakly convex") AND (proximal OR ADMM OR PALM OR "splitting algorithm"))']
];
function historicalMatch(p,from,until){
 const published=String(p.published||"");
 if(!/^\d{4}(-\d{2})?(-\d{2})?$/.test(published))return false;
 // Partial publication dates overlap instead of incorrectly excluding a month/year.
 const lo=published.length===4?published+"-01-01":published.length===7?published+"-01":published;
 const hi=published.length===4?published+"-12-31":published.length===7?published+"-31":published;
 if(hi<from||lo>until)return false;
 const t=p.title.toLowerCase(),a=(p.abstract||"").toLowerCase();
 if(/\b(llm|large language model|image generation|visual critique|counselor|structured light|text generation|instruction tuning)\b/.test(t))return false;
 const ctl=/\b(control|controller|feedback|lqr|stabili[sz]\w*|regulator|stabilization)\b/;
 const s=/\b(sparse|sparsity|structured|structure.constraint|structure.constrained|sparsification)\b/;
 const opt=/\b(proximal|admm|palm|alternating direction|splitting|prox-linear)\b/;
 const nc=/\b(nonconvex|non.convex|nonsmooth|non.smooth|weakly convex)\b/;
 const exact=/(gain (?:bound|constraint|constrained|limit)|elementwise|static output.feedback|sensor selection|actuator selection|measurement budget|sensing budget|networked control|distributed control|decentralized control|decentralised control|resilient control|fault.tolerant control|link failure|communication failure|communication constraints|communication topology)/;
 return (ctl.test(t)&&(s.test(t)||exact.test(t)))||(ctl.test(t)&&/optimal|linear.quadratic|feedback|stabili[sz]/.test(t)&&(s.test(a)||exact.test(a))&&p.topics.some(x=>["sparse","gain","budget","network","resilience"].includes(x)))||(opt.test(t)&&(nc.test(t)||nc.test(a)))||(nc.test(t)&&opt.test(t+" "+a));
}
async function historicalBackfill(db,from,until,source){
 const jobs=historicalQueries.filter(([s])=>source===s);
 const details=[];let added=0,matched=0;
 // Only known queries from this source are allowed. Parallelism is bounded.
 for(let i=0;i<jobs.length;i+=3){
  const batch=await Promise.allSettled(jobs.slice(i,i+3).map(async([src,q])=>{
   let u,rows,total,papers;
   if(src==="journal"){
    u=new URL("https://api.crossref.org/works");
    u.searchParams.set("query.bibliographic",q);
    u.searchParams.set("filter","from-pub-date:"+from+",until-pub-date:"+until+",type:journal-article");
    u.searchParams.set("rows","35");u.searchParams.set("sort","relevance");
    u.searchParams.set("select","DOI,title,author,abstract,container-title,published,published-online,published-print");
    const data=await fetchJSON(u,"application/json");
    if(!Array.isArray(data.message?.items))throw Error("invalid Crossref response");
    rows=data.message.items.length;total=data.message["total-results"];papers=data.message.items.map(normalizeCrossref).filter(Boolean);
   }else{
    u=new URL("https://api.datacite.org/dois");
    u.searchParams.set("query","prefix:10.48550 AND created:["+from+" TO "+until+"] AND titles.title:"+q);
    u.searchParams.set("page[size]","70");u.searchParams.set("sort","-created");
    const data=await fetchJSON(u,"application/vnd.api+json");
    if(!Array.isArray(data.data))throw Error("invalid DataCite response");
    rows=data.data.length;total=data.meta?.total;papers=data.data.map(normalizeDataCite).filter(Boolean);
   }
   papers=papers.filter(p=>!curatedIds.has(p.id.toLowerCase())&&historicalMatch(p,from,until));
   return {query:q,returned:rows,total:total??null,papers};
  }));
  for(let j=0;j<batch.length;j++){
   const r=batch[j];
   if(r.status==="rejected"){details.push({query:jobs[i+j][1],status:"failed",error:String(r.reason?.message||r.reason).slice(0,200)});continue}
   const v=r.value,n=await insert(db,v.papers);added+=n;matched+=v.papers.length;
   details.push({query:v.query,status:"success",returned:v.returned,total:v.total,matched:v.papers.length,added:n});
  }
 }
 const ok=details.filter(d=>d.status==="success").length;
 return {source,from,until,added,matched,status:ok===jobs.length?"success":ok?"partial":"failed",queries_ok:ok,queries_total:jobs.length,details,total:(await getStatus(db)).total};
}
export default {async fetch(request,env){const u=new URL(request.url),path=u.pathname,method=request.method;if(path.startsWith("/api/")){
// Site's owner-private platform dispatch authorizes both signed-in visitor and service caller.
// Reject browser-origin cross-site writes in addition to the Site-level access gate.
if(method==="POST"&&request.headers.has("origin")&&request.headers.get("origin")!==u.origin)return json({error:"Origin mismatch"},403);
const db=env.DB;if(!db)return json({error:"Database unavailable"},503);
try{
if(path==="/api/status"&&method==="GET")return json(await getStatus(db));
if(path==="/api/papers"&&(method==="GET"||method==="POST")){const after=method==="POST"?(await request.json()).after||"":u.searchParams.get("after")||"";if(typeof after!=="string"||after.length>500)return json({error:"Invalid cursor"},400);const {results}=await db.prepare("SELECT id,body FROM papers WHERE id > ? ORDER BY id LIMIT 301").bind(after).all();const page=results.slice(0,300);return json({papers:page.map(x=>JSON.parse(x.body)),next:results.length>300?page.at(-1).id:null})}
if(path==="/api/import"&&method==="POST"){const len=Number(request.headers.get("content-length")||0);if(len>5000000)return json({error:"File too large"},413);const body=await request.json();if(!Array.isArray(body.papers)||body.papers.length>300)return json({error:"Expected up to 300 records"},400);const count=await insert(db,body.papers.filter(x=>x&&typeof x.id==="string"&&!curatedIds.has(x.id.toLowerCase())));return json({added:count,total:(await getStatus(db)).total})}
if(path==="/api/backfill"&&method==="POST"){
 const {from,until,source}=await request.json();
 const a=typeof from==="string"&&dateRE.test(from)?new Date(from+"T00:00:00Z"):null,b=typeof until==="string"&&dateRE.test(until)?new Date(until+"T00:00:00Z"):null;
 if(!a||!b||!Number.isFinite(+a)||!Number.isFinite(+b)||iso(a)!==from||iso(b)!==until||b<a||(+b-+a)>92*86400000||until>today()||!["journal","arxiv"].includes(source))return json({error:"Expected valid from/until dates spanning at most 92 days and journal/arxiv source"},400);
 const result=await historicalBackfill(db,from,until,source);return json(result,result.status==="failed"?502:200);
}
if(path==="/api/refresh"&&method==="POST"){const result=await refresh(db);return json(result,result.status==="failed"?502:200)}
return json({error:"Not found"},404)
}catch(e){console.error("API error",String(e.message||e));return json({error:"Database operation failed"},500)}}
if(method!=="GET"&&method!=="HEAD")return new Response("Method not allowed",{status:405});
const match=path==="/"?"/index.html":path;const asset=ASSETS[match];if(typeof asset!=="string")return new Response("Not found",{status:404});const ext=match.slice(match.lastIndexOf("."));return new Response(method==="HEAD"?null:asset,{headers:{"Content-Type":mime[ext]||"text/plain","Cache-Control":"no-cache","X-Content-Type-Options":"nosniff"}})
}};
