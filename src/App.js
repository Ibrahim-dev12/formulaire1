import { useState } from "react";
import "./styles.css";

export default function App() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    console.log("nom:", nom);
    console.log("email:", email);
    console.log("message:", message);

    setNom("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="App">
      <h1>Envoyer Des Messages</h1>
      <form action="" onSubmit={handleSubmit}>
        <label>
          Nom:
          <input
            type="text"
            placeholder="entrez votre nom svp"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
        </label>
        <br />
        <label>
          Email:{" "}
          <input
            type="email"
            placeholder="entrez votre email svp"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <br />
        <label className="message">Message:</label>{" "}
        <textarea
          placeholder="entrez votre message svp"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <br />
        <button type="submit" value="envoyer">
          {" "}
          envoyer
        </button>
      </form>
    </div>
  );
}
