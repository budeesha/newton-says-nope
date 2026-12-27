for i,c in enumerate(('rock1','heat1','air1','spin1')): boom(at(c)-.2)
# opening
j=at('open1','jump')-.1; wo(j,1.3,.11); wo(at('open1','straight')-.2,.9); wo(at('open2'),2.2,.04); nope(at('open3','nope')-.05)
for w,k in (('rock',0),('heat',0),('air',0),('one',1)): pop(at('open3',w,k)-.1,.16)
# rock
for i in range(3): add(F,env(band(.18,300,2500),.005,.17),at('rock1')+.2+i*1.2,.07)
nope(at('rock2','not')-.05); add(F,motor(at('rock2','bottom')-at('rock2','dig'),46),at('rock2','dig'),.045); wo(at('rock2','bottom')-.15,.5,.09)
for i in range(7): add(F,blub(380+40*(i%3)),at('rock2','bottom')+.15+i*.13,.14)
ding(at('rock2','towel')-.15); add(F,motor(end('rock3')-at('rock3','1970'),52),at('rock3','1970'),.05); wind(at('rock3'),end('rock3'),.012); add(F,motor(1.8,58),at('rock4'),.04); thud1=at('rock4','cover')+.55; add(F,clang(),thud1,.05)
add(F,env(band(.12,1500,6000),.002,.11),at('rock5','apple')-.3,.12); ding(at('rock5','skin')-.15)
# heat
wind(at('heat1','it'),end('heat1'),.02,80,500); ding(at('heat1','hot',1)+.3); wo(at('heat2','eighteen')-.1); wo(at('heat2','ocean')-.1); wo(at('heat2','solid')-.3); wind(at('heat2','sun')-.4,end('heat2')+.3,.03,80,600)
add(F,env(band(at('heat3','snap')-at('heat3'),40,220),.8,.1),at('heat3'),.07); hit(at('heat3','snap')-.05,1.1); chime(at('heat4','magic')-.05); ding(at('heat4','rock')+.05); ding(at('heat4','heat')-.05,2100)
# air
wind(at('air1','the'),end('air1')+.3,.03,200,1500); chime(at('air1','nice')-.1); nope(at('air1','not')-.1); wind(at('air2'),end('air2')+.3,.04,200,1800); wind(at('air3'),at('air3','spoon')-.2,.03,100,700)
for i in range(4): add(F,blub(180+20*i,.3),at('air3','spoon')+i*.22,.12)
beeps(at('air4','just'),at('air4','years'),.11); add(F,ring([(196,.6),(185,.5)],1.2,3),at('air4','years')-.1,.12); add(F,whoosh(at('air5','space')-at('air5','all')),at('air5','all'),.11); pop(at('air5','space')-.15,.18); ding(at('air5','air',1)-.05)
# spin
wo(at('spin1','spinning')-.3,1.); wo(at('spin2','thousand')-.4,1.1,.1); pop(at('spin3','smaller')-.1); wo(at('spin3','keep'),1.4,.06); wo(at('spin4','you'),at('spin4','smash')-at('spin4','you'),.1); hit(at('spin4','smash')-.05,1.2); chime(at('spin5','pole')-.2)
# poles
wind(at('pole1'),end('pole3'),.016,300,1200)
for i in range(6): add(F,blub(300+30*(i%3)),at('pole1','ocean')+i*.2,.1)
ding(at('pole2','nine')-.1); add(F,ring([(110,.8),(116,.6)],1.6,2.2),at('pole3','ruin')-.1,.2)
# the jump
pop(at('jump1','suit'),.16); pop(at('jump1','pipe'),.16)
for w in ('three','two','one'): add(F,ring([(880,.6)],.16,18),at('jump1',w)-.08,.13)
add(F,ring([(1320,.6)],.5,7),at('jump1','jump')-.08,.14); wo(at('jump1','jump'),1.4,.13); wo(at('jump2'),end('jump2')-at('jump2'),.05); hit(at('jump2','faster')-.1,.7); ding(at('jump4','station')-.2,1500); wo(at('jump4','first')-.3,1.)
wo(at('jump5'),at('jump5','drop')-at('jump5')+.1,.08); hit(at('jump5','drop')+.1,1.); wind(at('jump5','drop')+.1,end('jump5')+.4,.03,60,400)
# gravity
pop(at('grav1','stronger')-.1); pop(at('grav1','stronger',1)-.1,.14); ding(at('grav2','onion')-.2); pop(at('grav3','cancel')-.1,.15); chime(at('grav3','ball')-.2)
# the middle
add(F,ring([(520,.5),(780,.4),(1040,.2)],2.4,1.6),at('mid1','center')-.1,.1); add(F,ring([(390,.5),(780,.3)],2.,2),at('mid1','zero')-.1,.09); nope(at('mid3','nope')-.05); hit(at('mid3','nope')-.05,.9); wo(at('mid3'),2.4,.08); wo(at('mid3','new'),at('mid3','minutes')-at('mid3','new'),.06); wo(at('mid4','shoot')-.1,1.3,.12)
wind(at('mid5'),end('mid5'),.022,400,1600); ding(at('mid5','fastest')-.3)
# up
wo(at('up1'),end('up1')-at('up1'),.07,0); chime(at('up2','thirty')-.1); nope(at('up2','exit')); wo(at('up3','fall')-.1,1.2,.11); wo(at('up4','turn')-.1,.8); wo(at('up4','shoot')-.8,.8,.1); hit(at('up4','shoot')-.1,.9); wo(at('up4','shoot')-.05,2.2,.1,0); add(F,env(band(.35,200,2000),.005,.33),at('up4','bring')-.1,.14)
# forever, race, train
nope(at('ever1','miss')-.05); [wo(at('ever1','miss')+.3+i*1.6,1.4,.05) for i in range(4)]; [wo(at('ever2')+i*1.43,1.3,.045) for i in range(3)]
for i in range(2): add(F,ring([(700,.6)],.2,14),at('race1','you',1)-.8+i*.3,.12)
wo(at('race1','you',1)-.2,2.,.06); ding(at('race2','tie')-.1); chime(at('race2','win')-.1)
q=at('rail1','train')-.6; wo(q,1.6,.1); add(F,ring([(370,.6),(466,.5),(554,.4)],.9,3),q+.2,.09); wo(at('rail2','downhill')-.2,.9); wo(at('rail3','roll')-.2,2.6,.07); wo(at('rail3','up')-.2,2.2,.06,0); ding(at('rail3','forty')-.1); chime(at('rail4','forty')-.15); ding(at('rail4','evens')-.2)
# stop, moon, end
chime(at('stay1','one')-.1); wo(at('stay1','little')-.1,1.); [wo(at('stay2')+i*1.05,.9,.05/(1+i*.35)) for i in range(6)]; add(F,ring([(196,.6),(185,.5)],1.6,2.4),at('stay2','no')-.1,.13)
ding(at('moon1','no')-.05); ding(at('moon1','turns')-.05,2100); pop(at('moon1','quarter')-.2,.15); [wo(at('moon2')+i*2.3,1.8,.035) for i in range(3)]
wo(at('last1','jump')-.1,1.1,.1); nope(at('last2','nope')-.05); hit(at('last2','nope')-.05,.8); pop(at('last2','fastest')-.4,.15); pop(at('last2','ends')-.3,.15); add(F,motor(at('last3','newton')-at('last3'),44),at('last3'),.05); nope(at('last3','newton')+.4); chime(end('last3')+.05)
