for i in range(3): add(F,thud(),at('hook')+.55+i*.95,.4)
add(F,whoosh(.8),at('hook','could')-.6,.09); add(F,ring([(520,.5),(780,.4)],.8,5),at('hook','planet'),.1)
add(F,whoosh(.9),at('place','stand')-.2,.07); [add(F,tap(.8+i*.1),at('place','cancel')-.05+i*.08,.1) for i in range(4)]
[add(F,tap(.4+rnd*.08),at('fit')+.2+rnd*.16,.07) for rnd in range(12)]
for i,w in enumerate(('three','two','one')): add(F,ring([(880,.5),(1760,.2)],.25,14),at('jump',w)-.03,.13)
j=at('jump','jump')-.05; add(F,whoosh(1.1),j,.13); add(F,thud(),j,.8)
add(F,thud(),at('push','down')-.05,.7); add(F,env(band(1.,40,300),.05,.6),at('push','move')-.1,.12)
k=at('weight','ten')-.1; add(F,clang(),k,.13); add(F,thud(),k,1.)
add(F,whoosh(1.2),at('atom')+.1,.08); add(F,ring([(1300,.5),(1950,.3)],.7,7),at('atom','one')-.05,.11)
add(F,whoosh(1.,0),at('back','gravity'),.08); chime(at('back','started')-.1)
r=at('land','roar')-.15; add(F,thud(),r,1.); add(F,env(band(1.7,50,900),.03,1.4),r,.13)
h=at('land','traffic')-.1; [add(F,ring([(f,.5),(f*1.26,.4),(f*2,.2)],.32,3),h+i*.36,.07) for i,f in enumerate((392,349,440))]
nope(at('end','nope')-.05)
