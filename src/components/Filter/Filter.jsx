import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../../redux/store';
import styles from './Filter.module.css';

export function Filter() {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.filter);

  return (
    <label className={styles.filter}>
      Пошук за ім’ям
      <input
        type="search"
        value={filter}
        onChange={event => dispatch(setFilter(event.target.value))}
      />
    </label>
  );
}
