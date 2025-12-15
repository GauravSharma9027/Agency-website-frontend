import React, { Suspense } from 'react'
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";

const Scene = ({ className, children, ambientLightIntensity = 0.5, directionalLightIntensity = 1, directionalLightPosition = [5, 10, 5] }) => {
    return (
        <div className={className}>
            <Canvas className='w-full'>
                <ambientLight intensity={ambientLightIntensity} />
                <directionalLight intensity={directionalLightIntensity} position={directionalLightPosition} />
                {/* यहाँ fallback <Html center>Loading...</Html> है यानी loader text scene के बीच में दिखेगा। */}
                <Suspense fallback={<Html center>Loading...</Html>}>
                    {children}
                </Suspense>
                {/* यह user को mouse drag करके scene को घुमाने, zoom करने और pan करने की सुविधा देता है। */}
                <OrbitControls />
            </Canvas>
        </div>
    )
}

export default Scene
