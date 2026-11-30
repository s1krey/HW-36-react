import { configureStore, createEntityAdapter, createSelector, createSlice, isAnyOf } from '@reduxjs/toolkit';
import { addContact, deleteContact, fetchContacts } from './operations';

const contactsAdapter = createEntityAdapter();

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: contactsAdapter.getInitialState({ isLoading: false, error: null }),
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchContacts.fulfilled, contactsAdapter.setAll)
      .addCase(addContact.fulfilled, contactsAdapter.addOne)
      .addCase(deleteContact.fulfilled, contactsAdapter.removeOne)
      .addMatcher(
        isAnyOf(fetchContacts.pending, addContact.pending, deleteContact.pending),
        state => {
          state.isLoading = true;
          state.error = null;
        }
      )
      .addMatcher(
        isAnyOf(fetchContacts.fulfilled, addContact.fulfilled, deleteContact.fulfilled),
        state => {
          state.isLoading = false;
        }
      )
      .addMatcher(
        isAnyOf(fetchContacts.rejected, addContact.rejected, deleteContact.rejected),
        (state, { error }) => {
          state.isLoading = false;
          state.error = error.message;
        }
      );
  },
});

const filterSlice = createSlice({
  name: 'filter',
  initialState: '',
  reducers: {
    setFilter: (_, { payload }) => payload,
  },
});

export const { setFilter } = filterSlice.actions;
export const store = configureStore({
  reducer: { contacts: contactsSlice.reducer, filter: filterSlice.reducer },
});

export const { selectAll: selectContacts } = contactsAdapter.getSelectors(
  state => state.contacts
);

export const selectVisibleContacts = createSelector(
  [selectContacts, state => state.filter],
  (contacts, filter) => {
    const query = filter.trim().toLowerCase();
    return query
      ? contacts.filter(contact => contact.name.toLowerCase().includes(query))
      : contacts;
  }
);
