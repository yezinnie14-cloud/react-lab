import { useState } from "react";

const Storage = () => {
    const [data,setData] = useState(null);
    //불러오기
    const handleLoad = () =>{
        const item = localStorage.getItem("userName");
        setData(JSON.parse(item));
    }
    //저장
    const handleSave = () =>{
        //localStorage.setItem("키","값")
        const value = {userName: 'gil-dong', age:30, job: "의적"};
        localStorage.setItem("userName",JSON.stringify(value));
    }
    const handleDelete = () =>{
        localStorage.removeItem("userName");
    }
    const handleClear = ()=>{
        localStorage.clear();
    }
  return (
    <div>
        <button onClick={handleLoad}>불러오기</button>
        {
            data && <p>읽어온 값은 : {data.job}</p>
        }
        <button onClick={handleSave}>저장</button>
        <button onClick={handleDelete}>삭제</button>
        <button onClick={handleClear}>전체삭제</button>
    </div>
  )
}

export default Storage