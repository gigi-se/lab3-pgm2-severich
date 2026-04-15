<<<<<<< HEAD



import {Canvas} from "@react-three/fiber";
import {OrbitControls, Environment, ContactShadows} from "@react-three/drei";
import {Product} from "./Product.tsx";
import './Scene.scss';

export const Scene = ({color, metalness, geometry, showAll, geometries}: any) => {
    const positionsCircle = [
        [0, 0, 0],
        [2.5, 0, 0],
        [-2.5, 0, 0],
        [1.25, 2.1, 0],
        [-1.25, 2.1, 0],
        [1.25, -2.1, 0],
        [-1.25, -2.1, 0]
    ];

    return (
        <div className="scene-wrapper">
           <Canvas shadows camera={{ position:[0,0,showAll ? 10 : 4], fov:45}}>
               <ambientLight intensity={0.5}/>
               <Environment preset="city"/>
               
               
                {showAll ? (
                    <>
                        {geometries.map((geo, idx) => (
                            <group key={idx} position={positionsCircle[idx] as [number, number, number]}>
                                <Product color={color} metalness={metalness} geometry={geo}/>
                            </group>
                        ))}
                    </>
                ) : (
                    <Product color={color} metalness={metalness} geometry={geometry}/>
                )}

               
               <ContactShadows position={[0, -1.2,0]} opacity={0.5} scale={10} blur={2}/>
               <OrbitControls makeDefault/>
           </Canvas>
        </div>
    );
};
=======
import {useLoader} from "@react-three/fiber";
import {TextureLoader} from "three";
import {Canvas} from "@react-three/fiber";
import {OrbitControls, Environment, ContactShadows} from "@react-three/drei";
import {Product} from "./Product";
import './Scene.css';

export const Scene = ({color,metalness}: {product: any}) => {
    
>>>>>>> f7517acf85e39848794ab1d5907a36a5275a3917
