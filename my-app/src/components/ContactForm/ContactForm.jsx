import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { addContact } from "../../redux/contactsOps";

import css from "./ContactForm.module.css";

function ContactForm() {
  const dispatch = useDispatch();

  const contacts = useSelector(state => state.contacts.items);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = e => {
    e.preventDefault();

    const exists = contacts.find(
      contact =>
        contact.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      alert(`${name} is already in contacts`);
      return;
    }

    dispatch(
      addContact({
        name,
        phone,
      })
    );

    setName("");
    setPhone("");
  };

  return (
    <form onSubmit={handleSubmit} className={css.form}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        required
        onChange={e => setName(e.target.value)}
      />

      <input
        type="tel"
        placeholder="Phone"
        value={phone}
        required
        onChange={e => setPhone(e.target.value)}
      />

      <button type="submit">Add contact</button>
    </form>
  );
}

export default ContactForm;