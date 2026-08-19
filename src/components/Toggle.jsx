import Switch from "react-switch";
import "../index.css";

function Toggle({ isActive, onChange, darkMode }) {
  const onColor = darkMode ? "#dc3232" : "#e94b8a";
  const offColor = darkMode ? "#4a4a5a" : "#d668b5";
  return (
    <Switch
      darkMode={darkMode}
     className=""
      onChange={onChange}
      checked={isActive}
      onColor={onColor}
      offColor={offColor}
      uncheckedIcon={false}
      checkedIcon={false}
    />
  );
}

export default Toggle;