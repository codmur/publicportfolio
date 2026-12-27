import{B as e,G as t,P as n,g as r,j as i,n as a,s as o,u as s,z as c}from"./three.module-BGEN7-TR.js";var l=150,u=64,d=34,f=17,p=`
  uniform float uTime;
  uniform float uPixel;
  uniform vec2 uPointer;
  varying float vHeight;
  varying float vFade;

  void main() {
    vec3 p = position;
    float h = sin(p.x * 0.42 + uTime * 0.5) * 0.42
      + sin(p.z * 0.65 - uTime * 0.4 + p.x * 0.18) * 0.38
      + sin((p.x + p.z) * 0.95 + uTime * 0.7) * 0.14;
    // El ratón levanta una loma suave a su paso.
    float d = distance(p.xz, uPointer);
    h += 0.75 * exp(-d * d * 0.22);
    p.y += h;
    vHeight = clamp(h * 0.55 + 0.5, 0.0, 1.0);

    vec4 view = modelViewMatrix * vec4(p, 1.0);
    float far = -view.z;
    // Se pierde hacia el horizonte y también justo delante de la cámara.
    vFade = smoothstep(19.0, 8.0, far) * smoothstep(2.0, 4.5, far);
    gl_Position = projectionMatrix * view;
    gl_PointSize = uPixel * (0.7 + vHeight * 0.9) * 15.0 / far;
  }
`,m=`
  uniform vec3 uLow;
  uniform vec3 uHigh;
  uniform float uOpacity;
  varying float vHeight;
  varying float vFade;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    float dot = smoothstep(0.5, 0.3, r);
    gl_FragColor = vec4(mix(uLow, uHigh, vHeight), dot * vFade * uOpacity * (0.3 + 0.7 * vHeight));
    #include <colorspace_fragment>
  }
`;function h(h,g,_){let v=new a({canvas:h,alpha:!0,powerPreference:`low-power`}),y=Math.min(window.devicePixelRatio,1.5);v.setPixelRatio(y);let b=new c,x=new i(45,1,.5,40);x.position.set(0,3.1,8.5),x.lookAt(0,.6,-2);let S=[];for(let e=0;e<u;e++)for(let t=0;t<l;t++)S.push((t/(l-1)-.5)*d,0,(e/(u-1)-.72)*f);let C=new o().setAttribute(`position`,new r(S,3)),w={uTime:{value:0},uPixel:{value:y*2.4},uPointer:{value:new t(0,60)},uLow:{value:new s},uHigh:{value:new s},uOpacity:{value:1}},T=new e({vertexShader:p,fragmentShader:m,uniforms:w,transparent:!0,depthWrite:!1}),E=new n(C,T);E.frustumCulled=!1,b.add(E);let D=!1,O=_,k=!0,A=0,j=new t(0,60),M=()=>{D||v.render(b,x)},N=e=>{let t=Math.min((e-A)/1e3,.05);A=e,w.uTime.value+=t,w.uPointer.value.lerp(j,1-Math.exp(-t*3)),M()},P=()=>{v.setAnimationLoop(!g&&!O&&k&&!D?N:null)},F=()=>{let e=document.documentElement.classList.contains(`dark`);w.uLow.value.set(e?`#0f7a86`:`#6fb3bd`),w.uHigh.value.set(e?`#7ff0e0`:`#0b7a8a`),w.uOpacity.value=e?.9:.75,M()},I=()=>{let{clientWidth:e,clientHeight:t}=h;!e||!t||(v.setSize(e,t,!1),x.aspect=e/t,x.updateProjectionMatrix(),M())},L=e=>{if(e.pointerType!==`mouse`)return;let t=h.getBoundingClientRect(),n=(e.clientX-t.left)/t.width-.5,r=(e.clientY-t.top)/t.height;j.set(n*14,(r-.5)*9)},R=new ResizeObserver(I);R.observe(h);let z=new IntersectionObserver(([e])=>{k=e.isIntersecting,P()});z.observe(h);let B=new MutationObserver(F);return B.observe(document.documentElement,{attributeFilter:[`class`]}),window.addEventListener(`pointermove`,L,{passive:!0}),I(),F(),P(),{setPaused(e){O=e,P()},dispose(){D=!0,P(),R.disconnect(),z.disconnect(),B.disconnect(),window.removeEventListener(`pointermove`,L),C.dispose(),T.dispose(),v.dispose()}}}export{h as createWaves};