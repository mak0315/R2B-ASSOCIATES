"""Run once after you have a domain:  python set-domain.py https://www.yoursite.com"""
import sys, pathlib
if len(sys.argv) != 2 or not sys.argv[1].startswith("https://"):
    sys.exit("Usage: python set-domain.py https://www.yoursite.com")
new = sys.argv[1].rstrip("/")
here = pathlib.Path(__file__).resolve().parent
n = 0
for f in here.rglob("*"):
    if f.suffix in {".html", ".xml", ".txt"}:
        t = f.read_text(encoding="utf-8")
        if "https://YOUR-DOMAIN.com" in t:
            f.write_text(t.replace("https://YOUR-DOMAIN.com", new), encoding="utf-8"); n += 1
print(f"Updated {n} files")
