import { use, useState } from "react";

const Child = ({count,onchange})=> {
    console.log(count);
    const handleClick = ()=>{
        count++;
    }
  return (
    <div className="child">
    <div>Child {count}</div>
    <button onClick={()=>{onchange(count+1)}}>자식에서 카운트 증가</button>
    </div>
  )
}

export default Child