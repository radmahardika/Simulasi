import asyncio, sys, subprocess, time
from playwright.async_api import async_playwright
scenes=sys.argv[1].split(',')
w,h=(int(x) for x in sys.argv[2].split('x')) if len(sys.argv)>2 else (1280,720)
async def m():
  srv=subprocess.Popen(['python3','-m','http.server','8765'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
  try:
   async with async_playwright() as p:
    b=await p.chromium.launch(args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for s in scenes:
      pg=await b.new_page(viewport={'width':w,'height':h}); errs=[]
      pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
      await pg.goto(f'http://localhost:8765/index.html?s={s}')
      try: await pg.wait_for_function('window.READY===true',timeout=120000)
      except Exception as e: print('timeout',s,errs); continue
      await pg.wait_for_timeout(300)
      await pg.screenshot(path=f'out/{s}-{w}x{h}.png'); print('ok',s,errs[:3]); await pg.close()
    await b.close()
  finally: srv.terminate()
asyncio.run(m())
