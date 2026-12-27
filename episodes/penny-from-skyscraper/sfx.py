d=at('hook','penny')-.15; ding(d); wind(0,end('hook'),.018,200,1500); add(F,whoosh(at('hook','could')-d-.5),d+.4,.08); add(F,thud(),at('hook','kill')-.05,.6)
add(F,whoosh(end('myth')-at('myth')),at('myth'),.12); add(F,thud(),at('myth','hundred'),.5); wind(at('air'),end('air'),.03,300,2500); add(F,ring([(520,.5),(780,.4)],.6,7),at('air','equals'),.12)
wind(at('flutter'),end('light')+.2,.014,300,1800)
for i in range(6): ding(at('flutter')+.4+i*.6,1500+120*(i%3))
k=at('hit','flick')-.05; ding(k,2300); add(F,ring([(700,.8),(400,.4)],.12,45),k,.35); ding(k+.95,1800); ding(k+1.15,1900)
q=at('pen','dart')-.5; h=at('pen','that')+.05; add(F,thud(),at('pen','pen')-.05,.5); add(F,whoosh(h-q),q,.13); add(F,thud(),h,1.); add(F,env(band(.7,300,6000),.001,.65),h,.12); add(F,ring([(240,.8),(247,.6)],.8,5),h,.14)
chime(at('end','nope')-.05); r=at('end','run')-.1; add(F,thud(),r,.5); [add(F,tap(.5),r+.1+i*.16,.14) for i in range(4)]
