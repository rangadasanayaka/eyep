import React, {useState} from 'react';

import Inventory from  './inventory';
import Cart from './cart';

function App() {

  const [cartItemsList, setCartItesList] = useState([])


  return (
    <div className="App">
      <Inventory addTocart = {setCartItesList}/>
      <Cart cartItem = {cartItemsList}/>
    </div>
  );
}

export default App;
