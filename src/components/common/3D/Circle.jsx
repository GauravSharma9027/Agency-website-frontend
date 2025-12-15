import { useTexture } from '@react-three/drei'
import React from 'react'
import * as Three from 'three'
const Circle = ({ position = [1, 0.5, 0], args = [1, 1, 1,30,30, true] }) => {
    const texture = useTexture("https://i0.wp.com/www.bootstrapdash.com/wp-content/uploads/2018/02/ngx-admin.png?resize=2800%2C1800&ssl=1");
    return (
        <mesh position={position}>
            <cylinderGeometry args={args} />
            <meshStandardMaterial map={texture} side={Three.DoubleSide}/>
            
        </mesh>
    )
}

export default Circle
