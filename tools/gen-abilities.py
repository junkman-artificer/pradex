"""Regenerate docs/javascripts/pdx-abilities.js from data/abilities.tsv.

Usage (from the project folder): python tools/gen-abilities.py data/abilities.tsv docs/javascripts/pdx-abilities.js
Run it after every change to data/abilities.tsv, so the Mana Calculator uses the same text as the class pages.
"""
import json,sys
def gen(tsv):
    rows=[]
    for l in open(tsv,encoding='utf-8').read().splitlines()[1:]:
        if not l.strip(): continue
        c=l.split('\t')
        mana=int(c[5].split()[0]) if c[5].endswith('Mana') else 0
        cd=c[6].rstrip('s') or '0'
        rows.append('[%s,%s,%s,%s,%s,%s,%s,%s]'%(json.dumps(c[0]),c[1],c[2] or '0',json.dumps(c[3]),json.dumps(c[4],ensure_ascii=False),mana,cd,json.dumps(c[7],ensure_ascii=False)))
    return ('// Generated from data/abilities.tsv. Do not edit by hand.\n// [class, level, tier, type, name, mana cost (0 = health cost or none), cooldown seconds, text]\nwindow.PDX_ABILITIES = ['+','.join(rows)+'];\n')
open(sys.argv[2],'w',encoding='utf-8',newline='').write(gen(sys.argv[1]))
