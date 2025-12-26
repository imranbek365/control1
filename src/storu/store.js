import { create } from 'zustand';

const useContactsStore = create((set) => ({
  contacts: [], 
  addContact: (newContact) => set((state) => ({
    contacts: [newContact, ...state.contacts]
  })),
  deleteContact: (id) => set((state) => ({
    contacts: state.contacts.filter(contact => contact.id !== id)
  })),
  toggleFavorite: (id) => set((state) => ({
    contacts: state.contacts.map(contact =>
      contact.id === id ? { ...contact, favorite: !contact.favorite } : contact
    )
  }))
}));

export default useContactsStore;
