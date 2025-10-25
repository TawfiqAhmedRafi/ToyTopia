import React, { createContext, useEffect, useState } from "react";
import { app } from "../Firebase/firebase.config";
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
const googleProvider = new GoogleAuthProvider();
export const AuthContext = createContext();
const auth = getAuth(app);
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  console.log(user, loading);
  
//   signUP
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

// logout
  const logOut = () => {
    return signOut(auth);
  };
// signIn
  const logIn = (email, password) => {
    setLoading(true)
    return signInWithEmailAndPassword(auth, email, password);
  };
//   update user
const updateUser =(updatedData)=>{
    return updateProfile(auth.currentUser,updatedData);
}
// googe sign in
const googleSignIn=()=>{
  setLoading(true);
  return signInWithPopup(auth, googleProvider)
  
}

// observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => {
      unsubscribe();
    };
  }, []);
  const authData = {
    user,
    setUser,
    auth,
    createUser,
    logOut,
    logIn,
    loading,
    setLoading,
    updateUser,
    googleSignIn
  };
  return <AuthContext value={authData}>{children}</AuthContext>;
};

export default AuthProvider;
