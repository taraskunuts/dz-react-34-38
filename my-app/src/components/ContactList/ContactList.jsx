import { useSelector, useDispatch } from "react-redux";

import { deleteContact } from "../../redux/contactsOps";

import "./ContactList.module.css";

function ContactList() {
  const dispatch = useDispatch();

  const contacts = useSelector(state => state.contacts.items);

  const filter = useSelector(state => state.filter);

  const visibleContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <ul>
      {visibleContacts.map(contact => (
        <li key={contact.id}>
          {contact.name}: {contact.phone}

          <button
            onClick={() => dispatch(deleteContact(contact.id))}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ContactList;