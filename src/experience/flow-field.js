import * as THREE from 'three';

export function createFlowField(host) {
  let renderer;
  try { renderer=new THREE.WebGLRenderer({alpha:true,antialias:false,powerPreference:'low-power'}); }
  catch { return ()=>{}; }
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
  renderer.setClearColor(0,0);
  host.appendChild(renderer.domElement);
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(40,1,.1,100);
  camera.position.set(0,0,12);
  const geometry=new THREE.BufferGeometry();
  const columns=130, rows=46, positions=new Float32Array(columns*rows*3);
  for(let j=0;j<rows;j++) for(let i=0;i<columns;i++) {
    const k=(j*columns+i)*3;
    positions[k]=(i/(columns-1)-.5)*23;
    positions[k+1]=(j/(rows-1)-.5)*7;
    positions[k+2]=0;
  }
  geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:{value:0},travel:{value:0}},vertexShader:`
    uniform float time; uniform float travel; varying float brightness;
    void main(){
      vec3 p=position;
      float wave=sin(p.x*.52+time*.42+travel*3.)*cos(p.y*.48+p.x*.18+time*.15);
      p.z=wave*1.8;
      p.y+=sin(p.x*.35+time*.24+travel*2.)*.9;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(22./-mv.z,1.,3.);
      brightness=.3+.7*(wave*.5+.5);
    }`,fragmentShader:`
    varying float brightness;
    void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vec3(.72,.81,.64),brightness*(1.-smoothstep(.1,.5,d))*.7);}
  `});
  const field=new THREE.Points(geometry,material);
  field.rotation.x=-.4;field.rotation.z=-.2;scene.add(field);
  let visible=false, frame=0, last=0, elapsed=0;
  const resize=()=>{const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/Math.max(h,1);camera.updateProjectionMatrix();};
  const sizes=new ResizeObserver(resize);sizes.observe(host);resize();
  const render=now=>{
    frame=0;
    if(!visible||document.hidden)return;
    elapsed+=Math.min((now-last)/1000,.04);last=now;
    const bounds=host.getBoundingClientRect();
    const travel=1-bounds.top/window.innerHeight;
    material.uniforms.time.value=elapsed;material.uniforms.travel.value=travel;
    field.rotation.z=-.2+travel*.1;
    renderer.render(scene,camera);frame=requestAnimationFrame(render);
  };
  const sync=()=>{cancelAnimationFrame(frame);frame=0;if(visible&&!document.hidden){last=performance.now();frame=requestAnimationFrame(render);}};
  const visibility=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();});visibility.observe(host);
  document.addEventListener('visibilitychange',sync);
  const lost=e=>{e.preventDefault();visible=false;sync();};renderer.domElement.addEventListener('webglcontextlost',lost);
  return ()=>{cancelAnimationFrame(frame);visibility.disconnect();sizes.disconnect();document.removeEventListener('visibilitychange',sync);renderer.domElement.removeEventListener('webglcontextlost',lost);geometry.dispose();material.dispose();renderer.dispose();renderer.domElement.remove();};
}