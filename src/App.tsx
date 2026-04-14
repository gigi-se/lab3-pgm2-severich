import { useState } from 'react'

import './App.css'
import {Scene} from "./components/3d/Scene.tsx";
import {Controls} from "./components/ui/Controls.tsx";

function App() {
  const [color, setColor] = useState('#2563eb');
  const [metal, setMetal] = useState(0.5);
  const [objectIndex, setObjectIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const geometries = ['box', 'cylinder', 'cone', 'torus', 'dodecahedron', 'octahedron', 'icosahedron'];

  const handleStart = () => {
    setObjectIndex((prev) => (prev + 1) % geometries.length);
  };

  return (
    <div className="app-main">
      <Scene color ={color}  metalness = {metal} geometry={geometries[objectIndex]} showAll={showAll} geometries={geometries} />
      <Controls
          onColor={setColor}
          onMetal={setMetal}
          metal = {metal}
          onStart={handleStart}
          currentObject={objectIndex + 1}
          totalObjects={geometries.length}
          onShowAll={() => setShowAll(!showAll)}
          showAll={showAll}
        />
    </div>
  );
}

export default App
