import React, { useState } from "react";
import { auth } from "../firebase-config";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

const Create = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const createAccount = (e) => {
    console.log('inside')
    e.preventDefault();
    // firebase method
    createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
        console.log(userCredential)
      }
    )
    .catch((error)=>{
        console.log(error);
    });
  };

  return (
    <div>
      <h1>Create New Account</h1>
      <form action="submit" onSubmit={createAccount}>
        <input
          type="email"
          name="email"
          placeholder="Enter your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Enter your Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default Create;
