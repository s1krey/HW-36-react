import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { deleteContact } from '../../redux/operations';
import styles from './ContactList.module.css';

export function ContactList({ contacts }) {
  const dispatch = useDispatch();
  const isLoading = useSelector(state => state.contacts.isLoading);

  if (contacts.length === 0) {
    return <p className={styles.empty}>Контактів не знайдено.</p>;
  }

  return (
    <ul className={styles.list}>
      {contacts.map(({ id, name, number }) => (
        <li key={id}>
          <div>
            <strong>{name}</strong>
            <div>{number}</div>
          </div>
          <button
            type="button"
            disabled={isLoading}
            aria-label={`Видалити контакт ${name}`}
            onClick={() => dispatch(deleteContact(id))}
          >
            Видалити
          </button>
        </li>
      ))}
    </ul>
  );
}

ContactList.propTypes = {
  contacts: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    number: PropTypes.string.isRequired,
  }).isRequired).isRequired,
};
