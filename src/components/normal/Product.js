import React, { use } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
export default function Product() {

    const [products,setProducts]=React.useState([])

    const productlist=()=>{
        axios.get('https://fakestoreapi.com/products')
        .then(res=>{console.log(res.data)
        setProducts(res.data)
    })
    }

React.useEffect(()=>{ 

productlist();
},[])

  return (
    <div>
        <section className="product-section">
      <div className="container">
        <div className="row">

    {products.map((product)=>{
        return(
          
          <div className="col-lg-4">
               <section className="card">
        <img src={product.image} className="card-img-top" alt="Product Image"/>
        <div className="card-body">
          <h5 className="card-title">{product.title}</h5>
          <p className="card-text">{product.description}</p>
          <p className="card-text">Price: ${product.price*88}</p>
          <Link to={"product/"+product.id} className="btn btn-primary">Buy Now</Link>
        </div>
      </section>

    </div>)
   })}

    </div>
    </div>
    </section>
    </div>
  )
}
