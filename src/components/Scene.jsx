import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import Planet from './Planet'

const Scene = ({ isPurple, isYellow, purple_planet, blue }) => {
  return (
    <Canvas className='circle-modal' camera={{ position: [0, 0, 5] }} style={{ width: "100vw", height: "100vh" }}>
      <ambientLight intensity={0.8} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        color="#ffffff"
        castShadow
      />

      <pointLight position={[10, 10, 10]} intensity={0.5} />

      <Stars
        radius={100}
        depth={50}
        count={2000}
        factor={4}
        saturation={0}
        fade
      />

      <OrbitControls enableZoom={false} emissive={isPurple ? "#5500ff" : "yellow" || purple_planet && "#0f022aff"} />
      <Planet textureUrl={isPurple
        ? "/textures/purple_planet.png"
        : isYellow
          ? "/textures/yellow_planet_3.png"
          : blue
            ? "/textures/purple_planet_2.png"
          : purple_planet ? "/textures/purple_planet_1.png" : "/textures/purple.png" } size={1.0} rotationSpeed={0.003} />
    </Canvas>
  )
}

export default Scene
