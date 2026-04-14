import {useLoader} from "@react-three/fiber";
import {TextureLoader} from "three";

export const Product = ({color, metalness}: {product: any}) => {
    const texture = useLoader(TextureLoader, product.texture);

    return (
        