"use client";

import { useEffect } from "react";

const spring = "cubic-bezier(.34,1.56,.64,1)";
const position = (x: number, y: number) => `${x}px ${y}px`;

function measure(element: Element) {
  const {left, top, width, height} = element.getBoundingClientRect();
  return {x: left + width / 2, y: top + height / 2, width, height};
}

function start(mode: string, signal: AbortSignal) {
  const home = document.querySelector(".home")!;
  const sticker = home.querySelector(".sticker")!;
  const links = Array.from(home.querySelectorAll(".intro a"));
  const player = home.querySelector(".record-button")!;
  const lead = home.querySelector("#building > .work-tile")!;
  const pair = Array.from(home.querySelectorAll(".pair .work-tile"));
  const article = home.querySelector(".latest")!;
  const animations: Animation[] = [];
  const layers: HTMLElement[] = [];

  function play(el: Element, frames: Keyframe[], duration: number, delay = 0, easing = "linear") {
    animations.push(el.animate(frames, { duration, delay, easing, fill: "backwards" }));
  }

  function overlay(className: string) {
    const layer = document.createElement("div");
    layer.className = className;
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    layers.push(layer);
    return layer;
  }

  function fade(delay: number) {
    home.querySelectorAll(".profile h1,.intro,.caption:not(.record-button *),.line,.bio p,.availability,.endbar")
      .forEach(el => play(el, [{opacity:0},{opacity:1}], 500, delay, "ease"));
  }

  function quick() {
    fade(0);
    [sticker,...links,player,lead,...pair,article].forEach((el,index) => {
      play(el, [{scale:index < 4 ? 0 : .8, opacity:0},{scale:1,opacity:1}], 420, 40+35*index, spring);
    });
  }

  function cannonball() {
    const center = innerWidth * .6;
    const floor = innerHeight * .88;
    const tilts = [-3,4,-2,5,-5,3,-4,6];
    const collision = 1200;
    const end = collision + 820;
    let bottom = floor;
    let index = 0;

    // Build the temporary pile from the bottom up, using final layout boxes.
    const rows = [[lead],[article],[player],pair,...links.map(link => [link])];
    for (const row of rows) {
      const cards = row.map(el => {
        const box = measure(el);
        const scale = box.width > 300 ? Math.min(.4,300/box.width) : 1;
        return {el,box,scale,width:box.width*scale,height:box.height*scale};
      });
      const width = cards.reduce((total,card) => total+card.width,0) + 6*(cards.length-1);
      let left = center - width/2;
      for (const card of cards) {
        const sign = index % 2 ? 1 : -1;
        const angle = tilts[index];
        const delay = index++ * 55;
        const duration = end - delay;
        const hit = (collision-delay)/duration;
        const translate = position(left+card.width/2+sign*9-card.box.x, bottom-card.height/2-card.box.y);
        const stacked = {translate, scale:card.scale, rotate:angle+"deg"};
        play(card.el, [
          {...stacked,scale:0,opacity:0,easing:spring},
          {...stacked,opacity:1,offset:320/duration},
          {...stacked,offset:hit},
          {...stacked,rotate:(angle+360*sign)+"deg",offset:hit+.0004,easing:"cubic-bezier(.12,.85,.3,1.07)"},
          {translate:"0px 0px",scale:1,rotate:"0deg"}
        ], duration, delay);
        left += card.width + 6;
      }
      bottom -= Math.max(...cards.map(card => card.height)) + 4;
    }

    const origin = measure(sticker);
    const impactX = center - 170;
    const impactY = floor - (floor-bottom)*.55;
    const at = (x:number,y:number) => position(x-origin.x,y-origin.y);
    const launch = {translate:at(-220,innerHeight/2),rotate:"0deg",scale:1.7};
    play(sticker, [
      launch,
      {...launch,offset:760/end,easing:"cubic-bezier(.3,.2,.7,.9)"},
      {translate:at((impactX-220)/2,(innerHeight/2+impactY)/2-170),rotate:"200deg",scale:1.7,offset:980/end,easing:"cubic-bezier(.3,.1,.8,.9)"},
      {translate:at(impactX,impactY),rotate:"385deg",scale:1.7,offset:collision/end,easing:"cubic-bezier(.1,.7,.4,1)"},
      {translate:at((impactX+origin.x)/2-60,(impactY+origin.y)/2-240),rotate:"250deg",scale:1.3,offset:1600/end,easing:"cubic-bezier(.4,0,.5,1.3)"},
      {translate:"0px 0px",rotate:"-6deg",scale:1}
    ],end);
    const flash = overlay("impact");
    flash.style.left = impactX-40+"px";
    flash.style.top = impactY-130+"px";
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","-110 -110 220 220");
    const star = document.createElementNS(svg.namespaceURI,"polygon");
    star.setAttribute("points", Array.from({length:24},(_,i) => {
      const radius = i%2 ? 46 : 100;
      const angle = i*Math.PI/12;
      return [radius*Math.cos(angle),radius*Math.sin(angle)].join(",");
    }).join(" "));
    svg.append(star);
    flash.append(svg);
    play(flash,[{scale:0,rotate:"-20deg"},{scale:1.5,rotate:"10deg",offset:.45},{scale:0,rotate:"30deg"}],420,1160,"ease-out");
    fade(1750);
  }
  function wipe() {
    const start = innerWidth + innerHeight + 40;
    const layers = ["#0006","#ff375f","#ffc2cf"];
    layers.forEach((color,index) => {
      const layer = overlay("entrance-layer");
      layer.style.background = color;
      if (index === 1) layer.textContent = "hi.";
      const slice = (edge: number) => {
        const low = index === 1 ? 0 : edge - (index === 2 ? 190 : 0);
        const high = edge + (index === 0 ? 22 : 0);
        return {clipPath:`polygon(${low}px 0,${high}px 0,0 ${high}px,0 ${low}px)`};
      };
      play(layer,[slice(start),slice(-270)],1350,700,"cubic-bezier(.65,0,.25,1)");
    });
  }

  function record() {
    const vinyl = player.querySelector(".vinyl")!;
    const disc = measure(vinyl);
    const box = player.getBoundingClientRect();
    const cx = innerWidth/2, cy = innerHeight/2;
    const diameter = Math.min(480,cx*1.2,cy*1.2);
    const stage = overlay("entrance-layer");
    const copy = vinyl.cloneNode(true) as HTMLElement;
    stage.append(copy);
    const label = copy.querySelector("span")!;
    label.style.animation = "none";
    play(label,[{rotate:"0deg"},{rotate:"1440deg"}],2208,0,"cubic-bezier(.15,.55,.25,1)");
    const large = {translate:"0px 0px",scale:diameter/disc.width};
    const dock = {translate:position(disc.x-cx,disc.y-cy),scale:1};
    play(copy,[
      {...large,scale:0,easing:spring},
      {...large,offset:.16},
      {...large,offset:.74,easing:"cubic-bezier(.3,1.2,.4,1)"},
      {...dock,offset:.96},dock
    ],2300);
    const full = {clipPath:"inset(0px 0px 0px 0px round 0px)"};
    const clipped = {clipPath:`inset(${box.top}px ${innerWidth-box.right}px ${innerHeight-box.bottom}px ${box.left}px round 18px)`};
    play(stage,[full,{...full,offset:.74,easing:"cubic-bezier(.3,1,.4,1)"},{...clipped,offset:.96},clipped],2300);
    play(player,[{scale:.8,opacity:0},{scale:1,opacity:1}],414,1702,spring);
    play(vinyl,[{opacity:0},{opacity:0}],2300);
    [lead,...pair,article,sticker,...links].forEach((element,index) => {
      const {x,y} = measure(element);
      const dx = x-cx, dy = y-cy;
      function arc(radius:number, angle:number) {
        const rad = angle*Math.PI/180;
        return position(radius*(dx*Math.cos(rad)-dy*Math.sin(rad))-dx,
                        radius*(dy*Math.cos(rad)+dx*Math.sin(rad))-dy);
      }
      play(element,[
        {translate:arc(0,0),scale:.04,rotate:"-300deg",opacity:0},
        {translate:arc(.3,-150),scale:.3,rotate:"-170deg",opacity:1,offset:.33},
        {translate:arc(.7,-60),scale:.7,rotate:"-55deg",offset:.68},
        {translate:"0px 0px",scale:1,rotate:element === sticker ? "-6deg" : "0deg"}
      ],950,380+index*130,"cubic-bezier(.3,.6,.35,1.25)");
    });
    fade(1500);
  }

  function clear() {
    animations.forEach(animation => animation.cancel());
    layers.forEach(layer => layer.remove());
  }

  signal.addEventListener("abort",clear,{once:true});
  try {
    if (mode === "quick") quick();
    else if (mode === "sticker") wipe();
    else if (mode === "record") record();
    else cannonball();
    Promise.allSettled(animations.map(animation => animation.finished)).then(clear);
  } catch (error) {
    clear();
    throw error;
  }
}

