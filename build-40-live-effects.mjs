import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("live-html-effect-pack-40");

const themes = {
  shock: { dir: "01-shock", label: "Shock", life: "5.2s" },
  rage: { dir: "02-rage", label: "Rage", life: "5.0s" },
  healing: { dir: "03-healing", label: "Healing", life: "6.6s" },
  confusion: { dir: "04-confusion", label: "Confusion", life: "5.8s" },
  sad: { dir: "05-sad", label: "Sad", life: "6.4s" },
  awkward: { dir: "06-awkward", label: "Awkward", life: "5.8s" },
  funny: { dir: "07-smug-funny", label: "Smug Funny", life: "5.4s" },
  victory: { dir: "08-victory", label: "Victory", life: "5.6s" },
};

const effects = [
  {
    theme: "shock",
    slug: "glass-shard-gasp",
    title: "Glass Shard Gasp",
    label: "WHOA?!",
    html: `
      <div class="face">&#x1F631;</div><div class="tag">WHOA?!</div>
      <i class="sh s1"></i><i class="sh s2"></i><i class="sh s3"></i><i class="sh s4"></i><i class="sh s5"></i><i class="sh s6"></i>`,
    css: `
      .fx{animation:popSpin var(--life) infinite cubic-bezier(.16,1,.2,1)}
      .face{position:absolute;inset:0;display:grid;place-items:center;font-size:25vmin;filter:drop-shadow(0 1vmin 0 #32134f) drop-shadow(0 0 3vmin #fff)}
      .tag{position:absolute;left:50%;top:74%;transform:translateX(-50%) rotate(-5deg);font-size:6.2vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.22vmin #32134f;text-shadow:0 .5vmin 0 #ff2d75}
      .sh{position:absolute;width:12vmin;height:3.2vmin;background:linear-gradient(90deg,#fff,#20d7ff);clip-path:polygon(0 50%,100% 0,82% 100%);filter:drop-shadow(0 0 1vmin #fff);animation:shard var(--life) infinite}
      .s1{left:18%;top:25%;--tx:-7vmin;--ty:-5vmin;--r:-28deg}.s2{right:18%;top:24%;--tx:7vmin;--ty:-5vmin;--r:34deg}.s3{left:20%;bottom:27%;--tx:-8vmin;--ty:5vmin;--r:18deg}.s4{right:20%;bottom:27%;--tx:8vmin;--ty:5vmin;--r:-18deg}.s5{left:45%;top:14%;--tx:0;--ty:-7vmin;--r:88deg}.s6{left:48%;bottom:15%;--tx:0;--ty:7vmin;--r:-92deg}
      @keyframes popSpin{0%,100%{opacity:0;transform:scale(.35) rotate(-18deg)}9%,72%{opacity:1}13%{transform:scale(1.12) rotate(5deg)}28%,68%{transform:scale(1) rotate(0)}}
      @keyframes shard{0%,8%{opacity:0;transform:translate(0,0) rotate(0) scale(.2)}18%,72%{opacity:1;transform:translate(var(--tx),var(--ty)) rotate(var(--r)) scale(1)}100%{opacity:0;transform:translate(calc(var(--tx)*1.18),calc(var(--ty)*1.18)) rotate(calc(var(--r)*1.45)) scale(.62)}}`,
  },
  {
    theme: "shock",
    slug: "electric-snap-jolt",
    title: "Electric Snap Jolt",
    label: "NO WAY",
    html: `
      <div class="bolt">&#9889;</div><i class="zap z1"></i><i class="zap z2"></i><i class="zap z3"></i>
      <b class="mark m1">OMG</b><b class="mark m2">!!</b><b class="mark m3">ZAP</b><div class="tag">NO WAY</div>`,
    css: `
      .fx{animation:shockIn var(--life) infinite}
      .bolt{position:absolute;left:50%;top:43%;transform:translate(-50%,-50%);font-size:30vmin;color:#fff35a;-webkit-text-stroke:.45vmin #40106f;text-shadow:0 0 5vmin #26e2ff,0 1vmin 0 #ff2d75;animation:boltJolt var(--life) infinite}
      .zap{position:absolute;width:9vmin;height:20vmin;background:#fff35a;clip-path:polygon(45% 0,100% 0,60% 42%,92% 42%,32% 100%,48% 55%,10% 55%);filter:drop-shadow(0 0 1vmin #26e2ff);animation:zapFlash var(--life) infinite}.z1{left:22%;top:25%;--rot:-28deg}.z2{right:21%;top:25%;--rot:28deg;animation-delay:.14s}.z3{left:47%;bottom:21%;--rot:180deg;animation-delay:.28s}
      .mark{position:absolute;font-size:5vmin;color:#fff;-webkit-text-stroke:.18vmin #40106f;text-shadow:0 .35vmin 0 #ff2d75;animation:markPop var(--life) infinite}.m1{left:19%;top:20%;--d:0s}.m2{right:20%;top:24%;--d:.15s}.m3{left:55%;bottom:15%;--d:.3s}
      .tag{position:absolute;left:50%;bottom:14%;transform:translateX(-50%);padding:.2em .55em;border:.45vmin solid #fff;border-radius:1vmin;background:#40106fcc;color:#fff;font-size:6vmin;font-weight:1000;box-shadow:0 0 2vmin #ff2d75}
      @keyframes shockIn{0%,100%{opacity:0;transform:scale(.45)}10%,78%{opacity:1}16%{transform:scale(1.1)}28%,70%{transform:scale(1)}}
      @keyframes boltJolt{0%,100%{transform:translate(-50%,-50%) scale(.7) rotate(-9deg)}14%,22%,30%{transform:translate(calc(-50% + .8vmin),calc(-50% - .4vmin)) scale(1.08) rotate(5deg)}18%,26%,34%,72%{transform:translate(-50%,-50%) scale(1) rotate(-3deg)}}
      @keyframes zapFlash{0%,16%,100%{opacity:0;transform:scale(.35) rotate(var(--rot,0deg))}24%,68%{opacity:1;transform:scale(1) rotate(var(--rot,0deg))}}
      @keyframes markPop{0%,10%,100%{opacity:0;transform:scale(.4)}20%,72%{opacity:1;transform:scale(1) rotate(-8deg)}}`,
  },
  {
    theme: "shock",
    slug: "alarm-eye-lock",
    title: "Alarm Eye Lock",
    label: "SPOTTED",
    html: `
      <div class="eye">&#x1F441;&#xFE0F;</div><b class="bang b1">!!</b><b class="bang b2">?!</b><i class="sweat"></i><div class="tag">SPOTTED</div>`,
    css: `
      .fx{animation:eyeLife var(--life) infinite}
      .eye{position:absolute;inset:0;display:grid;place-items:center;font-size:25vmin;filter:drop-shadow(0 .8vmin 0 #190b40) drop-shadow(0 0 4vmin #21d4ff);animation:eyeWide var(--life) infinite}
      .bang{position:absolute;font-size:8vmin;color:#fff;font-weight:1000;-webkit-text-stroke:.24vmin #190b40;text-shadow:0 .35vmin 0 #ff2d75;animation:bangPop var(--life) infinite}.b1{left:23%;top:23%;transform:rotate(-12deg)}.b2{right:22%;top:25%;transform:rotate(10deg);animation-delay:.18s}
      .sweat{position:absolute;right:27%;top:36%;width:6vmin;height:10vmin;border-radius:65% 65% 70% 20%;background:linear-gradient(#fff,#21d4ff);box-shadow:0 0 1vmin #21d4ff;transform:rotate(18deg);animation:sweatDrop var(--life) infinite}
      .tag{position:absolute;right:11%;bottom:14%;font-size:5.4vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.2vmin #140b3b;text-shadow:0 0 1vmin #ff2d75;transform:rotate(-6deg)}
      @keyframes eyeLife{0%,100%{opacity:0;transform:scale(.55)}9%,76%{opacity:1}16%{transform:scale(1.08)}34%,70%{transform:scale(1)}}
      @keyframes eyeWide{0%,100%{transform:scale(.7)}16%{transform:scale(1.16)}30%,70%{transform:scale(1)}}
      @keyframes bangPop{0%,14%,100%{opacity:0;transform:scale(.35) rotate(-12deg)}26%,70%{opacity:1;transform:scale(1) rotate(-12deg)}}
      @keyframes sweatDrop{0%,18%,100%{opacity:0;transform:translateY(-5vmin) rotate(18deg)}32%,70%{opacity:1;transform:translateY(5vmin) rotate(18deg)}}`,
  },
  {
    theme: "shock",
    slug: "jump-scare-face-pop",
    title: "Jump Scare Face Pop",
    label: "AH?!",
    html: `
      <div class="face">&#x1F62E;</div><div class="tag">AH?!</div>
      <b class="bang b1">!</b><b class="bang b2">?</b>`,
    css: `
      .fx{animation:portalLife var(--life) infinite}
      .face{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%);font-size:22vmin;filter:drop-shadow(0 1vmin 0 #21083e) drop-shadow(0 0 2vmin #fff);animation:faceLeap var(--life) infinite}
      .bang{position:absolute;color:#fff;font-size:11vmin;-webkit-text-stroke:.35vmin #40106f;text-shadow:0 0 2vmin #ff2d75;animation:bangOut var(--life) infinite}.b1{left:21%;top:18%;--x:-4vmin;--y:-4vmin}.b2{right:20%;top:19%;--x:4vmin;--y:-4vmin}
      .tag{position:absolute;left:50%;bottom:13%;transform:translateX(-50%) rotate(6deg);font-size:7vmin;font-weight:1000;color:#fff35a;-webkit-text-stroke:.24vmin #40106f;text-shadow:0 .45vmin 0 #ff2d75;animation:tagAfterFace var(--life) infinite}
      @keyframes portalLife{0%,100%{opacity:0;transform:scale(.45)}10%,74%{opacity:1}18%{transform:scale(1.1)}35%,68%{transform:scale(1)}}
      @keyframes faceLeap{0%,6%,100%{opacity:0;transform:translate(-50%,-50%) scale(.2)}12%{opacity:1;transform:translate(-50%,-55%) scale(1.18)}22%,70%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
      @keyframes bangOut{0%,18%,100%{opacity:0;transform:translate(0,0) scale(.3)}28%,72%{opacity:1;transform:translate(var(--x),var(--y)) scale(1) rotate(-12deg)}}
      @keyframes tagAfterFace{0%,20%,100%{opacity:0;transform:translateX(-50%) rotate(6deg) scale(.55)}30%,72%{opacity:1;transform:translateX(-50%) rotate(6deg) scale(1)}}`,
  },
  {
    theme: "shock",
    slug: "freeze-frame-stare",
    title: "Freeze Frame Stare",
    label: "STUCK",
    html: `
      <div class="face">&#x1F633;</div><div class="tag">STUCK</div><span class="snow n1">ICE</span><span class="snow n2">SNAP</span>`,
    css: `
      .fx{animation:freezeLife var(--life) infinite}
      .face{position:absolute;inset:0;display:grid;place-items:center;font-size:21vmin;filter:drop-shadow(0 .8vmin 0 #15364d);animation:freezeFace var(--life) infinite}
      .tag{position:absolute;left:50%;bottom:15%;transform:translateX(-50%);font-size:6.4vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.22vmin #15364d;text-shadow:0 0 1.2vmin #21d4ff;animation:tagAfterFreeze var(--life) infinite}
      .snow{position:absolute;font-size:4.6vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.15vmin #15364d;animation:snowDrift var(--life) infinite}.n1{left:13%;top:24%}.n2{right:13%;bottom:23%;animation-delay:.25s}
      @keyframes freezeLife{0%,100%{opacity:0;transform:scale(.55)}12%,78%{opacity:1}18%{transform:scale(1.04)}30%,70%{transform:scale(1)}}
      @keyframes freezeFace{0%,6%,100%{opacity:0;transform:scale(.7)}14%,70%{opacity:1;transform:scale(1)}32%,40%{transform:translate(.4vmin,-.2vmin) scale(1)}36%,44%{transform:translate(-.4vmin,.2vmin) scale(1)}}
      @keyframes tagAfterFreeze{0%,20%,100%{opacity:0;transform:translateX(-50%) scale(.55)}30%,72%{opacity:1;transform:translateX(-50%) scale(1)}}
      @keyframes snowDrift{0%,14%,100%{opacity:0;transform:translateY(-4vmin)}30%,72%{opacity:1;transform:translateY(2vmin)}}`,
  },

  {
    theme: "rage",
    slug: "vein-stamp-slam",
    title: "Vein Stamp Slam",
    label: "TILTED",
    html: `<div class="stamp"><span>&#x1F4A2;</span></div><div class="tag">TILTED</div><i class="heat h1"></i><i class="heat h2"></i><i class="heat h3"></i>`,
    css: `
      .fx{animation:rageSlam var(--life) infinite}
      .stamp{position:absolute;left:50%;top:45%;width:48vmin;height:48vmin;transform:translate(-50%,-50%) rotate(-9deg);display:grid;place-items:center;background:#ff3b30;border:1.2vmin solid #fff;clip-path:polygon(8% 14%,40% 5%,49% 18%,80% 7%,74% 32%,96% 46%,75% 57%,88% 88%,55% 76%,35% 96%,28% 70%,4% 78%,17% 51%,3% 34%);box-shadow:0 0 0 1.1vmin #6d071a,0 0 5vmin #ff3b30;animation:stampPulse var(--life) infinite}
      .stamp span{font-size:24vmin;filter:drop-shadow(0 .8vmin 0 #6d071a)}
      .tag{position:absolute;left:50%;bottom:13%;transform:translateX(-50%) skew(-8deg);font-size:7vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.25vmin #6d071a;text-shadow:0 .5vmin 0 #ff9f0a}
      .heat{position:absolute;width:4vmin;height:24vmin;border-radius:999px;background:linear-gradient(#ff9f0a00,#ff9f0a,#ff3b30);filter:blur(.15vmin);animation:heatRise var(--life) infinite}.h1{left:18%;bottom:18%;--d:0s}.h2{left:78%;bottom:22%;--d:.16s}.h3{left:66%;top:10%;--d:.28s}
      @keyframes rageSlam{0%,100%{opacity:0;transform:scale(.55) rotate(8deg)}8%,72%{opacity:1}12%,18%,24%,30%{transform:translate(.7vmin,-.3vmin) scale(1.03) rotate(-2deg)}15%,21%,27%,66%{transform:translate(-.7vmin,.3vmin) scale(1.02) rotate(2deg)}}
      @keyframes stampPulse{0%{transform:translate(-50%,-50%) rotate(-20deg) scale(.25)}12%{transform:translate(-50%,-50%) rotate(-9deg) scale(1.14)}24%,70%{transform:translate(-50%,-50%) rotate(-9deg) scale(1)}100%{transform:translate(-50%,-50%) rotate(-9deg) scale(.7);opacity:0}}
      @keyframes heatRise{0%,15%,100%{opacity:0;transform:translateY(8vmin) scaleY(.5)}30%,78%{opacity:.8;transform:translateY(-8vmin) scaleY(1)}}`,
  },
  {
    theme: "rage",
    slug: "magma-heart-drip",
    title: "Magma Heart Drip",
    label: "OVERLOAD",
    html: `<div class="heart">&#x2764;&#xFE0F;&#x200D;&#x1F525;</div><div class="fault f1"></div><div class="fault f2"></div><i class="drop d1"></i><i class="drop d2"></i><i class="drop d3"></i><div class="tag">OVERLOAD</div>`,
    css: `
      .fx{animation:magmaLife var(--life) infinite}
      .heart{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font-size:25vmin;filter:drop-shadow(0 1vmin 0 #6d071a) drop-shadow(0 0 5vmin #ff3b30);animation:magmaBeat var(--life) infinite}
      .fault{position:absolute;left:50%;top:39%;width:1.2vmin;height:28vmin;background:#fff8d9;box-shadow:0 0 1vmin #ff9f0a;clip-path:polygon(30% 0,80% 22%,45% 37%,90% 58%,40% 100%,16% 100%,60% 62%,20% 42%,54% 26%,12% 0);animation:faultFlash var(--life) infinite}.f1{transform:translate(-50%,-50%) rotate(18deg)}.f2{transform:translate(-50%,-50%) rotate(-35deg);height:20vmin;top:43%}
      .drop{position:absolute;width:5vmin;height:11vmin;border-radius:50% 50% 60% 60%;background:linear-gradient(#fff36b,#ff3b30);box-shadow:0 0 2vmin #ff3b30;animation:drip var(--life) infinite}.d1{left:38%;top:55%;--y:19vmin}.d2{left:51%;top:57%;--y:16vmin;animation-delay:.18s}.d3{left:61%;top:53%;--y:21vmin;animation-delay:.32s}
      .tag{position:absolute;left:50%;bottom:13%;transform:translateX(-50%);font-size:5.7vmin;font-weight:1000;color:#fff0df;-webkit-text-stroke:.22vmin #6d071a;letter-spacing:0;text-shadow:0 .35vmin 0 #ff3b30}
      @keyframes magmaLife{0%,100%{opacity:0;transform:scale(.5)}10%,76%{opacity:1}18%{transform:scale(1.1)}32%,70%{transform:scale(1)}}
      @keyframes magmaBeat{0%,100%{transform:translate(-50%,-50%) scale(.7)}12%{transform:translate(-50%,-50%) scale(1.12)}30%,40%,50%{transform:translate(calc(-50% + .5vmin),-50%) scale(1.04)}35%,45%,70%{transform:translate(calc(-50% - .5vmin),-50%) scale(1)}}
      @keyframes faultFlash{0%,18%,100%{opacity:0}24%,70%{opacity:1}}
      @keyframes drip{0%,22%,100%{opacity:0;transform:translateY(0) scale(.5)}36%{opacity:1}80%{opacity:.85;transform:translateY(var(--y)) scale(1)}}`,
  },
  {
    theme: "rage",
    slug: "controller-cord-snap",
    title: "Controller Cord Snap",
    label: "NOPE",
    html: `<div class="pad">&#x1F3AE;</div><svg class="cord" viewBox="0 0 100 70"><path d="M10 35 C32 10 46 58 63 30 S82 12 92 30"/><path class="snap" d="M54 24 l8 9 l-10 3 l9 10"/></svg><b class="spark s1">ZAP</b><b class="spark s2">!!</b><div class="tag">NOPE</div>`,
    css: `
      .fx{animation:padLife var(--life) infinite}
      .pad{position:absolute;left:50%;top:43%;transform:translate(-50%,-50%);font-size:26vmin;filter:drop-shadow(0 1vmin 0 #6d071a) drop-shadow(0 0 3vmin #ff3b30);animation:padShake var(--life) infinite}
      .cord{position:absolute;left:11%;top:15%;width:78%;height:50%;fill:none;stroke:#fff0df;stroke-width:5;stroke-linecap:round;filter:drop-shadow(0 0 1vmin #ff9f0a);animation:cordSnap var(--life) infinite}.snap{stroke:#ff3b30;stroke-width:4}
      .spark{position:absolute;font-size:5.3vmin;font-weight:1000;color:#fff0df;-webkit-text-stroke:.2vmin #6d071a;text-shadow:0 0 1.4vmin #ff9f0a;animation:sparkPop var(--life) infinite}.s1{left:20%;top:20%}.s2{right:18%;top:20%;animation-delay:.22s}
      .tag{position:absolute;left:50%;bottom:15%;transform:translateX(-50%) rotate(4deg);font-size:8vmin;font-weight:1000;color:#ff9f0a;-webkit-text-stroke:.28vmin #6d071a;text-shadow:0 .45vmin 0 #fff0df}
      @keyframes padLife{0%,100%{opacity:0;transform:scale(.55)}10%,72%{opacity:1}18%{transform:scale(1.08)}}
      @keyframes padShake{0%,100%{transform:translate(-50%,-50%) scale(.7)}18%,28%,38%{transform:translate(calc(-50% + .8vmin),calc(-50% - .4vmin)) scale(1.04) rotate(5deg)}23%,33%,66%{transform:translate(calc(-50% - .8vmin),calc(-50% + .4vmin)) scale(1) rotate(-5deg)}}
      @keyframes cordSnap{0%,20%,100%{opacity:0;stroke-dasharray:0 300}30%,74%{opacity:1;stroke-dasharray:300 0}}
      @keyframes sparkPop{0%,22%,100%{opacity:0;transform:scale(.3) rotate(-12deg)}34%,68%{opacity:1;transform:scale(1) rotate(8deg)}}`,
  },
  {
    theme: "rage",
    slug: "siren-sweep-burst",
    title: "Siren Sweep Burst",
    label: "ALERT",
    html: `<div class="siren">&#x1F6A8;</div><div class="beam left"></div><div class="beam right"></div><div class="base"></div><b class="warn w1">WARN</b><b class="warn w2">!!</b><div class="tag">ALERT</div>`,
    css: `
      .fx{animation:sirenLife var(--life) infinite}
      .siren{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-size:25vmin;filter:drop-shadow(0 1vmin 0 #6d071a) drop-shadow(0 0 4vmin #ff3b30);animation:sirenWobble var(--life) infinite}
      .beam{position:absolute;top:18%;width:36vmin;height:18vmin;background:linear-gradient(90deg,#ff3b3000,#ff3b3099,#fff5);clip-path:polygon(0 40%,100% 0,100% 100%,0 60%);mix-blend-mode:screen;animation:beamSweep var(--life) infinite}.left{left:2%;transform-origin:100% 50%}.right{right:2%;transform:scaleX(-1);transform-origin:0 50%}
      .base{position:absolute;left:50%;top:59%;width:36vmin;height:6vmin;background:#6d071a;border:.6vmin solid #fff0df;border-radius:999px;transform:translateX(-50%);box-shadow:0 0 2vmin #ff3b30}
      .warn{position:absolute;font-size:5vmin;color:#fff0df;font-weight:1000;-webkit-text-stroke:.2vmin #6d071a;animation:warnFlash var(--life) infinite}.w1{left:14%;bottom:23%}.w2{right:18%;bottom:27%;animation-delay:.2s}
      .tag{position:absolute;left:50%;bottom:13%;transform:translateX(-50%);font-size:7vmin;font-weight:1000;color:#fff0df;-webkit-text-stroke:.25vmin #6d071a;text-shadow:0 0 1.4vmin #ff3b30}
      @keyframes sirenLife{0%,100%{opacity:0;transform:scale(.45)}9%,74%{opacity:1}16%{transform:scale(1.1)}}
      @keyframes sirenWobble{0%,100%{transform:translate(-50%,-50%) scale(.7)}18%,32%,46%{transform:translate(-50%,-50%) rotate(7deg) scale(1.04)}25%,39%,68%{transform:translate(-50%,-50%) rotate(-7deg) scale(1)}}
      @keyframes beamSweep{0%,16%,100%{opacity:0;transform:rotate(0) scaleX(.3)}30%,70%{opacity:.9;transform:rotate(18deg) scaleX(1)}} 
      @keyframes warnFlash{0%,20%,100%{opacity:0;transform:scale(.5)}30%,66%{opacity:1;transform:scale(1)}}`,
  },
  {
    theme: "rage",
    slug: "shield-fragment-break",
    title: "Shield Fragment Break",
    label: "CRACKED",
    html: `<div class="shield">&#x1F6E1;&#xFE0F;</div><i class="frag f1"></i><i class="frag f2"></i><i class="frag f3"></i><i class="frag f4"></i><div class="slash"></div><div class="tag">CRACKED</div>`,
    css: `
      .fx{animation:breakLife var(--life) infinite}
      .shield{position:absolute;left:50%;top:43%;transform:translate(-50%,-50%);font-size:25vmin;filter:drop-shadow(0 1vmin 0 #6d071a) drop-shadow(0 0 3vmin #ff9f0a);animation:shieldHit var(--life) infinite}
      .slash{position:absolute;left:50%;top:42%;width:7vmin;height:44vmin;transform:translate(-50%,-50%) rotate(36deg);background:#fff0df;box-shadow:0 0 2vmin #ff3b30;clip-path:polygon(35% 0,100% 0,65% 100%,0 100%);animation:slashIn var(--life) infinite}
      .frag{position:absolute;width:13vmin;height:12vmin;background:linear-gradient(135deg,#fff0df,#ff3b30);clip-path:polygon(0 0,100% 20%,70% 100%,20% 75%);filter:drop-shadow(0 0 1vmin #ff3b30);animation:fragFly var(--life) infinite}.f1{left:24%;top:22%;--x:-11vmin;--y:-9vmin;--r:-35deg}.f2{right:24%;top:25%;--x:12vmin;--y:-8vmin;--r:38deg}.f3{left:28%;bottom:26%;--x:-9vmin;--y:10vmin;--r:22deg}.f4{right:28%;bottom:23%;--x:10vmin;--y:9vmin;--r:-26deg}
      .tag{position:absolute;left:50%;bottom:13%;transform:translateX(-50%);font-size:6.2vmin;font-weight:1000;color:#fff0df;-webkit-text-stroke:.22vmin #6d071a;text-shadow:0 .45vmin 0 #ff3b30}
      @keyframes breakLife{0%,100%{opacity:0;transform:scale(.5)}10%,72%{opacity:1}18%{transform:scale(1.08)}}
      @keyframes shieldHit{0%,100%{transform:translate(-50%,-50%) scale(.7) rotate(-6deg)}18%{transform:translate(-50%,-50%) scale(1.1) rotate(4deg)}30%,68%{transform:translate(-50%,-50%) scale(1) rotate(-2deg)}}
      @keyframes slashIn{0%,18%,100%{opacity:0;transform:translate(-50%,-50%) rotate(36deg) scaleY(.1)}28%,64%{opacity:1;transform:translate(-50%,-50%) rotate(36deg) scaleY(1)}}
      @keyframes fragFly{0%,22%,100%{opacity:0;transform:translate(0,0) rotate(0) scale(.2)}34%,70%{opacity:1;transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(1)}}`,
  },

  {
    theme: "healing",
    slug: "heart-sunrise-bloom",
    title: "Heart Sunrise Bloom",
    label: "WARMUP",
    html: `<div class="sun"></div><div class="heart">&#x1F496;</div><div class="tag">WARMUP</div><i class="ray r1"></i><i class="ray r2"></i><i class="ray r3"></i><i class="ray r4"></i><i class="ray r5"></i><i class="ray r6"></i>`,
    css: `
      .fx{animation:softLife var(--life) infinite}
      .sun{position:absolute;left:50%;top:48%;width:44vmin;height:44vmin;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle,#fff 0 15%,#ffd66b 40%,#ff8cc6 72%,transparent 73%);box-shadow:0 0 6vmin #ffd66b;animation:sunBreath var(--life) infinite}
      .heart{position:absolute;inset:0;display:grid;place-items:center;font-size:20vmin;filter:drop-shadow(0 .7vmin 0 #45316f55);animation:heartFloat var(--life) infinite}
      .ray{position:absolute;left:50%;top:48%;width:3vmin;height:19vmin;background:linear-gradient(#ffd66b,#ffd66b00);border-radius:999px;transform-origin:50% 24vmin;animation:rayGlow var(--life) infinite}.r1{transform:translate(-50%,-100%) rotate(0deg)}.r2{transform:translate(-50%,-100%) rotate(60deg)}.r3{transform:translate(-50%,-100%) rotate(120deg)}.r4{transform:translate(-50%,-100%) rotate(180deg)}.r5{transform:translate(-50%,-100%) rotate(240deg)}.r6{transform:translate(-50%,-100%) rotate(300deg)}
      .tag{position:absolute;left:50%;bottom:14%;transform:translateX(-50%);font-size:5.8vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.16vmin #45316f;text-shadow:0 0 1.5vmin #ffd66b}
      @keyframes softLife{0%,100%{opacity:0;transform:translateY(5vmin) scale(.7)}14%,82%{opacity:1}26%,72%{transform:translateY(0) scale(1)}}
      @keyframes sunBreath{0%,100%{transform:translate(-50%,-50%) scale(.55);opacity:0}20%,76%{transform:translate(-50%,-50%) scale(1);opacity:.95}52%{transform:translate(-50%,-50%) scale(1.12)}}
      @keyframes heartFloat{0%,100%{transform:translateY(4vmin) scale(.7);opacity:0}22%,76%{transform:translateY(0) scale(1);opacity:1}52%{transform:translateY(-2vmin) scale(1.05)}}
      @keyframes rayGlow{0%,18%,100%{opacity:0}34%,72%{opacity:.8}}`,
  },
  {
    theme: "healing",
    slug: "hug-cloud-arms",
    title: "Hug Cloud Arms",
    label: "HUGS",
    html: `<div class="cloud"><span>&#x1F917;</span></div><div class="arm a1"></div><div class="arm a2"></div><b class="p p1">LOVE</b><b class="p p2">SOFT</b><div class="tag">HUGS</div>`,
    css: `
      .fx{animation:hugLife var(--life) infinite}
      .cloud{position:absolute;left:50%;top:45%;width:49vmin;height:34vmin;transform:translate(-50%,-50%);display:grid;place-items:center;border-radius:45% 55% 48% 52%;background:radial-gradient(circle at 30% 35%,#fff 0 25%,transparent 26%),radial-gradient(circle at 60% 25%,#fff 0 32%,transparent 33%),radial-gradient(circle at 70% 55%,#fff 0 28%,transparent 29%),#ffffffcc;box-shadow:0 0 4vmin #70e0a8;animation:cloudBob var(--life) infinite}
      .cloud span{font-size:16vmin;filter:drop-shadow(0 .4vmin 0 #45316f44)}
      .arm{position:absolute;top:48%;width:22vmin;height:9vmin;border:.9vmin solid #ff8cc6;border-top:none;border-radius:0 0 999px 999px;animation:armsClose var(--life) infinite}.a1{left:21%;transform:rotate(22deg)}.a2{right:21%;transform:scaleX(-1) rotate(22deg)}
      .p{position:absolute;color:#fff;font-size:4.4vmin;font-weight:1000;-webkit-text-stroke:.14vmin #45316f;animation:puff var(--life) infinite}.p1{left:18%;top:23%}.p2{right:17%;top:28%;animation-delay:.3s}
      .tag{position:absolute;left:50%;bottom:15%;transform:translateX(-50%);font-size:6.5vmin;font-weight:1000;color:#ff8cc6;-webkit-text-stroke:.18vmin #45316f;text-shadow:0 0 1.5vmin #fff}
      @keyframes hugLife{0%,100%{opacity:0;transform:scale(.65)}14%,82%{opacity:1}24%,72%{transform:scale(1)}}
      @keyframes cloudBob{0%,100%{transform:translate(-50%,-44%) scale(.7)}22%,72%{transform:translate(-50%,-50%) scale(1)}52%{transform:translate(-50%,-53%) scale(1.03)}}
      @keyframes armsClose{0%,20%,100%{opacity:0;transform:translateX(var(--x,0)) rotate(45deg)}36%,74%{opacity:1;transform:translateX(0) rotate(22deg)}}
      @keyframes puff{0%,18%,100%{opacity:0;transform:translateY(3vmin) scale(.5)}34%,72%{opacity:1;transform:translateY(-2vmin) scale(1)}}`,
  },
  {
    theme: "healing",
    slug: "potion-bubble-revive",
    title: "Potion Bubble Revive",
    label: "HEAL",
    html: `<div class="flask">&#x1F9EA;</div><i class="bubble b1"></i><i class="bubble b2"></i><i class="bubble b3"></i><i class="bubble b4"></i><b class="plus p1">+</b><b class="plus p2">+</b><div class="tag">HEAL</div>`,
    css: `
      .fx{animation:potionLife var(--life) infinite}
      .flask{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);font-size:24vmin;filter:drop-shadow(0 .7vmin 0 #45316f55) drop-shadow(0 0 3vmin #70e0a8);animation:flaskTilt var(--life) infinite}
      .bubble{position:absolute;width:5vmin;height:5vmin;border-radius:50%;background:#70e0a8cc;border:.45vmin solid #fff;box-shadow:0 0 1.5vmin #70e0a8;animation:bubbleUp var(--life) infinite}.b1{left:38%;top:45%;--x:-6vmin;--d:0s}.b2{left:53%;top:39%;--x:4vmin;--d:.18s}.b3{left:58%;top:50%;--x:8vmin;--d:.32s}.b4{left:45%;top:34%;--x:-3vmin;--d:.48s}
      .plus{position:absolute;font-size:8vmin;color:#fff;font-weight:1000;-webkit-text-stroke:.18vmin #45316f;text-shadow:0 0 1.5vmin #70e0a8;animation:plusRise var(--life) infinite}.p1{left:20%;top:23%}.p2{right:22%;top:28%;animation-delay:.28s}
      .tag{position:absolute;left:50%;bottom:14%;transform:translateX(-50%);font-size:7vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.2vmin #45316f;text-shadow:0 .3vmin 0 #70e0a8}
      @keyframes potionLife{0%,100%{opacity:0;transform:scale(.6)}14%,82%{opacity:1}24%,72%{transform:scale(1)}}
      @keyframes flaskTilt{0%,100%{transform:translate(-50%,-50%) scale(.75) rotate(-12deg)}24%,72%{transform:translate(-50%,-50%) scale(1) rotate(8deg)}52%{transform:translate(-50%,-53%) scale(1.04) rotate(-5deg)}}
      @keyframes bubbleUp{0%,20%,100%{opacity:0;transform:translate(0,0) scale(.4)}34%{opacity:1}78%{opacity:.75;transform:translate(var(--x),-22vmin) scale(1.1)}}
      @keyframes plusRise{0%,22%,100%{opacity:0;transform:translateY(7vmin) scale(.5)}36%,72%{opacity:1;transform:translateY(-3vmin) scale(1)}}`,
  },
  {
    theme: "healing",
    slug: "star-blanket-drift",
    title: "Star Blanket Drift",
    label: "SAFE",
    html: `<div class="blanket"></div><div class="star">&#x1F31F;</div><i class="st s1"></i><i class="st s2"></i><i class="st s3"></i><i class="st s4"></i><div class="tag">SAFE</div>`,
    css: `
      .fx{animation:blanketLife var(--life) infinite}
      .blanket{position:absolute;left:50%;top:53%;width:54vmin;height:34vmin;transform:translate(-50%,-50%) rotate(-4deg);background:linear-gradient(135deg,#ff8cc6dd,#ffd66bdd);border:.8vmin solid #fff;border-radius:4vmin 4vmin 12vmin 12vmin;clip-path:polygon(0 16%,18% 0,38% 15%,58% 0,78% 16%,100% 2%,100% 100%,0 100%);box-shadow:0 0 3vmin #ffd66b;animation:blanketWave var(--life) infinite}
      .star{position:absolute;left:50%;top:39%;transform:translate(-50%,-50%);font-size:19vmin;filter:drop-shadow(0 .7vmin 0 #45316f66) drop-shadow(0 0 3vmin #ffd66b);animation:starSleep var(--life) infinite}
      .st{position:absolute;width:4vmin;height:4vmin;background:#fff;clip-path:polygon(50% 0,62% 36%,100% 50%,62% 64%,50% 100%,38% 64%,0 50%,38% 36%);box-shadow:0 0 1.4vmin #ffd66b;animation:twinkle var(--life) infinite}.s1{left:18%;top:25%}.s2{right:18%;top:27%;animation-delay:.25s}.s3{left:25%;bottom:20%;animation-delay:.42s}.s4{right:24%;bottom:18%;animation-delay:.62s}
      .tag{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);font-size:7vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.18vmin #45316f;text-shadow:0 0 1vmin #ffd66b}
      @keyframes blanketLife{0%,100%{opacity:0;transform:translateY(8vmin) scale(.7)}16%,84%{opacity:1}30%,74%{transform:translateY(0) scale(1)}}
      @keyframes blanketWave{0%,100%{transform:translate(-50%,-50%) rotate(-4deg) scale(.75)}30%,74%{transform:translate(-50%,-50%) rotate(3deg) scale(1)}54%{transform:translate(-50%,-52%) rotate(-2deg) scale(1.03)}}
      @keyframes starSleep{0%,100%{opacity:0;transform:translate(-50%,-43%) scale(.6)}24%,76%{opacity:1;transform:translate(-50%,-50%) scale(1)}54%{transform:translate(-50%,-54%) scale(1.05)}}
      @keyframes twinkle{0%,20%,100%{opacity:0;transform:scale(.4) rotate(0)}34%,72%{opacity:1;transform:scale(1) rotate(90deg)}}`,
  },
  {
    theme: "healing",
    slug: "halo-orb-heartbits",
    title: "Halo Orb Heartbits",
    label: "STEADY",
    html: `<div class="halo"></div><div class="angel">&#x1F607;</div><span class="bit b1">LOVE</span><span class="bit b2">GLOW</span><span class="bit b3">CALM</span><div class="tag">STEADY</div>`,
    css: `
      .fx{animation:haloLife var(--life) infinite}
      .halo{position:absolute;left:50%;top:34%;width:31vmin;height:10vmin;border:.9vmin solid #ffd66b;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 3vmin #ffd66b,0 0 1vmin #fff inset;animation:haloFloat var(--life) infinite}
      .angel{position:absolute;left:50%;top:49%;transform:translate(-50%,-50%);font-size:24vmin;filter:drop-shadow(0 .8vmin 0 #45316f55) drop-shadow(0 0 3vmin #ffd66b);animation:angelBreathe var(--life) infinite}
      .bit{position:absolute;font-size:4.3vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.14vmin #45316f;text-shadow:0 0 1.2vmin #ff8cc6;animation:bitOrbit var(--life) infinite}.b1{left:17%;top:36%;--x:-5vmin;--y:-3vmin}.b2{right:16%;top:42%;--x:6vmin;--y:-2vmin;animation-delay:.25s}.b3{left:42%;bottom:15%;--x:0;--y:5vmin;animation-delay:.45s}
      .tag{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);font-size:6.1vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.18vmin #45316f;text-shadow:0 0 1.2vmin #70e0a8}
      @keyframes haloLife{0%,100%{opacity:0;transform:scale(.6)}14%,84%{opacity:1}28%,76%{transform:scale(1)}}
      @keyframes haloFloat{0%,100%{opacity:0;transform:translate(-50%,-30%) scale(.6)}25%,80%{opacity:1;transform:translate(-50%,-50%) scale(1)}55%{transform:translate(-50%,-58%) scale(1.05)}}
      @keyframes angelBreathe{0%,100%{transform:translate(-50%,-43%) scale(.7);opacity:0}24%,78%{transform:translate(-50%,-50%) scale(1);opacity:1}54%{transform:translate(-50%,-52%) scale(1.04)}}
      @keyframes bitOrbit{0%,20%,100%{opacity:0;transform:translate(0,0) scale(.4)}36%,74%{opacity:1;transform:translate(var(--x),var(--y)) scale(1)}}`,
  },

  {
    theme: "confusion",
    slug: "brain-loading-dots",
    title: "Brain Loading Dots",
    label: "LOADING",
    html: `<div class="brain">&#x1F9E0;</div><div class="load"><i></i><i></i><i></i></div><span class="q q1">?</span><span class="q q2">??</span><div class="tag">LOADING</div>`,
    css: `
      .fx{animation:confuseLife var(--life) infinite}
      .brain{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);font-size:24vmin;filter:drop-shadow(0 .8vmin 0 #152342) drop-shadow(0 0 3vmin #8ee8ff);animation:brainBob var(--life) infinite}
      .load{position:absolute;left:50%;top:24%;transform:translateX(-50%);display:flex;gap:2.2vmin;animation:loadAppear var(--life) infinite}.load i{width:5.6vmin;height:5.6vmin;background:#fff;border:.5vmin solid #7558ff;border-radius:50%;box-shadow:0 0 1vmin #8ee8ff;animation:loadDot var(--life) infinite}.load i:nth-child(2){animation-delay:.18s}.load i:nth-child(3){animation-delay:.36s}
      .q{position:absolute;font-size:8vmin;color:#fff;font-weight:1000;-webkit-text-stroke:.22vmin #152342;text-shadow:0 0 1.5vmin #7558ff;animation:qDrift var(--life) infinite}.q1{left:18%;top:22%}.q2{right:15%;bottom:23%;animation-delay:.28s}
      .tag{position:absolute;left:50%;bottom:13%;transform:translateX(-50%);font-size:5.7vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.18vmin #152342;text-shadow:0 .35vmin 0 #7558ff}
      @keyframes confuseLife{0%,100%{opacity:0;transform:scale(.6) rotate(12deg)}12%,80%{opacity:1}22%{transform:scale(1.06) rotate(-8deg)}40%,72%{transform:scale(1) rotate(4deg)}}
      @keyframes brainBob{0%,100%{transform:translate(-50%,-50%) scale(.7)}24%,80%{transform:translate(-50%,-50%) scale(1)}52%{transform:translate(-52%,-53%) rotate(7deg)}}
      @keyframes loadAppear{0%,18%,100%{opacity:0;transform:translateX(-50%) translateY(-4vmin)}30%,76%{opacity:1;transform:translateX(-50%) translateY(0)}}
      @keyframes loadDot{0%,24%,100%{transform:translateY(0) scale(.72);opacity:.35}38%,54%{transform:translateY(-2.2vmin) scale(1);opacity:1}}
      @keyframes qDrift{0%,20%,100%{opacity:0;transform:translateY(5vmin) scale(.5)}34%,72%{opacity:1;transform:translateY(-2vmin) scale(1)}}`,
  },
  {
    theme: "confusion",
    slug: "compass-needle-chaos",
    title: "Compass Needle Chaos",
    label: "WHERE?",
    html: `<div class="dial">&#x1F9ED;</div><div class="needle"></div><span class="dir n">N</span><span class="dir e">E</span><span class="dir s">S</span><span class="dir w">W</span><div class="tag">WHERE?</div>`,
    css: `
      .fx{animation:compassLife var(--life) infinite}
      .dial{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);font-size:25vmin;filter:drop-shadow(0 .8vmin 0 #152342) drop-shadow(0 0 3vmin #8ee8ff);animation:dialTilt var(--life) infinite}
      .needle{position:absolute;left:50%;top:45%;width:4vmin;height:32vmin;transform-origin:50% 50%;transform:translate(-50%,-50%);background:linear-gradient(#ff5d8f 0 50%,#d7ff5a 50%);clip-path:polygon(50% 0,100% 50%,58% 50%,58% 100%,42% 100%,42% 50%,0 50%);filter:drop-shadow(0 0 1vmin #fff);animation:needleSpin var(--life) infinite}
      .dir{position:absolute;font-size:5vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.16vmin #152342;text-shadow:0 0 1vmin #7558ff;animation:dirJump var(--life) infinite}.n{left:48%;top:12%}.e{right:15%;top:43%;animation-delay:.15s}.s{left:49%;bottom:18%;animation-delay:.3s}.w{left:15%;top:43%;animation-delay:.45s}
      .tag{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);font-size:6.2vmin;font-weight:1000;color:#d7ff5a;-webkit-text-stroke:.22vmin #152342}
      @keyframes compassLife{0%,100%{opacity:0;transform:scale(.55) rotate(-14deg)}12%,78%{opacity:1}22%{transform:scale(1.08) rotate(9deg)}48%,70%{transform:scale(1) rotate(-4deg)}}
      @keyframes dialTilt{0%,100%{transform:translate(-50%,-50%) scale(.7)}24%,72%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) rotate(-9deg) scale(1.03)}}
      @keyframes needleSpin{0%,18%{opacity:0;transform:translate(-50%,-50%) rotate(0) scale(.4)}32%,72%{opacity:1;transform:translate(-50%,-50%) rotate(740deg) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) rotate(910deg) scale(.8)}}
      @keyframes dirJump{0%,20%,100%{opacity:0;transform:scale(.4)}32%,72%{opacity:1;transform:scale(1)}}`,
  },
  {
    theme: "confusion",
    slug: "maze-question-tiles",
    title: "Maze Question Tiles",
    label: "LOST",
    html: `<div class="maze"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="question">&#x2754;</div><div class="tag">LOST</div>`,
    css: `
      .fx{animation:mazeLife var(--life) infinite}
      .maze{position:absolute;left:50%;top:46%;width:50vmin;height:50vmin;transform:translate(-50%,-50%) rotate(4deg);display:grid;grid-template-columns:repeat(3,1fr);gap:1vmin;animation:mazeSkew var(--life) infinite}
      .maze i{background:#8ee8ff55;border:.55vmin solid #fff;border-radius:1.2vmin;box-shadow:0 0 1.5vmin #7558ff inset;animation:tileFlip var(--life) infinite}.maze i:nth-child(2n){background:#d7ff5a55}.maze i:nth-child(3n){animation-delay:.18s}.maze i:nth-child(4n){animation-delay:.33s}
      .question{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);font-size:22vmin;filter:drop-shadow(0 .8vmin 0 #152342) drop-shadow(0 0 3vmin #d7ff5a);animation:qPop var(--life) infinite}
      .tag{position:absolute;left:50%;bottom:13%;transform:translateX(-50%) rotate(-3deg);font-size:7vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.22vmin #152342;text-shadow:0 .4vmin 0 #7558ff}
      @keyframes mazeLife{0%,100%{opacity:0;transform:scale(.55)}12%,80%{opacity:1}24%,72%{transform:scale(1)}}
      @keyframes mazeSkew{0%,100%{transform:translate(-50%,-50%) rotate(16deg) scale(.7)}24%,72%{transform:translate(-50%,-50%) rotate(-4deg) scale(1)}50%{transform:translate(-50%,-50%) rotate(7deg) skewX(-7deg)}}
      @keyframes tileFlip{0%,18%,100%{opacity:0;transform:rotateY(90deg)}28%,74%{opacity:1;transform:rotateY(0)}}
      @keyframes qPop{0%,18%,100%{opacity:0;transform:translate(-50%,-50%) scale(.3)}30%,76%{opacity:1;transform:translate(-50%,-50%) scale(1)}}`,
  },
  {
    theme: "confusion",
    slug: "glitch-window-pop",
    title: "Glitch Window Pop",
    label: "MIXED",
    html: `<div class="window"><b>?</b><span></span><span></span><span></span></div><i class="gl g1"></i><i class="gl g2"></i><div class="tag">MIXED</div>`,
    css: `
      .fx{animation:glitchLife var(--life) infinite steps(1,end)}
      .window{position:absolute;left:50%;top:45%;width:48vmin;height:34vmin;transform:translate(-50%,-50%) rotate(-3deg);border:.8vmin solid #fff;border-radius:2vmin;background:#152342dd;box-shadow:0 0 3vmin #8ee8ff;animation:windowBug var(--life) infinite}
      .window:before{content:"";position:absolute;left:0;top:0;width:100%;height:6vmin;background:linear-gradient(90deg,#ff5d8f,#d7ff5a,#8ee8ff)}
      .window b{position:absolute;inset:4vmin 0 0;display:grid;place-items:center;font-size:19vmin;color:#fff;-webkit-text-stroke:.3vmin #7558ff;text-shadow:.7vmin 0 0 #ff5d8f,-.7vmin 0 0 #8ee8ff}
      .window span{position:absolute;left:5%;height:1.2vmin;background:#fff;border-radius:999px}.window span:nth-child(2){top:10vmin;width:30%}.window span:nth-child(3){top:14vmin;width:42%}.window span:nth-child(4){top:18vmin;width:24%}
      .gl{position:absolute;height:4vmin;background:#d7ff5a;box-shadow:0 0 1vmin #fff;animation:glitchBar var(--life) infinite}.g1{left:15%;top:31%;width:24vmin}.g2{right:16%;top:55%;width:19vmin;animation-delay:.18s}
      .tag{position:absolute;left:50%;bottom:13%;transform:translateX(-50%);font-size:6.4vmin;font-weight:1000;color:#d7ff5a;-webkit-text-stroke:.22vmin #152342}
      @keyframes glitchLife{0%,100%{opacity:0;transform:scale(.6)}12%,80%{opacity:1}30%{transform:translate(.7vmin,-.3vmin) scale(1)}32%{transform:translate(-.7vmin,.3vmin) scale(1)}}
      @keyframes windowBug{0%,100%{transform:translate(-50%,-50%) scale(.6) rotate(8deg)}20%,72%{transform:translate(-50%,-50%) scale(1) rotate(-3deg)}44%{transform:translate(calc(-50% + 1vmin),-50%) skewX(8deg)}}
      @keyframes glitchBar{0%,22%,100%{opacity:0;transform:translateX(-8vmin)}34%,70%{opacity:.9;transform:translateX(8vmin)}}`,
  },
  {
    theme: "confusion",
    slug: "arrow-knot-loop",
    title: "Arrow Knot Loop",
    label: "SWAP?",
    html: `<div class="arrows">&#x1F500;</div><svg class="knot" viewBox="0 0 100 100"><path d="M15 35 C35 5 65 5 85 35"/><path d="M85 65 C65 95 35 95 15 65"/><path d="M18 65 C35 82 62 18 82 35"/></svg><b class="q q1">?</b><b class="q q2">WHY</b><div class="tag">SWAP?</div>`,
    css: `
      .fx{animation:knotLife var(--life) infinite}
      .arrows{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);font-size:24vmin;filter:drop-shadow(0 .8vmin 0 #152342) drop-shadow(0 0 3vmin #8ee8ff);animation:arrowSpin var(--life) infinite}
      .knot{position:absolute;left:50%;top:45%;width:56vmin;height:56vmin;transform:translate(-50%,-50%);fill:none;stroke:#d7ff5a;stroke-width:5;stroke-linecap:round;filter:drop-shadow(0 0 1vmin #7558ff);animation:knotDraw var(--life) infinite}
      .q{position:absolute;font-size:7vmin;color:#fff;font-weight:1000;-webkit-text-stroke:.2vmin #152342;text-shadow:0 0 1.3vmin #7558ff;animation:qFloat var(--life) infinite}.q1{left:18%;top:25%}.q2{right:15%;bottom:24%;animation-delay:.25s}
      .tag{position:absolute;left:50%;bottom:13%;transform:translateX(-50%);font-size:6.6vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.22vmin #152342;text-shadow:0 .35vmin 0 #7558ff}
      @keyframes knotLife{0%,100%{opacity:0;transform:scale(.55) rotate(-8deg)}12%,80%{opacity:1}24%,72%{transform:scale(1) rotate(4deg)}}
      @keyframes arrowSpin{0%,100%{transform:translate(-50%,-50%) scale(.65) rotate(-80deg)}24%,72%{transform:translate(-50%,-50%) scale(1) rotate(20deg)}52%{transform:translate(-50%,-50%) scale(1.05) rotate(-20deg)}}
      @keyframes knotDraw{0%,18%,100%{opacity:0;stroke-dasharray:0 400}34%,76%{opacity:1;stroke-dasharray:400 0}}
      @keyframes qFloat{0%,20%,100%{opacity:0;transform:scale(.4) translateY(4vmin)}34%,72%{opacity:1;transform:scale(1) translateY(-2vmin)}}`,
  },

  {
    theme: "sad",
    slug: "broken-heart-drizzle",
    title: "Broken Heart Drizzle",
    label: "OOF",
    html: `<div class="heart">&#x1F494;</div><i class="rain r1"></i><i class="rain r2"></i><i class="rain r3"></i><i class="rain r4"></i><i class="rain r5"></i><div class="puddle"></div><div class="tag">OOF</div>`,
    css: `
      .fx{animation:sadLife var(--life) infinite}
      .heart{position:absolute;left:50%;top:39%;transform:translate(-50%,-50%);font-size:23vmin;filter:drop-shadow(0 .8vmin 0 #24304f) drop-shadow(0 0 2vmin #8db7ff);animation:heartSink var(--life) infinite}
      .rain{position:absolute;width:2vmin;height:13vmin;border-radius:999px;background:linear-gradient(#dce8ff00,#dce8ff);box-shadow:0 0 1vmin #8db7ff;animation:rainFall var(--life) infinite}.r1{left:19%;top:12%;--d:0s}.r2{left:34%;top:8%;--d:.18s}.r3{left:57%;top:10%;--d:.31s}.r4{right:22%;top:17%;--d:.45s}.r5{right:36%;top:5%;--d:.6s}
      .puddle{position:absolute;left:50%;bottom:18%;width:39vmin;height:7vmin;transform:translateX(-50%);border-radius:50%;background:#8db7ff55;box-shadow:0 0 2vmin #8db7ff;animation:puddle var(--life) infinite}
      .tag{position:absolute;left:50%;bottom:10%;transform:translateX(-50%);font-size:7vmin;font-weight:1000;color:#dce8ff;-webkit-text-stroke:.22vmin #24304f;text-shadow:0 .35vmin 0 #5b6f92}
      @keyframes sadLife{0%,100%{opacity:0;transform:translateY(-5vmin) scale(.65)}16%,82%{opacity:1}32%,74%{transform:translateY(0) scale(1)}}
      @keyframes heartSink{0%,100%{transform:translate(-50%,-58%) scale(.7)}24%,76%{transform:translate(-50%,-50%) scale(1)}58%{transform:translate(-50%,-43%) scale(.96)}}
      @keyframes rainFall{0%,18%,100%{opacity:0;transform:translateY(-10vmin)}34%,80%{opacity:.9;transform:translateY(42vmin)}}
      @keyframes puddle{0%,24%,100%{opacity:0;transform:translateX(-50%) scaleX(.2)}40%,80%{opacity:.8;transform:translateX(-50%) scaleX(1)}}`,
  },
  {
    theme: "sad",
    slug: "cloud-tear-curtain",
    title: "Cloud Tear Curtain",
    label: "LOW",
    html: `<div class="cloud">&#x1F622;</div><svg class="curtain" viewBox="0 0 100 80"><path d="M18 8 v58"/><path d="M35 2 v70"/><path d="M52 10 v58"/><path d="M70 3 v72"/><path d="M86 12 v56"/></svg><div class="tag">LOW</div>`,
    css: `
      .fx{animation:cloudLife var(--life) infinite}
      .cloud{position:absolute;left:50%;top:36%;transform:translate(-50%,-50%);font-size:23vmin;filter:drop-shadow(0 .8vmin 0 #24304f) drop-shadow(0 0 2vmin #8db7ff);animation:cloudDroop var(--life) infinite}
      .curtain{position:absolute;left:50%;top:44%;width:58vmin;height:45vmin;transform:translateX(-50%);fill:none;stroke:#dce8ff;stroke-width:3;stroke-linecap:round;filter:drop-shadow(0 0 1vmin #8db7ff);animation:curtainFall var(--life) infinite}
      .tag{position:absolute;left:50%;bottom:13%;transform:translateX(-50%) rotate(-3deg);font-size:7vmin;font-weight:1000;color:#dce8ff;-webkit-text-stroke:.22vmin #24304f;text-shadow:0 .35vmin 0 #5b6f92}
      @keyframes cloudLife{0%,100%{opacity:0;transform:translateY(-6vmin) scale(.68)}16%,84%{opacity:1}32%,76%{transform:translateY(0) scale(1)}}
      @keyframes cloudDroop{0%,100%{transform:translate(-50%,-54%) scale(.7)}28%,78%{transform:translate(-50%,-50%) scale(1)}58%{transform:translate(-50%,-45%) rotate(-4deg)}}
      @keyframes curtainFall{0%,18%,100%{opacity:0;stroke-dasharray:0 80}34%,82%{opacity:.92;stroke-dasharray:80 0}}`,
  },
  {
    theme: "sad",
    slug: "fallen-crown-shadow",
    title: "Fallen Crown Shadow",
    label: "GONE",
    html: `<div class="crown">&#x1F451;</div><div class="shadow"></div><span class="down d1">DOWN</span><span class="down d2">DROP</span><div class="tag">GONE</div>`,
    css: `
      .fx{animation:crownLife var(--life) infinite}
      .crown{position:absolute;left:50%;top:33%;transform:translate(-50%,-50%);font-size:22vmin;filter:drop-shadow(0 .7vmin 0 #24304f) drop-shadow(0 0 2vmin #ffd66b);animation:crownDrop var(--life) infinite}
      .shadow{position:absolute;left:50%;bottom:25%;width:38vmin;height:7vmin;background:#24304f66;border-radius:50%;transform:translateX(-50%);filter:blur(.6vmin);animation:shadowGrow var(--life) infinite}
      .down{position:absolute;font-size:4.8vmin;font-weight:1000;color:#dce8ff;-webkit-text-stroke:.16vmin #24304f;text-shadow:0 0 1vmin #8db7ff;animation:downFloat var(--life) infinite}.d1{left:18%;top:26%}.d2{right:17%;top:33%;animation-delay:.3s}
      .tag{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);font-size:7vmin;font-weight:1000;color:#dce8ff;-webkit-text-stroke:.22vmin #24304f}
      @keyframes crownLife{0%,100%{opacity:0;transform:scale(.7)}16%,84%{opacity:1}30%,76%{transform:scale(1)}}
      @keyframes crownDrop{0%,18%{opacity:0;transform:translate(-50%,-78%) rotate(-20deg) scale(.7)}36%{opacity:1;transform:translate(-50%,10%) rotate(18deg) scale(1)}52%,78%{transform:translate(-50%,2%) rotate(-9deg) scale(.98)}100%{opacity:0;transform:translate(-50%,28%) rotate(25deg) scale(.8)}}
      @keyframes shadowGrow{0%,22%,100%{opacity:0;transform:translateX(-50%) scaleX(.25)}36%,82%{opacity:.75;transform:translateX(-50%) scaleX(1)}}
      @keyframes downFloat{0%,20%,100%{opacity:0;transform:translateY(-5vmin) scale(.5)}36%,78%{opacity:.9;transform:translateY(7vmin) scale(1)}}`,
  },
  {
    theme: "sad",
    slug: "moon-sigh-fade",
    title: "Moon Sigh Fade",
    label: "SIGH",
    html: `<div class="moon">&#x1F319;</div><div class="breath"></div><i class="star s1"></i><i class="star s2"></i><i class="star s3"></i><div class="tag">SIGH</div>`,
    css: `
      .fx{animation:moonLife var(--life) infinite}
      .moon{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font-size:24vmin;filter:drop-shadow(0 .8vmin 0 #24304f) drop-shadow(0 0 2vmin #dce8ff);animation:moonFade var(--life) infinite}
      .breath{position:absolute;left:60%;top:44%;width:24vmin;height:9vmin;border:.55vmin solid #dce8ff;border-left:none;border-bottom:none;border-radius:50%;opacity:.8;animation:breathOut var(--life) infinite}
      .star{position:absolute;width:5vmin;height:5vmin;background:#dce8ff;clip-path:polygon(50% 0,60% 38%,100% 50%,60% 62%,50% 100%,40% 62%,0 50%,40% 38%);box-shadow:0 0 1vmin #8db7ff;animation:starFall var(--life) infinite}.s1{left:23%;top:22%;--y:20vmin}.s2{right:23%;top:18%;--y:26vmin;animation-delay:.25s}.s3{left:42%;top:16%;--y:30vmin;animation-delay:.42s}
      .tag{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);font-size:7vmin;font-weight:1000;color:#dce8ff;-webkit-text-stroke:.22vmin #24304f}
      @keyframes moonLife{0%,100%{opacity:0;transform:translateY(-5vmin) scale(.7)}16%,84%{opacity:1}32%,76%{transform:translateY(0) scale(1)}}
      @keyframes moonFade{0%,100%{opacity:0;transform:translate(-50%,-58%) scale(.7)}24%{opacity:1;transform:translate(-50%,-50%) scale(1)}74%{opacity:.75;transform:translate(-50%,-43%) scale(.96)}}
      @keyframes breathOut{0%,24%,100%{opacity:0;transform:scale(.4) translateX(0)}40%,78%{opacity:.7;transform:scale(1.2) translateX(8vmin)}}
      @keyframes starFall{0%,20%,100%{opacity:0;transform:translateY(0) scale(.4)}36%{opacity:1}82%{opacity:.25;transform:translateY(var(--y)) scale(.8)}}`,
  },
  {
    theme: "sad",
    slug: "wilted-petal-drop",
    title: "Wilted Petal Drop",
    label: "FADED",
    html: `<div class="rose">&#x1F940;</div><i class="petal p1"></i><i class="petal p2"></i><i class="petal p3"></i><i class="petal p4"></i><div class="tag">FADED</div>`,
    css: `
      .fx{animation:wiltLife var(--life) infinite}
      .rose{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font-size:24vmin;filter:drop-shadow(0 .8vmin 0 #24304f) drop-shadow(0 0 2vmin #8db7ff);animation:roseWilt var(--life) infinite}
      .petal{position:absolute;width:7vmin;height:10vmin;border-radius:80% 20% 80% 20%;background:linear-gradient(#dce8ff,#8db7ff);box-shadow:0 0 1vmin #8db7ff;animation:petalFall var(--life) infinite}.p1{left:38%;top:43%;--x:-12vmin;--r:80deg}.p2{left:53%;top:43%;--x:8vmin;--r:-65deg;animation-delay:.18s}.p3{left:46%;top:50%;--x:-5vmin;--r:125deg;animation-delay:.34s}.p4{left:58%;top:50%;--x:10vmin;--r:-110deg;animation-delay:.5s}
      .tag{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);font-size:6.6vmin;font-weight:1000;color:#dce8ff;-webkit-text-stroke:.22vmin #24304f;text-shadow:0 .3vmin 0 #5b6f92}
      @keyframes wiltLife{0%,100%{opacity:0;transform:translateY(-5vmin) scale(.7)}16%,84%{opacity:1}32%,76%{transform:translateY(0) scale(1)}}
      @keyframes roseWilt{0%,100%{transform:translate(-50%,-58%) rotate(0) scale(.7);opacity:0}24%{transform:translate(-50%,-50%) rotate(0) scale(1);opacity:1}74%{transform:translate(-50%,-41%) rotate(16deg) scale(.95);opacity:.78}}
      @keyframes petalFall{0%,24%,100%{opacity:0;transform:translate(0,0) rotate(0) scale(.4)}40%{opacity:1}82%{opacity:.55;transform:translate(var(--x),24vmin) rotate(var(--r)) scale(1)}}`,
  },

  {
    theme: "awkward",
    slug: "sweat-bubble-pause",
    title: "Sweat Bubble Pause",
    label: "SILENCE",
    html: `<div class="bubble"><span>&#x1F605;</span></div><b class="dot d1">.</b><b class="dot d2">.</b><b class="dot d3">.</b><div class="tag">SILENCE</div>`,
    css: `
      .fx{animation:awkLife var(--life) infinite}
      .bubble{position:absolute;left:50%;top:43%;width:44vmin;height:35vmin;transform:translate(-50%,-50%);display:grid;place-items:center;border:.8vmin solid #fff;border-radius:48% 52% 45% 55%;background:#b7c0d866;box-shadow:0 0 2vmin #61d6ff;animation:bubbleTwitch var(--life) infinite}.bubble span{font-size:18vmin}
      .dot{position:absolute;bottom:22%;font-size:10vmin;color:#fff;-webkit-text-stroke:.2vmin #2a324a;animation:dotWait var(--life) infinite}.d1{left:38%;animation-delay:.1s}.d2{left:48%;animation-delay:.35s}.d3{left:58%;animation-delay:.6s}
      .tag{position:absolute;left:50%;bottom:10%;transform:translateX(-50%);font-size:5.8vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.2vmin #2a324a;text-shadow:0 .3vmin 0 #61d6ff}
      @keyframes awkLife{0%,100%{opacity:0;transform:scale(.7)}14%,80%{opacity:1}28%,72%{transform:scale(1)}}
      @keyframes bubbleTwitch{0%,100%{transform:translate(-50%,-50%) scale(.7)}28%,72%{transform:translate(-50%,-50%) scale(1)}45%{transform:translate(calc(-50% - .4vmin),-50%)}49%{transform:translate(calc(-50% + .4vmin),-50%)}}
      @keyframes dotWait{0%,25%,100%{opacity:0;transform:translateY(2vmin)}40%,78%{opacity:1;transform:translateY(0)}}`,
  },
  {
    theme: "awkward",
    slug: "muted-mic-flatline",
    title: "Muted Mic Flatline",
    label: "DEAD AIR",
    html: `<div class="mic">&#x1F3A4;</div><svg class="wave" viewBox="0 0 100 30"><path d="M3 15 H97"/><path class="blip" d="M38 15 l5 -7 l5 14 l5 -7"/></svg><div class="slash"></div><div class="tag">DEAD AIR</div>`,
    css: `
      .fx{animation:micLife var(--life) infinite}
      .mic{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-size:24vmin;filter:drop-shadow(0 .8vmin 0 #2a324a) drop-shadow(0 0 2vmin #61d6ff);animation:micFreeze var(--life) infinite}
      .wave{position:absolute;left:50%;top:62%;width:58vmin;height:17vmin;transform:translateX(-50%);fill:none;stroke:#fff;stroke-width:5;stroke-linecap:round;filter:drop-shadow(0 0 1vmin #61d6ff);animation:flatDraw var(--life) infinite}.blip{stroke:#61d6ff}
      .slash{position:absolute;left:50%;top:41%;width:7vmin;height:42vmin;transform:translate(-50%,-50%) rotate(45deg);background:#fff;border-radius:999px;box-shadow:0 0 1.5vmin #61d6ff;animation:slashMute var(--life) infinite}
      .tag{position:absolute;left:50%;bottom:10%;transform:translateX(-50%);font-size:5.5vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.2vmin #2a324a}
      @keyframes micLife{0%,100%{opacity:0;transform:scale(.65)}14%,80%{opacity:1}28%,72%{transform:scale(1)}}
      @keyframes micFreeze{0%,100%{transform:translate(-50%,-50%) scale(.7)}28%,72%{transform:translate(-50%,-50%) scale(1)}46%{transform:translate(calc(-50% + .3vmin),-50%)}50%{transform:translate(calc(-50% - .3vmin),-50%)}}
      @keyframes flatDraw{0%,20%,100%{opacity:0;stroke-dasharray:0 200}34%,76%{opacity:1;stroke-dasharray:200 0}}
      @keyframes slashMute{0%,24%,100%{opacity:0;transform:translate(-50%,-50%) rotate(45deg) scaleY(.2)}38%,76%{opacity:1;transform:translate(-50%,-50%) rotate(45deg) scaleY(1)}}`,
  },
  {
    theme: "awkward",
    slug: "frozen-smile-gloom",
    title: "Frozen Smile Gloom",
    label: "UH...",
    html: `<div class="face">&#x1F642;</div><i class="line l1"></i><i class="line l2"></i><i class="line l3"></i><i class="line l4"></i><i class="line l5"></i><div class="tag">UH...</div>`,
    css: `
      .fx{animation:gloomLife var(--life) infinite}
      .face{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);font-size:24vmin;filter:drop-shadow(0 .8vmin 0 #2a324a) drop-shadow(0 0 2vmin #fff);animation:smileFreeze var(--life) infinite}
      .line{position:absolute;top:8%;width:2.5vmin;height:48vmin;background:linear-gradient(#b7c0d800,#b7c0d8,#b7c0d800);border-radius:999px;animation:gloomDrop var(--life) infinite}.l1{left:22%}.l2{left:34%;animation-delay:.1s}.l3{left:50%;animation-delay:.22s}.l4{right:34%;animation-delay:.34s}.l5{right:22%;animation-delay:.46s}
      .tag{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);font-size:6.7vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.22vmin #2a324a}
      @keyframes gloomLife{0%,100%{opacity:0;transform:scale(.65)}14%,80%{opacity:1}28%,72%{transform:scale(1)}}
      @keyframes smileFreeze{0%,100%{transform:translate(-50%,-50%) scale(.7)}28%,72%{transform:translate(-50%,-50%) scale(1)}44%{transform:translate(calc(-50% - .25vmin),-50%) rotate(-2deg)}48%{transform:translate(calc(-50% + .25vmin),-50%) rotate(2deg)}}
      @keyframes gloomDrop{0%,20%,100%{opacity:0;transform:translateY(-10vmin)}36%,78%{opacity:.72;transform:translateY(16vmin)}}
      `,
  },
  {
    theme: "awkward",
    slug: "empty-chair-spotlight",
    title: "Empty Chair Spotlight",
    label: "NO REPLY",
    html: `<div class="spot"></div><div class="chair">&#x1FA91;</div><b class="echo e1">...</b><b class="echo e2">?</b><div class="tag">NO REPLY</div>`,
    css: `
      .fx{animation:chairLife var(--life) infinite}
      .spot{position:absolute;left:50%;top:40%;width:45vmin;height:55vmin;transform:translate(-50%,-50%);background:radial-gradient(ellipse at 50% 20%,#ffffff88,transparent 65%);clip-path:polygon(38% 0,62% 0,100% 100%,0 100%);animation:spotBlink var(--life) infinite}
      .chair{position:absolute;left:50%;top:49%;transform:translate(-50%,-50%);font-size:22vmin;filter:drop-shadow(0 .8vmin 0 #2a324a) drop-shadow(0 0 2vmin #fff);animation:chairSmall var(--life) infinite}
      .echo{position:absolute;font-size:7vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.2vmin #2a324a;text-shadow:0 0 1vmin #61d6ff;animation:echoFade var(--life) infinite}.e1{left:20%;top:28%}.e2{right:22%;top:30%;animation-delay:.3s}
      .tag{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);font-size:5.7vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.2vmin #2a324a}
      @keyframes chairLife{0%,100%{opacity:0;transform:scale(.68)}14%,80%{opacity:1}28%,72%{transform:scale(1)}}
      @keyframes spotBlink{0%,20%,100%{opacity:0}32%,74%{opacity:.8}45%{opacity:.45}}
      @keyframes chairSmall{0%,100%{transform:translate(-50%,-50%) scale(.55)}28%,74%{transform:translate(-50%,-50%) scale(.9)}52%{transform:translate(-50%,-48%) scale(.86) rotate(-3deg)}}
      @keyframes echoFade{0%,24%,100%{opacity:0;transform:scale(.5)}40%,72%{opacity:.85;transform:scale(1)}}`,
  },
  {
    theme: "awkward",
    slug: "fan-hide-blush",
    title: "Fan Hide Blush",
    label: "AWKWARD",
    html: `<div class="face">&#x1FAAD;</div><i class="blush b1"></i><i class="blush b2"></i><span class="sweat">SWEAT</span><div class="tag">AWKWARD</div>`,
    css: `
      .fx{animation:fanLife var(--life) infinite}
      .face{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font-size:25vmin;filter:drop-shadow(0 .8vmin 0 #2a324a) drop-shadow(0 0 2vmin #61d6ff);animation:fanPeek var(--life) infinite}
      .blush{position:absolute;width:10vmin;height:5vmin;border-radius:50%;background:#ff8aa077;filter:blur(.2vmin);animation:blushOn var(--life) infinite}.b1{left:31%;top:45%;transform:rotate(10deg)}.b2{right:31%;top:45%;transform:rotate(-10deg)}
      .sweat{position:absolute;right:17%;top:24%;font-size:4.5vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.16vmin #2a324a;text-shadow:0 0 1vmin #61d6ff;animation:sweatPop var(--life) infinite}
      .tag{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);font-size:5.7vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.2vmin #2a324a}
      @keyframes fanLife{0%,100%{opacity:0;transform:scale(.65)}14%,80%{opacity:1}28%,72%{transform:scale(1)}}
      @keyframes fanPeek{0%,100%{transform:translate(-50%,-50%) scale(.7) rotate(-8deg)}30%,74%{transform:translate(-50%,-50%) scale(1) rotate(8deg)}50%{transform:translate(-50%,-47%) scale(1.02) rotate(-3deg)}}
      @keyframes blushOn{0%,25%,100%{opacity:0;transform:scale(.4)}42%,76%{opacity:1;transform:scale(1)}}
      @keyframes sweatPop{0%,22%,100%{opacity:0;transform:translateY(-4vmin) scale(.5)}38%,72%{opacity:1;transform:translateY(2vmin) scale(1)}}`,
  },

  {
    theme: "funny",
    slug: "sunglasses-flash-card",
    title: "Sunglasses Flash Card",
    label: "NAILED IT",
    html: `<div class="face">&#x1F60E;</div><i class="shine s1"></i><i class="shine s2"></i><b class="cool">COOL</b><div class="tag">NAILED IT</div>`,
    css: `
      .fx{animation:funLife var(--life) infinite}
      .face{position:absolute;left:50%;top:43%;transform:translate(-50%,-50%);font-size:24vmin;filter:drop-shadow(0 .9vmin 0 #40226c) drop-shadow(0 0 3vmin #ffe45e);animation:coolNod var(--life) infinite}
      .shine{position:absolute;width:18vmin;height:3vmin;background:#fff;border-radius:999px;box-shadow:0 0 1vmin #fff;animation:shineSwipe var(--life) infinite}.s1{left:30%;top:34%;transform:rotate(-18deg)}.s2{right:26%;top:36%;transform:rotate(18deg);animation-delay:.15s}
      .cool{position:absolute;right:16%;top:22%;font-size:5vmin;color:#fff;font-weight:1000;-webkit-text-stroke:.18vmin #40226c;animation:coolPop var(--life) infinite}
      .tag{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);font-size:5.6vmin;font-weight:1000;color:#ffe45e;-webkit-text-stroke:.22vmin #40226c;text-shadow:0 .35vmin 0 #ff5ca8}
      @keyframes funLife{0%,100%{opacity:0;transform:translateY(8vmin) scale(.55) rotate(-8deg)}12%,78%{opacity:1}22%,70%{transform:translateY(0) scale(1) rotate(3deg)}}
      @keyframes coolNod{0%,100%{transform:translate(-50%,-45%) scale(.65) rotate(-8deg)}25%,72%{transform:translate(-50%,-50%) scale(1) rotate(6deg)}52%{transform:translate(-50%,-53%) scale(1.05) rotate(-4deg)}}
      @keyframes shineSwipe{0%,28%,100%{opacity:0;transform:translateX(-12vmin) rotate(-18deg) scaleX(.2)}42%,68%{opacity:1;transform:translateX(10vmin) rotate(-18deg) scaleX(1)}} 
      @keyframes coolPop{0%,22%,100%{opacity:0;transform:scale(.4)}34%,72%{opacity:1;transform:scale(1)}}`,
  },
  {
    theme: "funny",
    slug: "laugh-mouth-spring",
    title: "Laugh Mouth Spring",
    label: "LOL",
    html: `<div class="mouth"></div><div class="face">&#x1F602;</div><b class="ha h1">HA</b><b class="ha h2">HA</b><b class="ha h3">ROFL</b><div class="tag">LOL</div>`,
    css: `
      .fx{animation:laughLife var(--life) infinite}
      .mouth{position:absolute;left:50%;top:51%;width:42vmin;height:25vmin;transform:translate(-50%,-50%);border-radius:0 0 50% 50%;background:#40226c;border:1vmin solid #fff;box-shadow:0 0 3vmin #ff5ca8;animation:mouthBounce var(--life) infinite}
      .face{position:absolute;left:50%;top:39%;transform:translate(-50%,-50%);font-size:23vmin;filter:drop-shadow(0 .9vmin 0 #40226c);animation:faceLaugh var(--life) infinite}
      .ha{position:absolute;font-size:6vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.2vmin #40226c;text-shadow:0 0 1vmin #33ddff;animation:haBounce var(--life) infinite}.h1{left:17%;top:24%}.h2{right:17%;top:24%;animation-delay:.18s}.h3{left:50%;bottom:20%;transform:translateX(-50%);animation-delay:.32s}
      .tag{position:absolute;left:50%;bottom:10%;transform:translateX(-50%);font-size:8vmin;font-weight:1000;color:#ffe45e;-webkit-text-stroke:.25vmin #40226c}
      @keyframes laughLife{0%,100%{opacity:0;transform:scale(.55)}12%,78%{opacity:1}22%,70%{transform:scale(1)}}
      @keyframes mouthBounce{0%,100%{transform:translate(-50%,-50%) scaleY(.2)}24%,72%{transform:translate(-50%,-50%) scaleY(1)}48%{transform:translate(-50%,-50%) scaleY(1.18)}}
      @keyframes faceLaugh{0%,100%{transform:translate(-50%,-50%) scale(.7)}24%,70%{transform:translate(-50%,-50%) scale(1)}42%,54%{transform:translate(-50%,-53%) rotate(8deg) scale(1.04)}48%,60%{transform:translate(-50%,-49%) rotate(-8deg) scale(1.02)}}
      @keyframes haBounce{0%,20%,100%{opacity:0;transform:translateY(5vmin) scale(.5)}34%,70%{opacity:1;transform:translateY(-5vmin) scale(1)}}`,
  },
  {
    theme: "funny",
    slug: "smirk-crown-hop",
    title: "Smirk Crown Hop",
    label: "I KNOW",
    html: `<div class="crown">&#x1F451;</div><div class="smirk">&#x1F60F;</div><b class="spark s1">STAR</b><b class="spark s2">HA</b><div class="tag">I KNOW</div>`,
    css: `
      .fx{animation:smirkLife var(--life) infinite}
      .crown{position:absolute;left:50%;top:24%;transform:translate(-50%,-50%);font-size:15vmin;filter:drop-shadow(0 .5vmin 0 #40226c) drop-shadow(0 0 2vmin #ffe45e);animation:crownHop var(--life) infinite}
      .smirk{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%);font-size:25vmin;filter:drop-shadow(0 .9vmin 0 #40226c) drop-shadow(0 0 3vmin #ff5ca8);animation:smirkNod var(--life) infinite}
      .spark{position:absolute;font-size:4.8vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.16vmin #40226c;text-shadow:0 0 1vmin #ffe45e;animation:sparkPop var(--life) infinite}.s1{left:20%;top:29%;transform:rotate(-12deg)}.s2{right:22%;top:31%;transform:rotate(10deg);animation-delay:.22s}
      .tag{position:absolute;left:50%;bottom:10%;transform:translateX(-50%);font-size:6.4vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.22vmin #40226c;text-shadow:0 .35vmin 0 #ff5ca8}
      @keyframes smirkLife{0%,100%{opacity:0;transform:translateY(8vmin) scale(.55)}12%,78%{opacity:1}22%,70%{transform:translateY(0) scale(1)}}
      @keyframes crownHop{0%,100%{transform:translate(-50%,6vmin) scale(.5) rotate(-12deg);opacity:0}24%,72%{transform:translate(-50%,-50%) scale(1) rotate(8deg);opacity:1}48%{transform:translate(-50%,-70%) scale(1.06) rotate(-5deg)}}
      @keyframes smirkNod{0%,100%{transform:translate(-50%,-45%) scale(.7)}24%,72%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-51%) rotate(-5deg) scale(1.04)}}
      @keyframes sparkPop{0%,24%,100%{opacity:0;transform:scale(.4)}38%,72%{opacity:1;transform:scale(1)}}`,
  },
  {
    theme: "funny",
    slug: "rimshot-drum-hit",
    title: "Rimshot Drum Hit",
    label: "PUNCHLINE",
    html: `<div class="drum">&#x1F941;</div><i class="ring r1"></i><i class="ring r2"></i><b class="hit">BA-DUM</b><div class="tag">PUNCHLINE</div>`,
    css: `
      .fx{animation:drumLife var(--life) infinite}
      .drum{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font-size:25vmin;filter:drop-shadow(0 .9vmin 0 #40226c) drop-shadow(0 0 3vmin #ffe45e);animation:drumHit var(--life) infinite}
      .ring{position:absolute;left:50%;top:44%;width:34vmin;height:34vmin;border:.8vmin solid #fff;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 2vmin #33ddff;animation:ringBeat var(--life) infinite}.r2{animation-delay:.22s}
      .hit{position:absolute;left:50%;top:18%;transform:translateX(-50%) rotate(-6deg);font-size:5.6vmin;color:#fff;font-weight:1000;-webkit-text-stroke:.2vmin #40226c;text-shadow:0 .35vmin 0 #ff5ca8;animation:hitPop var(--life) infinite}
      .tag{position:absolute;left:50%;bottom:11%;transform:translateX(-50%);font-size:5.3vmin;font-weight:1000;color:#ffe45e;-webkit-text-stroke:.2vmin #40226c}
      @keyframes drumLife{0%,100%{opacity:0;transform:scale(.55)}12%,78%{opacity:1}22%,70%{transform:scale(1)}}
      @keyframes drumHit{0%,100%{transform:translate(-50%,-50%) scale(.7)}24%{transform:translate(-50%,-50%) scale(1.15) rotate(8deg)}36%,70%{transform:translate(-50%,-50%) scale(1) rotate(-4deg)}}
      @keyframes ringBeat{0%,26%,100%{opacity:0;transform:translate(-50%,-50%) scale(.25)}38%{opacity:1}76%{opacity:0;transform:translate(-50%,-50%) scale(1.7)}}
      @keyframes hitPop{0%,20%,100%{opacity:0;transform:translateX(-50%) scale(.4) rotate(-6deg)}34%,70%{opacity:1;transform:translateX(-50%) scale(1) rotate(-6deg)}}`,
  },
  {
    theme: "funny",
    slug: "rocket-victory-lap",
    title: "Rocket Victory Lap",
    label: "LIFT OFF",
    html: `<i class="flame"></i><div class="rocket">&#x1F680;</div><div class="face">&#x1F60E;</div><b class="trail">SMOOTH</b><div class="tag">LIFT OFF</div>`,
    css: `
      .fx{animation:rocketLapLife var(--life) infinite}
      .flame{position:absolute;left:34%;top:58%;width:12vmin;height:22vmin;background:linear-gradient(#ffe45e,#ff5ca8,#33ddff00);clip-path:polygon(50% 0,100% 100%,50% 75%,0 100%);filter:drop-shadow(0 0 1.4vmin #ffe45e);transform:rotate(34deg);animation:flameKick var(--life) infinite}
      .rocket{position:absolute;left:50%;top:45%;font-size:12vmin;offset-path:path("M 0 -110 C 160 -90 160 90 0 110 C -160 90 -160 -90 0 -110");offset-rotate:auto;animation:rocketLap var(--life) infinite;filter:drop-shadow(0 .5vmin 0 #40226c) drop-shadow(0 0 2vmin #ffe45e)}
      .face{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);font-size:21vmin;filter:drop-shadow(0 .9vmin 0 #40226c);animation:faceCool var(--life) infinite}
      .trail{position:absolute;right:14%;top:22%;font-size:4.6vmin;color:#fff;font-weight:1000;-webkit-text-stroke:.18vmin #40226c;animation:trailTag var(--life) infinite}
      .tag{position:absolute;left:50%;bottom:11%;transform:translateX(-50%);font-size:5.9vmin;font-weight:1000;color:#ffe45e;-webkit-text-stroke:.22vmin #40226c}
      @keyframes rocketLapLife{0%,100%{opacity:0;transform:scale(.6)}12%,80%{opacity:1}22%,72%{transform:scale(1)}}
      @keyframes rocketLap{0%,18%{opacity:0;offset-distance:0%;transform:scale(.5)}30%{opacity:1}78%{opacity:1;offset-distance:100%;transform:scale(1)}100%{opacity:0;offset-distance:100%;transform:scale(.6)}}
      @keyframes flameKick{0%,18%,100%{opacity:0;transform:rotate(34deg) scaleY(.2)}30%,76%{opacity:.9;transform:rotate(34deg) scaleY(1)}}
      @keyframes faceCool{0%,100%{transform:translate(-50%,-50%) scale(.7)}24%,76%{transform:translate(-50%,-50%) scale(1)}52%{transform:translate(-50%,-52%) scale(1.04)}}
      @keyframes trailTag{0%,22%,100%{opacity:0;transform:scale(.4)}36%,72%{opacity:1;transform:scale(1)}}`,
  },

  {
    theme: "victory",
    slug: "trophy-cannon-crossfire",
    title: "Trophy Cannon Crossfire",
    label: "WINNER",
    html: `<div class="trophy">&#x1F3C6;</div><div class="cannon left"></div><div class="cannon right"></div><i class="conf c1"></i><i class="conf c2"></i><i class="conf c3"></i><i class="conf c4"></i><div class="tag">WINNER</div>`,
    css: `
      .fx{animation:winLife var(--life) infinite}
      .trophy{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font-size:25vmin;filter:drop-shadow(0 .9vmin 0 #30206f) drop-shadow(0 0 4vmin #ffd000);animation:trophyLift var(--life) infinite}
      .cannon{position:absolute;bottom:25%;width:18vmin;height:8vmin;background:#30206f;border:.6vmin solid #fff;border-radius:999px;box-shadow:0 0 1.5vmin #ff5b35}.left{left:12%;transform:rotate(-26deg)}.right{right:12%;transform:rotate(26deg)}
      .conf{position:absolute;width:4vmin;height:9vmin;background:#ffd000;box-shadow:0 0 1vmin #fff;animation:confettiShot var(--life) infinite}.c1{left:20%;bottom:33%;--x:18vmin;--y:-26vmin;--r:140deg}.c2{left:29%;bottom:33%;--x:4vmin;--y:-32vmin;--r:80deg;background:#35e7ff}.c3{right:20%;bottom:33%;--x:-18vmin;--y:-26vmin;--r:-140deg;background:#ff5b35}.c4{right:29%;bottom:33%;--x:-4vmin;--y:-32vmin;--r:-80deg;background:#fff}
      .tag{position:absolute;left:50%;bottom:11%;transform:translateX(-50%);font-size:6.4vmin;font-weight:1000;color:#ffd000;-webkit-text-stroke:.24vmin #30206f;text-shadow:0 .4vmin 0 #ff5b35}
      @keyframes winLife{0%,100%{opacity:0;transform:translateY(9vmin) scale(.55)}12%,82%{opacity:1}22%,72%{transform:translateY(0) scale(1)}}
      @keyframes trophyLift{0%,100%{transform:translate(-50%,-30%) scale(.65)}22%,74%{transform:translate(-50%,-50%) scale(1)}52%{transform:translate(-50%,-57%) scale(1.06)}}
      @keyframes confettiShot{0%,20%,100%{opacity:0;transform:translate(0,0) rotate(0) scale(.4)}32%{opacity:1}78%{opacity:.9;transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(1)}}`,
  },
  {
    theme: "victory",
    slug: "crown-coronation-rays",
    title: "Crown Coronation Rays",
    label: "CROWNED",
    html: `<div class="rays"></div><div class="crown">&#x1F451;</div><i class="gem g1"></i><i class="gem g2"></i><i class="gem g3"></i><div class="tag">CROWNED</div>`,
    css: `
      .fx{animation:crownedLife var(--life) infinite}
      .rays{position:absolute;left:50%;top:45%;width:58vmin;height:58vmin;transform:translate(-50%,-50%);background:repeating-conic-gradient(#ffd000 0 7deg,#ffd00000 7deg 18deg);clip-path:circle(50%);animation:raysSpin var(--life) infinite}
      .crown{position:absolute;left:50%;top:43%;transform:translate(-50%,-50%);font-size:26vmin;filter:drop-shadow(0 .9vmin 0 #30206f) drop-shadow(0 0 4vmin #ffd000);animation:crownRise var(--life) infinite}
      .gem{position:absolute;width:7vmin;height:7vmin;background:#35e7ff;clip-path:polygon(50% 0,100% 35%,80% 100%,20% 100%,0 35%);box-shadow:0 0 1.5vmin #fff;animation:gemPop var(--life) infinite}.g1{left:24%;top:24%}.g2{right:24%;top:25%;background:#ff5b35;animation-delay:.2s}.g3{left:47%;top:12%;background:#fff;animation-delay:.35s}
      .tag{position:absolute;left:50%;bottom:11%;transform:translateX(-50%);font-size:5.8vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.23vmin #30206f;text-shadow:0 .35vmin 0 #ffd000}
      @keyframes crownedLife{0%,100%{opacity:0;transform:translateY(8vmin) scale(.55)}12%,82%{opacity:1}22%,72%{transform:translateY(0) scale(1)}}
      @keyframes raysSpin{0%,20%,100%{opacity:0;transform:translate(-50%,-50%) rotate(0) scale(.4)}32%,78%{opacity:.8;transform:translate(-50%,-50%) rotate(70deg) scale(1)}}
      @keyframes crownRise{0%,100%{transform:translate(-50%,-20%) scale(.6)}22%,74%{transform:translate(-50%,-50%) scale(1)}52%{transform:translate(-50%,-58%) scale(1.05)}}
      @keyframes gemPop{0%,24%,100%{opacity:0;transform:scale(.3)}38%,74%{opacity:1;transform:scale(1)}}`,
  },
  {
    theme: "victory",
    slug: "medal-ribbon-cascade",
    title: "Medal Ribbon Cascade",
    label: "NICE",
    html: `<div class="ribbon"></div><div class="medal">&#x1F3C5;</div><i class="stripe s1"></i><i class="stripe s2"></i><i class="stripe s3"></i><div class="tag">NICE</div>`,
    css: `
      .fx{animation:medalLife var(--life) infinite}
      .ribbon{position:absolute;left:50%;top:20%;width:22vmin;height:36vmin;transform:translateX(-50%);background:linear-gradient(90deg,#ff5b35 0 32%,#fff 32% 68%,#35e7ff 68%);clip-path:polygon(0 0,100% 0,85% 100%,50% 76%,15% 100%);box-shadow:0 0 2vmin #ffd000;animation:ribbonDrop var(--life) infinite}
      .medal{position:absolute;left:50%;top:49%;transform:translate(-50%,-50%);font-size:25vmin;filter:drop-shadow(0 .9vmin 0 #30206f) drop-shadow(0 0 4vmin #ffd000);animation:medalSwing var(--life) infinite}
      .stripe{position:absolute;top:14%;width:5vmin;height:44vmin;background:#ffd00055;transform:rotate(var(--r));animation:stripeFall var(--life) infinite}.s1{left:18%;--r:-18deg}.s2{right:18%;--r:18deg;background:#35e7ff55;animation-delay:.2s}.s3{left:48%;--r:0deg;background:#ff5b3555;animation-delay:.35s}
      .tag{position:absolute;left:50%;bottom:11%;transform:translateX(-50%);font-size:8vmin;font-weight:1000;color:#ffd000;-webkit-text-stroke:.25vmin #30206f}
      @keyframes medalLife{0%,100%{opacity:0;transform:translateY(8vmin) scale(.55)}12%,82%{opacity:1}22%,72%{transform:translateY(0) scale(1)}}
      @keyframes ribbonDrop{0%,18%,100%{opacity:0;transform:translateX(-50%) translateY(-28vmin)}32%,78%{opacity:1;transform:translateX(-50%) translateY(0)}}
      @keyframes medalSwing{0%,100%{transform:translate(-50%,-30%) scale(.65) rotate(-16deg)}28%,74%{transform:translate(-50%,-50%) scale(1) rotate(8deg)}52%{transform:translate(-50%,-49%) rotate(-8deg) scale(1.03)}}
      @keyframes stripeFall{0%,24%,100%{opacity:0;transform:translateY(-20vmin) rotate(var(--r))}38%,78%{opacity:1;transform:translateY(18vmin) rotate(var(--r))}}`,
  },
  {
    theme: "victory",
    slug: "firework-star-blooms",
    title: "Firework Star Blooms",
    label: "BOOM",
    html: `<div class="star">&#x1F31F;</div><div class="boom b1"></div><div class="boom b2"></div><div class="boom b3"></div><div class="tag">BOOM</div>`,
    css: `
      .fx{animation:fireLife var(--life) infinite}
      .star{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);font-size:24vmin;filter:drop-shadow(0 .9vmin 0 #30206f) drop-shadow(0 0 5vmin #ffd000);animation:starExplode var(--life) infinite}
      .boom{position:absolute;width:25vmin;height:25vmin;border-radius:50%;background:repeating-conic-gradient(#ffd000 0 8deg,#fff0 8deg 18deg,#35e7ff 18deg 25deg,#fff0 25deg 36deg);mask:radial-gradient(circle,transparent 35%,#000 36% 48%,transparent 50%);animation:bloom var(--life) infinite}.b1{left:13%;top:18%;--s:1}.b2{right:12%;top:22%;--s:.85;animation-delay:.2s}.b3{left:38%;bottom:19%;--s:.75;animation-delay:.36s}
      .tag{position:absolute;left:50%;bottom:11%;transform:translateX(-50%);font-size:7.8vmin;font-weight:1000;color:#fff;-webkit-text-stroke:.25vmin #30206f;text-shadow:0 .35vmin 0 #ff5b35}
      @keyframes fireLife{0%,100%{opacity:0;transform:translateY(8vmin) scale(.55)}12%,82%{opacity:1}22%,72%{transform:translateY(0) scale(1)}}
      @keyframes starExplode{0%,100%{transform:translate(-50%,-30%) scale(.5) rotate(-20deg)}24%,72%{transform:translate(-50%,-50%) scale(1) rotate(10deg)}48%{transform:translate(-50%,-54%) scale(1.12) rotate(-8deg)}}
      @keyframes bloom{0%,22%,100%{opacity:0;transform:scale(.15) rotate(0)}36%{opacity:1}78%{opacity:.4;transform:scale(calc(var(--s)*1.35)) rotate(120deg)}}`,
  },
  {
    theme: "victory",
    slug: "rocket-trophy-launch",
    title: "Rocket Trophy Launch",
    label: "GO!",
    html: `<div class="trail"></div><div class="rocket">&#x1F680;</div><div class="trophy">&#x1F3C6;</div><b class="win">WIN</b><div class="tag">GO!</div>`,
    css: `
      .fx{animation:launchLife var(--life) infinite}
      .trail{position:absolute;left:50%;bottom:18%;width:18vmin;height:54vmin;transform:translateX(-50%);background:linear-gradient(#fff0,#35e7ff88,#ffd000,#ff5b35);clip-path:polygon(40% 0,60% 0,100% 100%,0 100%);filter:blur(.25vmin);animation:trailLaunch var(--life) infinite}
      .rocket{position:absolute;left:50%;top:39%;transform:translate(-50%,-50%) rotate(-18deg);font-size:22vmin;filter:drop-shadow(0 .8vmin 0 #30206f) drop-shadow(0 0 4vmin #ffd000);animation:rocketLaunch var(--life) infinite}
      .trophy{position:absolute;left:64%;top:29%;font-size:10vmin;filter:drop-shadow(0 .4vmin 0 #30206f);animation:trophyOrbit var(--life) infinite}
      .win{position:absolute;left:18%;top:24%;font-size:7vmin;color:#fff;font-weight:1000;-webkit-text-stroke:.22vmin #30206f;text-shadow:0 0 1.5vmin #ffd000;animation:winPop var(--life) infinite}
      .tag{position:absolute;left:50%;bottom:10%;transform:translateX(-50%);font-size:9vmin;font-weight:1000;color:#ffd000;-webkit-text-stroke:.28vmin #30206f}
      @keyframes launchLife{0%,100%{opacity:0;transform:translateY(10vmin) scale(.55)}12%,82%{opacity:1}22%,72%{transform:translateY(0) scale(1)}}
      @keyframes trailLaunch{0%,20%,100%{opacity:0;transform:translateX(-50%) scaleY(.2)}32%,78%{opacity:.85;transform:translateX(-50%) scaleY(1)}}
      @keyframes rocketLaunch{0%,100%{transform:translate(-50%,20%) rotate(-18deg) scale(.55)}24%{transform:translate(-50%,-50%) rotate(-18deg) scale(1.05)}76%{transform:translate(-50%,-78%) rotate(-12deg) scale(1)}}
      @keyframes trophyOrbit{0%,24%,100%{opacity:0;transform:translate(0,0) rotate(0) scale(.4)}38%,78%{opacity:1;transform:translate(4vmin,-8vmin) rotate(24deg) scale(1)}}
      @keyframes winPop{0%,22%,100%{opacity:0;transform:scale(.4)}36%,72%{opacity:1;transform:scale(1)}}`,
  },
];

