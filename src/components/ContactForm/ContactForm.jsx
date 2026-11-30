import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/operations';
import { selectContacts } from '../../redux/store';
import styles from './ContactForm.module.css';

export function ContactForm() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  const isLoading = useSelector(state => state.contacts.isLoading);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get('name').trim();
    const number = data.get('number').trim();

    if (!name || !/[0-9]/.test(number) || /[^0-9+().\s-]/.test(number)) {
      setError('Введіть ім’я та коректний номер телефону.');
      return;
    }
    if (contacts.some(contact => contact.name.toLowerCase() === name.toLowerCase())) {
      setError('Контакт із таким ім’ям уже існує.');
      return;
    }

    const result = await dispatch(addContact({ name, number }));
    setError('');
    if (addContact.fulfilled.match(result)) {
      form.reset();
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} onChange={() => setError('')}>
      <label>
        Ім’я
        <input name="name" autoComplete="section-contact name" disabled={isLoading} required />
      </label>
      <label>
        Номер телефону
        <input name="number" type="tel" autoComplete="section-contact tel" disabled={isLoading} required />
      </label>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button type="submit" disabled={isLoading}>Додати контакт</button>
    </form>
  );
}
