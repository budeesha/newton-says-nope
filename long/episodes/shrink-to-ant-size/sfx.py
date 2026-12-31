for sc in ('foot1','mouse1','cold1','ant1'): boom(at(sc)-.2)
def zap(a,d,g=.07): add(F,motor(d,150),a,g*.6); wo(a,d,g)
def splash(a): [add(F,blub(300+60*(j%4)),a+j*.07,.13) for j in range(6)]
# opening
add(F,motor(max(.5,at('open1','pointed')-at('open1','works')),70),at('open1','works'),.04); pop(at('open1','you')-.1,.15); zap(at('open2')+.2,1.8); wo(at('open2','shoe')-.35,.5,.11); hit(at('open2','shoe')+.15,1.1); wo(at('open2','spider')-.4,.6,.08)
nope(at('open3','nope')-.05); wind(at('open3','quieter')-.3,end('open3'),.022,300,1400)
for w in ('strong','laugh','water'): pop(at('open4',w)-.25,.16)
# the rule
for j in range(8): add(F,tap(1.1),at('rule1','sugar')-.5+j*.09,.09)
wo(at('rule2','stack')-.2,.8,.07); add(F,tap(.8),at('rule2','stack')+.6,.14); pop(at('rule2','half')-.1,.15); ding(at('rule2','eighth')-.1); pop(at('rule3','quarter')-.1); wo(at('rule3','weight')-.4,1.2,.05,0); ding(at('rule4')+.1,1500); add(F,ring([(110,.8),(116,.6)],1.4,2.2),at('rule4','come')-.1,.17)
# one foot
wo(at('foot1','roof')-.9,.9); chime(at('foot2','amazing')-.1); chime(at('foot2','six')-.1); pop(at('foot3','one')-.3)
for j in range(5): pop(at('foot3','now')+.1+j*.35,.15)
for j in range(3): wo(at('foot4')+.1+j*1.5,.6,.05)
ding(at('foot4','head')-.1); add(F,ring([(196,.6),(185,.5)],1.,3),at('foot5','cat')-.2,.14); hit(at('foot5','cat')+.1,.5); zap(at('foot5','shrinking')-.2,1.)
# the fall
nope(at('mouse1','slip')-.05); wo(at('mouse1','slip'),1.2,.11); wind(at('mouse2'),end('mouse2')+.3,.02,300,1600); add(F,thud(),at('mouse2','five')+.1,.6); wind(at('mouse3'),end('mouse3')+.3,.035,250,1800); chime(at('mouse3','wins')-.1); wind(at('mouse4'),end('mouse4'),.03,250,1800); ding(at('mouse4','twenty',1)-.1); wo(at('mouse4','plane')-.8,1.6,.07)
wo(at('mouse5','mouse')-.1,at('mouse5','shock')-at('mouse5','mouse'),.06); add(F,tap(.6),at('mouse5','shock')-.1,.2)
for j in range(6): add(F,tap(1.6),at('mouse5','walks')+j*.13,.05)
chime(at('mouse6','great')-.2); add(F,ring([(196,.6),(185,.5)],1.2,3),at('mouse6','right')-.05,.12)
# the cold
wind(at('cold1','wrong')-.3,end('cold1')+.4,.035,400,2200)
for j in range(9): add(F,tap(2.),at('cold1','shiver')-.1+j*.09,.045)
wind(at('cold2','heater'),end('cold2'),.018,80,500); wo(at('cold2','leaks')-.1,.9); pop(at('cold3','heater')-.2); wo(at('cold3','heater')+.2,2.,.05,0); pop(at('cold3','skin')-.2); wind(at('cold3','candle')-.5,end('cold3')+.3,.045,300,1500)
for j in range(5): add(F,tap(1.8),at('cold4','quarter')+j*.3,.06)
add(F,clang(),at('cold5','penny')-.1,.04); [add(F,ring([(70,1)],.05,40),at('cold5','heart')+j*.04,.12) for j in range(50)]; add(F,env(band(.8,1500,6000),.01,.75),at('cold6','out')-.1,.05); zap(at('cold6','stop')-.2,1.)
# the race
beeps(at('ant1','race')-.3,at('ant1','race')+.5,.27)
for w in ('shoe','spider','drop','plain'): pop(at('ant2',w)-.3,.16)
chime(at('ant3','cozy')-.1); add(F,ring([(880,.6)],.2,14),at('ant3','ready')-.05,.13); add(F,ring([(1320,.6)],.6,6),at('ant3','go')-.06,.15); beeps(at('ant4'),at('ant4','ninety'),.2); add(F,ring([(196,.6),(185,.5)],1.4,2.6),at('ant4','hypothermia')-.1,.14)
wo(at('ant5','faster')-.2,1.2,.06); add(F,ring([(92,.8),(98,.5)],1.6,2.2),at('ant5','lose')-.1,.14); beeps(at('ant6'),at('ant6','ten')+.2,.16); wo(at('ant6','minute')-.9,1.2,.05,0); add(F,ring([(520,.5),(780,.4),(1040,.2)],2.,1.8),at('ant6','cold')-.1,.08)
pop(at('ant7','hallway')-.2); pop(at('ant7','asleep')-.2,.12); hit(at('ant7','winner')-.05,.8); chime(at('ant7','air')-.1); pop(at('ant8','sweater')-.1,.15); nope(at('ant8','sorry')-.05); add(F,env(band(.5,1500,6000),.01,.45),at('ant8','thinner')-.2,.05)
# water
[add(F,ring([(h,.6),(2*h,.2)],1.2,4),at('water1','magic')-.1+j*.07,.08) for j,h in enumerate((523,659,784,1047))]; splash(at('water2','hand')-.1); add(F,blub(180,.35),at('water2','pull')+.2,.2); splash(at('water3','bath')-.3); ding(at('water3','pound')-.1)
splash(at('water4','fly')-.2); add(F,env(motor(1.6,190),.1,.3),at('water4','fly'),.03); nope(at('water4','trap')-.05); wind(at('water5'),end('water5')+.3,.03,900,5000); hit(at('water5','fifty')+.9,.4); wo(at('water5','pushes')-.2,1.2,.08); chime(at('water5','survives')-.1)
for j in range(5): add(F,blub(520+40*(j%2)),at('water6')+.3+j*.75,.08)
# the senses
[add(F,ring([(3100,.5),(3400,.3)],.3,9),at('sense1','shout')+j*.45,.06) for j in range(3)]; add(F,ring([(196,.6),(185,.5)],1.,3),at('sense1','nobody')-.1,.1); [add(F,ring([(300*1.35**j,.6)],.2,10),at('sense2','yours')+j*.13,.08) for j in range(9)]; nope(at('sense2','people')-.1); ding(at('sense2','whistle')-.2,3000)
wo(at('sense3','smears')-.2,1.3,.05); wo(at('sense3','whole')-.2,1.2,.06,0); pop(at('sense4','four')-.2,.15); [pop(at('sense4','two')-.2+j*.16,.07) for j in range(9)]; chime(at('sense4','smart')-.6)
# dust and germs
zap(at('dust1')+.1,.9,.05); wind(at('dust1','air')-.2,end('dust1'),.02,120,500); add(F,env(motor(end('dust2')-at('dust2'),88),.4,.5),at('dust2'),.022); beeps(at('dust3','takes'),at('dust3','floor'),.22); wo(at('dust3','door')-.2,1.8,.09)
zap(at('germ1')+.1,.9,.05); splash(at('germ1','kick')-.2); nope(at('germ2','nope')-.05); add(F,thud(),at('germ2','dead')-.1,.5); ding(at('germ2','tenth')-.1,2400); chime(at('germ3','right')-.1); add(F,blub(150,.4),at('germ3','grabs')-.2,.22)
for j in range(16): add(F,tap(1.3+.2*(j%4)),at('germ4','bump')-.6+j*.27,.06)
wo(at('germ5')+.2,1.6,.05); pop(at('germ5','microscope')-.2); nope(at('germ5','anymore')-.1); ding(at('germ6','atom')-.1,2600); ding(at('germ6','million')-.1); add(F,ring([(390,.5),(780,.3)],2.4,1.6),at('germ6','end')-.1,.1)
# giants, the real world, the end
zap(at('giant1','big')-.4,1.3,.1); hit(at('giant1','big')+.6,.9)
for w in ('taller','wider','thicker'): pop(at('giant2',w)-.15,.15)
hit(at('giant2','thousand')-.3,.8); hit(at('giant3','ten')-.05,1.); add(F,tap(.45),at('giant3','breaks')-.4,.3); hit(at('giant4','step')-.1,.5); hit(at('giant4','sit')+.15,1.3); splash(at('giant4','sea')-.2)
for j in range(3): pop(at('real1')+.2+j*.5,.13)
for j in range(6): add(F,clang(),at('real2','crushed')+j*.08,.012)
wind(at('real2','thin')-.4,end('real2')+.3,.035,200,1200); chime(at('real3','baby')-.1); ding(at('real3','four')-.1); zap(at('last1','hits')-.2,1.4); pop(at('last1','first')-.7,.15)
nope(at('last2','shoe')); nope(at('last2','spider')); wind(at('last2','cold')-.3,end('last2')+.4,.035,400,2200); splash(at('last3','lemonade')); nope(at('last3','newton')+.4); chime(end('last3')+.05)
