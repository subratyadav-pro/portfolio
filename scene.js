import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export function setup(canvas) {
  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true})
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(35,1,.1,40)
  camera.position.z = 8
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  scene.environment = pmrem.fromScene(room,.04).texture
  room.dispose()
  pmrem.dispose()

  // Fine ridges follow the tube around all three loops.
  const geometry = new THREE.TorusKnotGeometry(1.12,.43,960,48,2,3)
  const {position,normal,uv} = geometry.attributes
  const point = new THREE.Vector3(), direction = new THREE.Vector3()
  for(let i=0;i<position.count;i++){
    const groove = .012*Math.cos(2*Math.PI*120*uv.getX(i))
    point.fromBufferAttribute(position,i)
    direction.fromBufferAttribute(normal,i)
    point.addScaledVector(direction,groove)
    position.setXYZ(i,point.x,point.y,point.z)
  }
  geometry.computeVertexNormals()
  geometry.center()
  const material = new THREE.MeshPhysicalMaterial({
    color:0x1841ef, metalness:.64, roughness:.26, clearcoat:.55,
    clearcoatRoughness:.18, iridescence:.32, iridescenceIOR:1.45
  })
  const knot = new THREE.Mesh(geometry,material)
  scene.add(knot)
  const key = new THREE.DirectionalLight(0xffffff,3)
  key.position.set(-3,5,4)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x88caff,5)
  rim.position.set(3,2,-2)
  scene.add(rim)
  canvas.dataset.renderer='webgl'
  return (angle,tilt)=>{
    const {width,height}=canvas
    if(!width||!height)return
    camera.aspect=width/height
    camera.updateProjectionMatrix()
    renderer.setViewport(0,0,width,height)
    knot.rotation.set(tilt,.32*Math.sin(angle),angle+.4,'ZXY')
    knot.position.y=.12
    renderer.render(scene,camera)
  }
}
