for i,c in enumerate(('legs1','rail1','wind1','jet1','earth1','gee1','sled1','stop1','moon1','push1','light1','atom1')): boom(at(c)-.2)
# opening
wind(at('open1'),at('open1','push'),.012,200,900); pop(at('open1','rockets')-.2,.16); ding(at('open1','lever')-.15); wo(at('open1','push')-.1,1.8,.13); add(F,motor(end('open1')+.3-at('open1','push'),70),at('open1','push'),.05)
for w in ('car','jet','rocket'): wo(at('open2',w)-.2,.7,.09)
hit(at('open2','kills')-.35,.8); add(F,motor(at('open3','quits')-at('open3'),62),at('open3'),.04); add(F,alarm(1.),at('open3','red')-.05,.03); hit(at('open3','quits')-.1,.8)
nope(at('open4','nope')-.05); hit(at('open4','nope')-.05,.9)
for w in ('man','fly','one'): pop(at('open4',w)-.1,.17)
# legs and trains
for i in range(8): add(F,tap(.4),at('legs1','no')+i*.42,.05)
ding(at('legs1','three')-.1); wo(at('legs2'),1.2,.05); ding(at('legs2','twenty')-.1); wo(at('legs2','cat')-.2,1.6,.1); chime(at('legs2','lose')-.1)
for i in range(12): add(F,env(band(.13,300,2600),.004,.12),at('rail1','1829')+i*.36,.05)
add(F,ring([(620,.6),(780,.5)],.8,2.4),at('rail1','1829')-.2,.07); hit(at('rail1','scared')-.3,.6); pop(at('rail2','fifty')-.1); add(F,whoosh(1.1,0),at('rail2','melt')-.5,.07)
for i in range(4): add(F,blub(240-30*i,.25),at('rail2','melt')-.3+i*.2,.13)
wo(at('rail3')-.1,2.2,.1); ding(at('rail3','two')-.1); add(F,ring([(92,.7),(97,.5)],.7,3),at('rail3','snore')-.05,.12); chime(at('rail3','nobody')-.1)
# wind
wo(max(at('wind1','roof')-.3,at('wind1')+1.75),1.,.12); wind(at('wind1','now'),end('wind2'),.028,200,1600); hit(at('wind1','back')-.2,.6); pop(at('wind2','mean')-.1); hit(at('wind2','four')-.1,.55); hit(at('wind2','nine')-.1,.85)
wind(at('wind3'),end('wind3')+.2,.04,200,1800); ding(at('wind3','hundred')-.15); pop(at('wind3','air')-.1,.14); pop(at('wind3','gravity')-.1,.14)
add(F,ring([(330,.5),(440,.3)],2.2,1.4),at('wind4','twenty')-.1,.08); wo(at('wind4','fell')-.2,2.4,.12); hit(at('wind4','sound')-.35,1.1); wo(at('wind4','landed')-.3,.8,.06); chime(at('wind4','feet')-.2)
wind(at('wind5'),at('wind5','wall')-.1,.04,200,1700); add(F,clang(),at('wind5','wall')-.2,.07); chime(at('wind5','gone')-.15)
# jet
add(F,motor(at('jet1','pour')-at('jet1','you'),88),at('jet1','you'),.035); ding(at('jet1','five')-.15); add(F,env(band(at('jet1','cup')+.3-at('jet1','pour'),500,3000),.1,.2),at('jet1','pour')-.05,.035); chime(at('jet1','lands')-.1)
wo(at('jet2','keeps')-.15,1.6,.06); pop(at('jet2','push')-.2); ding(at('jet2','nothing')-.1)
for i,w in enumerate(('tea','cup','seat','stomach')): add(F,ring([(560+90*i,.6)],.2,20),at('jet3',w)-.1,.11)
chime(at('jet3','zero')-.15)
# earth
pop(at('earth1','dont')-.1); wo(at('earth1','faster')-.2,1.,.08); wo(at('earth2'),2.4,.05); ding(at('earth2','thousand')-.2); ding(at('earth3','sixty')-.15,2100); wo(at('earth3','new')-.1,2.2,.09); chime(at('earth3','two')-.15); wo(at('earth4'),3.,.05); ding(at('earth4','half')-.15,2300)
pop(at('earth4','you')-.15,.15); pop(at('earth4','cat')-.2,.17); nope(at('earth5','no')-.05); chime(at('earth5','breakfast')-.4)
# gees
for w in ('start','turn','stop'): pop(at('gee1',w)-.15,.18)
hit(at('gee1','stop')-.1,.7); ding(at('gee2','now')-.3); hit(at('gee2','two')-.1,.8); add(F,motor(at('gee3','roller')-at('gee3'),44),at('gee3'),.09); add(F,env(band(at('gee3','roller')-at('gee3'),60,500),.2,.3),at('gee3'),.07)
wo(at('gee3','roller'),2.6,.1); [pop(at('gee3',w)-.1,.15) for w in ('four','five','six')]
for i in range(int((end('gee4')-at('gee4'))/.7)): add(F,ring([(58,1)],.22,14),at('gee4')+i*.7,.3)
add(F,whoosh(1.,0),at('gee4','out')-.3,.08); wo(at('gee5'),1.6,.12); add(F,ring([(150,.6),(170,.4)],.6,5),at('gee5','squeeze')-.05,.13); pop(at('gee5','pants')-.3); hit(at('gee5','back')-.25,.5)
# sled
wind(at('sled1','in'),end('sled1'),.015,200,900); ding(at('sled1','nine')-.15); wo(at('sled2')-.1,2.6,.16); add(F,env(band(at('sled2','easy')-at('sled2'),60,900),.3,.8),at('sled2'),.07); ding(at('sled2','six')-.1); wo(at('sled2','airplane')-.4,1.6,.1); pop(at('sled2','easy')-.3)
wind(at('sled3'),at('sled3','zero')-.7,.045,200,1500); z=at('sled3','zero')-.8; hit(z,1.3); add(F,env(band(1.7,300,5000),.01,1.4),z,.13)
hit(at('sled4','forty')-.1,.9); beeps(at('sled4','seven')-.1,at('sled4','seven')+1.2,.12); hit(at('sled4','elephant')-.1,1.1); beeps(at('sled5'),at('sled5','see'),.9); chime(at('sled5','better')-.15); ding(at('sled5','eighty')-.1); add(F,clang(),at('sled5','seat')-.05,.06)
# stop
wo(at('stop1','one')-.2,1.4,.06); pop(at('stop1','room')-.25,.16); add(F,env(band(.25,200,3000),.002,.24),at('stop2','splat')-.12,.13); pop(at('stop2','pillow')+.3,.12); chime(at('stop2','more')-.1)
add(F,env(band(1.2,900,2600),.05,.7),at('stop3','brakes')-.1,.04); chime(at('stop3','one')-.2); hit(at('stop4','two')-.02,1.); add(F,clang(),at('stop4','two'),.08); ding(at('stop4','sixty')-.1); hit(at('stop4','one')+.02,1.4); add(F,clang(),at('stop4','one')+.02,.12); hit(at('stop4','fourteen')-.1,.7)
pop(at('stop5','nose')-.2); add(F,clang(),at('stop5','belts')-.1,.05); add(F,env(band(.3,150,2500),.004,.28),at('stop5','airbags')-.1,.13); ding(at('stop5','room')-.15); ding(at('stop5','time')-.15,2200)
# record and answer
wo(at('moon1','gentle')-.2,1.8,.05); wo(at('moon2','came')-.2,2.4,.06); hit(at('moon2','twenty')-.1,.7); ding(at('moon2','twenty')-.1); wo(at('moon3'),2.6,.07); wo(at('moon3','2026')-.2,1.8,.07); pop(at('moon3','missed')-.1)
chime(at('moon4','answer')-.1); ding(at('moon4','thousand')-.1); ding(at('moon4','million')-.1,2200); chime(at('moon4','change')-.25)
# the long push
add(F,motor(end('push1')-at('push1','just'),50),at('push1','just'),.03); chime(at('push1','kitchen')-.35); ding(at('push2','nineteen')-.15); wo(at('push2','past')-.7,1.8,.09); wo(at('push3'),2.,.06); ding(at('push3','two')-.15,2200); add(F,env(band(1.2,500,3000),.1,.2),at('push3','pour')-.15,.035); wo(at('push4'),2.6,.08); hit(at('push4','rules')-.35,.7)
# light
wo(at('light1','faster')-.1,1.3,.09); nope(at('light1','nope')-.05); wo(at('light1','somebody')-.2,.6,.08); wo(at('light2')+.3,at('light2','never')-at('light2'),.05); add(F,alarm(1.2),at('light2','never')-.1,.02); chime(at('light3','gift')-.2)
for i in range(6): add(F,tap(1.4),at('light3','clock')+i*.5,.05)
wo(at('light3','1971'),2.2,.06); chime(at('light3','true')-.6); wo(at('light4','reach')-.5,2.6,.06); ding(at('light4','twenty')-.1); beeps(at('light5')+.3,at('light5','thirty')+.5,.09); add(F,ring([(392,.5),(370,.4)],1.4,2.2),at('light5','say')-.1,.1)
# the atom
add(F,ring([(196,.6),(185,.5)],1.6,2.2),at('atom1','atom')-.3,.16); pop(at('atom2','cube')-.3); pop(at('atom2','two')-.5,.14); pop(at('atom2','two')-.1,.14); wo(at('atom2','never')-.1,1.2,.05)
for i in range(26): add(F,tap(1.8+.3*(i%4)),at('atom3','billions')-.1+i*.17,.035)
hit(at('atom3','shoots')-.2,.6)
for i in range(30): add(F,env(band(.02,2000,9000),.001,.018),at('atom4')+.2+i*.21+.07*(i%3),.09)
hit(at('atom4','radiation')-.1,.8); add(F,alarm(1.6),at('atom4','instantly')-.4,.03); ding(at('atom5','two')-.15); hit(at('atom5','red')-.25,.9); pop(at('atom6','closely')-.1); hit(at('atom6','same')+.32,1.); add(F,clang(),at('atom6','same')+.32,.08)
# end
wo(at('last1'),2.,.07); nope(at('last2','none')-.05); chime(at('last2','none')+.1); wo(at('last2','stop')-.6,.5,.1); hit(at('last2','stop')-.2,.9); wo(at('last3','fast')-.5,1.6,.07)
for i in range(8): add(F,blub(420+40*(i%3)),at('last3','fast')+i*.2,.08)
nope(at('last3','newton')+.4); chime(end('last3')+.05)
