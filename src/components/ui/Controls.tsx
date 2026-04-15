
<<<<<<< HEAD

import './Controls.scss'
export const Controls = ({onColor, onMetal, metal, onStart, currentObject, totalObjects, onShowAll, showAll}: any)=>(
  <div className="controls-panel">
    <h3> Configuración</h3>
    
    <div className="start-section">
      <p>Objeto {currentObject}/{totalObjects}</p>
      <button className="start-btn" onClick={onStart}>
        Empezar →
      </button>
      <button className="show-all-btn" onClick={onShowAll}>
        {showAll ? '◄ Individual' : 'Ver Todos ◄'}
      </button>
    </div>

    <div className="color-group">
        { ['#eb25d1', '#95e2ab', '#723f9c'].map(c => (
            <button
                key={c}
                onClick={() => onColor(c)}
                style={{background:c}}
            />
        ))}
    </div>
    <input
    type = "range"
    min="0"
    max="1"
    value={metal}
    onChange={(e)=> onMetal(parseFloat(e.target.value))}
    />
  </div>
);
=======
export const Controls = ({onColor, onMetal, metal}: any) => {
    <div className="controls-panel">
        <h3>Configuración</h3>
        <div className="control-group">
           { ["Red", "Green", "Blue"].map((c) => (
                <button 
                key={c} 
                onClick={() => onColor(c.toLowerCase())}>{c}
                </button>
            )) }
        </div>
        <div className="control-group">
            <label htmlFor="metal">Metalness:</label>
            <input type="range" id="metal" name="metal" min="0" max="1" step="0.01" onChange={onMetal} value={metal}/>
        </div>
    </div>
}
>>>>>>> f7517acf85e39848794ab1d5907a36a5275a3917
