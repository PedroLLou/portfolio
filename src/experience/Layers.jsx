import React, {useEffect, useRef} from 'react';
import * as THREE from 'three';

// A small on-demand scene: three layers, representing interface, systems and AI.
// No content relies on WebGL; the host retains a CSS sculpture when unavailable.
export default function Layers({active}) {
  const host = useRef(null), controls = useRef(null);
  useEffect(() => {
    const el = host.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'}); }
    catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000,0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32,1,.1,50);
    camera.position.set(5,5,7.8);camera.lookAt(0,0,0);
    scene.add(new THREE.HemisphereLight(0xe8eedc,0x223629,2.4));
    const key = new THREE.DirectionalLight(0xe9ead7,4.3);key.position.set(-3,6,4);scene.add(key);
    const rim = new THREE.DirectionalLight(0x9cacb7,2);rim.position.set(4,1,-4);scene.add(rim);
    const group = new THREE.Group();group.rotation.y=-.22;scene.add(group);
    const shape = new THREE.Shape(), w=1.35,h=1.1,r=.18;
    shape.moveTo(-w+r,-h);shape.lineTo(w-r,-h);shape.quadraticCurveTo(w,-h,w,-h+r);
    shape.lineTo(w,h-r);shape.quadraticCurveTo(w,h,w-r,h);shape.lineTo(-w+r,h);
    shape.quadraticCurveTo(-w,h,-w,h-r);shape.lineTo(-w,-h+r);shape.quadraticCurveTo(-w,-h,-w+r,-h);
    const geometry = new THREE.ExtrudeGeometry(shape,{depth:.14,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.04,bevelThickness:.04,curveSegments:14});
    geometry.center();geometry.rotateX(-Math.PI/2);
    const shades = [0xc8cfb9,0x5e786c,0x91a7ae];
    const plates = shades.map((color,i) => {
      const material = new THREE.MeshStandardMaterial({color,roughness:.6,metalness:.26});
      const mesh = new THREE.Mesh(geometry,material);mesh.position.y=(1-i)*.58;group.add(mesh);
      const edgeGeo = new THREE.EdgesGeometry(geometry,30);
      const edgeMat = new THREE.LineBasicMaterial({color:0xe6efda,transparent:true,opacity:.22});
      mesh.add(new THREE.LineSegments(edgeGeo,edgeMat));
      // Small inset elements read as the components of a system, not floating logos.
      const chipGeo = new THREE.BoxGeometry(.32,.022,.18);
      const chipMat = new THREE.MeshStandardMaterial({color:0x233528,roughness:.5,metalness:.3});
      for(let c=0;c<3;c++){const chip=new THREE.Mesh(chipGeo,chipMat);chip.position.set(-.65+c*.64,.115,-.45);mesh.add(chip);}
      return mesh;
    });
    let target=active, frame=0, visible=false, disposed=false, tickingUntil=0, pointer={x:0,y:0};
    const draw = now => {
      frame=0;
      if(disposed || !visible || document.hidden) return;
      group.rotation.y += (-.22+pointer.x*.12-group.rotation.y)*.12;
      group.rotation.x += (pointer.y*.055-group.rotation.x)*.12;
      plates.forEach((plate,i)=>{
        const selected=i===target;
        plate.position.y += ((1-i)*.64+(selected?.14:0)-plate.position.y)*.11;
        plate.position.x += ((selected?.22:-.05)-plate.position.x)*.11;
        plate.rotation.y += ((selected?-.1:.025)-plate.rotation.y)*.11;
        plate.children[0].material.opacity += ((selected?.65:.15)-plate.children[0].material.opacity)*.12;
      });
      renderer.render(scene,camera);el.classList.add('is-ready');
      if(now<tickingUntil)frame=requestAnimationFrame(draw);
    };
    const request = () => {tickingUntil=performance.now()+1100;if(visible&&!document.hidden&&!frame)frame=requestAnimationFrame(draw);};
    const resize=()=>{const {width,height}=el.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();request();};
    const ro=new ResizeObserver(resize);ro.observe(el);
    const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)request();else{cancelAnimationFrame(frame);frame=0;}});io.observe(el);
    const move=event=>{if(event.pointerType!=='mouse')return;const b=el.getBoundingClientRect();pointer={x:(event.clientX-b.left)/b.width-.5,y:(event.clientY-b.top)/b.height-.5};request();};
    const leave=()=>{pointer={x:0,y:0};request();};
    const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else request();};
    const lost=event=>{event.preventDefault();cancelAnimationFrame(frame);frame=0;el.classList.remove('is-ready');visible=false;};
    const restored=()=>{visible=true;resize();};
    el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);
    document.addEventListener('visibilitychange',visibility);
    renderer.domElement.addEventListener('webglcontextlost',lost);renderer.domElement.addEventListener('webglcontextrestored',restored);
    controls.current={select(value){target=value;request();}};resize();
    return()=>{disposed=true;controls.current=null;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',visibility);renderer.domElement.removeEventListener('webglcontextlost',lost);renderer.domElement.removeEventListener('webglcontextrestored',restored);const geometries=new Set(),materials=new Set();scene.traverse(obj=>{if(obj.geometry)geometries.add(obj.geometry);if(obj.material)materials.add(obj.material);});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove();};
  },[]);
  useEffect(()=>controls.current?.select(active),[active]);
  return <div className="p-layer-canvas" ref={host} aria-hidden="true"/>;
}
