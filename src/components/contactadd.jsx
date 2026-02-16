import { useState } from "react";

function ContactForm() {
  const [name, setName] = useState("");
  const [contacts, setContacts] = useState([]);

  function handleAdd() {
    if (name.trim() === "") return;

    setContacts([...contacts, name]); // add to array
    setName(""); // clear input
  }

  function handleDelete(index) {
    const updatedContacts = contacts.filter((_, i) => i !== index);
    setContacts(updatedContacts);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Contact Form</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>
        Add
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {contacts.map((person, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {person}
            <button
              onClick={() => handleDelete(index)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ContactForm;
