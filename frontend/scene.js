import {WebGLRenderer,Scene,OrthographicCamera,Group,Mesh,SphereGeometry,
  ShaderMaterial,RingGeometry,DoubleSide,MeshStandardMaterial,DirectionalLight,AmbientLight} from 'three'

// Layered 3D noise keeps the cloud belts continuous across the sphere seam.
const clouds = `
float hash(vec3 p){
  p=fract(p*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float noise3(vec3 p){
  vec3 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  vec3 e=vec3(0,1,0);
  return mix(mix(mix(hash(i),hash(i+e.yxx),f.x),
                 mix(hash(i+e.xyx),hash(i+e.yyx),f.x),f.y),
             mix(mix(hash(i+e.xxy),hash(i+e.yxy),f.x),
                 mix(hash(i+e.xyy),hash(i+1.),f.x),f.y),f.z);
}
float fbm(vec3 p){
  float v=0.,a=.5;
  for(int i=0;i<5;i++){v+=a*noise3(p);p=p*2.09+4.;a*=.5;}
  return v;
}
`
const vertexShader=`
varying vec3 p,n;
void main(){
  p=position;
  n=normalMatrix*normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`

export function setup(canvas,orbit){
  const renderer=new WebGLRenderer({canvas,alpha:true,antialias:true})
  const scene=new Scene(), system=new Group()
  const swivel=new Group()
  scene.add(swivel)
  swivel.add(system)
  const camera=new OrthographicCamera(-2,2,2,-2,.1,20)
  camera.position.z=6
  const globe=new Mesh(new SphereGeometry(1,96,64),new ShaderMaterial({
    vertexShader,fragmentShader:clouds+`
    varying vec3 p,n;
    void main(){
      vec3 N=normalize(n);
      float storm=fbm(p*3.8);
      float y=p.y+.22*storm+.045*fbm(16.*p);
      float bands=fbm(vec3(3.*p.x,26.*y,3.*p.z));
      float t=.49+.21*sin(14.*y)+.86*(bands-.5)+.05*sin(320.*y);
      vec3 col=mix(vec3(.16,.09,.51),vec3(.64,.45,1.),smoothstep(.12,.63,t));
      col=mix(col,vec3(1.,.78,.92),smoothstep(.6,.91,t));
      float sun=dot(N,normalize(vec3(-.8,.8,.32)));
      col*=.12+1.13*smoothstep(-.42,.94,sun);
      col+=vec3(.04,.018,.10);
      col+=pow(1.-N.z,3.)*vec3(.51,.55,1.);
      col+=pow(1.-N.z,12.)*vec3(.5,.4,.36);
      gl_FragColor=vec4(col,1.);
    }`
  }))
  system.add(globe)
  const rings=new Mesh(new RingGeometry(1.18,2.01,256),new ShaderMaterial({
    transparent:true,side:DoubleSide,vertexShader,fragmentShader:clouds+`
    varying vec3 p;
    void main(){
      float r=length(p);
      float dust=noise3(vec3(r*240.,0.,0.));
      float a=.22+.36*dust+.21*sin(52.*r)+.13*sin(430.*r);
      if(r>1.72 && r<1.78 || r>1.93 && r<1.99)a*=.06;
      if(r<1.32)a*=.25;
      vec3 c=mix(vec3(.48,.39,.98),vec3(1.,.86,.97),dust);
      c*=1.-.72*smoothstep(.25,1.25,p.x)*smoothstep(.1,.8,p.y);
      gl_FragColor=vec4(c,clamp(a,0.,1.));
    }`
  }))
  rings.rotation.x=-Math.PI/2
  system.add(rings)
  const light=new DirectionalLight(0xffeaff,3.6)
  light.position.set(-4,5,2)
  scene.add(light,new AmbientLight(0x9988ff,.28))
  const moons=[]
  const sphere=new SphereGeometry(1,36,24)
  function syncMoons(){
    while(moons.length>orbit.length){
      const m=moons.pop()
      system.remove(m)
      m.material.dispose()
    }
    orbit.forEach(({radius,color},i)=>{
      if(!moons[i]){
        moons[i]=new Mesh(sphere,new MeshStandardMaterial())
        system.add(moons[i])
      }
      moons[i].scale.setScalar(radius)
      moons[i].material.color.set(color)
    })
  }
  canvas.dataset.renderer='webgl'
  canvas.addEventListener('webglcontextlost',e=>e.preventDefault())
  let lastW=0,lastH=0
  return (angle,tilt,roll,yaw)=>{
    const {width:w,height:h}=canvas
    if(!w||!h)return
    if(w!==lastW||h!==lastH){
      renderer.setSize(w,h,false)
      lastW=w;lastH=h
    }
    const v=2.12*h/w
    Object.assign(camera,{left:-2.12,right:2.12,top:v,bottom:-v})
    camera.updateProjectionMatrix()
    swivel.rotation.y=yaw
    system.rotation.set(-tilt,0,roll,'ZXY')
    globe.rotation.y=angle
    syncMoons()
    moons.forEach((m,i)=>{
      const {u,v}=orbit[i]
      m.position.set(u,0,-v)
    })
    renderer.render(scene,camera)
  }
}
