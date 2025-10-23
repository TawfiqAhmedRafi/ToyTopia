import React from 'react';

const ToysDetailsCard = ({toys}) => {

    return (
       <div className="card lg:card-side bg-base-100 shadow-sm">
  <figure>
    <img className='w-full h-[450px] object-cover'
      src={toys.pictureURL} />
  </figure>
  <div className="card-body">
    <h2 className="card-title text-2xl">{toys.toyName}</h2>
    <p>Click the button to listen on Spotiwhy app.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Listen</button>
    </div>
  </div>
</div>
    );
};

export default ToysDetailsCard;