# Prüfsumme des Startskripts in index.html neu berechnen (Sicherheitsregel CSP)
import re, hashlib, base64
s = open('index.html').read(); j = re.search(r'<script>(.*?)</script>', s, re.S).group(1)
open('index.html', 'w').write(re.sub(r"sha256-[^']+", 'sha256-' + base64.b64encode(hashlib.sha256(j.encode()).digest()).decode(), s))
