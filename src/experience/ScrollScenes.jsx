import React, {useEffect, useRef, useState} from 'react';
import {motion, useScroll, useTransform, useReducedMotion} from 'motion/react';

function Word({word, progress, index, count, enabled}) {
  const start = index / count * .65, end = start + .35;
  const y = useTransform(progress, [start,end], [65,0]);
  const rotateX = useTransform(progress, [start,end], [-65,0]);
  const opacity = useTransform(progress, [start,end], [.18,1]);
  const filter = useTransform(progress, [start,end], ['blur(5px)','blur(0px)']);
  return <span className="p-word-mask"><motion.span style={enabled ? {y,rotateX,opacity,filter} : {y:0,rotateX:0,opacity:1,filter:"none"}}>{word}</motion.span></span>;
}
export function ScrollTitle({children}) {
  const ref=useRef(null), reduced=useReducedMotion(), [ready,setReady]=useState(false);
  const {scrollYProgress}=useScroll({target:ref,offset:['start 95%','end 55%']});
  useEffect(()=>setReady(true),[]);
  const words=String(children).split(' ');
  return <span ref={ref} className="p-scroll-title" aria-label={children}><span aria-hidden="true">{words.map((word,index)=><React.Fragment key={index}><Word word={word} index={index} count={words.length} progress={scrollYProgress} enabled={ready&&!reduced}/>{index<words.length-1?' ':''}</React.Fragment>)}</span></span>;
}

export function FlowField() {
  const ref=useRef(null), reduced=useReducedMotion();
  useEffect(()=>{
    if(reduced) return;
    const host=ref.current;
    let dispose, cancelled=false, loading=false;
    const observer=new IntersectionObserver(async entries=>{
      if(!entries.some(e=>e.isIntersecting)||loading) return;
      loading=true;
      try {
        const {createFlowField}=await import('./flow-field.js');
        if(!cancelled) dispose=createFlowField(host);
      } catch { /* The section remains fully usable without WebGL. */ }
    },{rootMargin:'250px'});
    observer.observe(host);
    return ()=>{cancelled=true;observer.disconnect();dispose?.();};
  },[reduced]);
  return <div className="p-flow-field" ref={ref} aria-hidden="true"/>;
}