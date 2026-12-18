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

  function clear() {
    animations.forEach(animation => animation.cancel());
    layers.forEach(layer => layer.remove());
  }

  signal.addEventListener("abort",clear,{once:true});
  try {
    if (mode === "quick") quick();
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
