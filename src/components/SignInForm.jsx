import { View, TextInput, Pressable } from 'react-native';
import { useFormik } from 'formik';
import * as yup from 'yup';

import Text from './Text';
import formStyles from '../styles/formStyles';

const initialValues = {
  username: '',
  password: '',
};

const validationSchema = yup.object().shape({
  username: yup.string().trim().required('Username is required'),
  password: yup.string().required('Password is required'),
});

const SignInForm = ({ onSubmit, submitError = '' }) => {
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
          autoComplete="password"
          textContentType="password"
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
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Sign in"
        accessibilityState={{ disabled: formik.isSubmitting }}
        disabled={formik.isSubmitting}
        style={[
          formStyles.button,
          formik.isSubmitting && formStyles.buttonDisabled,
        ]}
        onPress={formik.handleSubmit}
      >
        <Text fontWeight="bold" style={formStyles.buttonText}>
          Sign in
        </Text>
      </Pressable>
    </View>
  );
};

export default SignInForm;
