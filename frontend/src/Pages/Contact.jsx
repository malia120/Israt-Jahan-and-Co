import React from 'react';

// TO DO: replace the words in [BRACKETS] with the real details.
function Contact() {
    return (
        <section id="contact" className="section">
            <div className="container two-columns">
                <div className="contact-text">
                    <h2>Talk to us</h2>
                    <p className="large-text">
                        Call or email to ask a question or book an appointment. If you have a letter
                        from HMRC, have it with you.
                    </p>
                </div>
                <dl className="contact-details">
                    <dt>Phone</dt>
                    <dd>[PHONE NUMBER]</dd>
                    <dt>Email</dt>
                    <dd>[EMAIL ADDRESS]</dd>
                    <dt>Address</dt>
                    <dd>[STREET ADDRESS]<br />Dagenham RM9 5JB</dd>
                    <dt>Open</dt>
                    <dd>[OPENING HOURS]</dd>
                </dl>
            </div>
        </section>
    );
}

export default Contact;
