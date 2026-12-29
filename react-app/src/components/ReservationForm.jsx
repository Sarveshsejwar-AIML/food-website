import { useState } from 'react';

const EMPTY = { name: '', email: '', date: '', guests: 2, notes: '' };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email.';
  if (!values.date) errors.date = 'Please choose a date.';
  const guests = Number(values.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 12) errors.guests = 'Guests must be between 1 and 12.';
  return errors;
}

export default function ReservationForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setConfirmation('');
      return;
    }
    setConfirmation('Thank you, ' + values.name.trim() + '! We received your request for ' + values.guests + ' guest(s) on ' + values.date + '.');
    setValues(EMPTY);
  }

  return (
    <section id="reservations" className="reservation" aria-labelledby="res-title">
      <h2 id="res-title">Reserve a table</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={values.name} onChange={handleChange} />
        {errors.name && <p className="error-text">{errors.name}</p>}

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={values.email} onChange={handleChange} />
        {errors.email && <p className="error-text">{errors.email}</p>}

        <label htmlFor="date">Date</label>
        <input id="date" name="date" type="date" value={values.date} onChange={handleChange} />
        {errors.date && <p className="error-text">{errors.date}</p>}

        <label htmlFor="guests">Guests</label>
        <input id="guests" name="guests" type="number" min="1" max="12" value={values.guests} onChange={handleChange} />
        {errors.guests && <p className="error-text">{errors.guests}</p>}

        <label htmlFor="notes">Notes (optional)</label>
        <textarea id="notes" name="notes" rows="3" value={values.notes} onChange={handleChange} />

        <button type="submit" className="btn">Request table</button>
        {confirmation && <p className="success-text" role="status">{confirmation}</p>}
      </form>
    </section>
  );
}
