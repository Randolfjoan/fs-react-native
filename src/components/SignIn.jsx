import { useState } from 'react';
import { useNavigate } from 'react-router-native';

import SignInForm from './SignInForm';
import useSignIn from '../hooks/useSignIn';

const SignIn = () => {
  const [signIn] = useSignIn();
  const [submitError, setSubmitError] = useState('');
  const navigate = useNavigate();

  const onSubmit = async ({ username, password }) => {
    setSubmitError('');
    try {
      await signIn({ username: username.trim(), password });
      navigate('/');
    } catch (e) {
      setSubmitError(e?.message || 'Sign in failed. Please check your credentials.');
    }
  };

  return <SignInForm onSubmit={onSubmit} submitError={submitError} />;
};

export default SignIn;