export default function Entrance() {
  useEffect(() => {
    const root = document.documentElement;
    const rows = document.querySelectorAll<HTMLElement>("#earlier .line");
    const follow = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const row = event.currentTarget as HTMLElement;
      const box = row.getBoundingClientRect();
      const x = event.clientX + (event.clientX + 328 < innerWidth ? 28 : -328);
      const y = Math.min(innerHeight - 200, Math.max(8,event.clientY-94));
      row.style.setProperty("--peek-x", x - box.left + "px");
      row.style.setProperty("--peek-y", y - box.top + "px");
    };
    rows.forEach(row => row.addEventListener("pointermove",follow));
    return () => rows.forEach(row => row.removeEventListener("pointermove",follow));
  },[]);

  useEffect(() => {
    const root = document.documentElement;
    const mode = root.dataset.entrance;
    if (!mode) return;
    const controller = new AbortController();
    const {signal} = controller;
    const skip = () => {
      delete root.dataset.entrance;
      controller.abort();
    };
    for (const event of ["pointerdown","keydown","wheel","resize","pagehide"]) {
      window.addEventListener(event,skip,{signal,passive:true});
    }
    const timeout = new Promise<void>(resolve => setTimeout(resolve,400));
    Promise.race([document.fonts.ready,timeout]).then(() => requestAnimationFrame(() => {
      if (signal.aborted || !root.dataset.entrance) return;
      delete root.dataset.entrance;
      if (scrollY < 8) start(mode,signal);
    }));
    return () => controller.abort();
  },[]);
  return null;
}
