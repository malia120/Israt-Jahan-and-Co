import React from 'react';

// To change a date, edit this list. The page updates by itself.
const dates = [
    { day: '6 April', text: 'The new tax year starts' },
    { day: '31 July', text: 'Second payment on account is due' },
    { day: '5 October', text: 'Last day to tell HMRC you need to file for the first time' },
    { day: '31 January', text: 'Online tax return and payment are due' },
];

function TaxDates() {
    return (
        <section id="dates" className="dates">
            <div className="container">
                <h2>Self Assessment dates to remember each year</h2>
                <ol className="dates-list">
                    {dates.map((date) => (
                        <li key={date.day}>
                            <strong>{date.day}</strong>
                            <span>{date.text}</span>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export default TaxDates;
