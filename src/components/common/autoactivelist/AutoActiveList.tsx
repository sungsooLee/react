
import { useEffect, useState } from "react";

interface Props {
  children: React.ReactNode[];
  interval?: number;
  className?: string;
}

export default function AutoActiveList({
  children,
  interval = 2000,
  className = "",
}: Props) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || children.length <= 1) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % children.length);
    }, interval);

    return () => clearInterval(timer);
  }, [paused, interval, children.length]);

  const handleActive = (index: number) => {
    setActive(index);
    setPaused(true);
  };

  return (
    <ul
      className={className}
      onMouseLeave={() => setPaused(false)}
    >
      {children.map((child, index) => (
        <li
          key={index}
          className={active === index ? "active" : ""}
          onMouseEnter={() => handleActive(index)}
          onClick={() => handleActive(index)}
        >
          {child}
        </li>
      ))}
    </ul>
  );
}
