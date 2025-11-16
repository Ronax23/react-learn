import axios from 'axios';
import React from 'react'
import { useParams } from 'react-router-dom'
export default function ProductD() {

    const {id}=useParams();
    const [counts,setCounts]=React.useState(1);
    const [product,setProduct]=React.useState({})
    function apidata()
    {
        axios.get(`https://fakestoreapi.com/products/${id}`)
        .then(res=>{
            console.log(res.data)
            setProduct(res.data)
        });
    }
React.useEffect(()=>{
    apidata();
},[]);

function updateCount(val){
        if((val === -1 && counts > 1) || (val === 1 && counts < 10)){
        setCounts(counts+val);}
}

  return (
    <div>
         <div className='container-fluid'>
            <div className='row'>
                <div className='col-lg-3'>
                    <img className='w-100' src={product.image} alt={product.id}/>
                </div>
                <div className='col-lg-6 ms-3 mt-2 border'>
                    <h1>Title: {product.title}</h1>
                    <h3>Category: {product.category}</h3>
                    <p>Description: {product.description}</p>
                    <strike className='text-danger'>Price: {Math.round(product.price*88)}</strike>
                    <h2 className='text-success'>Discounted Price: {Math.round((product.price*88)- (product.price*88*0.1))}</h2>
                    <button className='btn btn-primary'>Buy Now</button>
                    <p className='h3 text-info'>Add To Cart</p>
                    <div className='d-inline'>
                        <button className='btn btn-danger me-3' onClick={() => updateCount(-1)}>-</button>
                        <span className='h4'>{counts}</span>
                        
                        <button className='btn btn-success ms-3' onClick={() => updateCount(1)}>+</button> 
                    </div>
                    <p cl>Price:{Math.round((product.price*88)- (product.price*88*0.1))*counts } </p>
                </div>
                
            </div>
        </div>
    </div>
  )
}
