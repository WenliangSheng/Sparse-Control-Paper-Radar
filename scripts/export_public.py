#!/usr/bin/env python3
"""Export PUBLIC bibliographic metadata. Never publish raw database rows."""
import argparse, json, re
from pathlib import Path
TOPICS={"sparse":"稀疏与结构化控制","gain":"增益约束与稳定性","budget":"输出反馈与测量预算","network":"网络化与分布式控制","resilience":"鲁棒性与链路失效","optimization":"非凸与近端优化"}
CURATED={"2610.09787","2607.03159","10.1016/j.ifacsc.2025.100308","10.1016/j.automatica.2025.112581","2507.18114","2507.19895","2612.12654","2511.13870","2606.23250","10.1109/tcns.2025.3620245","2407.09927","2611.00570","1111.6188"}
AUTO_GUIDES={"依据标题或摘要与研究关键词进行匹配，尚未进行人工精读。","通过 arXiv DOI 元数据的关键词匹配获得，尚未进行人工精读。"}
DATE=re.compile(r"^\d{4}-\d{2}-\d{2}$")
def build_record(p):
    """Only originally curated known IDs and system-generated metadata, not private/manual imports."""
    if not isinstance(p,dict): return None
    pid=str(p.get("id","")).lower()
    is_curated=p.get("kind")=="curated" and pid in CURATED
    is_auto=p.get("kind")=="auto" and p.get("guide") in AUTO_GUIDES
    if not (is_curated or is_auto): return None
    if re.fullmatch(r"\d{4}\.\d{4,5}",pid):
        url="https://arxiv.org/abs/"+pid
    elif re.fullmatch(r"10\.\d{4,9}/[a-z0-9._/:;()<>+-]+",pid,re.I):
        url="https://doi.org/"+pid
    else: return None
    added=str(p.get("added",""))
    if not DATE.fullmatch(added): return None
    topics=[t for t in p.get("topics",[]) if t in TOPICS]
    # Retain only bibliographic metadata and known seed editorial guides. Never export private notes,
    # original abstracts, tailored relevance reasoning, saved status, or authentication data.
    result={k:str(p.get(k,""))[:n] for k,n in [("title",1000),("authors",4000),("published",30),("venue",500)]}
    result.update(id=pid,url=url,source="arXiv" if url.startswith("https://arxiv.org") and p.get("source")=="arXiv" else "期刊",topics=topics,methods=[str(m)[:100] for m in p.get("methods",[]) if isinstance(m,str)][:30],kind="curated" if is_curated else "auto",level=p["level"] if is_curated and p.get("level") in ("core","related") else "discovered",added=added)
    result["guide"]=str(p.get("guide","")) if is_curated else "基于公开标题或摘要进行关键词匹配，尚未精读。"
    result["why"]="涉及研究方向："+("、".join(TOPICS[t] for t in topics) if topics else "控制与优化")+"；请结合原文判断适用范围。"
    return result
def save_json(path,obj):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
def export(raw,out):
    rows=raw["papers"] if isinstance(raw,dict) else raw
    recs={}
    for p in rows:
        r=build_record(p)
        if r: recs[r["id"]]=r
    records=sorted(recs.values(),key=lambda r:(r["added"],r["id"]),reverse=True)
    save_json(out/"papers.json",{"schema_version":1,"count":len(records),"papers":records})
    dates=sorted({r["added"] for r in records},reverse=True)
    save_json(out/"index.json",{"schema_version":1,"count":len(records),"dates":[{"date":d,"count":sum(r["added"]==d for r in records),"path":d[:4]+"/"+d[5:7]+"/"+d+".json"} for d in dates]})
    for d in dates:
        papers=[r for r in records if r["added"]==d]
        save_json(out/d[:4]/d[5:7]/(d+".json"),{"schema_version":1,"date":d,"count":len(papers),"papers":papers})
    print(f"Exported {len(records)} public records, omitted {len(rows)-len(records)} non-public/duplicate records.")
    return records
if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("input",type=Path)
    parser.add_argument("--output",type=Path,default=Path("data"))
    args=parser.parse_args()
    export(json.loads(args.input.read_text(encoding="utf-8")),args.output)
