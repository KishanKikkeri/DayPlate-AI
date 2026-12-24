from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 for width in (390,1440):
  page=b.new_page(viewport={'width':width,'height':840})
  page.set_default_timeout(12000)
  network=[]
  page.on('request',lambda req:network.append((req.url,req.headers,req.post_data)))
  page.goto('http://127.0.0.1:4175/')
  page.locator('input[type=number]').first.fill('300')
  page.locator('button[type=submit]').click()
  page.get_by_text('₹100',exact=True).first.wait_for()
  page.get_by_text('Show quick recipe',exact=False).first.click()
  page.get_by_text('Wash lentils',exact=False).first.wait_for()
  assert 'server_secret_canary' not in str(network) and 'googleapis.com' not in str(network)
  assert page.evaluate('document.body.scrollWidth<=innerWidth')
  page.locator('input[type=number]').first.fill('100')
  page.locator('button[type=submit]').click()
  assert 'exceeded' in page.get_by_role('alert').inner_text()
  print(width,'passed', [n[0] for n in network if n[2]])
 b.close()
