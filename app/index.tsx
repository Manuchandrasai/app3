import { useEffect } from 'react';
import { router } from 'expo-router';

export default function IndexScreen() {
  useEffect(() => {
    // Redirect to sign in page on app start
    router.replace('/auth/signin');
  }, []);

  return null;
}