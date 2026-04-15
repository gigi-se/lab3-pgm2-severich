import {useLoader} from "@react-three/fiber";
import {TextureLoader} from "three";

<<<<<<< HEAD

export const Product = ({color, metalness, geometry = 'box'}: any) => {
    const texture = useLoader(TextureLoader, '/ladygii.jpg');
    
    const renderGeometry = () => {
        const args = [2, 2, 2];
        switch (geometry) {
            case 'box':
                return <boxGeometry args={[2, 2, 2]} />;
            case 'cylinder':
                return <cylinderGeometry args={[1, 1, 2, 32]} />;
            case 'cone':
                return <coneGeometry args={[1, 2, 32]} />;
            case 'torus':
                return <torusGeometry args={[1, 0.4, 16, 100]} />;
            case 'dodecahedron':
                return <dodecahedronGeometry args={[1.2]} />;
            case 'octahedron':
                return <octahedronGeometry args={[1.2]} />;
            case 'icosahedron':
                return <icosahedronGeometry args={[1.2]} />;
            default:
                return <boxGeometry args={[2, 2, 2]} />;
        }
    };

    return(
        <mesh>
           {renderGeometry()}
           <meshStandardMaterial
           color={color}
           map={texture}
           metalness={metalness}
           />
        </mesh>
    );
};
=======
export const Product = ({color, metalness}: {product: any}) => {
    const texture = useLoader(TextureLoader, product.texture);

    return (
        
>>>>>>> f7517acf85e39848794ab1d5907a36a5275a3917
