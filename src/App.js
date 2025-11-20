import { useState } from 'react';
import './App.css';

function App() {
  const [test, setTest] = useState("pas cliqué")
  return (
    <div className="App">
      <header className="App-header">

      </header>
      <section>
        <img src={require("./Assets/villageois.jpg")} onClick={()=>setTest("ok")} />
        <p>{test}</p>
      </section>
    </div>
  );
}

export default App;
