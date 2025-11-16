import Greeting from "./components/Greeting"
import OrderStatus from "./components/OrderStatus";
import ShoppingList from "./components/ShoppingList";

function App(){
  const items = ['banana','orange','juice','milk','coffee', 'chocolate','meat','eggs','yoghurt'];
  const orders = [
    {orderId: 123, orderSt: 'dispatched'},
    {orderId: 124, orderSt: 'delivered'},
    {orderId: 125, orderSt: 'in a delay'}
  ]
  return(
    <div>
      <Greeting name = "Irina"/>
      <ShoppingList items = {items}/>
      
      <div>
        <h3>Orders Status:</h3>
        <ul>
          {orders.map((order) => (
            <OrderStatus
            key = {order.orderId}
            orderId={order.orderId}
            status={order.status}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}
export default App