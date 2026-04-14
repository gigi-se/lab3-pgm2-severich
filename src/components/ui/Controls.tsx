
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