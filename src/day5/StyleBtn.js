import styled from "styled-components";
const Button = styled.button`
/* background-color: ${(props)=>props.color || "#ddd"};*/
  background-color: ${({color})=> color || "#ddd"}; 
  color: #fff;
  padding: 1rem 2rem;
  border-radius: 1rem;
  font-size:${({size})=>size || '1rem'};
`;
const DivBox = styled.div`
/* background-color: darkblue;*/
/* font-size: 3rem;*/
/* color: #fff;*/
background-color: ${({theme})=>theme.bg};
font-size: ${({theme})=>theme.size};
color: ${({theme})=>theme.text};
`;
const StyleBtn = () => {
    const style = {
        bg:'skyblue',
        size: '2rem',
        text:'#fff'
    }
  return (
    <div>
    <Button color="skyblue" size= '2rem'>하늘</Button>
    <Button color="pink">핑크</Button>
    <Button size= '5rem'>기본</Button>
    {/* <DivBox bg='blue' size='2rem' text='#fff'>스타일묶음</DivBox> */}
    <DivBox theme={style}>스타일묶음</DivBox>
    <DivBox theme={{bg:'pink',size:'3rem',text:'#888'}}>다른묶음</DivBox>
    <DivBox theme={{bg:'#ddd',size:'5rem',text:'#444'}}>다른묶음</DivBox>
    </div>
  )
}

export default StyleBtn