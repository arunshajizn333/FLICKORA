import React, { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../utils/firebase';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, removeUser } from '../utils/reduxStore/userSlice';
import {
  clearWatchlist,
  fetchWatchlist,
} from '../utils/reduxStore/watchlistSlice';

const AppLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const uid = useSelector((store) => store.user?.uid);

  // Centralized Auth Listener & Protected Route Enforcement
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        let resolvedPhotoURL = photoURL;
        try {
          const profileSnap = await getDoc(doc(db, 'users', uid));
          if (profileSnap.exists() && profileSnap.data()?.photoURL) {
            resolvedPhotoURL = profileSnap.data().photoURL;
          }
        } catch (err) {
          console.error('Failed to load user profile:', err);
        }

        dispatch(
          addUser({ uid, email, displayName, photoURL: resolvedPhotoURL })
        );
        if (location.pathname === '/') {
          navigate('/Home');
        }
      } else {
        dispatch(removeUser());
        if (location.pathname !== '/') {
          navigate('/');
        }
      }
    });

    return () => unsubscribe();
  }, [dispatch, navigate, location.pathname]);

  // Sync user's Firestore watchlist when signed-in user changes
  useEffect(() => {
    if (uid) {
      dispatch(fetchWatchlist(uid));
    } else {
      dispatch(clearWatchlist());
    }
  }, [dispatch, uid]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0c0e] text-[#f4f4f5] antialiased selection:bg-[#e85d3f]/30 selection:text-[#f4f4f5]">
      <Header />
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
