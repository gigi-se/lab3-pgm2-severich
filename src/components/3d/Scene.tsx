import {useLoader} from "@react-three/fiber";
import {TextureLoader} from "three";
import {Canvas} from "@react-three/fiber";
import {OrbitControls, Environment, ContactShadows} from "@react-three/drei";
import {Product} from "./Product";
import './Scene.css';

export const Scene = ({color,metalness}: {product: any}) => {
    
