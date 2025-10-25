import React, { createContext, useEffect, useState } from "react";
import { app } from "../Firebase/firebase.config";
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

export const AuthContext = createContext();

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);

  console.log(user, loading);

  //wishlist
  const addToWishlist = (toy) => {
    if (!wishlist.find((item) => item.toyId === toy.toyId)) {
      setWishlist([...wishlist, toy]);
    }
  };
  const removeFromWishlist = (toyId) => {
    setWishlist(wishlist.filter((item) => item.toyId !== toyId));
  };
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
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  //   update user
  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData);
  };
  // googe sign in
  const googleSignIn = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };
  // password reset
  const passwordReset = (email) => {
    return sendPasswordResetEmail(auth,email);
  };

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
    googleSignIn,
    passwordReset,
    wishlist,
    addToWishlist,
    removeFromWishlist
  };
  return <AuthContext value={authData}>{children}</AuthContext>;
};

export default AuthProvider;
