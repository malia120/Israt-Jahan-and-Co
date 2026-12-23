import React from 'react';
import Handshake from '../Images/handshake.jpg';

function About() {
    return (
        <section id="about" className="section">
            <div className="container two-columns">
                <div className="about-text">
                    <h2>Who we are</h2>
                    <p className="large-text">
                        Israt Jahan & Co is an accountancy and tax practice in Dagenham, east London.
                        We work with individuals, sole traders, landlords and limited companies.
                    </p>
                    <p>
                        Tax letters and forms can be hard to follow. We explain them in plain words,
                        tell you which papers we need, and remind you before a deadline comes up.
                    </p>
                    <p>
                        We are supervised by the Association of Accounting Technicians (AAT) for
                        anti-money laundering. We are also an Authorised Corporate Service Provider,
                        which means we can check a director's identity for Companies House.
                    </p>
                </div>

                <img src={Handshake} className="about-photo" alt="Two people shaking hands" />
            </div>
        </section>
    );
}

export default About;
