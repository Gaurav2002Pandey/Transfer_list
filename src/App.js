import react from 'react';
import TransferList from './TransferList';
import items from './items.js';
function App() {
  return (
    <div className="App">
      
      <TransferList initialItems={items} />
    </div>
  );
}

export default App;
