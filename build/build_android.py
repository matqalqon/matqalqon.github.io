# Offline Android copy: local fonts, local KaTeX, three.js bundled into a classic script (WebView file:// cannot load ES modules).
# Reads dist/ (run build/build_site.py first) and node_modules/ (npm ci); writes android/app/src/main/assets/www/.
# www/ is generated, not committed: the Build APK workflow runs both builds before Gradle.
import re, os, shutil, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); TMP = os.path.join(ROOT, '.build')
WWW = os.path.join(ROOT, 'android', 'app', 'src', 'main', 'assets', 'www'); NM = os.path.join(ROOT, 'node_modules')
# KaTeX: the same version the website loads from cdnjs (0.16.9, pinned in package.json)
KX = os.path.join(NM, 'katex', 'dist')
for f in ('katex.min.js', 'katex.min.css', 'contrib/auto-render.min.js'):
    os.makedirs(os.path.dirname(f'{WWW}/katex/{f}'), exist_ok=True); shutil.copy(f'{KX}/{f}', f'{WWW}/katex/{f}')
shutil.copytree(f'{KX}/fonts', f'{WWW}/katex/fonts', dirs_exist_ok=True)
# fonts
os.makedirs(WWW + '/fonts', exist_ok=True)
faces = []
for fam, sub, ws in [('Outfit', 'latin', (400, 500, 600, 700, 800)), ('Outfit', 'latin-ext', (400, 500, 600, 700, 800)),
                     ('Nunito', 'latin', (500, 700, 800, 900)), ('Nunito', 'latin-ext', (500, 700, 800, 900)), ('Nunito', 'cyrillic', (500, 700, 800, 900))]:
    for w in ws:
        fn = f'{fam.lower()}-{sub}-{w}-normal.woff2'; src = f'{NM}/@fontsource/{fam.lower()}/files/{fn}'
        if os.path.exists(src): shutil.copy(src, f'{WWW}/fonts/{fn}'); faces.append(f"@font-face{{font-family:{fam};font-weight:{w};font-display:swap;src:url(fonts/{fn}) format('woff2')}}")
def page(name):
    t = open(os.path.join(ROOT, 'dist', name)).read()
    t = t.replace('<link rel="preconnect" href="https://fonts.googleapis.com">\n', '')
    t = re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com/[^"]*">', '<style>' + ''.join(faces) + '</style>', t)
    t = t.replace('https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/', 'katex/')
    t = re.sub(r'<script type="importmap">.*?</script>\n?', '', t, flags=re.S)
    # bundle the module
    m = re.search(r'<script type="module">\n(.*?)\n</script>', t, flags=re.S)
    code = m.group(1).replace('<\\/', '</')
    os.makedirs(TMP, exist_ok=True); open(TMP + '/' + name + '.mjs', 'w').write(code)
    subprocess.run([NM + '/.bin/esbuild', TMP + '/' + name + '.mjs', '--bundle', '--format=iife', '--minify', '--target=chrome80',
                    '--outfile=' + TMP + '/' + name + '.js', '--log-level=warning'], check=True, cwd=ROOT)
    b = open(TMP + '/' + name + '.js').read().replace('</script', '<\\/script')
    t = t[:m.start()] + '<script>\n' + b + '\n</script>' + t[m.end():]
    open(WWW + '/' + name, 'w').write(t)
    print('apk', name, len(t))

for name in ('index.html', 'login.html', 'admin.html', 'privacy.html', 'body.html', 'organs.html', 'dental.html', 'cells.html', 'biology.html', 'history.html', 'physics.html'):
    page(name)
shutil.copy(os.path.join(ROOT, 'dist', 'check.html'), WWW + '/check.html')   # the screen check (plain script, nothing to bundle)
shutil.copy(os.path.join(ROOT, 'settings', 'config.js'), WWW + '/config.js')
shutil.copytree(os.path.join(ROOT, 'app', 'bio', 'models'), WWW + '/bio', dirs_exist_ok=True)   # the anatomy models
shutil.copytree(os.path.join(ROOT, 'app', 'history', 'models'), WWW + '/hist/m', dirs_exist_ok=True)   # the History scenes' models
shutil.copytree(os.path.join(ROOT, 'app', 'history', 'theory_img'), WWW + '/hist/th', dirs_exist_ok=True)   # the theory's pictures
shutil.copytree(os.path.join(ROOT, 'app', 'physics', 'models'), WWW + '/phys/m', dirs_exist_ok=True)   # the Physics desk's models
shutil.copytree(os.path.join(ROOT, 'app', 'physics', 'theory_img'), WWW + '/phys/th', dirs_exist_ok=True)   # the Physics theory's pictures
print('fonts', len(faces))
