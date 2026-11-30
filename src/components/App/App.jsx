import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchContacts } from '../../redux/operations';
import { ContactForm } from '../ContactForm/ContactForm';
import { ContactList } from '../ContactList/ContactList';
import { Filter } from '../Filter/Filter';
import styles from './App.module.css';

export function App() {
  const dispatch = useDispatch();
  const { items, isLoading, error } = useSelector(state => state.contacts);
  const filter = useSelector(state => state.filter);
  const query = filter.trim().toLowerCase();
  const visibleContacts = items.filter(contact =>
    contact.name.toLowerCase().includes(query)
  );

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <main className={styles.page}>
      <h1>Книга контактів</h1>
      <ContactForm />
      <section aria-labelledby="contacts-heading" aria-busy={isLoading}>
        <h2 id="contacts-heading">Контакти</h2>
        <Filter />
        {isLoading && <p role="status">Виконується запит…</p>}
        {error && (
          <div role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => dispatch(fetchContacts())}>
              Оновити список
            </button>
          </div>
        )}
        {(visibleContacts.length > 0 || (!isLoading && !error)) && (
          <ContactList contacts={visibleContacts} />
        )}
      </section>
    </main>
  );
}
