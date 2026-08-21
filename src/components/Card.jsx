import Toggle from "./Toggle.jsx";
import Button from "./Button.jsx";
import "../index.css";


function Card({ ext, onToggle, onRemove, darkMode }) {
  return (
    <div className="card">
      <div className="card-top">
        <img className="card-logo" src={ext.logo} alt={ext.name} />
        <div>
          <h3 className="card-title">{ext.name}</h3>
          <p className="card-desc">{ext.description}</p>
        </div>
      </div>
            <div className="card-bottom">
        <Button onClick={() => onRemove(ext.id)}>Remove</Button>
        <Toggle
          isActive={ext.isActive}
          onChange={() => onToggle(ext.id)}
          darkMode={darkMode}
        />
      </div>
    </div>
  );
}

export default Card;