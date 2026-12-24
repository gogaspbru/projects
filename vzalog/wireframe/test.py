from playwright.sync_api import sync_playwright
from pathlib import Path
import zipfile
with sync_playwright() as pw,zipfile.ZipFile('vzalog-wireframe.zip') as z:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in [1366,360]:
  p=b.new_page(viewport=dict(width=width,height=900),offline=True);p.set_default_timeout(1600)
  p.on('pageerror',lambda e: print('ERROR',e))
  p.route('**/*',lambda r:r.fulfill(body=z.read(r.request.url.split('/')[-1]),content_type={'html':'text/html','js':'application/javascript','css':'text/css'}[r.request.url.split('.')[-1]]))
  for f in z.namelist()[:11]:
   p.goto('https://demo.test/'+f)
   assert p.locator('h1').count(),f
   if p.evaluate('document.body.scrollWidth')>width:print('overflow',width,f)
   if f=='index.html':p.screenshot(path=str(width)+'.png',full_page=True)
  p.goto('https://demo.test/projects.html')
  for i in [1,2,0]:p.locator('.stages button').nth(i).click()
  p.locator('article .read').first.click()
  p.locator('article .arrow').first.click()
  p.get_by_text('Подробнее',exact=True).first.click()
  p.fill('#amount','50000');print(p.inner_text('#result')[:50]);p.click('#invest');p.wait_for_selector('.login')
  p.goto('https://demo.test/borrowers.html');p.fill('#months','6');print(p.inner_text('#totals')[:50])
  q=b.new_page();q.set_content(Path('vzalog-wireframe.html').read_text());print('single',q.locator('article').count())
