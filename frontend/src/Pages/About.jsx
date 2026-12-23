import React from 'react';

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

                {/* TO DO: when you have a photo, save it in the Images folder as team.jpg.
                    Add this line at the top of this file:
                        import Team from '../Images/team.jpg';
                    Then replace the <div> below with:
                        <img src={Team} className="about-photo" alt="Our team" /> */}
                <div className="about-photo">Photo of the team or office</div>
            </div>
        </section>
    );
}

export default About;
