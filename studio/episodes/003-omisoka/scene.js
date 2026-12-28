import {T,W,H,g,RED,PAPER,INK,BONE,P,mix,eo,eio,h1,F,MONO,V,ll,props,earthShot,starfield,ringMark,paperTex,txt,pen,spl,tag,small,at,DUR,img,photo,run} from '/engine/lib.js';
// const p1=await img('p1.jpg');          // Gemini の画像を使うとき
const A=0,B=at('hook','end');             // 時刻は必ず at('行id',字幕番号|'end') で台本から取る
await run({
 scenes:[ // [開始,終了,(t,k)=>描く] すき間なく並べる。k は場面の中の進み 0..1
  [A,B,(t,k)=>{starfield(t,{ra:285,de:-28,s:mix(26,31,k)})}],
  [B,DUR+.1,(t,k)=>{g.drawImage(paperTex,0,0);txt('見出し',540,700,F(180),INK)}]],
 hook:{rows:[['小さい前置き'],['大見出し',1]],end:B},   // 1コマ目から出る
 shakes:[0]});                             // 画面を揺らす秒
