import { useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { useNavigate } from 'react-router-native';
import { useFormik } from 'formik';
import * as yup from 'yup';

import Text from './Text';
import useCreateReview from '../hooks/useCreateReview';
import formStyles from '../styles/formStyles';

const initialValues = {
  ownerName: '',
  repositoryName: '',
  rating: '',
  text: '',
};

const validationSchema = yup.object().shape({
  ownerName: yup.string().trim().required('Repository owner name is required'),
  repositoryName: yup.string().trim().required('Repository name is required'),
  rating: yup
    .number()
    .typeError('Rating must be a number')
    .integer('Rating must be a whole number')
    .required('Rating is required')
    .min(0, 'Rating must be between 0 and 100')
    .max(100, 'Rating must be between 0 and 100'),
  text: yup.string(),
});

const CreateReview = () => {
  const [createReview] = useCreateReview();
  const [submitError, setSubmitError] = useState('');
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setSubmitError('');
      try {
        const { data } = await createReview(values);
        const repositoryId = data?.createReview?.repositoryId;
        if (!repositoryId) {
          throw new Error('Review was created without a repository reference.');
        }
        navigate(`/repository/${repositoryId}`);
      } catch (e) {
        setSubmitError(e?.message || 'Unable to create review. Please try again.');
      }
    },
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
          accessibilityLabel="Repository owner name"
          placeholder="Repository owner name"
          autoCapitalize="none"
          autoCorrect={false}
          value={formik.values.ownerName}
          onChangeText={formik.handleChange('ownerName')}
          onBlur={formik.handleBlur('ownerName')}
          style={[
            formStyles.input,
            formik.touched.ownerName &&
              formik.errors.ownerName &&
              formStyles.inputError,
          ]}
        />
        {formik.touched.ownerName && formik.errors.ownerName && (
          <Text style={formStyles.errorText} accessibilityRole="alert">
            {formik.errors.ownerName}
          </Text>
        )}
      </View>
      <View style={formStyles.field}>
        <TextInput
          accessibilityLabel="Repository name"
          placeholder="Repository name"
          autoCapitalize="none"
          autoCorrect={false}
          value={formik.values.repositoryName}
          onChangeText={formik.handleChange('repositoryName')}
          onBlur={formik.handleBlur('repositoryName')}
          style={[
            formStyles.input,
            formik.touched.repositoryName &&
              formik.errors.repositoryName &&
              formStyles.inputError,
          ]}
        />
        {formik.touched.repositoryName && formik.errors.repositoryName && (
          <Text style={formStyles.errorText} accessibilityRole="alert">
            {formik.errors.repositoryName}
          </Text>
        )}
      </View>
      <View style={formStyles.field}>
        <TextInput
          accessibilityLabel="Rating between 0 and 100"
          placeholder="Rating between 0 and 100"
          keyboardType="numeric"
          value={formik.values.rating}
          onChangeText={formik.handleChange('rating')}
          onBlur={formik.handleBlur('rating')}
          style={[
            formStyles.input,
            formik.touched.rating &&
              formik.errors.rating &&
              formStyles.inputError,
          ]}
        />
        {formik.touched.rating && formik.errors.rating && (
          <Text style={formStyles.errorText} accessibilityRole="alert">
            {formik.errors.rating}
          </Text>
        )}
      </View>
      <View style={formStyles.field}>
        <TextInput
          accessibilityLabel="Review text"
          placeholder="Review"
          multiline
          value={formik.values.text}
          onChangeText={formik.handleChange('text')}
          onBlur={formik.handleBlur('text')}
          style={[formStyles.input, formStyles.multiline]}
        />
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Create a review"
        accessibilityState={{ disabled: formik.isSubmitting }}
        disabled={formik.isSubmitting}
        style={[
          formStyles.button,
          formik.isSubmitting && formStyles.buttonDisabled,
        ]}
        onPress={formik.handleSubmit}
      >
        <Text fontWeight="bold" style={formStyles.buttonText}>
          Create a review
        </Text>
      </Pressable>
    </View>
  );
};

export default CreateReview;
