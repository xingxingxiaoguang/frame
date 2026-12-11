import re, os, sys, urllib.request, concurrent.futures as cf
BASE = "https://api.geminironin.com/modules/free-sequence/"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
OUT = "module"
os.makedirs(OUT, exist_ok=True)
imp_re = re.compile(r'(?:from|import)\s*\(?\s*["\']([^"\']+\.(?:js|css|wasm|png|json))["\']')
def url_for(rel, parent):
    # rel like "../78079857a09f8701/preload-runtime.js" relative to modules/free-sequence/<ver>/file.js
    parts = parent.split("/")[:-1]  # dir of the importing file, e.g. ['aa24c5d84c7c4a57']
    for seg in rel.split("/"):
        if seg == "..": parts.pop()
        elif seg in ("", "."): pass
        else: parts.append(seg)
    return "/".join(parts)
def fetch(path):
    dest = os.path.join(OUT, path.replace("/", "__"))
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return path, dest
    req = urllib.request.Request(BASE + path, headers={"User-Agent": UA, "Referer": "https://frameronin.com/api-image"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            data = r.read()
    except Exception as e:
        print("FAIL", path, e); return path, None
    open(dest, "wb").write(data)
    return path, dest
seen=set(); queue=["aa24c5d84c7c4a57/free-sequence.js"]
while queue:
    batch = [q for q in queue if q not in seen]; queue=[]
    for q in batch: seen.add(q)
    with cf.ThreadPoolExecutor(8) as ex:
        results = list(ex.map(fetch, batch))
    for path, dest in results:
        if not dest: continue
        if not path.endswith(".js"): continue
        try: s = open(dest, encoding="utf-8", errors="replace").read()
        except Exception as e: print("ERR read", path, e); continue
        for m in imp_re.finditer(s):
            dep = url_for(m.group(1), path)
            if dep not in seen: queue.append(dep)
print("done; files:", len(os.listdir(OUT)))
