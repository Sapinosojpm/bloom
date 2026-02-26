import { useState } from "react";
import { createPortal } from "react-dom";

const flowerStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');

  :root { --dark-color: #0a0800; }

  .modal-backdrop {
    position: fixed; inset: 0; z-index: 9000;
    background: rgba(0,0,0,0.72);
    backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    animation: modal-fade-in 0.25s ease;
  }
  @keyframes modal-fade-in { from { opacity: 0; } to { opacity: 1; } }

  .modal-box {
    background: linear-gradient(145deg, #1c1500 0%, #0d0b00 100%);
    border: 1px solid rgba(255,210,0,0.22);
    border-radius: 24px;
    padding: 2.8rem 3.2rem;
    max-width: 440px; width: 90%;
    box-shadow: 0 0 80px rgba(255,200,0,0.12), 0 30px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.04);
    animation: modal-slide-in 0.35s cubic-bezier(0.34,1.56,0.64,1);
    position: relative; overflow: hidden;
  }
  .modal-box::before {
    content: ""; position: absolute; inset: 0;
    background: radial-gradient(ellipse at 20% 0%, rgba(255,210,0,0.07) 0%, transparent 55%), radial-gradient(ellipse at 80% 100%, rgba(255,150,0,0.04) 0%, transparent 50%);
    pointer-events: none;
  }
  @keyframes modal-slide-in {
    from { transform: translateY(40px) scale(0.90); opacity: 0; }
    to   { transform: translateY(0) scale(1); opacity: 1; }
  }

  .modal-icon {
    font-size: 3.4rem; text-align: center; margin-bottom: 0.8rem;
    animation: modal-icon-bounce 0.5s 0.15s cubic-bezier(0.34,1.56,0.64,1) backwards;
    filter: drop-shadow(0 0 12px rgba(255,210,0,0.5));
  }
  @keyframes modal-icon-bounce {
    from { transform: scale(0) rotate(-25deg); opacity: 0; }
    to   { transform: scale(1) rotate(0deg); opacity: 1; }
  }

  .modal-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.55rem; font-weight: 700; color: #ffd200;
    text-align: center; margin-bottom: 0.55rem;
    letter-spacing: -0.02em; text-shadow: 0 0 30px rgba(255,210,0,0.3);
  }
  .modal-body {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.93rem; font-weight: 300; color: rgba(255,220,120,0.65);
    text-align: center; line-height: 1.65; margin-bottom: 1.8rem;
  }
  .modal-progress { display: flex; gap: 7px; justify-content: center; margin-bottom: 1.6rem; }
  .modal-progress-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: rgba(255,210,0,0.15);
    transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1);
  }
  .modal-progress-dot.active { background: #ffd200; box-shadow: 0 0 10px rgba(255,210,0,0.7); transform: scale(1.35); }
  .modal-progress-dot.done  { background: rgba(255,210,0,0.4); }

  .modal-buttons { display: flex; gap: 0.8rem; }
  .btn-yes {
    flex: 1; padding: 0.78rem 1.5rem; border-radius: 14px; border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 0.95rem; font-weight: 500;
    background: linear-gradient(135deg, #ffd200 0%, #ff9500 100%); color: #1a0f00;
    transition: all 0.2s ease; box-shadow: 0 4px 24px rgba(255,210,0,0.35);
    position: relative; overflow: hidden;
  }
  .btn-yes::after { content: ""; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent); pointer-events: none; }
  .btn-yes:hover  { transform: translateY(-3px); box-shadow: 0 10px 35px rgba(255,210,0,0.55); }
  .btn-yes:active { transform: translateY(0); }
  .btn-no {
    flex: 1; padding: 0.78rem 1.5rem; border-radius: 14px;
    border: 1px solid rgba(255,210,0,0.18); cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 0.95rem; font-weight: 400;
    background: rgba(255,255,255,0.025); color: rgba(255,220,100,0.55);
    transition: all 0.2s ease;
  }
  .btn-no:hover { background: rgba(255,255,255,0.06); color: rgba(255,220,100,0.85); border-color: rgba(255,210,0,0.35); }

  .bloom-btn {
    position: absolute; top: 36px; left: 50%; transform: translateX(-50%);
    z-index: 999; padding: 0.68rem 2rem; border-radius: 999px;
    border: 1px solid rgba(255,210,0,0.3); background: rgba(255,210,0,0.07);
    backdrop-filter: blur(12px); color: #ffd200;
    font-family: 'DM Sans', sans-serif; font-size: 0.9rem; font-weight: 500;
    letter-spacing: 0.05em; text-transform: uppercase; cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 0 24px rgba(255,210,0,0.08), inset 0 1px 0 rgba(255,255,255,0.04);
    white-space: nowrap; display: flex; align-items: center; gap: 8px;
  }
  .bloom-btn:hover {
    background: rgba(255,210,0,0.15); border-color: rgba(255,210,0,0.55);
    box-shadow: 0 0 40px rgba(255,210,0,0.2), inset 0 1px 0 rgba(255,255,255,0.07);
    transform: translateX(-50%) translateY(-2px);
  }
  .btn-dot {
    width: 7px; height: 7px; border-radius: 50%; background: #ffd200; flex-shrink: 0;
    box-shadow: 0 0 8px #ffd200; animation: dot-pulse 2s ease-in-out infinite;
  }
  .bloom-btn.bloomed .btn-dot { background: #ff6b6b; box-shadow: 0 0 8px #ff6b6b; animation: none; }
  @keyframes dot-pulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.4; transform:scale(0.65); } }

  .night {
    position: fixed; left: 50%; top: 0; transform: translateX(-50%);
    width: 100%; height: 100%; filter: blur(0.1vmin);
    background-image:
      radial-gradient(ellipse at top, transparent 0%, var(--dark-color)),
      radial-gradient(ellipse at bottom, var(--dark-color), rgba(255,195,0,0.09)),
      repeating-linear-gradient(220deg, #0a0800 0px, #0a0800 19px, transparent 19px, transparent 22px),
      repeating-linear-gradient(189deg, #0a0800 0px, #0a0800 19px, transparent 19px, transparent 22px),
      repeating-linear-gradient(148deg, #0a0800 0px, #0a0800 19px, transparent 19px, transparent 22px),
      linear-gradient(90deg, #ffb300, #fff8dc);
  }

  .flowers { position: relative; transform: scale(0.9); }
  .flower { position: absolute; bottom: 10vmin; transform-origin: bottom center; z-index: 10; --fl-speed: 0.8s; }
  .flower--1 { animation: moving-flower-1 4s linear infinite; }
  .flower--1 .flower__line { height: 70vmin; animation-delay: 0.3s; }
  .flower--1 .flower__line__leaf--1 { animation: blooming-leaf-right var(--fl-speed) 1.6s backwards; }
  .flower--1 .flower__line__leaf--2 { animation: blooming-leaf-right var(--fl-speed) 1.4s backwards; }
  .flower--1 .flower__line__leaf--3 { animation: blooming-leaf-left var(--fl-speed) 1.2s backwards; }
  .flower--1 .flower__line__leaf--4 { animation: blooming-leaf-left var(--fl-speed) 1s backwards; }
  .flower--1 .flower__line__leaf--5 { animation: blooming-leaf-right var(--fl-speed) 1.8s backwards; }
  .flower--1 .flower__line__leaf--6 { animation: blooming-leaf-left var(--fl-speed) 2s backwards; }
  .flower--2 { left: 50%; transform: rotate(20deg); animation: moving-flower-2 4s linear infinite; }
  .flower--2 .flower__line { height: 60vmin; animation-delay: 0.6s; }
  .flower--2 .flower__line__leaf--1 { animation: blooming-leaf-right var(--fl-speed) 1.9s backwards; }
  .flower--2 .flower__line__leaf--2 { animation: blooming-leaf-right var(--fl-speed) 1.7s backwards; }
  .flower--2 .flower__line__leaf--3 { animation: blooming-leaf-left var(--fl-speed) 1.5s backwards; }
  .flower--2 .flower__line__leaf--4 { animation: blooming-leaf-left var(--fl-speed) 1.3s backwards; }
  .flower--3 { left: 50%; transform: rotate(-15deg); animation: moving-flower-3 4s linear infinite; }
  .flower--3 .flower__line { animation-delay: 0.9s; }
  .flower--3 .flower__line__leaf--1 { animation: blooming-leaf-right var(--fl-speed) 2.5s backwards; }
  .flower--3 .flower__line__leaf--2 { animation: blooming-leaf-right var(--fl-speed) 2.3s backwards; }
  .flower--3 .flower__line__leaf--3 { animation: blooming-leaf-left var(--fl-speed) 2.1s backwards; }
  .flower--3 .flower__line__leaf--4 { animation: blooming-leaf-left var(--fl-speed) 1.9s backwards; }

  .flower__leafs { position: relative; animation: blooming-flower 2s backwards; }
  .flower__leafs--1 { animation-delay: 1.1s; }
  .flower__leafs--2 { animation-delay: 1.4s; }
  .flower__leafs--3 { animation-delay: 1.7s; }
  .flower__leafs::after {
    content: ""; position: absolute; left: 0; top: 0;
    transform: translate(-50%, -100%); width: 8vmin; height: 8vmin;
    background-color: #ffe566; filter: blur(10vmin);
  }

  .flower__leaf {
    position: absolute; bottom: 0; left: 50%; width: 8vmin; height: 11vmin;
    border-radius: 51% 49% 47% 53%/44% 45% 55% 69%;
    background-image: linear-gradient(to top, #cc8800, #ffe033);
    transform-origin: bottom center; opacity: 0.92;
    box-shadow: inset 0 0 2vmin rgba(255,255,255,0.35), 0 0 8px rgba(255,200,0,0.2);
  }
  .flower__leaf--1 { transform: translate(-10%, 1%) rotateY(40deg) rotateX(-50deg); }
  .flower__leaf--2 { transform: translate(-50%, -4%) rotateX(40deg); }
  .flower__leaf--3 { transform: translate(-90%, 0%) rotateY(45deg) rotateX(50deg); }
  .flower__leaf--4 {
    width: 8vmin; height: 8vmin; transform-origin: bottom left;
    border-radius: 4vmin 10vmin 4vmin 4vmin;
    transform: translate(0%, 18%) rotateX(70deg) rotate(-43deg);
    background-image: linear-gradient(to top, #a86000, #ffcc00); z-index: 1; opacity: 0.85;
  }
  .flower__white-circle {
    position: absolute; left: -3.5vmin; top: -3vmin; width: 9vmin; height: 4vmin;
    border-radius: 50%; background-color: #fff8cc;
  }
  .flower__white-circle::after {
    content: ""; position: absolute; left: 50%; top: 45%; transform: translate(-50%,-50%);
    width: 60%; height: 60%; border-radius: inherit;
    background-image:
      repeating-linear-gradient(135deg, rgba(0,0,0,0.04) 0px, rgba(0,0,0,0.04) 1px, transparent 1px, transparent 12px),
      repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0px, rgba(0,0,0,0.04) 1px, transparent 1px, transparent 12px),
      linear-gradient(90deg, #ff9800, #ffd200);
  }

  .flower__line {
    height: 55vmin; width: 1.5vmin;
    background-image: linear-gradient(to left, rgba(0,0,0,0.2), transparent, rgba(255,255,255,0.15)), linear-gradient(to top, transparent 10%, #4a7010, #7ab820);
    box-shadow: inset 0 0 2px rgba(0,0,0,0.5); animation: grow-flower-tree 4s backwards;
  }
  .flower__line__leaf {
    --w: 7vmin; --h: calc(var(--w) + 2vmin);
    position: absolute; top: 20%; left: 90%; width: var(--w); height: var(--h);
    border-top-right-radius: var(--h); border-bottom-left-radius: var(--h);
    background-image: linear-gradient(to top, rgba(60,100,10,0.4), #7ab820);
  }
  .flower__line__leaf--1 { transform: rotate(70deg) rotateY(30deg); }
  .flower__line__leaf--2 { top: 45%; transform: rotate(70deg) rotateY(30deg); }
  .flower__line__leaf--3,.flower__line__leaf--4,.flower__line__leaf--6 {
    border-top-right-radius: 0; border-bottom-left-radius: 0;
    border-top-left-radius: var(--h); border-bottom-right-radius: var(--h);
    left: -460%; top: 12%; transform: rotate(-70deg) rotateY(30deg);
  }
  .flower__line__leaf--4 { top: 40%; }
  .flower__line__leaf--5 { top: 0; transform-origin: left; transform: rotate(70deg) rotateY(30deg) scale(0.6); }
  .flower__line__leaf--6 { top: -2%; left: -450%; transform-origin: right; transform: rotate(-70deg) rotateY(30deg) scale(0.6); }

  .flower__light {
    position: absolute; bottom: 0vmin; width: 1vmin; height: 1vmin;
    background-color: #ffe066; border-radius: 50%; filter: blur(0.2vmin);
    animation: light-ans 4s linear infinite backwards;
  }
  .flower__light:nth-child(odd) { background-color: #ffaa00; }
  .flower__light--1 { left: -2vmin; animation-delay: 1s; }
  .flower__light--2 { left: 3vmin; animation-delay: 0.5s; }
  .flower__light--3 { left: -6vmin; animation-delay: 0.3s; }
  .flower__light--4 { left: 6vmin; animation-delay: 0.9s; }
  .flower__light--5 { left: -1vmin; animation-delay: 1.5s; }
  .flower__light--6 { left: -4vmin; animation-delay: 3s; }
  .flower__light--7 { left: 3vmin; animation-delay: 2s; }
  .flower__light--8 { left: -6vmin; animation-delay: 3.5s; }

  .flower__grass { --c: #4a7a10; --line-w: 1.5vmin; position: absolute; bottom: 12vmin; left: -7vmin; display: flex; flex-direction: column; align-items: flex-end; z-index: 20; transform-origin: bottom center; transform: rotate(-48deg) rotateY(40deg); }
  .flower__grass--1 { animation: moving-grass 2s linear infinite; }
  .flower__grass--2 { left: 2vmin; bottom: 10vmin; transform: scale(0.5) rotate(75deg) rotateX(10deg) rotateY(-200deg); opacity: 0.8; z-index: 0; animation: moving-grass--2 1.5s linear infinite; }
  .flower__grass--top { width: 7vmin; height: 10vmin; border-top-right-radius: 100%; border-right: var(--line-w) solid var(--c); transform-origin: bottom center; transform: rotate(-2deg); }
  .flower__grass--bottom { margin-top: -2px; width: var(--line-w); height: 25vmin; background-image: linear-gradient(to top, transparent, var(--c)); }
  .flower__grass__leaf { --size: 10vmin; position: absolute; width: calc(var(--size) * 2.1); height: var(--size); border-top-left-radius: var(--size); border-top-right-radius: var(--size); background-image: linear-gradient(to top, transparent, transparent 30%, var(--c)); z-index: 100; }
  .flower__grass__leaf--1 { top:-6%; left:30%; --size:6vmin; transform:rotate(-20deg); animation:growing-grass-ans--1 2s 2.6s backwards; }
  .flower__grass__leaf--2 { top:-5%; left:-110%; --size:6vmin; transform:rotate(10deg); animation:growing-grass-ans--2 2s 2.4s linear backwards; }
  .flower__grass__leaf--3 { top:5%; left:60%; --size:8vmin; transform:rotate(-18deg) rotateX(-20deg); animation:growing-grass-ans--3 2s 2.2s linear backwards; }
  .flower__grass__leaf--4 { top:6%; left:-135%; --size:8vmin; transform:rotate(2deg); animation:growing-grass-ans--4 2s 2s linear backwards; }
  .flower__grass__leaf--5 { top:20%; left:60%; --size:10vmin; transform:rotate(-24deg) rotateX(-20deg); animation:growing-grass-ans--5 2s 1.8s linear backwards; }
  .flower__grass__leaf--6 { top:22%; left:-180%; --size:10vmin; transform:rotate(10deg); animation:growing-grass-ans--6 2s 1.6s linear backwards; }
  .flower__grass__leaf--7 { top:39%; left:70%; --size:10vmin; transform:rotate(-10deg); animation:growing-grass-ans--7 2s 1.4s linear backwards; }
  .flower__grass__leaf--8 { top:40%; left:-215%; --size:11vmin; transform:rotate(10deg); animation:growing-grass-ans--8 2s 1.2s linear backwards; }
  .flower__grass__overlay { position:absolute; top:-10%; right:0%; width:100%; height:100%; background-color:rgba(0,0,0,0.55); filter:blur(1.5vmin); z-index:100; }

  .flower__g-long { --w:2vmin; --h:6vmin; --c:#4a7a10; position:absolute; bottom:10vmin; left:-3vmin; transform-origin:bottom center; transform:rotate(-30deg) rotateY(-20deg); display:flex; flex-direction:column; align-items:flex-end; animation:flower-g-long-ans 3s linear infinite; }
  .flower__g-long__top { top:calc(var(--h)*-1); width:calc(var(--w)+1vmin); height:var(--h); border-top-right-radius:100%; border-right:0.7vmin solid var(--c); transform:translate(-0.7vmin,1vmin); }
  .flower__g-long__bottom { width:var(--w); height:50vmin; transform-origin:bottom center; background-image:linear-gradient(to top,transparent 30%,var(--c)); box-shadow:inset 0 0 2px rgba(0,0,0,0.5); clip-path:polygon(35% 0,65% 1%,100% 100%,0% 100%); }

  .flower__g-right { position:absolute; bottom:6vmin; left:-2vmin; transform-origin:bottom left; transform:rotate(20deg); }
  .flower__g-right .leaf { width:30vmin; height:50vmin; border-top-left-radius:100%; border-left:2vmin solid #2d5c08; background-image:linear-gradient(to bottom,transparent,var(--dark-color) 60%); -webkit-mask-image:linear-gradient(to top,transparent 30%,#2d5c08 60%); }
  .flower__g-right--1 { animation:flower-g-right-ans 2.5s linear infinite; }
  .flower__g-right--2 { left:5vmin; transform:rotateY(-180deg); animation:flower-g-right-ans--2 3s linear infinite; }
  .flower__g-right--2 .leaf { height:75vmin; filter:blur(0.3vmin); opacity:0.8; }

  .flower__g-front { position:absolute; bottom:6vmin; left:2.5vmin; z-index:100; transform-origin:bottom center; transform:rotate(-28deg) rotateY(30deg) scale(1.04); animation:flower__g-front-ans 2s linear infinite; }
  .flower__g-front__line { width:0.3vmin; height:20vmin; background-image:linear-gradient(to top,transparent,#2d5c08,transparent 100%); position:relative; }
  .flower__g-front__leaf-wrapper { position:absolute; top:0; left:0; transform-origin:bottom left; transform:rotate(10deg); }
  .flower__g-front__leaf-wrapper:nth-child(even) { left:0vmin; transform:rotateY(-180deg) rotate(5deg); animation:flower__g-front__leaf-left-ans 1s ease-in backwards; }
  .flower__g-front__leaf-wrapper:nth-child(odd) { animation:flower__g-front__leaf-ans 1s ease-in backwards; }
  .flower__g-front__leaf-wrapper--1 { top:-8vmin; transform:scale(0.7); animation:flower__g-front__leaf-ans 1s 5.5s ease-in backwards !important; }
  .flower__g-front__leaf-wrapper--2 { top:-8vmin; transform:rotateY(-180deg) scale(0.7) !important; animation:flower__g-front__leaf-left-ans-2 1s 4.6s ease-in backwards !important; }
  .flower__g-front__leaf-wrapper--3 { top:-3vmin; animation:flower__g-front__leaf-ans 1s 4.6s ease-in backwards; }
  .flower__g-front__leaf-wrapper--4 { top:-3vmin; transform:rotateY(-180deg) scale(0.9) !important; animation:flower__g-front__leaf-left-ans-2 1s 4.6s ease-in backwards !important; }
  .flower__g-front__leaf-wrapper--5,.flower__g-front__leaf-wrapper--6 { top:2vmin; }
  .flower__g-front__leaf-wrapper--7,.flower__g-front__leaf-wrapper--8 { top:6.5vmin; }
  .flower__g-front__leaf-wrapper--2 { animation-delay:5.2s !important; }
  .flower__g-front__leaf-wrapper--3 { animation-delay:4.9s !important; }
  .flower__g-front__leaf-wrapper--5 { animation-delay:4.3s !important; }
  .flower__g-front__leaf-wrapper--6 { animation-delay:4.1s !important; }
  .flower__g-front__leaf-wrapper--7 { animation-delay:3.8s !important; }
  .flower__g-front__leaf-wrapper--8 { animation-delay:3.5s !important; }
  .flower__g-front__leaf { width:10vmin; height:10vmin; border-radius:100% 0% 0% 100%/100% 100% 0% 0%; box-shadow:inset 0 2px 1vmin rgba(160,220,40,0.2); background-image:linear-gradient(to bottom left,transparent,var(--dark-color)),linear-gradient(to bottom right,#3d6b0d 50%,transparent 50%); -webkit-mask-image:linear-gradient(to bottom right,#3d6b0d 50%,transparent 50%); mask-image:linear-gradient(to bottom right,#3d6b0d 50%,transparent 50%); }

  .flower__g-fr { position:absolute; bottom:-4vmin; left:0vmin; transform-origin:bottom left; z-index:10; animation:flower__g-fr-ans 2s linear infinite; }
  .flower__g-fr .leaf { width:30vmin; height:50vmin; border-top-left-radius:100%; border-left:2vmin solid #2d5c08; -webkit-mask-image:linear-gradient(to top,transparent 25%,#2d5c08 50%); position:relative; z-index:1; }
  .flower__g-fr__leaf { position:absolute; top:0; left:0; width:10vmin; height:10vmin; border-radius:100% 0% 0% 100%/100% 100% 0% 0%; box-shadow:inset 0 2px 1vmin rgba(160,220,40,0.2); background-image:linear-gradient(to bottom left,transparent,var(--dark-color) 98%),linear-gradient(to bottom right,#5a9020 45%,transparent 50%); -webkit-mask-image:linear-gradient(135deg,#3d6b0d 40%,transparent 50%); }
  .flower__g-fr__leaf--1 { left:20vmin; transform:rotate(45deg); animation:flower__g-fr-leaft-ans-1 0.5s 5.2s linear backwards; }
  .flower__g-fr__leaf--2 { left:12vmin; top:-7vmin; transform:rotate(25deg) rotateY(-180deg); animation:flower__g-fr-leaft-ans-6 0.5s 5s linear backwards; }
  .flower__g-fr__leaf--3 { left:15vmin; top:6vmin; transform:rotate(55deg); animation:flower__g-fr-leaft-ans-5 0.5s 4.8s linear backwards; }
  .flower__g-fr__leaf--4 { left:6vmin; top:-2vmin; transform:rotate(25deg) rotateY(-180deg); animation:flower__g-fr-leaft-ans-6 0.5s 4.6s linear backwards; }
  .flower__g-fr__leaf--5 { left:10vmin; top:14vmin; transform:rotate(55deg); animation:flower__g-fr-leaft-ans-5 0.5s 4.4s linear backwards; }
  .flower__g-fr__leaf--6 { left:0vmin; top:6vmin; transform:rotate(25deg) rotateY(-180deg); animation:flower__g-fr-leaft-ans-6 0.5s 4.2s linear backwards; }
  .flower__g-fr__leaf--7 { left:5vmin; top:22vmin; transform:rotate(45deg); animation:flower__g-fr-leaft-ans-7 0.5s 4s linear backwards; }
  .flower__g-fr__leaf--8 { left:-4vmin; top:15vmin; transform:rotate(15deg) rotateY(-180deg); animation:flower__g-fr-leaft-ans-8 0.5s 3.8s linear backwards; }

  .long-g { position:absolute; bottom:25vmin; left:-42vmin; transform-origin:bottom left; }
  .long-g--1 { bottom:0vmin; transform:scale(0.8) rotate(-5deg); }
  .long-g--1 .leaf { -webkit-mask-image:linear-gradient(to top,transparent 40%,#2d5c08 80%) !important; }
  .long-g--1 .leaf--1 { --w:5vmin; --h:60vmin; left:-2vmin; transform:rotate(3deg) rotateY(-180deg); }
  .long-g--2,.long-g--3 { bottom:-3vmin; left:-35vmin; transform-origin:center; transform:scale(0.6) rotateX(60deg); }
  .long-g--2 .leaf,.long-g--3 .leaf { -webkit-mask-image:linear-gradient(to top,transparent 50%,#2d5c08 80%) !important; }
  .long-g--2 .leaf--1,.long-g--3 .leaf--1 { left:-1vmin; transform:rotateY(-180deg); }
  .long-g--3 { left:-17vmin; bottom:0vmin; }
  .long-g--3 .leaf { -webkit-mask-image:linear-gradient(to top,transparent 40%,#2d5c08 80%) !important; }
  .long-g--4 { left:25vmin; bottom:-3vmin; transform-origin:center; transform:scale(0.6) rotateX(60deg); }
  .long-g--4 .leaf { -webkit-mask-image:linear-gradient(to top,transparent 50%,#2d5c08 80%) !important; }
  .long-g--5 { left:42vmin; bottom:0vmin; transform:scale(0.8) rotate(2deg); }
  .long-g--6 { left:0vmin; bottom:-20vmin; z-index:100; filter:blur(0.3vmin); transform:scale(0.8) rotate(2deg); }
  .long-g--7 { left:35vmin; bottom:20vmin; z-index:-1; filter:blur(0.3vmin); transform:scale(0.6) rotate(2deg); opacity:0.7; }
  .long-g .leaf { --w:15vmin; --h:40vmin; --c:#245008; position:absolute; bottom:0; width:var(--w); height:var(--h); border-top-left-radius:100%; border-left:2vmin solid var(--c); -webkit-mask-image:linear-gradient(to top,transparent 20%,var(--dark-color)); transform-origin:bottom center; }
  .long-g .leaf--0 { left:2vmin; animation:leaf-ans-1 4s linear infinite; }
  .long-g .leaf--1 { --w:5vmin; --h:60vmin; animation:leaf-ans-1 4s linear infinite; }
  .long-g .leaf--2 { --w:10vmin; --h:40vmin; left:-0.5vmin; bottom:5vmin; transform-origin:bottom left; transform:rotateY(-180deg); animation:leaf-ans-2 3s linear infinite; }
  .long-g .leaf--3 { --w:5vmin; --h:30vmin; left:-1vmin; bottom:3.2vmin; transform-origin:bottom left; transform:rotate(-10deg) rotateY(-180deg); animation:leaf-ans-3 3s linear infinite; }

  .grow-ans { animation:grow-ans 2s var(--d) backwards; }
  .growing-grass { animation:growing-grass-ans 1s 2s backwards; }
  .not-loaded * { animation-play-state:paused !important; }

  @keyframes light-ans { 0%{opacity:0;transform:translateY(0vmin)} 25%{opacity:1;transform:translateY(-5vmin) translateX(-2vmin)} 50%{opacity:1;transform:translateY(-15vmin) translateX(2vmin);filter:blur(0.2vmin)} 75%{transform:translateY(-20vmin) translateX(-2vmin);filter:blur(0.2vmin)} 100%{transform:translateY(-30vmin);opacity:0;filter:blur(1vmin)} }
  @keyframes moving-flower-1 { 0%,100%{transform:rotate(2deg)} 50%{transform:rotate(-2deg)} }
  @keyframes moving-flower-2 { 0%,100%{transform:rotate(18deg)} 50%{transform:rotate(14deg)} }
  @keyframes moving-flower-3 { 0%,100%{transform:rotate(-18deg)} 50%{transform:rotate(-20deg) rotateY(-10deg)} }
  @keyframes blooming-leaf-right { 0%{transform-origin:left;transform:rotate(70deg) rotateY(30deg) scale(0)} }
  @keyframes blooming-leaf-left  { 0%{transform-origin:right;transform:rotate(-70deg) rotateY(30deg) scale(0)} }
  @keyframes grow-flower-tree { 0%{height:0;border-radius:1vmin} }
  @keyframes blooming-flower  { 0%{transform:scale(0)} }
  @keyframes moving-grass     { 0%,100%{transform:rotate(-48deg) rotateY(40deg)} 50%{transform:rotate(-50deg) rotateY(40deg)} }
  @keyframes moving-grass--2  { 0%,100%{transform:scale(0.5) rotate(75deg) rotateX(10deg) rotateY(-200deg)} 50%{transform:scale(0.5) rotate(79deg) rotateX(10deg) rotateY(-200deg)} }
  @keyframes grow-ans          { 0%{transform:scale(0);opacity:0} }
  @keyframes growing-grass-ans { 0%{transform:scale(0)} }
  @keyframes growing-grass-ans--1 { 0%{transform-origin:bottom left;transform:rotate(-20deg) scale(0)} }
  @keyframes growing-grass-ans--2 { 0%{transform-origin:bottom right;transform:rotate(10deg) scale(0)} }
  @keyframes growing-grass-ans--3 { 0%{transform-origin:bottom left;transform:rotate(-18deg) rotateX(-20deg) scale(0)} }
  @keyframes growing-grass-ans--4 { 0%{transform-origin:bottom right;transform:rotate(2deg) scale(0)} }
  @keyframes growing-grass-ans--5 { 0%{transform-origin:bottom left;transform:rotate(-24deg) rotateX(-20deg) scale(0)} }
  @keyframes growing-grass-ans--6 { 0%{transform-origin:bottom right;transform:rotate(10deg) scale(0)} }
  @keyframes growing-grass-ans--7 { 0%{transform-origin:bottom left;transform:rotate(-10deg) scale(0)} }
  @keyframes growing-grass-ans--8 { 0%{transform-origin:bottom right;transform:rotate(10deg) scale(0)} }
  @keyframes flower-g-long-ans    { 0%,100%{transform:rotate(-30deg) rotateY(-20deg)} 50%{transform:rotate(-32deg) rotateY(-20deg)} }
  @keyframes flower-g-right-ans   { 0%,100%{transform:rotate(20deg)} 50%{transform:rotate(24deg) rotateX(-20deg)} }
  @keyframes flower-g-right-ans--2 { 0%,100%{transform:rotateY(-180deg) rotate(0deg) rotateX(-20deg)} 50%{transform:rotateY(-180deg) rotate(6deg) rotateX(-20deg)} }
  @keyframes flower__g-front-ans  { 0%,100%{transform:rotate(-28deg) rotateY(30deg) scale(1.04)} 50%{transform:rotate(-35deg) rotateY(40deg) scale(1.04)} }
  @keyframes flower__g-front__leaf-ans       { 0%{transform:rotate(10deg) scale(0)} }
  @keyframes flower__g-front__leaf-left-ans  { 0%{transform:rotateY(-180deg) rotate(5deg) scale(0)} }
  @keyframes flower__g-front__leaf-left-ans-2{ 0%{transform:rotateY(-180deg) scale(0)} }
  @keyframes flower__g-fr-ans     { 0%,100%{transform:rotate(2deg)} 50%{transform:rotate(4deg)} }
  @keyframes flower__g-fr-leaft-ans-1 { 0%{transform-origin:left;transform:rotate(45deg) scale(0)} }
  @keyframes flower__g-fr-leaft-ans-5 { 0%{transform-origin:left;transform:rotate(55deg) scale(0)} }
  @keyframes flower__g-fr-leaft-ans-6 { 0%{transform-origin:right;transform:rotate(25deg) rotateY(-180deg) scale(0)} }
  @keyframes flower__g-fr-leaft-ans-7 { 0%{transform-origin:left;transform:rotate(45deg) scale(0)} }
  @keyframes flower__g-fr-leaft-ans-8 { 0%{transform-origin:right;transform:rotate(15deg) rotateY(-180deg) scale(0)} }
  @keyframes leaf-ans-1 { 0%,100%{transform:rotate(-5deg) scale(1)} 50%{transform:rotate(5deg) scale(1.1)} }
  @keyframes leaf-ans-2 { 0%,100%{transform:rotateY(-180deg) rotate(5deg)} 50%{transform:rotateY(-180deg) rotate(0deg) scale(1.1)} }
  @keyframes leaf-ans-3 { 0%,100%{transform:rotate(-10deg) rotateY(-180deg)} 50%{transform:rotate(-20deg) rotateY(-180deg)} }
`;

const MODAL_STEPS = [
  {
    icon: "🌸",
    title: "Bloom the flowers?",
    body: "This will awaken golden flowers from their slumber. Ready?",
    yes: "Yes, bloom!",
    no: "Not yet",
  },
  {
    icon: "🌼",
    title: "Are you really sure?",
    body: "These flowers haven't bloomed in ages. Once they start, there's no going back.",
    yes: "I'm sure!",
    no: "Hmm, maybe not",
  },
  {
    icon: "✨",
    title: "Like... absolutely sure?",
    body: "The flowers are warming up. They're a little nervous. You won't disappoint them, right?",
    yes: "Absolutely!",
    no: "Let me think...",
  },
  {
    icon: "🌻",
    title: "Pinky promise?",
    body: "Golden petals are ready to unfurl. This is your last chance to back out. No pressure.",
    yes: "Pinky promise 🤙",
    no: "One more second...",
  },
  {
    icon: "🎇",
    title: "This is it. The moment.",
    body: "Press the button. The flowers are begging you. The garden is watching.",
    yes: "BLOOM! 🌟",
    no: "Fine, no.",
  },
];

function Modal({ step, onYes, onNo }) {
  const d = MODAL_STEPS[step];
  return (
    <div className="modal-backdrop" onClick={onNo}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">{d.icon}</div>
        <div className="modal-title">{d.title}</div>
        <div className="modal-body">{d.body}</div>
        <div className="modal-progress">
          {MODAL_STEPS.map((_, i) => (
            <div
              key={i}
              className={`modal-progress-dot ${i < step ? "done" : i === step ? "active" : ""}`}
            />
          ))}
        </div>
        <div className="modal-buttons">
          <button className="btn-no" onClick={onNo}>
            {d.no}
          </button>
          <button className="btn-yes" onClick={onYes}>
            {d.yes}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BloomingFlower() {
  const [modalStep, setModalStep] = useState(null);
  const [bloomed, setBloomed] = useState(false);

  const lights = [1, 2, 3, 4, 5, 6, 7, 8];
  const longGDelays = [
    { d0: "3s", d1: "2.2s", d2: "3.4s", d3: "3.6s" },
    { d0: "3.6s", d1: "3.8s", d2: "4s", d3: "4.2s" },
    { d0: "4s", d1: "4.2s", d2: "4.4s", d3: "4.6s" },
    { d0: "4s", d1: "4.2s", d2: "3s", d3: "3.6s" },
    { d0: "4s", d1: "4.2s", d2: "3s", d3: "3.6s" },
    { d0: "4s", d1: "4.2s", d2: "3s", d3: "3.6s" },
    { d0: "4.2s", d1: "4.4s", d2: "4.6s", d3: "4.8s" },
    { d0: "3s", d1: "3.2s", d2: "3.5s", d3: "3.6s" },
  ];

  const handleBtn = () =>
    bloomed ? window.location.reload() : setModalStep(0);
  const handleYes = () => {
    const n = modalStep + 1;
    n >= MODAL_STEPS.length
      ? (setModalStep(null), setBloomed(true))
      : setModalStep(n);
  };
  const handleNo = () => setModalStep(null);

  return (
    <div
      className={`relative flex items-end justify-center min-h-screen overflow-hidden ${!bloomed ? "not-loaded" : ""}`}
      style={{ backgroundColor: "#0a0800", perspective: "1000px" }}
    >
      <style>{flowerStyles}</style>

      {modalStep !== null &&
        createPortal(
          <Modal step={modalStep} onYes={handleYes} onNo={handleNo} />,
          document.body,
        )}

      <button
        onClick={handleBtn}
        className={`bloom-btn ${bloomed ? "bloomed" : ""}`}
      >
        <span className="btn-dot" />
        {bloomed ? "↺ Restart" : "Click Me!"}
      </button>

      <div className="night" />

      <div className="flowers">
        {/* Flower 1 */}
        <div className="flower flower--1">
          <div className="flower__leafs flower__leafs--1">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className={`flower__leaf flower__leaf--${n}`} />
            ))}
            <div className="flower__white-circle" />
            {lights.map((n) => (
              <div key={n} className={`flower__light flower__light--${n}`} />
            ))}
          </div>
          <div className="flower__line">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className={`flower__line__leaf flower__line__leaf--${n}`}
              />
            ))}
          </div>
        </div>
        {/* Flower 2 */}
        <div className="flower flower--2">
          <div className="flower__leafs flower__leafs--2">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className={`flower__leaf flower__leaf--${n}`} />
            ))}
            <div className="flower__white-circle" />
            {lights.map((n) => (
              <div key={n} className={`flower__light flower__light--${n}`} />
            ))}
          </div>
          <div className="flower__line">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className={`flower__line__leaf flower__line__leaf--${n}`}
              />
            ))}
          </div>
        </div>
        {/* Flower 3 */}
        <div className="flower flower--3">
          <div className="flower__leafs flower__leafs--3">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className={`flower__leaf flower__leaf--${n}`} />
            ))}
            <div className="flower__white-circle" />
            {lights.map((n) => (
              <div key={n} className={`flower__light flower__light--${n}`} />
            ))}
          </div>
          <div className="flower__line">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className={`flower__line__leaf flower__line__leaf--${n}`}
              />
            ))}
          </div>
        </div>

        <div className="grow-ans" style={{ "--d": "1.2s" }}>
          <div className="flower__g-long">
            <div className="flower__g-long__top" />
            <div className="flower__g-long__bottom" />
          </div>
        </div>

        {[1, 2].map((g) => (
          <div key={g} className="growing-grass">
            <div className={`flower__grass flower__grass--${g}`}>
              <div className="flower__grass--top" />
              <div className="flower__grass--bottom" />
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div
                  key={n}
                  className={`flower__grass__leaf flower__grass__leaf--${n}`}
                />
              ))}
              <div className="flower__grass__overlay" />
            </div>
          </div>
        ))}

        <div className="grow-ans" style={{ "--d": "2.4s" }}>
          <div className="flower__g-right flower__g-right--1">
            <div className="leaf" />
          </div>
        </div>
        <div className="grow-ans" style={{ "--d": "2.8s" }}>
          <div className="flower__g-right flower__g-right--2">
            <div className="leaf" />
          </div>
        </div>

        <div className="grow-ans" style={{ "--d": "2.8s" }}>
          <div className="flower__g-front">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className={`flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--${n}`}
              >
                <div className="flower__g-front__leaf" />
              </div>
            ))}
            <div className="flower__g-front__line" />
          </div>
        </div>

        <div className="grow-ans" style={{ "--d": "3.2s" }}>
          <div className="flower__g-fr">
            <div className="leaf" />
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className={`flower__g-fr__leaf flower__g-fr__leaf--${n}`}
              />
            ))}
          </div>
        </div>

        {longGDelays.map((d, i) => (
          <div key={i} className={`long-g long-g--${i}`}>
            <div className="grow-ans" style={{ "--d": d.d0 }}>
              <div className="leaf leaf--0" />
            </div>
            <div className="grow-ans" style={{ "--d": d.d1 }}>
              <div className="leaf leaf--1" />
            </div>
            <div className="grow-ans" style={{ "--d": d.d2 }}>
              <div className="leaf leaf--2" />
            </div>
            <div className="grow-ans" style={{ "--d": d.d3 }}>
              <div className="leaf leaf--3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
