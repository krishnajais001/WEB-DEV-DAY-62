import React from 'react'

export default function Task2() {
    const product = {
    id: 1,
    name: "Laptop",
    price: 50000
};

// Add Data to object
product.color="red";
product.brand = "Dell";

product.price=60000;

// Delete Data from Object
 delete product.brand

  return (
    <div>
      {Object.values(product).map((value)=>{
        return <p>{value}</p>
      })}
    </div>
  )
}

// Object Manipulation Create a product object Add, update, delete properties dynamically 
// 👉 React use: Props & state updates
