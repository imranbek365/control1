import React, { useState } from 'react';
import useContactsStore from './store'; 
import { v4 as uuidv4 } from 'uuid'; 

function ContactList() {
  const { contacts, addContact, deleteContact, toggleFavorite } = useContactsStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      const newContact = {
        id: uuidv4(),
        name,
        phone,
        favorite: false,
      };
      addContact(newContact);
      setName('');
      setPhone('');
    }
  };

  return (
    <div>
      <h2>Список Контактов</h2>



        <form onSubmit={handleAdd} style={{ marginBottom: '20px' }}>    

        
        
        <input
          type="text"
          placeholder="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="tel"
          placeholder="Телефон"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button type="submit">Добавить Контакт</button>
      </form>

     
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div>
              {contact.favorite && '⭐ '}
              {contact.name} ({contact.phone})
            </div>
            <div>
              <button onClick={() => toggleFavorite(contact.id)} style={{ marginRight: '5px' }}>
                {contact.favorite ? '💔 Убрать' : '❤️ В избранное'}
              </button>
              <button onClick={() => deleteContact(contact.id)}>Удалить</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ContactList;
