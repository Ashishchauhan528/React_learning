import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    console.log(e.target.name, e.target.value);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Message Sent Successfully 🚀");
    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };
  const obj1 ={
    name: "Sarthak",
    email: "s@gmail.com",
    address:{
        address1:"Delhi",
        address2:"India"
    }
  }
//   const obj2 = obj1;
//   const obj3 = {
    // name: "Saru",
    // email: "a@gmail.com"
//   }
  const obj4 = {...obj1};
  console.log("obj4:",obj4);
//   console.log("logging object",Object.is(obj1,obj4));

  return (
    <section className="contact">
      <h2>Contact Us</h2>
      <p className="subtitle">
        We'd love to hear from you. Send us a message!
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn-primary">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
