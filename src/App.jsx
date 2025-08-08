import React, { useState } from 'react';

function App() {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [resultado, setResultado] = useState('');


  function somar() {
    setResultado(input1 + input2);
  }

  return (
    <div>
      <h1>Soma</h1>

      <input type="number" value={input1} onChange={(e) => setInput1(e.target.valueAsNumber)} />
      <input type="number" value={input2} onChange={(e) => setInput2(e.target.valueAsNumber)} />

      <button onClick={somar}>Somar</button>

      <p>Resultado: {resultado}</p>
    </div>
  );
}

export default App;
