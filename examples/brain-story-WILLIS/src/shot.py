import sys,time,subprocess
from playwright.sync_api import sync_playwright
def browser(p):
    import glob
    return p.chromium.launch(executable_path=glob.glob('/opt/pw-browsers/chromium_headless_shell-1243/*/chrome-headless-shell')[0],args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
if __name__=='__main__':
    with sync_playwright() as p:
        b=browser(p);pg=b.new_page(viewport=dict(width=1080,height=1920));pg.on('console',lambda m:print('>>',m.text[:600]));pg.on('pageerror',lambda e:print('ERR',str(e)[:600]))
        pg.goto('http://localhost:8149/index.html');pg.wait_for_function('window.READY',timeout=60000)
        open('marks.json','w').write(pg.evaluate('JSON.stringify(MARKS)'))
        import os;os.makedirs('/home/claude/work/v29/st',exist_ok=True)
        for i,a in enumerate(sys.argv[1:]):
            t=pg.evaluate(f'MARKS[{a!r}]') if not a[0].isdigit() and '+' not in a else None
            if '+' in a: k,o=a.split('+');t=pg.evaluate(f'MARKS[{k!r}]')+float(o)
            if t is None:t=float(a)
            s=time.time();pg.evaluate(f'frame({t})');pg.screenshot(path=f'/home/claude/work/v29/st/{i:02d}.jpg',type='jpeg',quality=90);print(a,round(t,2),round(time.time()-s,2))
