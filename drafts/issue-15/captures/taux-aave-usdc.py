# Courbe du taux d'emprunt USDC, Aave V3 Ethereum. Réglages lus on-chain le 2026-12-24, bloc 26701216.
from pathlib import Path
X0,X1,Y0,Y1=50,500,300,84
x=lambda u:X0+(X1-X0)*u/100
y=lambda r:Y0-(Y0-Y1)*r/15
rate=lambda u:1+3.7*u/90 if u<=90 else 4.7+(u-90)
s=[]
for r in (0,5,10,15):
    s.append(f'<line x1="{X0}" x2="{X1}" y1="{y(r)}" y2="{y(r)}" stroke="#e5eaf0"/><text x="{X0-8}" y="{y(r)+4}" text-anchor="end" class="g">{r} %</text>')
for u in (0,25,50,75,90,100):
    s.append(f'<text x="{x(u)}" y="{Y0+20}" text-anchor="middle" class="{"gb" if u==90 else "g"}">{u} %</text>')
s.append(f'<line x1="{x(90)}" x2="{x(90)}" y1="{Y1}" y2="{Y0}" stroke="#F5A623" stroke-width="1.5" stroke-dasharray="4 4"/>')
s.append(f'<polyline fill="none" stroke="#28B092" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" points="{x(0)},{y(1)} {x(90)},{y(4.7)} {x(100)},{y(14.7)}"/>')
s.append(f'<circle cx="{x(0)}" cy="{y(1)}" r="4.5" fill="#28B092"/><text x="{x(0)+10}" y="{y(1)-12}" class="v">1 %</text>')
s.append(f'<circle cx="{x(90)}" cy="{y(4.7)}" r="6" fill="#F5A623"/><text x="{x(90)-12}" y="{y(4.7)-14}" text-anchor="end" class="v">4,7 % à l’objectif</text>')
s.append(f'<circle cx="{x(100)}" cy="{y(14.7)}" r="4.5" fill="#28B092"/><text x="{x(100)}" y="{y(14.7)-14}" text-anchor="middle" class="v">14,7 %</text>')
s.append(f'<text x="{(X0+X1)/2}" y="{Y0+44}" text-anchor="middle" class="a">Part des fonds empruntée</text>')
html=f'''<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>body{{margin:0;background:#fff}}text{{font-family:Inter,Helvetica,Arial,sans-serif}}.t{{font-size:18px;font-weight:700;fill:#1A2332}}.s,.a{{font-size:13px;fill:#64748b}}.g{{font-size:12px;fill:#64748b}}.gb{{font-size:12px;font-weight:700;fill:#1A2332}}.v{{font-size:14px;font-weight:700;fill:#1A2332}}</style>
<svg width="528" height="356" viewBox="0 0 528 356"><text x="14" y="28" class="t">Au-delà de 90 % empruntés, le taux s’envole</text><text x="14" y="50" class="s">Taux annuel payé par les emprunteurs d’USDC sur Aave</text>{"".join(s)}</svg>'''
Path(__file__).with_suffix('.html').write_text(html)
