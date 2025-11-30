import React, { useRef } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
import html2pdf from 'html2pdf.js';
export default function Product() {

    const [products,setProducts]=React.useState([])

    const productlist=()=>{
        axios.get('https://fakestoreapi.com/products')
        .then(res=>{console.log(res.data)
        setProducts(res.data)
    })
    }

    const pdf=useRef();

    const generatepdf=()=>{
      const element=pdf.current;
      html2pdf().from(element).set({
        margin:0,
        filename:'product-list.pdf',
        html2canvas:{scale:1},
        jsPDF:{unit:'in',format:'letter',orientation:'portrait'}
      }).save();
    };

React.useEffect(()=>{ 

productlist();
},[])

  return (
    <div ref={pdf}>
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
  <button className='btn btn-success my-4' value="download" onClick={generatepdf}>Download PDF</button>
    </div>
    </div>
    </section>
    </div>
  )
}
