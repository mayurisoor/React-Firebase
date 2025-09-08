import React, { useEffect, useState } from "react";
import { auth } from "../firebase-config";
import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState("");

  const logIn = (e) => {
    console.log("inside");
    e.preventDefault();
    // firebase method
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log(userCredential);
        const loggedInUser = userCredential.user;
        setUser(loggedInUser);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const logOut = () => {
    // firebase method
    signOut(auth)
      .then(() => {
        setUser(null);
        console.log("sign Out");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    // firebase method onAuthStateChanged
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div>
      <h1>Log In</h1>
      <form action="submit" onSubmit={logIn}>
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
        <button type="submit">Log In</button>
      </form>
      {user ? (
        <div>
          <p>Welcome, {user.email}</p>
          <button type="button" onClick={logOut}>
            Log Out
          </button>
        </div>
      ) : (
        <p>You are not logged In.</p>
      )}
    </div>
  );
};

export default Login;
