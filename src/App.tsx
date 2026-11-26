import React ,{useState} from "react"
import Block from "../src/components/Block"


const App : React.FC = ()=>{

const [state,setState] = useState(Array(9).fill(null))
const [currentTurn,setCurrentTurn] = useState("X")

console.log(`This is the ${state}`)

const WinArray = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,6],[0,4,8],[6,4,2]]


const CheckWin = () =>{
  for(let i=0;i<WinArray.length;i++){
      const [a,b,c] = WinArray[i]
      if( state[a] === state[b] && state[b] === state[c] && state[a] !== null){
        return true
      }
  }
  return false
}


const handleBlockClick = (index:number) =>{
    const stateCopy = Array.from(state)
    stateCopy[index] = currentTurn

    // Check If Someone Won
    if(CheckWin()){
      alert(`${currentTurn} won game`)
    }

    setCurrentTurn(currentTurn==="X"?"0":"X")
    setState(stateCopy)
}

console.log(state)


console.log(state)
return(
  <div className = "board" >
  <div className ="row">
    <Block onClick= {()=>{handleBlockClick(0)}}value = {state[0]}></Block>
    <Block onClick= {()=>{handleBlockClick(1)}}value = {state[1]}></Block>
    <Block onClick= {()=>{handleBlockClick(2)}}value = {state[2]}></Block>
  </div>
  <div className ="row">
    <Block onClick= {()=>{handleBlockClick(3)}}value = {state[3]}></Block>
    <Block onClick= {()=>{handleBlockClick(4)}}value = {state[4]}></Block>
    <Block onClick= {()=>{handleBlockClick(5)}}value = {state[5]}></Block>
  </div>
  <div className ="row">
    <Block onClick= {()=>{handleBlockClick(6)}}value = {state[6]}></Block>
    <Block onClick= {()=>{handleBlockClick(7)}}value = {state[7]}></Block>
    <Block onClick= {()=>{handleBlockClick(8)}}value = {state[8]}></Block>
  </div> 
  </div>
)
}

export default App