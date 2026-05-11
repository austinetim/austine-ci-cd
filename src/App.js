// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React from 'react';

function App() {
  return (
    <div style={{ padding: '50px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>Autonomous Security & Cloud Systems</h1>
      <p><strong>Engineer:</strong> Friday Austine (500-Level)</p>
      <hr style={{ maxWidth: '400px', margin: '20px auto' }} />
      <div style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px', display: 'inline-block' }}>
        <h3>🚀 CI/CD Pipeline Status: Active</h3>
        <p>Deployed via GitHub Actions directly to AWS S3 Virtual Environment.</p>
        <p><strong>Build Version:</strong> 1.0.0</p>
      </div>
    </div>
  );
}

export default App;