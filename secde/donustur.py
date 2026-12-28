k=open('../of-film/karakter.js').read(); open('karakter.js','w').write(k+open('namaz.js.txt').read())
f=open('../of-film/film.js').read(); a=f[:f.index("// ---- karakter levhaları")]; kuy=f[f.index("if(net){for(const o of net)"):]
def r(x,y):
    global a; assert x in a,x; a=a.replace(x,y)
r("import {anne,anneBas,cocuk,kucuk,ogul,yasli,kus,kolTabak,tabakCiz,tuval,sekil}","import {kucuk,namaz,binici,diz,tuval,sekil}")
r("'#b9d3bd'","'#efcf9f'"); r("'#a9c7af'","'#e6bf89'"); r("[256,'#3f8fa8'],[224","[256,'#7a6bb0'],[224")
open('film.js','w').write(a+open('sahne.js.txt').read()+kuy)
