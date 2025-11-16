import React, { Component } from 'react'

export class Dash_comp extends Component {
  render() {
   let card=[]
   for(let i=0;i<6;i++){
        card.push(    <div className='col-md-3 m-2'>
          <div class="card bg-info text-white shadow">
            <div class="card-body">
              <h5 class="card-title">Total Emp</h5>
              <h1>{50*i}</h1>
            </div>
          </div>
        </div>)
  }

    return (
     <>
       <div className='container-fluid mt-2'>
      <div className='row'>
        {card}

      </div>
    </div>
     
     </>
    )
  }
}

export default Dash_comp