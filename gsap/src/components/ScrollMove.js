import { useGSAP } from "@gsap/react";
import gsap from "gsap";

//1. 필수 : 플러구인 등록을 꼭!! 해야 함.
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);
//
const ScrollMove = () => {
  const boxRef = useRef(null);
  //2. 애니메이션 설정
  useGSAP(()=>{
    //3. 스크롤 트리거 설정
    gsap.to(boxRef.current,{
      //이게 있어야 움직임.
      x:500,
      height: '200px',
      backgroundColor: 'blue',
      scrollTrigger:{
        trigger: boxRef.current,  //감시대상을 지정
        start: "top 80%",  //시작점: top이 50%에 닿으면
        end : "top 20%", //끝점
        toggleActions: "play none none none",
        scrub: 1,  //duration값을 넣어서 설정X : 1~3
        markers: true
      }
    });
  });
  return (
    <div className="scrollMove">
      <div ref={boxRef}>BOX1</div>
    </div>
  )
}

export default ScrollMove