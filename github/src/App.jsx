import { useEffect, useState } from 'react'
import './App.css'
import Headers from './Component/Header';
import Body from './Component/Body';

function App() {

      const [user , setUser] = useState("");


 return(
  <div>
        <Headers setUser={setUser}/>
        
        <Body name={user}/>
  </div>
 
 )
}



export default App
