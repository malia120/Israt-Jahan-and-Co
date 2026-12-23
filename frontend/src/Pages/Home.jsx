import React from 'react';
import Building from '../Images/building.jpg';

// The first thing people see: the welcome text and the building photo.
function Home() {
    return (
        <section id="home" className="home">
            <img src={Building} className="home-photo" alt="" />
            <div className="container">
                <div className="home-text">
                    <h1>Your accounts and tax, looked after properly</h1>
                    <p>
                        We are an accountant and tax advisor in Dagenham. We help people and small
                        businesses keep good records, file on time and understand what they owe.
                    </p>
                    <div className="home-links">
                        <a href="#contact" className="button">Contact us</a>
                        <a href="#services" className="text-link">See our services</a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Home;
