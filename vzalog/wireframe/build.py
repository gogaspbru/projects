from pathlib import Path
import zipfile
keys='index projects investors risks borrowers partners about news blog docs contacts login'.split()
css=Path('style.css').read_text()
js=Path('app.js').read_text()
def make(k,single):
 style='<style>'+css+'</style>' if single else '<link rel="stylesheet" href="style.css">'
 code='<script>'+js+'</script>' if single else '<script src="app.js"></script>'
 return f'''<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ВЗАЛОГ</title>{style}</head><body data-mode="2"><div id="root"></div><dialog id="modal" aria-labelledby="heading"></dialog><div id="toast" role="status"></div><script>const single={str(single).lower()},initial="{k}"</script>{code}</body></html>'''
for k in keys:Path(k+'.html').write_text(make(k,False))
Path('vzalog-wireframe.html').write_text(make('index',True))
with zipfile.ZipFile('vzalog-wireframe.zip','w',8) as z:
 for k in keys:z.write(k+'.html')
 for f in ['style.css','app.js']:z.write(f)
