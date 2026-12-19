import { useState } from 'react';
import { useNavigate } from 'react-router-native';

import SignUpForm from './SignUpForm';
import useCreateUser from '../hooks/useCreateUser';
import useSignIn from '../hooks/useSignIn';

const SignUp = () => {
  const [createUser] = useCreateUser();
  const [signIn] = useSignIn();
  const [submitError, setSubmitError] = useState('');
  const navigate = useNavigate();

  const onSubmit = async ({ username, password }) => {
    setSubmitError('');
    try {
      await createUser({ username: username.trim(), password });
      await signIn({ username: username.trim(), password });
      navigate('/');
    } catch (e) {
      setSubmitError(e?.message || 'Sign up failed. Please try again.');
    }
  };

  return <SignUpForm onSubmit={onSubmit} submitError={submitError} />;
};

export default SignUp;
