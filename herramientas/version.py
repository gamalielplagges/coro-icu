"""python3 herramientas/version.py <carpeta de la app>   (se puede repetir; correrlo después de cada cambio, antes de publicar)
Anota la misma versión en index.html, app.js y sw.js. Con eso los teléfonos pasan solos a lo nuevo:
- app.js vuelve a cargar si la página que lo abrió es de otra versión (Safari a veces muestra la que tenía guardada);
- al volver a la app se busca si hay versión nueva; sw.js avisa a las páginas abiertas y ellas cargan de nuevo cuando no suena un audio;
- una página anterior a este sistema no contesta el aviso, y sw.js la lleva a la nueva."""
import sys,re,hashlib,os
D=sys.argv[1].rstrip('/')+'/'
leer=lambda f:open(D+f,encoding='utf-8').read()
h=re.sub(r'(<html[^>]*?) data-v="\w*"',r'\1',leer('index.html'),count=1)
a=re.sub(r'/\*version\*/.*?/\*fin version\*/\n','',leer('app.js'),flags=re.S)
s=re.sub(r"const V = '\w*';","const V = '';",leer('sw.js'));assert "const V = '';" in s
m=hashlib.sha256()
for x in(h,a,s):m.update(x.encode())
for f in('app.css','manifest.webmanifest','c/indice','c/llave.json'):
    if os.path.exists(D+f):m.update(open(D+f,'rb').read())
V=m.hexdigest()[:10]
h,n=re.subn(r'<html([^>]*)>',rf'<html\1 data-v="{V}">',h,count=1);assert n
a='''/*version*/
// Paso a la versión nueva sin que nadie borre nada. Lo escribe herramientas/version.py.
{
  const V = '%s', u = new URL(location.href), sw = navigator.serviceWorker;
  const pasar = v => { if (u.searchParams.get('v') === v) return; u.searchParams.set('v', v); u.hash = location.hash; location.replace(u); };
  if (document.documentElement.dataset.v !== V) pasar(V);
  else if (u.searchParams.has('v')) { u.searchParams.delete('v'); history.replaceState(null, '', u); }
  if (sw) {
    let espera;
    sw.addEventListener('message', e => {
      if (!e.data?.version) return;
      e.ports[0]?.postMessage(V);
      if (e.data.version === V || espera) return;
      const probar = () => { if (!document.getElementById('b-audio')?.classList.contains('suena')) pasar(e.data.version); };
      espera = setInterval(probar, 4000); probar();
    });
    sw.startMessages?.();
    const buscar = () => { if (!document.hidden) sw.getRegistration().then(r => r?.update()).catch(() => {}); };
    document.addEventListener('visibilitychange', buscar); addEventListener('pageshow', e => { if (e.persisted) buscar(); });
  }
}
/*fin version*/
''' % V+a
s=s.replace("const V = '';",f"const V = '{V}';")
for f,x in(('index.html',h),('app.js',a),('sw.js',s)):open(D+f,'w',encoding='utf-8').write(x)
print('versión',V)
