import { useSelection } from "../context/Selection.jsx";
export default function ServiceRow({ name }) {
  const { picked, toggle } = useSelection();
  const on = picked.includes(name);
  return (
    <label className={on ? "row-item on" : "row-item"}>
      <input type="checkbox" checked={on} onChange={() => toggle(name)} />
      <span className="box" aria-hidden="true">{on ? "✓" : ""}</span>
      <span className="nm">{name}</span>
    </label>
  );
}
