import { useRef, useEffect } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import * as THREE from 'three'

const Planet = ({ emissive, textureUrl, size = 1, rotationSpeed = 0.01 }) => {
  const mesh = useRef()
  const texture = useLoader(TextureLoader, textureUrl)

  useFrame(() => {
    mesh.current.rotation.y += rotationSpeed
  })

  useEffect(() => {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 1);
  }, [texture]);

  return (
    <mesh ref={mesh} scale={[2, 2, 2]}>
      <sphereGeometry args={[size, 64, 64]} />
      <meshStandardMaterial map={texture}
        roughness={0.7}
        metalness={0.2}
        emissive={emissive}
        emissiveIntensity={0.5}
      />
    </mesh>
  )
}

export default Planet
