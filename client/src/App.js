import "./App.css";
import OrderForm from "./components/OrderForm";
import OrdersList from "./components/OrdersList";

function App() {
  return (
    <div className="container">
      <h1>🚚 Last Mile Delivery Tracker</h1>

      <OrderForm />

      <OrdersList />
    </div>
  );
}

export default App;