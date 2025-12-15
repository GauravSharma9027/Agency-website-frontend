import React from 'react'

const Cube = ({ position = [1, 0.5, 0], color = "blue",args=[1, 1, 1] }) => {
    return (
        <mesh position={position} >
            {/* args shape ka size batata hai */}
            <boxGeometry args={args}/>
            {/* meshStandardMaterial → यह define करता है कि cube की surface कैसी दिखेगी (material)। */}
            <meshStandardMaterial color={color}/>
        </mesh>
    )
}

export default Cube
