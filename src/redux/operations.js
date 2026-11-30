import { createAsyncThunk } from '@reduxjs/toolkit';

const endpoint = (process.env.REACT_APP_CONTACTS_URL?.trim() ||
  'https://6b0d68cc895470b8a160303b.mockapi.io/contacts'
).replace(/\/+$/, '');

async function request(path, options) {
  if (!endpoint) {
    throw new Error('Налаштуйте адресу API для контактів.');
  }

  const response = await fetch(endpoint + path, options);
  if (!response.ok) {
    throw new Error(`Запит не виконано (HTTP ${response.status}).`);
  }
  return response;
}

const canRequest = (_, { getState }) => !getState().contacts.isLoading;

export const fetchContacts = createAsyncThunk(
  'contacts/fetchAll',
  async (_, { signal }) => {
    const response = await request('', { signal });
    const contacts = await response.json();
    if (!Array.isArray(contacts)) {
      throw new Error('API повернуло некоректний список контактів.');
    }
    return contacts;
  },
  { condition: canRequest }
);

export const addContact = createAsyncThunk(
  'contacts/addContact',
  async (contact, { signal }) => {
    const response = await request('', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contact),
      signal,
    });
    return response.json();
  },
  { condition: canRequest }
);

export const deleteContact = createAsyncThunk(
  'contacts/deleteContact',
  async (id, { signal }) => {
    await request(`/${encodeURIComponent(id)}`, { method: 'DELETE', signal });
    return id;
  },
  { condition: canRequest }
);
