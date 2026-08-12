import Switch from "react-switch";

function Toggle({ isActive, onChange }) {
  return (
    <Switch
      onChange={onChange}
      checked={isActive}
      onColor="#ff7eb9"
      uncheckedIcon={false}
      checkedIcon={false}
    />
  );
}

export default Toggle;