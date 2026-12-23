import React from 'react';

// The tel: and mailto: links let people tap to call or email.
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
                    <dd>
                        <a href="tel:+442030911051">020 3091 1051</a><br />
                        <a href="tel:+447394233679">0739 423 3679</a><br />
                        <a href="tel:+447720922546">0772 092 2546</a>
                    </dd>
                    <dt>Email</dt>
                    <dd><a href="mailto:info@isratjahan.co.uk">info@isratjahan.co.uk</a></dd>
                    <dt>Area</dt>
                    <dd>Dagenham, east London</dd>
                    <dt>Open</dt>
                    <dd>9am to 5pm</dd>
                </dl>
            </div>
        </section>
    );
}

export default Contact;
