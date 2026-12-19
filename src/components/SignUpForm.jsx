import { View, TextInput, Pressable } from 'react-native';
import { useFormik } from 'formik';
import * as yup from 'yup';

import Text from './Text';
import formStyles from '../styles/formStyles';

const initialValues = {
  username: '',
  password: '',
  passwordConfirmation: '',
};

const validationSchema = yup.object().shape({
  username: yup
    .string()
    .trim()
    .required('Username is required')
    .min(5, 'Username must be at least 5 characters')
    .max(30, 'Username must be at most 30 characters'),
  password: yup
    .string()
    .required('Password is required')
    .min(5, 'Password must be at least 5 characters')
    .max(50, 'Password must be at most 50 characters'),
  passwordConfirmation: yup
    .string()
    .required('Password confirmation is required')
    .oneOf([yup.ref('password')], 'Passwords must match'),
});

const SignUpForm = ({ onSubmit, submitError = '' }) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <View style={formStyles.container}>
      {Boolean(submitError) && (
        <Text style={formStyles.submitError} accessibilityRole="alert">
          {submitError}
        </Text>
      )}
      <View style={formStyles.field}>
        <TextInput
          accessibilityLabel="Username"
          placeholder="Username"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          textContentType="username"
          value={formik.values.username}
          onChangeText={formik.handleChange('username')}
          onBlur={formik.handleBlur('username')}
          style={[
            formStyles.input,
            formik.touched.username &&
              formik.errors.username &&
              formStyles.inputError,
          ]}
        />
        {formik.touched.username && formik.errors.username && (
          <Text style={formStyles.errorText} accessibilityRole="alert">
            {formik.errors.username}
          </Text>
        )}
      </View>
      <View style={formStyles.field}>
        <TextInput
          accessibilityLabel="Password"
          placeholder="Password"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="new-password"
          textContentType="newPassword"
          value={formik.values.password}
          onChangeText={formik.handleChange('password')}
          onBlur={formik.handleBlur('password')}
          style={[
            formStyles.input,
            formik.touched.password &&
              formik.errors.password &&
              formStyles.inputError,
          ]}
        />
        {formik.touched.password && formik.errors.password && (
          <Text style={formStyles.errorText} accessibilityRole="alert">
            {formik.errors.password}
          </Text>
        )}
      </View>
      <View style={formStyles.field}>
        <TextInput
          accessibilityLabel="Password confirmation"
          placeholder="Password confirmation"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="new-password"
          textContentType="newPassword"
          value={formik.values.passwordConfirmation}
          onChangeText={formik.handleChange('passwordConfirmation')}
          onBlur={formik.handleBlur('passwordConfirmation')}
          style={[
            formStyles.input,
            formik.touched.passwordConfirmation &&
              formik.errors.passwordConfirmation &&
              formStyles.inputError,
          ]}
        />
        {formik.touched.passwordConfirmation &&
          formik.errors.passwordConfirmation && (
            <Text style={formStyles.errorText} accessibilityRole="alert">
              {formik.errors.passwordConfirmation}
            </Text>
          )}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Sign up"
        accessibilityState={{ disabled: formik.isSubmitting }}
        disabled={formik.isSubmitting}
        style={[
          formStyles.button,
          formik.isSubmitting && formStyles.buttonDisabled,
        ]}
        onPress={formik.handleSubmit}
      >
        <Text fontWeight="bold" style={formStyles.buttonText}>
          Sign up
        </Text>
      </Pressable>
    </View>
  );
};

export default SignUpForm;
