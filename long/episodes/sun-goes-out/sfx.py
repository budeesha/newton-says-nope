def shut(t): add(F,ring([(900,.6),(310,.8)],.12,30),t,.2); add(F,thud(),t+.03,.5)
# opening and the last eight minutes
wind(at('open1'),at('open1','somebody'),.02,200,1200); shut(at('open1','off')-.05); add(F,ring([(110,.8),(55,.8)],1.6,2.4),at('open1','off'),.2)
add(F,env(band(.4,2500,8000),.005,.38),at('open2','ice')-.15,.1); ding(at('open2','ice')-.1,2500); nope(at('open3','nope')-.05); hit(at('open3','nope')-.05,.7); [pop(at('open3',w)-.1,.16) for w in ('moon','sky','place')]
wind(at('eight1'),end('eight1'),.02,200,1200); beeps(at('eight1','clock'),at('eight1','clock')+1.2,.4); wo(at('eight2','eight')-.1,1.2,.06); ding(at('eight2','ninety')-.1); wo(at('eight2','last'),1.6,.06)
wind(at('eight3'),end('eight3'),.015,200,1200); add(F,blub(700,.12),at('eight3','sunscreen')-.1,.14); chime(at('eight3','ice')-.1); wo(at('eight4'),at('eight4','hits')-at('eight4'),.09); wo(at('eight4','behind')-.1,.9,.1)
# dark
shut(at('dark1','click')-.05); [ding(at('dark1','stars')-.1+i*.17,1700+i*260) for i in range(4)]; shut(at('dark2','out')-.1); beeps(at('dark2','two')-.1,at('dark2','out')-.3,.5)
wo(at('dark3','fly')-.2,1.4,.07); wo(at('dark3','back')-.1,1.4,.07); chime(at('dark3','hour')-.3); shut(at('dark4','too')-.1); [shut(at('dark4','planets')+x) for x in (.3,1.1)]; shut(at('dark4','neptune')+.9)
# air and dinosaurs
[add(F,blub(420+40*i),at('breath1','oxygen')+i*.18,.1) for i in range(5)]; add(F,ring([(196,.6),(185,.5)],1.2,3),at('breath1','suffocate')-.1,.12); nope(at('breath2','nope')-.05); ding(at('breath2','thousands')-.1); add(F,ring([(196,.6),(185,.5)],1.2,3),at('breath2','lunch')-.1,.12)
wo(at('breath3','asteroid')-.3,at('breath3','hit')-at('breath3','asteroid')+.35,.14); hit(at('breath3','hit')+.05,1.2); wind(at('breath3','hit'),end('breath4'),.022,80,600)
for w in ('no','plant','meat'): add(F,thud(),at('breath4',w)+.3,.5)
# cold
wind(at('cool1'),at('cool1','coffee')-.5,.03,300,1600); pop(at('cool1','coffee')-.4,.18); add(F,tap(),at('cool1','coffee')-.35,.14); wo(at('cool2','fast')-.2,1.6,.05,0); pop(at('cool2','slower')-.1,.12); chime(at('cool3','coffee')-.2); wind(at('cool3','space')-.2,end('cool3')+.3,.03,300,1500)
wo(at('cool4','thirty')-.2,1.2,.07,0); pop(at('cool4','sweater')-.3,.18); wind(at('cool5'),end('cool5'),.03,300,1600); [ding(at('cool5','icicles')-.2+i*.1,2300+i*300) for i in range(4)]; add(F,env(band(.4,2500,8000),.005,.38),at('cool5','ice')-.1,.1)
[add(F,tap(1+i*.05),at('cool6')+.15+i*.2,.1) for i in range(7)]; nope(at('cool6','minutes')-.2)
# sea
[add(F,blub(280+30*(i%4)),at('sea1')+.2+i*.4,.08) for i in range(7)]; beeps(at('sea1','thousand')-.7,at('sea1','thousand')+.8,.1); ding(at('sea1','air')-.2); [add(F,blub(340+40*i),at('sea2','floats')-.3+i*.12,.12) for i in range(5)]; add(F,env(band(1.2,1200,6000),.3,.7),at('sea2','top')-.2,.05); chime(at('sea2','liquid')-.2); pop(at('sea3','one')-.1,.15); pop(at('sea3','others')-.1,.15)
# a year
wo(at('year1','ahead')-.2,1.6,.08); wind(at('year1'),end('year2'),.022,300,1500); add(F,ring([(98,.8),(104,.6)],1.6,2.4),at('year1','end')-.2,.18); hit(at('year2','minus')-.2,.7); chime(at('year2','living')-.2); add(F,motor(end('year3')-at('year3','heater'),50),at('year3','heater'),.03); ding(at('year3','soup')-.1)
nope(at('year4','minutes')-.05); chime(at('year4','days')-.1); chime(at('year4','years')-.1); wo(at('warm1','right')-.3,1.4,.09); add(F,motor(1.6,42),at('warm1','right'),.05)
ding(at('warm2','iceland')-.2); [add(F,blub(240+20*(i%5)),at('warm2','water')-.3+i*.2,.1) for i in range(9)]; add(F,motor(at('warm3','deep')-at('warm3')+.4,58),at('warm3'),.05); add(F,clang(),at('warm3','deep')+.4,.07); [add(F,tap(1.3),at('warm3','ice')-.2+i*.17,.1) for i in range(6)]; add(F,ring([(700,.4)],.3,12),at('warm4','lamps')-.1,.1); [add(F,tap(1.5),at('warm4','cards')-.4+i*.12,.09) for i in range(4)]
# hot springs
add(F,motor(end('vent1')-at('vent1'),40),at('vent1'),.035); add(F,ring([(1250,.6)],1.4,3),at('vent1','pacific'),.07); add(F,ring([(1250,.6)],1.4,3),at('vent1','down'),.07); [add(F,blub(200+30*(i%5)),at('vent2')+i*.7,.08) for i in range(9)]; chime(at('vent2','found',1)-.2); [pop(at('vent2',w)-.1,.15) for w in ('clams','crabs','worms')]
wind(at('vent3'),end('vent3'),.025,60,400); hit(at('vent3','seven')-.1,.5); pop(at('vent3','chemicals')-.2,.15); pop(at('vent4','dont')-.1,.18); ding(at('vent4','billions')-.1)
# the sky falls
wind(at('snow1'),end('snow1')+.3,.03,300,1500); hit(at('snow2','minus')-.1,.5); wind(at('snow2','rain')-.3,end('snow2')+.3,.04,2500,8000); [add(F,blub(620+60*(i%4),.1),at('snow2','rain')+i*.23,.08) for i in range(12)]; wind(at('snow3'),end('snow3'),.018,600,3000); chime(at('snow3','is',1)-.15); wo(at('snow4','freeze')-.2,1.4,.08); [add(F,tap(.8),at('snow4','ladder')+i*.28,.12) for i in range(5)]; add(F,ring([(130,.6),(196,.4)],3,1),at('snow5','nothing'),.09); wo(at('snow5','space')-.5,1.4,.06,0)
nope(at('floor1','nope')-.05); add(F,thud(),at('floor1','stops')-.1,.6); wo(at('floor2','sunlight')-.2,.9,.09); ding(at('floor3','millions')-.1); chime(at('floor3','coffee')-.2)
# gone
pop(at('fly1','disappears')-.1,.22); wo(at('fly1','disappears')-.1,.9,.1); add(F,ring([(330,.7),(300,.4)],.7,6),at('fly1','string')-.2,.14); [wo(at('fly2')+i*1.45,1.2,.05) for i in range(3)]; add(F,ring([(520,.7),(1040,.4)],.5,9),at('fly2','cut')+.1,.16); wo(at('fly2','cut')+.1,1.8,.1); pop(at('fly3','right')-.1,.15); nope(at('fly3','nope')-.05); hit(at('fly3','nope')-.05,.9)
hit(at('fly4','crashed')-.1,1.1); wo(at('fly4','crashed'),2.4,.07); [ding(at('fly4','two',1)+x) for x in (-.1,.2)]; wo(at('fly5'),at('fly5','einstein')-at('fly5'),.06); chime(at('fly5','einstein')-.1); wo(at('fly5','straight')-.2,1.2,.08); [pop(at('fly6','twenty')-.2+i*.1,.07) for i in range(12)]; ding(at('fly7','forty')-.1); pop(at('fly7','book')-.2,.16)
# the fire in the middle
add(F,ring([(196,.5),(233,.4)],1,3),at('core1','sneaky')-.2,.12); wo(at('core1','goes')-.1,.6,.12,0); shut(at('core1','goes')); [add(F,ring([(700+140*(i%5),.6),(1400+90*(i%3),.3)],.25,16),at('core2')+.3+i*.3,.08) for i in range(18)]; wind(at('core3'),end('core3'),.018,200,1200); [ding(at('core3','next')+i*.3,1500+200*i) for i in range(4)]
[add(F,env(band(.7,500,1300),.3,.35)*1.,at('core4','ghosts')-.1+i*.9,.05) for i in range(3)]; wo(at('core4','earth')-.4,1.4,.08); wo(at('core4','you')-.3,1.2,.09); ding(at('core4','hundred')-.1); [add(F,blub(300+50*(i%3)),at('core5','water')-.2+i*.3,.1) for i in range(5)]; chime(at('core5','picture')-.1); beeps(at('core6'),at('core6','stops'),.45); add(F,ring([(880,.5)],1.4,1.5),at('core6','stops'),.06); chime(at('core6','worry')-.2)
# the end
wind(at('last1'),at('last1','off'),.02,200,1200); shut(at('last1','off')-.05); nope(at('last2','nope')-.05); hit(at('last2','nope')-.05,.8); pop(at('last2','coat')-.4,.15); pop(at('last2','iceland')-.5,.15); ding(at('last2','millions')-.1); wo(at('last3','penny')-.2,1.8,.08); hit(at('last3','newton')-.1,.6); chime(end('last3')+.05)
