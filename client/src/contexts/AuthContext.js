import React, { createContext, useContext, useState, useEffect } from "react";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isNewUser, setIsNewUser] = useState(false);
  const [setupComplete, setSetupComplete] = useState(false);

  async function loginWithGoogle() {
    const result = await signInWithPopup(auth, googleProvider);
    const uid = result.user.uid;

    try {
      const res = await fetch(`http://localhost:5000/api/habits?user_id=${uid}`);
      const habits = await res.json();
      if (!habits || habits.length === 0) {
        setIsNewUser(true);
        setSetupComplete(false);
      } else {
        setIsNewUser(false);
        setSetupComplete(true);
      }
    } catch {
      setIsNewUser(true);
      setSetupComplete(false);
    }

    return result;
  }

  function logout() {
    setIsNewUser(false);
    setSetupComplete(false);
    return signOut(auth);
  }

  function completeSetup() {
    setIsNewUser(false);
    setSetupComplete(true);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          const res = await fetch(`http://localhost:5000/api/habits?user_id=${user.uid}`);
          const habits = await res.json();
          if (!habits || habits.length === 0) {
            setIsNewUser(true);
            setSetupComplete(false);
          } else {
            setIsNewUser(false);
            setSetupComplete(true);
          }
        } catch {
          setIsNewUser(true);
          setSetupComplete(false);
        }
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userId: currentUser?.uid || null,
    isNewUser,
    setupComplete,
    loginWithGoogle,
    logout,
    completeSetup,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
