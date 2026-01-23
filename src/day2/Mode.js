import { useState } from "react";
const Mode = ()=>{
    const [color,setColor]= useState('blue');
    const style = {
        width: '300px',
        height:'200px',
        padding: '1rem',
        backgroundColor:color
    }
    const handleClick = ()=>{
    //     if(color === 'blue'){
    //         setColor('aqua');
    //     }else{
    //         setColor('blue');
    //     }
    setColor(color === 'blue' ? 'aqua':'blue')
    }
    return(
        <div className="mode" style={style}>
            <p>현재 박스 색상 :{color} </p>
            <button onClick={handleClick}>색상변경</button>
        </div>
    );
}
export default Mode;