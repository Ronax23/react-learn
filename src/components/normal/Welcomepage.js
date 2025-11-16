import React, { Component } from 'react'
import { Link } from 'react-router-dom';
import { option } from '../linkers/nav_com'

export class Welcomepage extends Component {
  render() {
    return (
      <>
     <section className='container'>
        <section className='row'>
            {option.map(el=>{
                return <section className='col-lg-2 bg-info m-5 p-3 my_crd'>
                    <Link className='text-decoration-none' to={el.links}>
                    <h2 className='text-light'>{el.dis}</h2>
                    </Link>
                    </section>
            })}
        </section>
     </section>
     </>
    )
  }
}

export default Welcomepage