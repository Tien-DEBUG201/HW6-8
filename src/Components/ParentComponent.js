import { useState } from "react";
import ChildComponent from "./ChildComponents";

function ParentComponent(){
    const[count, setCount] = useState(0);
    const[userName] = useState("Tiến Dũng");

    return(
    <div>
        <h1>Component cha</h1>
        <button onClick={() =>setCount(count+1)}>Tăng</button>
        <ChildComponent count={count} userName={userName}></ChildComponent>
    </div>
    );
}



export default ParentComponent;