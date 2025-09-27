import { useDispatch } from "react-redux";
const App=() => {
    const Laptop ={
        name: "Dell",
        price:85000
    }
  return (
    <div>
  <h2>Laptop</h2>
<button onClick={dispatchEvent({type:"Add to CArt",playhold:laptop})}> Add to Cart</button>
<br/>
<button> clear to Cart</button>

</div>
);

}
export default App;