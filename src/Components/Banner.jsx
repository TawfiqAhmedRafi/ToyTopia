import React from 'react';
import heroImg from '../assets/hero.png'
const Banner = () => {
    return (
        <div className='  px-5 md:px-8  my-5'>
            <img className='w-full h-full md:object-cover  md:h-100 rounded-2xl' src={heroImg} alt="" />
        </div>
    );
};

export default Banner;