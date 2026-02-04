import { useEffect, useRef, useState } from "react"

export const useHover = () => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if(!element) return;
    
    const handleEnter = () => setHovered(true);
    const handleLeave = () => setHovered(false);


    if (element) {
      element.addEventListener('mouseenter', handleEnter);
      element.addEventListener('mouseleave', handleLeave);
    };

    return () => {
      element.removeEventListener('mouseenter', handleEnter);
      element.removeEventListener('mouseleave', handleLeave);
    };
  },[])

  return { hovered, ref }
}