/* The image effect is a 2D surface scan, not a reconstructed 3D model.
   All text and links remain in the DOM. No external requests or animation dependencies. */
(() => {
  'use strict';
  const root = document.documentElement;
  const hero = document.querySelector('.hero--experimental');
  if (!hero) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 901px) and (min-height: 650px)');
  const english = root.lang === 'en';
  const pauseButton = document.querySelector('.motion-toggle');
  const surfaceButton = document.querySelector('.surface-toggle');
  let userPaused = false;
  try { userPaused = sessionStorage.getItem('portfolio-motion-paused') === 'true'; } catch {}
  let paused = reduced.matches || userPaused;
  let galleryEnabled = false;
  let glRender = null;
  let requestSurface = () => {};
  let stopSurface = () => {};
  let introAnimations = [];
  let scrollFrame = 0;
  const gallery = document.querySelector('.work-gallery');
  const scenes = [...document.querySelectorAll('.project-scene')];
  const tabs = [...document.querySelectorAll('[data-scene]')];
  let activeIndex = -1;

  function setActive(index) {
    if (index === activeIndex) return;
    activeIndex = index;
    scenes.forEach((scene, i) => {
      const inactive = galleryEnabled && i !== index;
      // Don't strand keyboard focus in a panel hidden by scrolling.
      if (inactive && scene.contains(document.activeElement)) tabs[index]?.focus({preventScroll:true});
      scene.inert = inactive;
      if (inactive) scene.setAttribute('aria-hidden', 'true');
      else scene.removeAttribute('aria-hidden');
    });
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
  }

  function updateScroll() {
    scrollFrame = 0;
    if (galleryEnabled) {
      const rect = gallery.getBoundingClientRect();
      const range = Math.max(1, gallery.offsetHeight - innerHeight);
      const progress = Math.max(0, Math.min(2, -rect.top / range * 2));
      const next = Math.round(progress);
      setActive(next);
      scenes.forEach((scene, i) => {
        const d = i - progress;
        const opacity = Math.max(0, 1 - Math.abs(d) * 1.4);
        scene.style.opacity = String(opacity);
        scene.style.transform = 'translate3d(' + d * 18 + '%, ' + d * 25 + '%, ' + -Math.abs(d) * 450 + 'px) rotateY(' + d * -19 + 'deg) rotateZ(' + d * 5 + 'deg)';
        scene.style.zIndex = String(10 - Math.abs(next - i));
        scene.style.pointerEvents = i === next ? 'auto' : 'none';
      });
    }
    requestSurface();
  }

  function scheduleScroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }

  function configure() {
    paused = reduced.matches || userPaused;
    root.classList.toggle('motion-off', paused);
    galleryEnabled = Boolean(gallery) && !paused && desktop.matches;
    activeIndex = -1;
    if (!galleryEnabled) {
      scenes.forEach(scene => {
        scene.removeAttribute('style');
        scene.inert = false;
        scene.removeAttribute('aria-hidden');
      });
    }
    if (pauseButton) {
    pauseButton.disabled = reduced.matches;
    pauseButton.setAttribute('aria-pressed', String(paused));
    pauseButton.textContent = reduced.matches
      ? (english ? 'Reduced motion' : 'Movimento reduzido')
      : paused ? (english ? 'Resume motion' : 'Ativar movimento') : (english ? 'Pause motion' : 'Pausar movimento');
    }
    if (surfaceButton) surfaceButton.disabled = paused;
    if (paused) {
      introAnimations.forEach(a => a.cancel());
      stopSurface();
      glRender?.();
    } else requestSurface();
    updateScroll();
  }

  pauseButton?.addEventListener('click', () => {
    userPaused = !userPaused;
    try { sessionStorage.setItem('portfolio-motion-paused', String(userPaused)); } catch {}
    configure();
  });
  tabs.forEach((tab, i) => tab.addEventListener('click', () => {
    if (galleryEnabled) {
      const top = gallery.getBoundingClientRect().top + scrollY;
      scrollTo({top:top + i / 2 * (gallery.offsetHeight - innerHeight), behavior:paused ? 'instant' : 'smooth'});
    } else scenes[i].scrollIntoView({behavior:paused ? 'instant' : 'smooth',block:'start'});
  }));
  reduced.addEventListener('change', configure);
  desktop.addEventListener('change', configure);
  addEventListener('scroll', scheduleScroll, {passive:true});
  addEventListener('resize', scheduleScroll, {passive:true});
  root.classList.add('motion-ready');
  configure();

  if (!paused && Element.prototype.animate) {
    const art = document.querySelector('.hero-art');
    introAnimations.push(art.animate(
      [{transform:'translateY(110%) rotate(6deg)'},{transform:'translateY(0) rotate(0)'}],
      {duration:1250, easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}
    ));
    document.querySelectorAll('.hero__body > *').forEach((el,i) => {
      introAnimations.push(el.animate(
        [{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:750,delay:240+i*90,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}
      ));
    });
  }

  document.querySelectorAll('.project-scene a').forEach(link => {
    link.addEventListener('click', event => {
      if (paused || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      document.querySelectorAll('.project-scene__visual').forEach(el => el.style.viewTransitionName = 'none');
      link.closest('.project-scene').querySelector('.project-scene__visual').style.viewTransitionName = 'project-media';
    });
  });
  const canvas = document.querySelector('.hero-surface');
  let gl;
  try { gl = canvas.getContext('webgl', {alpha:true,antialias:false,premultipliedAlpha:false,powerPreference:'low-power'}); } catch {}
  if (!gl) return;
  const vertex = 'attribute vec2 a_position; varying vec2 v_uv; void main(){v_uv=a_position*.5+.5;gl_Position=vec4(a_position,0.,1.);}';
  const fragment = `
    precision mediump float;
    varying vec2 v_uv;
    uniform sampler2D u_image;
    uniform vec2 u_resolution;
    uniform vec2 u_pointer;
    uniform float u_active;
    uniform float u_reveal;
    uniform float u_sweep;
    uniform float u_scroll;
    float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
    vec2 imageUV(vec2 uv){
      float aspect=u_resolution.x/u_resolution.y;
      float imageAspect=1600./900.;
      vec2 ratio=vec2(min(aspect/imageAspect,1.),min(imageAspect/aspect,1.));
      return uv*ratio+(1.-ratio)*vec2(.65,.5);
    }
    void main(){
      vec2 uv=imageUV(v_uv);
      vec3 original=texture2D(u_image,uv).rgb;
      float l=lum(original);
      vec2 aspect=vec2(u_resolution.x/u_resolution.y,1.);
      float distanceToPointer=length((v_uv-u_pointer)*aspect);
      float lens=(1.-smoothstep(.12,.27,distanceToPointer))*u_active;
      float sweepBand=(1.-smoothstep(.015,.15,abs(v_uv.x-u_sweep)))*step(0.,u_sweep);
      float reveal=clamp(max(max(lens,u_reveal*.85),sweepBand),0.,1.);
      vec2 cell=floor(v_uv*u_resolution/6.);
      vec2 snapped=(cell+.5)*6./u_resolution;
      float shade=lum(texture2D(u_image,imageUV(snapped)).rgb);
      vec2 dotUV=fract(v_uv*u_resolution/6.)-.5;
      float dotMask=1.-smoothstep(.12,.29,length(dotUV));
      float edge=abs(l-lum(texture2D(u_image,uv+vec2(.002,0.)).rgb))
                +abs(l-lum(texture2D(u_image,uv+vec2(0.,.002)).rgb));
      float contour=pow(.5+.5*sin(l*95.),18.)*smoothstep(.06,.25,l)*.23;
      vec3 structure=vec3(.67,.83,.52)*(dotMask*shade*1.9+edge*3.+contour);
      float ring=(1.-smoothstep(.001,.0028,abs(distanceToPointer-.265)))*u_active;
      vec3 color=mix(original,structure,reveal*.94)+vec3(.55,.75,.38)*ring*.18;
      color*=1.-u_scroll*.4;
      float y=1.-uv.y;
      float bound=.65;
      if(y<.28) bound=mix(.652,.537,smoothstep(0.,.28,y));
      else if(y<.40) bound=mix(.537,.58,smoothstep(.28,.40,y));
      else if(y<.57) bound=mix(.58,.642,smoothstep(.40,.57,y));
      else if(y<.645) bound=.642;
      else if(y<.70) bound=mix(.642,.485,smoothstep(.645,.70,y));
      else bound=mix(.485,.403,smoothstep(.70,.88,y));
      // Fill dark interior regions so the background lettering cannot show through the face.
      float interior=smoothstep(bound-.003,bound+.003,uv.x);
      float silhouette=max(smoothstep(.025,.11,l),interior);
      gl_FragColor=vec4(color,silhouette);
    }`;
  function compile(type,source) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) { gl.deleteShader(shader); throw Error('Surface shader unavailable'); }
    return shader;
  }
  let program;
  try {
    program=gl.createProgram();
    const vs=compile(gl.VERTEX_SHADER,vertex), fs=compile(gl.FRAGMENT_SHADER,fragment);
    gl.attachShader(program,vs); gl.attachShader(program,fs); gl.linkProgram(program);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error('Surface program unavailable');
  } catch { return; }
  gl.useProgram(program);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  const position=gl.getAttribLocation(program,'a_position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
  const uniforms={};
  ['u_image','u_resolution','u_pointer','u_active','u_reveal','u_sweep','u_scroll'].forEach(name=>uniforms[name]=gl.getUniformLocation(program,name));
  let frame=0, ready=false, visible=true, lost=false;
  let pointer={x:.7,y:.55}, target={x:.7,y:.55}, hover=0, active=0, reveal=0, revealTarget=0;
  let introStart=0, lastFrame=0, introDone=false;
  const image=new Image();
  const texture=gl.createTexture();
  function resize() {
    const rect=hero.getBoundingClientRect();
    // Cap drawing buffer size instead of multiplying by the device pixel ratio.
    const scale=Math.min(1,1500/rect.width);
    canvas.width=Math.round(rect.width*scale);
    canvas.height=Math.round(rect.height*scale);
    gl.viewport(0,0,canvas.width,canvas.height);
    requestSurface();
  }
  function draw(now=performance.now()) {
    if(!ready||lost) return;
    const elapsed=now-introStart;
    const sweep=!paused&&!introDone ? -.25+Math.min(elapsed/1800,1)*1.5 : -1;
    if(elapsed>=1800) introDone=true;
    gl.uniform2f(uniforms.u_resolution,canvas.width,canvas.height);
    gl.uniform2f(uniforms.u_pointer,pointer.x,pointer.y);
    gl.uniform1f(uniforms.u_active,paused?0:active);
    gl.uniform1f(uniforms.u_reveal,paused?0:reveal);
    gl.uniform1f(uniforms.u_sweep,paused?-1:sweep);
    gl.uniform1f(uniforms.u_scroll,Math.min(1,Math.max(0,-hero.getBoundingClientRect().top/hero.offsetHeight)));
    gl.drawArrays(gl.TRIANGLES,0,6);
  }
  function tick(now) {
    frame=0;
    if(paused||!visible||document.hidden||lost||!ready) return;
    const dt=Math.min(50,lastFrame?now-lastFrame:16);
    lastFrame=now;
    const ease=1-Math.exp(-dt/80);
    pointer.x+=(target.x-pointer.x)*ease; pointer.y+=(target.y-pointer.y)*ease;
    active+=(hover-active)*ease; reveal+=(revealTarget-reveal)*ease;
    draw(now);
    const moving=Math.abs(pointer.x-target.x)+Math.abs(pointer.y-target.y)+Math.abs(active-hover)+Math.abs(reveal-revealTarget)>.002;
    if(moving||!introDone) frame=requestAnimationFrame(tick);
  }
  requestSurface=()=>{if(!frame&&!paused&&ready&&visible&&!document.hidden&&!lost) frame=requestAnimationFrame(tick);};
  stopSurface=()=>{cancelAnimationFrame(frame);frame=0;introDone=true;hover=active=0;reveal=revealTarget=0;surfaceButton?.setAttribute('aria-pressed','false');};
  glRender=draw;
  image.onload=()=>{
    if(lost) return;
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.uniform1i(uniforms.u_image,0);
    ready=true; introStart=performance.now(); introDone=paused;
    resize();draw();
    canvas.classList.add('is-ready');
    if(surfaceButton){surfaceButton.hidden=false;surfaceButton.disabled=paused;}
    requestSurface();
  };
  image.src=canvas.dataset.image;
  hero.addEventListener('pointermove',event=>{
    if(paused||event.pointerType==='touch') return;
    const r=hero.getBoundingClientRect();
    target.x=(event.clientX-r.left)/r.width;target.y=1-(event.clientY-r.top)/r.height;
    hover=event.target.closest('a,button')?0:1;
    requestSurface();
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{hover=0;requestSurface();});
  surfaceButton?.addEventListener('click',()=>{
    revealTarget=revealTarget?0:1;
    surfaceButton?.setAttribute('aria-pressed',String(Boolean(revealTarget)));
    requestSurface();
  });
  new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(!visible){cancelAnimationFrame(frame);frame=0;} else requestSurface();
  }).observe(hero);
  addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){cancelAnimationFrame(frame);frame=0;}else requestSurface();
  });
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();lost=true;stopSurface();canvas.classList.remove('is-ready');if(surfaceButton) surfaceButton.hidden=true;
  });
  // Reloading is not required: the original image stays visible after context loss.
})();
