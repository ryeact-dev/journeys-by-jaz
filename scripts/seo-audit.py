# Technical SEO / AEO / GEO audit of the built site (run after `npm run build`). Needs Python 3 + Pillow.
# Checks: titles, descriptions, canonical, OG/Twitter, JSON-LD refs, FAQ and breadcrumb parity, quick answers,
# images (alt, size, srcset files), internal links, heading order, sitemap, robots, llms.txt, manifest, redirects.
import re,os,json,glob,html,sys
from PIL import Image
import xml.dom.minidom as X
root='dist'; SITE='https://journeysbyjaz.com'
ok=lambda b:'PASS' if b else 'FAIL'
fails=[]
def chk(name,cond,detail=''):
    if not cond: fails.append(f'{name} {detail}')
    return cond
def exists_url(u):
    if u.startswith(SITE): u=u[len(SITE):]
    u=u.split('#')[0].split('?')[0]
    if u in ('','/'): return os.path.isfile(root+'/index.html')
    p=root+u
    return os.path.isfile(p) or os.path.isfile(p.rstrip('/')+'/index.html')
pages=[f for f in glob.glob(root+'/**/index.html',recursive=True)]+[root+'/404.html']
print(f'{"page":46} {"T":>3} {"D":>4} h1 {"words":>5} json faq imgs links flags')
for f in sorted(pages):
    h=open(f,encoding='utf8').read(); name=f.replace(root,'').replace('index.html','') or '/'
    title=html.unescape(re.search(r'<title>(.*?)</title>',h).group(1)); desc=html.unescape(re.search(r'name="description" content="([^"]*)"',h).group(1))
    h1n=len(re.findall(r'<h1[\s>]',h))
    can=re.search(r'rel="canonical" href="([^"]*)"',h).group(1)
    robots=re.search(r'name="robots" content="([^"]*)"',h).group(1)
    noindex='noindex' in robots
    flags=[]
    chk(name+' h1',h1n==1,f'{h1n} h1')
    chk(name+' lang','<html lang="en-US"' in h)
    chk(name+' viewport','name="viewport"' in h)
    for tag in ['og:title','og:description','og:url','og:image','og:image:width','og:image:alt','twitter:card','twitter:image']:
        chk(name+' '+tag, tag in h)
    exp=SITE+(name if name!='/404.html' else '/404.html')
    chk(name+' canonical',can==exp,f'{can} != {exp}')
    chk(name+' skip link','class="skip"' in h)
    chk(name+' title len',20<=len(title)<=66,str(len(title)))
    chk(name+' desc len',60<=len(desc)<=165,str(len(desc)))
    og=re.search(r'property="og:image" content="([^"]*)"',h).group(1)
    ogp=root+og.replace(SITE,'')
    chk(name+' og image exists',os.path.isfile(ogp),og)
    if os.path.isfile(ogp):
        im=Image.open(ogp); chk(name+' og size',im.size==(1200,630),str(im.size))
    # JSON-LD
    jl=re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S)
    nodes=[];refs=set();ids=set()
    for j in jl:
        d=json.loads(j); nodes+=d['@graph'] if '@graph' in d else [d]
    def walk(o):
        if isinstance(o,dict):
            if set(o)=={'@id'}: refs.add(o['@id'])
            if '@id' in o and len(o)>1: ids.add(o['@id'])
            [walk(v) for v in o.values()]
        elif isinstance(o,list): [walk(v) for v in o]
    walk(nodes)
    unresolved=refs-ids
    chk(name+' jsonld refs',not unresolved,str(unresolved))
    types=[(n['@type'] if isinstance(n['@type'],str) else '/'.join(n['@type'])) for n in nodes]
    # FAQ parity
    vis=len(re.findall(r'<details',h)); sch=sum(len(n.get('mainEntity',[])) for n in nodes if n.get('@type')=='FAQPage')
    chk(name+' faq parity',vis==sch,f'visible {vis} vs schema {sch}')
    # breadcrumbs parity
    bc=[n for n in nodes if n.get('@type')=='BreadcrumbList']
    if bc and 'class="crumbs"' in h:
        vis_bc=len(re.findall(r'<nav class="crumbs"[\s\S]*?</nav>',h)[0].split('›')) 
        chk(name+' breadcrumb parity',len(bc[0]['itemListElement'])==vis_bc,f'{len(bc[0]["itemListElement"])} vs {vis_bc}')
    # quick answer
    if 'class="sp-quick"' in h:
        qa=html.unescape(re.sub(r'<[^>]+>','',re.search(r'class="sp-quick-in"><b>[^<]*</b><p>(.*?)</p>',h,re.S).group(1)))
        wp=[n for n in nodes if n.get('@type')=='WebPage'][0]
        chk(name+' quick answer in schema',wp.get('abstract')==qa)
        chk(name+' quick answer words',35<=len(qa.split())<=80,str(len(qa.split())))
    # images
    imgs=re.findall(r'<img\b[^>]*>',h)
    bad=[i for i in imgs if 'alt=' not in i or 'width=' not in i or 'height=' not in i]
    chk(name+' img attrs',not bad,str(bad[:1]))
    for i in imgs:
        src=re.search(r'src="([^"]+)"',i).group(1)
        chk(name+' img file '+src,os.path.isfile(root+src),src)
        ss=re.search(r'srcset="([^"]+)"',i)
        if ss:
            for u in re.findall(r'(/[^\s,]+)\s+\d+w',ss.group(1)): chk(name+' srcset '+u,os.path.isfile(root+u),u)
    # first hero img not lazy
    # links
    L=re.findall(r'<a\b[^>]*href="([^"]*)"[^>]*>(.*?)</a>',h,re.S)
    broken=[u for u,_ in L if u.startswith('/') and not exists_url(u)]
    chk(name+' internal links',not broken,str(broken[:3]))
    empty=[u for u,t in L if not re.sub(r'<[^>]+>','',t).strip() and 'aria-label' not in h[h.find(u)-120:h.find(u)+120] ]
    chk(name+' empty link text',not empty,str(empty[:2]))
    words=len(re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<(script|style)[\s\S]*?</\1>','',h)))).split())
    heads=[int(x) for x in re.findall(r'<h([1-6])[\s>]',h)];prev=0
    for l in heads:
        chk(name+' heading skip',l<=prev+1,f'{prev}->{l}'); prev=l
    if noindex: flags.append('noindex')
    print(f'{name:46} {len(title):>3} {len(desc):>4} {h1n:>2} {words:>5} {len(nodes):>4} {sch:>3} {len(imgs):>4} {len(L):>5} {",".join(flags)}')
# site-level
print('\n== site files')
sm=open(root+'/sitemap.xml',encoding='utf8').read(); X.parseString(sm)
locs=re.findall(r'<(?:image:)?loc>([^<]+)</(?:image:)?loc>',sm)
urls=[u for u in locs if '/img/' not in u and '/og/' not in u and not u.endswith(('.jpg','.webp'))]
for u in urls: chk('sitemap url '+u,exists_url(u))
# sitemap must not include noindex pages
for f in pages:
    h=open(f,encoding='utf8').read()
    if 'noindex' in re.search(r'name="robots" content="([^"]*)"',h).group(1):
        n=f.replace(root,'').replace('index.html','')
        chk('sitemap excludes noindex '+n,SITE+n not in urls)
imgs=[u for u in locs if u.endswith(('.jpg','.webp'))]
for u in imgs: chk('sitemap image '+u,os.path.isfile(root+u.replace(SITE,'')))
print('sitemap urls:',len(urls),'images:',len(imgs))
rb=open(root+'/robots.txt').read(); chk('robots sitemap line','Sitemap: '+SITE+'/sitemap.xml' in rb); chk('robots allows GPTBot','User-agent: GPTBot\nAllow: /' in rb)
print('robots bots:',rb.count('User-agent:'))
ll=open(root+'/llms.txt').read()
for u in re.findall(r'\((https://journeysbyjaz\.com[^)]*)\)',ll): chk('llms link '+u,exists_url(u))
chk('llms h1',ll.startswith('# Journeys by Jaz')); chk('llms blockquote','\n> ' in ll)
mf=json.load(open(root+'/manifest.webmanifest'))
for ic in mf['icons']: chk('manifest icon '+ic['src'],os.path.isfile(root+ic['src']))
for l in open(root+'/_redirects'):
    p=l.split()
    if len(p)==3: chk('redirect target '+p[1],exists_url(p[1]) or p[1]=='/')
print('\n== RESULT:', 'ALL CHECKS PASS' if not fails else f'{len(fails)} FAIL')
for f in fails[:25]: print('  FAIL',f)
