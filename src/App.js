import './App.css';
// import Card from "./day2/Card";
// import State from './day2/State';
// import ListWrap from './day3/ListWrap';
// import Event from './day4/Event';
// import Style from './day5/Style';
// import Effect from './day6/Effect';
import Rest from './day7/Rest';
// import Parent from './day3/Parent';


const App = ()=>{
  return (
    //화면에 보여지는 영역 : JSX
    // <<div className="card-wrap">
    // <Card file='1' title='DAY1' />
    // <Card file='2' title='DAY2'/>
    // <Card file='3' title='KREW DAY'/>
    // </div>>
    // <State />
    <div className='app'>
     {/* <Parent/>   */}
     {/* <ListWrap/> */}
     {/* <Event/> */}
     {/* <Style/> */}
     {/* <Effect/> */}
     <Rest/>
    </div>
  );
}
export default App;