function render(effect) {
  const theme = themes[effect.theme];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${theme.label} - ${effect.title}</title>
  <style>
    html, body {
      width: 100%;
      height: 100%;
      margin: 0;
      overflow: hidden;
      background-color: transparent !important;
    }

    body {
      display: grid;
      place-items: center;
      font-family: Impact, "Arial Black", system-ui, sans-serif;
    }

    .stage {
      position: relative;
      width: min(600px, 74vmin, 88vw, 72vh);
      aspect-ratio: 1 / 1;
      max-width: 96vw;
      max-height: 96vh;
      pointer-events: none;
    }

    .fx {
      --life: ${theme.life};
      position: absolute;
      inset: 0;
      transform-origin: 50% 50%;
      opacity: 0;
      letter-spacing: 0;
    }

    .fx * {
      box-sizing: border-box;
    }

    ${effect.css}

    @media (max-aspect-ratio: 3/4) {
      .stage {
        width: min(600px, 74vmin, 84vw, 64vh);
      }
    }
  </style>
</head>
<body>
  <div class="stage" aria-label="${theme.label} ${effect.title}">
    <div class="fx">
      ${effect.html}
    </div>
  </div>
</body>
</html>
`;
}

await rm(root, { recursive: true, force: true });
await mkdir(root, { recursive: true });

let count = 0;
const rows = [];
for (const effect of effects) {
  count += 1;
  const theme = themes[effect.theme];
  const dir = path.join(root, theme.dir);
  await mkdir(dir, { recursive: true });
  const filename = `${String(count).padStart(2, "0")}-${effect.slug}.html`;
  await writeFile(path.join(dir, filename), render(effect), "utf8");
  rows.push(`| ${count} | ${theme.label} | ${effect.title} | ${effect.label} | \`${theme.dir}/${filename}\` |`);
}

await writeFile(
  path.join(root, "README.md"),
  `# 40 Live HTML Effects\n\nThis pack contains 40 distinct single-file transparent HTML overlays for OBS/browser sources. The effects avoid pure-text concepts: each file uses an icon, shape, object, symbol, or animated visual motif as the primary read, with English text only as supporting template copy.\n\n| # | Theme | Effect | On-screen Copy | File |\n|---:|---|---|---|---|\n${rows.join("\n")}\n`,
  "utf8",
);

console.log(`Generated ${count} varied HTML effects in ${root}`);
