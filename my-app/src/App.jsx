import Product from "./Support/Product";
import './App.css';
import User from "./Support/user";

function App() {

  return(
    <div>
      <h1>Main Component</h1>
      <Product name="Vinyl" price="$45.00" specification={{color: 'black', size: '7inch'}}/>
      <Product name="Record Player" price="$500.00" specification={{color: 'blue', size: '8inch'}}/>

      <User/>
    </div>
    
    
  )
}

export default App;