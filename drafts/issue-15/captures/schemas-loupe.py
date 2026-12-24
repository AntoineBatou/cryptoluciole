# Quatre schémas « avant / maintenant » de SOUS LA LOUPE, numéro 15.
from pathlib import Path
import subprocess
N,T,O,R,G='#1A2332','#28B092','#F5A623','#dc2626','#64748b'
def t(x,y,s,c=N,z=13,w=400,a='middle'): return f'<text x="{x}" y="{y}" font-size="{z}" font-weight="{w}" fill="{c}" text-anchor="{a}">{s}</text>'
def b(x,y,w,h,f='#fff',s='#cbd5e1',r=10,sw=1.5): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{s}" stroke-width="{sw}"/>'
def ar(x1,y1,x2,y2,c=G): return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="2" marker-end="url(#m{c[1:]})"/>'
def heads(l,r): return b(8,48,250,0,'none','none')+t(133,66,l,G,13,700)+t(395,66,r,T,13,700)+'<line x1="264" x2="264" y1="54" y2="{H}" stroke="#e2e8f0"/>'
def save(name,title,body,H):
    mk=''.join(f'<marker id="m{c[1:]}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="{c}"/></marker>' for c in (G,T,O,R))
    h=f'<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet"><style>body{{margin:0;background:#fff}}text{{font-family:Inter,Helvetica,Arial,sans-serif}}</style><svg width="528" height="{H}" viewBox="0 0 528 {H}"><defs>{mk}</defs>{t(12,26,title,N,17,700,"start")}{body.replace("{H}",str(H-10))}</svg>'
    p=Path(__file__).parent/f'{name}.html'; p.write_text(h)
    subprocess.run(["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","--headless=new","--hide-scrollbars","--force-device-scale-factor=2",f"--window-size=528,{H}","--virtual-time-budget=4000",f"--screenshot={p.with_suffix('.png')}",f"file://{p}"],capture_output=True)
# 1. Aave
s=heads('Avant : Aave V3','Aave V4 : trois Spokes')
s+=b(22,82,222,150,'#f8fafc','#94a3b8')+t(133,104,'Un grand pool',N,13,700)
for i,(n,c) in enumerate((('ETH',T),('BTC',T),('Actif risqué',R))):
    w=(52,52,84)[i];x=(34,94,152)[i];s+=b(x,118,w,30,'#fff',c)+t(x+w/2,138,n,c if c==R else N,12,600)
s+=t(133,174,'Toutes les garanties ensemble',G,12)+t(133,196,'Le même risque pour tous',N,12.5,700)+t(133,216,'Le même taux pour tous',N,12.5,700)
for x,n,p,c in ((280,'ETH','gros plafond',T),(361,'Stablecoins','gros plafond',T),(442,'Risqué','petit plafond',R)):
    s+=b(x,82,75,58,'#fff',c)+t(x+37.5,106,n,N,11.5,700)+t(x+37.5,126,p,c if c==R else G,10.5)+ar(x+37.5,184,x+37.5,144,c)
s+=b(280,186,237,46,'#e8f7f3',T)+t(398.5,206,'Le Hub : la réserve commune',N,13,700)+t(398.5,223,'le taux dépend de la garantie',G,11.5)
save('loupe-aave-v4','Aave V4 : un Hub commun, des Spokes séparés',s,250)
# 2. Midnight
X=lambda m:60+m*68; Y=lambda r:220-(r-2)*28
s=''
for r in (2,4,6): s+=f'<line x1="60" x2="468" y1="{Y(r)}" y2="{Y(r)}" stroke="#e5eaf0"/>'+t(50,Y(r)+4,f'{r} %',G,12,400,'end')
pts=[(0,4.1),(.4,3.5),(.8,4.4),(1.3,5.6),(1.7,4.8),(2.2,3.2),(2.7,2.9),(3.2,3.7),(3.7,5.2),(4.1,6.3),(4.5,5.1),(5,3.9),(5.5,3.1),(6,3.4)]
s+=f'<polyline fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linejoin="round" points="{" ".join(f"{X(a)},{Y(q)}" for a,q in pts)}"/>'
s+=f'<line x1="{X(0)}" x2="{X(6)}" y1="{Y(4.1)}" y2="{Y(4.1)}" stroke="{T}" stroke-width="4"/><circle cx="{X(0)}" cy="{Y(4.1)}" r="6" fill="{T}"/><circle cx="{X(6)}" cy="{Y(4.1)}" r="6" fill="{O}"/>'
s+=f'<line x1="62" x2="86" y1="54" y2="54" stroke="{T}" stroke-width="4"/>'+t(94,58,'Midnight : taux fixé au départ',N,12.5,700,'start')+'<line x1="300" x2="324" y1="54" y2="54" stroke="#94a3b8" stroke-width="2.5"/>'+t(332,58,'Taux variable (exemple)',G,12.5,400,'start')
s+=t(60,246,'Aujourd’hui',G,12,400,'start')+t(60,265,'tu prêtes 98 USDC',N,13,700,'start')+t(468,246,'Dans 6 mois',G,12,400,'end')+t(468,265,'tu reçois 100 USDC',N,13,700,'end')
save('loupe-midnight','Morpho Midnight : ton taux est connu dès le départ',s,280)
# 3. Hyperliquid
s=heads('Avant','Maintenant : un seul compte')
for i,(a,c) in enumerate((('Déposer ses BTC ailleurs','#94a3b8'),('Emprunter des dollars','#94a3b8'),('Les envoyer sur Hyperliquid','#94a3b8'),('Trader',N))):
    y=80+i*42;s+=b(30,y,206,28,'#fff',c)+t(133,y+19,a,N,12.5,600)
    if i<3:s+=ar(133,y+29,133,y+40)
s+=b(276,80,240,154,'#e8f7f3',T)
s+=b(292,92,208,32)+t(396,112,'Tes BTC restent en garantie',N,12.5,600)+ar(396,125,396,139,T)+b(292,141,208,32)+t(396,161,'Emprunt automatique d’USDC',N,12.5,600)+ar(396,174,396,188,T)+b(292,190,208,32,'#fff',T)+t(396,210,'Tu trades',N,12.5,700)
save('loupe-hyperliquid','Hyperliquid : trader sans vendre ses bitcoins',s,252)
# 4. Metric
s=heads('Avant : pool classique','Maintenant : pool Metric')
s+=b(30,80,206,34)+t(133,102,'Prix du marché : 1 530 $',N,12.5,700)+b(30,140,206,34,'#fff',R)+t(133,162,'Prix du pool : 1 500 $',N,12.5,700)+t(133,131,'en retard',R,12,700)
s+=t(133,200,'Un arbitragiste achète à 1 500 $',G,12)+t(133,219,'et gagne 30 $ sur les déposants',R,12.5,700)
s+=b(292,80,206,34)+t(395,102,'Prix du marché : 1 530 $',N,12.5,700)+ar(395,115,395,138,T)+t(405,131,'oracle',T,12,700,'start')+b(292,140,206,34,'#fff',T)+t(395,162,'Prix du pool : 1 530 $',N,12.5,700)
s+=t(395,200,'Le pool ajoute une petite marge',G,12)+t(395,219,'qui paie les déposants',T,12.5,700)
save('loupe-metric','Metric : le pool suit le prix du marché',s,238)
