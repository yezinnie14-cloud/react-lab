import { useGSAP } from "@gsap/react";
import { useRef } from "react"
import gsap from "gsap";

const ScrollBase = () => {
  const containerRef = useRef(null);
  useGSAP(()=>{
    const tl = gsap.timeline({
      defaults: { duration:2, ease:"bounce.out" }
    });
    tl.from(".box1",{width:'0'}) //첫번째 실행
      //box1이 끝나기 0.5초 전에 시작해라
      .from(".box2",{width:'0'},"-=0.5") 
      .from(".box3",{width:'0'},"<");

  },{scope:containerRef});
  return (
    <div className="scroll-base" ref={containerRef}>
      <div className="box1">1</div>
      <div className="box2">2</div>
      <div className="box3">3</div>
    </div>
  )
}

export default ScrollBase