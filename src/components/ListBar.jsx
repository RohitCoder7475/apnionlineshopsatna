import { useSelection } from "../context/Selection.jsx";
export default function ListBar() {
  const { picked, clear, link } = useSelection();
  const n = picked.length;
  return (
    <div className={n ? "listbar has" : "listbar"}>
      <span>{n ? `${n} selected` : "Questions?"}</span>
      {n > 0 && <button className="linkbtn" onClick={clear}>Clear</button>}
      <a href={link} target="_blank" rel="noreferrer">{n ? "Send list on WhatsApp" : "Chat on WhatsApp"}</a>
    </div>
  );
}
