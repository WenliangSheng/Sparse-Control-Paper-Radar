#!/usr/bin/env python3
"""Archive only sanitized radar_public_page output; never accept raw private rows."""
import argparse, json, re
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
TOPICS={"sparse","gain","budget","network","resilience","optimization"}
CURATED={"2610.09787","2607.03159","10.1016/j.ifacsc.2025.100308","10.1016/j.automatica.2025.112581","2507.18114","2507.19895","2612.12654","2511.13870","2606.23250","10.1109/tcns.2025.3620245","2407.09927","2611.00570","1111.6188"}
FIELDS={"id","title","authors","published","source","venue","topics","methods","url","added","kind","level","screening","screen_score","guide","why","review_basis"}
DATE=re.compile(r"^\d{4}-\d{2}-\d{2}$")
def build_record(p):
    if not isinstance(p,dict) or set(p)-FIELDS: raise ValueError("Use radar_public_page, never raw D1 rows")
    pid=str(p.get("id","")).lower()
    if re.fullmatch(r"\d{4}\.\d{4,5}",pid): url="https://arxiv.org/abs/"+pid
    elif re.fullmatch(r"10\.\d{4,9}/[a-z0-9._/:;()<>+-]+",pid,re.I): url="https://doi.org/"+pid
    else: raise ValueError("Invalid paper ID")
    added=str(p.get("added",""))
    if not DATE.fullmatch(added): raise ValueError("Invalid archive date")
    curated=p.get("kind")=="curated" and pid in CURATED
    screening=p.get("screening")
    if screening not in ("reviewed","candidate","low"): raise ValueError("Missing screening status")
    reviewed=screening=="reviewed" and (curated or p.get("review_basis") in ("abstract","fulltext","title"))
    if screening=="reviewed" and not reviewed: raise ValueError("Unverified review")
    out={k:str(p.get(k,""))[:n] for k,n in [("title",1000),("authors",4000),("published",30),("venue",500)]}
    out.update(id=pid,url=url,source="arXiv" if url.startswith("https://arxiv.org") else "期刊",added=added,topics=[t for t in p.get("topics",[]) if t in TOPICS],methods=[str(m)[:100] for m in p.get("methods",[]) if isinstance(m,str)][:30],kind="curated" if curated else "auto",screening=screening,screen_score=int(p.get("screen_score",0)),level=p.get("level") if reviewed and p.get("level") in ("core","related") else "discovered",guide=str(p.get("guide",""))[:2000] if reviewed else ("低相关记录（已退出默认视图）" if screening=="low" else "高相关候选，待 AI 摘要精筛。"),why=str(p.get("why",""))[:500] if reviewed else "")
    if reviewed and not curated: out["review_basis"]=p["review_basis"]
    return out
def save_json(path,obj):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
def refresh_status(raw):
    if raw.get("refresh_status"):
        x=raw["refresh_status"]
        return {k:x[k] for k in ("date","label","added","journal_ok","arxiv_ok","supplemental_added") if k in x}
    run=raw.get("status",{}).get("run")
    if not run:return None
    dt=datetime.fromisoformat(run["started_at"].replace("Z","+00:00")).astimezone(ZoneInfo("Asia/Shanghai")).date().isoformat()
    return dict(date=dt,label={"success":"成功","partial":"部分成功","failed":"失败","running":"处理中"}.get(run["status"],"未知"),added=int(run.get("added") or 0),journal_ok=int(run.get("journal_ok") or 0),arxiv_ok=int(run.get("arxiv_ok") or 0),supplemental_added=int(raw.get("supplemental_added") or 0))
def export(raw,out):
    if not isinstance(raw,dict) or not isinstance(raw.get("papers"),list): raise ValueError("Expected sanitized pages object")
    records=sorted({p["id"]:build_record(p) for p in raw["papers"]}.values(),key=lambda r:(r["added"],r["id"]),reverse=True)
    status=refresh_status(raw)
    counts={k:sum(r["screening"]==k for r in records) for k in ("reviewed","candidate","low")}
    aggregate={"schema_version":2,"count":len(records),"screening_counts":counts,"papers":records}
    if status:aggregate["refresh_status"]=status
    save_json(out/"papers.json",aggregate)
    dates=sorted({r["added"] for r in records},reverse=True)
    idx={"schema_version":2,"count":len(records),"screening_counts":counts,"dates":[{"date":d,"count":sum(r["added"]==d for r in records),"reviewed":sum(r["added"]==d and r["screening"]=="reviewed" for r in records),"path":d[:4]+"/"+d[5:7]+"/"+d+".json"} for d in dates]}
    if status:idx["refresh_status"]=status
    save_json(out/"index.json",idx)
    for d in dates:
        group=[r for r in records if r["added"]==d]
        save_json(out/d[:4]/d[5:7]/(d+".json"),{"schema_version":2,"date":d,"count":len(group),"papers":group})
    print("Exported",len(records),"public records:",counts,"status:",status)
if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("input",type=Path)
    parser.add_argument("--output",type=Path,default=Path("data"))
    args=parser.parse_args()
    export(json.loads(args.input.read_text(encoding="utf-8")),args.output)
