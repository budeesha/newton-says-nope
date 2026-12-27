// the thumbnail: one picture, no captions
SC.thumb = () => ({ cam: C(-330, 20, .82), act: v => { space(v, .5); earth(.5, { pipe: 1 }); hero(0, -330, 1.3, 'float', { s: 1.75, worry: 1, rot: .15 }); arrow([-420, 40], [-110, 6], RED, 46); }, top: () => { big('STOP', 420, 270, '#fff', 1, 470, 860); big('HERE?', 680, 270, YEL, 1, 470, 860); } });
