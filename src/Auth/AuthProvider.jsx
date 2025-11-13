import React, { useEffect, useState } from "react";
import { AuthContext } from "../Auth/AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "./firebase.config";
const googleProvider = new GoogleAuthProvider();
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const creatUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const login = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  const logOut = () => {
    setLoading(true);
    return signOut(auth);
  };
  const googleLogIn = () => {
    return signInWithPopup(auth, googleProvider);
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log("hlw state", currentUser);
      setLoading(false);
      setUser(currentUser);
      return () => unsubscribe();
    });
  }, []);

  const authInfo = {
    googleLogIn,
    creatUser,
    login,
    user,
    logOut,
    loading,
    setLoading,
  };
  return (
    <div>
      <AuthContext value={authInfo}>{children}</AuthContext>;
    </div>
  );
};

export default AuthProvider;
