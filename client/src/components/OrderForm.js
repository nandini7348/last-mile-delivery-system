import { useState } from "react";
import API from "../services/api";

function OrderForm() {
  const [formData, setFormData] = useState({
    customerName: "",
    pickupLocation: "",
    deliveryLocation: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/orders", formData);

      alert(res.data.message);

      setFormData({
        customerName: "",
        pickupLocation: "",
        deliveryLocation: "",
      });
    } catch (err) {
      console.log(err);
      alert("Error creating order");
    }
  };

  return (
    <div className="card">
      <h2>Create Order</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={formData.customerName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="pickupLocation"
          placeholder="Pickup Location"
          value={formData.pickupLocation}
          onChange={handleChange}
        />

        <input
          type="text"
          name="deliveryLocation"
          placeholder="Delivery Location"
          value={formData.deliveryLocation}
          onChange={handleChange}
        />

        <button type="submit">Create Order</button>
      </form>
    </div>
  );
}

export default OrderForm;