import React from 'react'

export default function Card(props) {
  return (
  <div className="card col-12 col-sm-12 col-md-6 col-lg-4 col-xl-3 mx-auto+++ " style={{width: '20.5rem'}}>
  <img src={props.img} className="card-img-top" alt="..." />  
  <div className="card-body">
    <h5 className="card-title">{props.title}</h5>
    <p className="card-text">{props.fridge}</p>
    <p className="card-text">{props.desc}</p>
    <p className="card-text">{props.run}</p>
    <p className="card-text">{props.tshirt}</p>
    <p className="card-text">{props.oven}</p>
    <p className="card-text">{props.fridge2}</p>
    <p className="card-text">{props.shoe}</p>
    <a href="#" className="btn btn-primary">Rs.{props.price}</a>
  </div>

</div>





  )
}
