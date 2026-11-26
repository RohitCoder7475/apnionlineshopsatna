import { useRef } from "react";

export default function Tilt({ children, max = 9, className = "" }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * max * 2}deg) rotateX(${-y * max * 2}deg) scale3d(1.02,1.02,1.02)`;
  };
  const reset = () => { ref.current.style.transform = ""; };
  return (
    <div className={`tilt ${className}`} ref={ref} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </div>
  );
}
