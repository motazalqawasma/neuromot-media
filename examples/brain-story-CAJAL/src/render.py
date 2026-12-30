import sys,math,subprocess,os
from playwright.sync_api import sync_playwright
from shot import browser
k=int(sys.argv[1]);F=30
with sync_playwright() as p:
    b=browser(p);pg=b.new_page(viewport=dict(width=1080,height=1920));pg.goto('http://localhost:8123/index.html');pg.wait_for_function('window.READY',timeout=60000)
    n=round(pg.evaluate('DUR')*F);h=int(sys.argv[2]) # split chosen so both halves take about the same time
    a,z=(340,502) if k==5 else ((0,h) if k==0 else (h,n))
    ff=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -framerate 30 -c:v mjpeg -i - -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -threads 1 part{k}.tmp.mp4'.split(),stdin=subprocess.PIPE)
    cdp=pg.context.new_cdp_session(pg);import base64
    for i in range(a,z):
        pg.evaluate(f'frame({i/F})');r=cdp.send('Page.captureScreenshot',dict(format='jpeg',quality=93));ff.stdin.write(base64.b64decode(r['data']))
        if i%50==0:print(i,flush=True)
    ff.stdin.close();assert ff.wait()==0;os.rename(f'part{k}.tmp.mp4',f'part{k}.mp4');print('done')
