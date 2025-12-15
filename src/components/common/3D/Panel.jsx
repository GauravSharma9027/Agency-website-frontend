import React from 'react'
import { useTexture } from "@react-three/drei";
const Panel = ({ position = [1, 0.5, 0], color = "blue", args = [1, 1, 1] }) => {
    const texture = useTexture("https://i0.wp.com/www.bootstrapdash.com/wp-content/uploads/2018/02/ngx-admin.png?resize=2800%2C1800&ssl=1");
    return (
        <mesh rotation={[-0.1, 0.3, 0]} position={position}>
            {/* width, height ratio अपनी image के हिसाब से बदल सकते हो */}
            <planeGeometry args={args} />
            <meshStandardMaterial map={texture} />
        </mesh>
    )
}

export default Panel