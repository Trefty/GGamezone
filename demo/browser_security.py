"""Local-only browser security checks; no external targets."""
import functools
import http.server
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=root))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page()
        errors, requests = [], []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: requests.append(r.url))
        page.goto(url)
        assert page.locator('.game').count() == 6 and not errors
        print('PASS: initial render')
        page.evaluate("localStorage.setItem('ggamezone-demo-v1', '{broken')")
        page.reload()
        assert page.locator('.game').count() == 6 and not errors
        print('PASS: malformed stored JSON recovery')
        page.evaluate("localStorage.setItem('ggamezone-demo-v1', JSON.stringify({profile:{cpu:2,gpu:2,ram:16,storage:100,genre:'<b>marker</b>'},favorites:['<b>marker</b>','wild'],theme:'<b>marker</b>'}))")
        page.reload()
        assert page.locator('#genre').input_value() == 'all' and page.locator('#results b').count() == 0
        assert page.get_by_role('button',name='Remove favorite').count() == 1 and not errors
        print('PASS: stored untrusted markup rejected, favorites allowlisted')
        page.evaluate("document.querySelector('#ram').value='-1';document.querySelector('#profile').dispatchEvent(new Event('submit',{cancelable:true}))")
        assert page.locator('#summary').inner_text() == 'Invalid hardware profile' and page.locator('.game').count() == 0
        print('PASS: invalid input rejected even when form validation bypassed')
        blocked = page.evaluate("async () => {try {await fetch('/probe');return false;}catch{return true;}}")
        assert blocked and not any(r.endswith('/probe') for r in requests)
        print('PASS: CSP blocks same-origin fetch')
        page.locator('#reset').click()
        assert page.locator('.game').count() == 6 and not errors
        assert page.get_by_role('button',name='Remove favorite').count() == 0
        assert all(r.startswith(url) for r in requests)
        print('PASS: reset clears favorites; no external requests observed')
        browser.close()
finally:
    server.shutdown()
    server.server_close()
