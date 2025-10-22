import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'

/**

* Debug
  */
  const gui = new dat.GUI()

/**

* Canvas
  */
  const canvas = document.querySelector('canvas.webgl')

/**

* Scene
  */
  const scene = new THREE.Scene()

/**

* Lights
  */
  // Ambient light
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.3)
  scene.add(ambientLight)
  gui.add(ambientLight, 'intensity').min(0).max(1).step(0.001)

// Directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.3)
directionalLight.position.set(2, 2, -1)
scene.add(directionalLight)
gui.add(directionalLight, 'intensity').min(0).max(1).step(0.001)

// Shadows
directionalLight.castShadow = true
directionalLight.shadow.mapSize.width = 1024
directionalLight.shadow.mapSize.height = 1024
directionalLight.shadow.camera.near = 1
directionalLight.shadow.camera.far = 6
directionalLight.shadow.camera.top = 2
directionalLight.shadow.camera.right = 2
directionalLight.shadow.camera.bottom = -2
directionalLight.shadow.camera.left = -2
directionalLight.shadow.radius = 10

// Camera helper (debug)
const directionalLightCameraHelper = new THREE.CameraHelper(directionalLight.shadow.camera)
scene.add(directionalLightCameraHelper)
directionalLightCameraHelper.visible = false

/**

* Material
  */
  const material = new THREE.MeshStandardMaterial()
  material.roughness = 0.7
  material.metalness = 0.2
  gui.add(material, 'metalness').min(0).max(1).step(0.001)
  gui.add(material, 'roughness').min(0).max(1).step(0.001)

/**

* Objects
  */
  const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 32, 32),
  material
  )
  sphere.castShadow = true

const plane = new THREE.Mesh(
new THREE.PlaneGeometry(5, 5),
material
)
plane.rotation.x = -Math.PI * 0.5
plane.position.y = -0.5
plane.receiveShadow = true

scene.add(sphere, plane)

/**

* SpotLight
  */
  const spotLight = new THREE.SpotLight(0xffffff, 0.4, 10, Math.PI * 0.3)
  spotLight.castShadow = true
  spotLight.position.set(0, 2, 2)
  scene.add(spotLight)
  scene.add(spotLight.target)
  spotLight.shadow.mapSize.width = 1024
  spotLight.shadow.mapSize.height = 1024
  spotLight.shadow.camera.near = 1
  spotLight.shadow.camera.far = 6
  spotLight.shadow.camera.fov = 30

const spotLightCameraHelper = new THREE.CameraHelper(spotLight.shadow.camera)
scene.add(spotLightCameraHelper)
spotLightCameraHelper.visible = false

/**

* PointLight
  */
  const pointLight = new THREE.PointLight(0xffffff, 0.3)
  pointLight.castShadow = true
  pointLight.position.set(-1, 1, 0)
  scene.add(pointLight)
  pointLight.shadow.mapSize.width = 1024
  pointLight.shadow.mapSize.height = 1024
  pointLight.shadow.camera.near = 0.1
  pointLight.shadow.camera.far = 5

const pointLightCameraHelper = new THREE.CameraHelper(pointLight.shadow.camera)
scene.add(pointLightCameraHelper)
pointLightCameraHelper.visible = false

/**

* Renderer
  */
  const renderer = new THREE.WebGLRenderer({ canvas: canvas })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

/**

* Sizes
  */
  const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
  }

window.addEventListener('resize', () => {
sizes.width = window.innerWidth
sizes.height = window.innerHeight
camera.aspect = sizes.width / sizes.height
camera.updateProjectionMatrix()
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**

* Camera
  */
  const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
  camera.position.set(1, 1, 2)
  scene.add(camera)

/**

* Controls
  */
  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true

/**

* Animate
  */
  const clock = new THREE.Clock()

const tick = () => {
const elapsedTime = clock.getElapsedTime()

// Animate sphere
sphere.position.x = Math.cos(elapsedTime) * 1.5
sphere.position.z = Math.sin(elapsedTime) * 1.5
sphere.position.y = Math.abs(Math.sin(elapsedTime * 3)) * 0.5

controls.update()
renderer.render(scene, camera)

window.requestAnimationFrame(tick)
}

tick()
