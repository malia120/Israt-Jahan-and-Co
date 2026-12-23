import React from 'react';

// To add, change or remove a service, edit this list.
const services = [
    {
        name: 'Personal tax returns',
        text: 'We prepare your Self Assessment, check what you can claim, and send it to HMRC for you.',
    },
    {
        name: 'Bookkeeping',
        text: 'We keep your income, bills and receipts in order through the year, so nothing is missing at the end.',
    },
    {
        name: 'Company accounts',
        text: 'We prepare your year-end accounts and Corporation Tax return.',
    },
    {
        name: 'VAT and payroll',
        text: 'We work out your VAT returns, and the payslips and tax for your staff.',
    },
    {
        name: 'Companies House',
        text: 'We set up new companies, file confirmation statements and carry out director identity checks.',
    },
];

function Services() {
    return (
        <section id="services" className="section services">
            <div className="container">
                <h2>What we can help with</h2>
                <div className="services-list">
                    {services.map((service) => (
                        <div className="service" key={service.name}>
                            <h3>{service.name}</h3>
                            <p>{service.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;
