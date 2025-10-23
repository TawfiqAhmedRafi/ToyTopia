import React from 'react';
import Navbar from '../Components/Navbar';
import Banner from '../Components/Banner';
import Footer from '../Components/Footer';
import LeftAside from '../Components/HomeLayout/LeftAside';

const HomeLayout = () => {
    return (
        <div className=''>
            <header>
                <Navbar></Navbar>
                <Banner></Banner>
            </header>
          <main className='grid grid-cols-1 md:grid-cols-9 px-5 md:px-8'>
            <section className="left md:col-span-2">
                <LeftAside></LeftAside>
            </section>
          </main>
          <footer className='px-5 md:px-8'>
            <Footer></Footer>
          </footer>
            
        </div>
    );
};

export default HomeLayout;