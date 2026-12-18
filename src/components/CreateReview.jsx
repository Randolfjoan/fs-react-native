import { View, StyleSheet, TextInput, Pressable } from 'react-native';
import { useNavigate } from 'react-router-native';
import { useFormik } from 'formik';
import * as yup from 'yup';

import Text from './Text';
import theme from '../theme';
import useCreateReview from '../hooks/useCreateReview';

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 12,
  },
  field: {
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.textSecondary,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#d73a4a',
  },
  errorText: {
    color: '#d73a4a',
    marginTop: 4,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
  },
});

const initialValues = {
  ownerName: '',
  repositoryName: '',
  rating: '',
  text: '',
};

const validationSchema = yup.object().shape({
  ownerName: yup.string().required('Repository owner name is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup
    .number()
    .typeError('Rating must be a number')
    .required('Rating is required')
    .min(0, 'Rating must be between 0 and 100')
    .max(100, 'Rating must be between 0 and 100'),
  text: yup.string(),
});

const CreateReview = () => {
  const [createReview] = useCreateReview();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      try {
        const { data } = await createReview(values);
        navigate(`/repository/${data.createReview.repositoryId}`);
      } catch (e) {
        console.log(e);
      }
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.field}>
        <TextInput
          placeholder="Repository owner name"
          value={formik.values.ownerName}
          onChangeText={formik.handleChange('ownerName')}
          onBlur={formik.handleBlur('ownerName')}
          style={[
            styles.input,
            formik.touched.ownerName && formik.errors.ownerName && styles.inputError,
          ]}
        />
        {formik.touched.ownerName && formik.errors.ownerName && (
          <Text style={styles.errorText}>{formik.errors.ownerName}</Text>
        )}
      </View>
      <View style={styles.field}>
        <TextInput
          placeholder="Repository name"
          value={formik.values.repositoryName}
          onChangeText={formik.handleChange('repositoryName')}
          onBlur={formik.handleBlur('repositoryName')}
          style={[
            styles.input,
            formik.touched.repositoryName &&
              formik.errors.repositoryName &&
              styles.inputError,
          ]}
        />
        {formik.touched.repositoryName && formik.errors.repositoryName && (
          <Text style={styles.errorText}>{formik.errors.repositoryName}</Text>
        )}
      </View>
      <View style={styles.field}>
        <TextInput
          placeholder="Rating between 0 and 100"
          keyboardType="numeric"
          value={formik.values.rating}
          onChangeText={formik.handleChange('rating')}
          onBlur={formik.handleBlur('rating')}
          style={[
            styles.input,
            formik.touched.rating && formik.errors.rating && styles.inputError,
          ]}
        />
        {formik.touched.rating && formik.errors.rating && (
          <Text style={styles.errorText}>{formik.errors.rating}</Text>
        )}
      </View>
      <View style={styles.field}>
        <TextInput
          placeholder="Review"
          multiline
          value={formik.values.text}
          onChangeText={formik.handleChange('text')}
          onBlur={formik.handleBlur('text')}
          style={[styles.input, styles.multiline]}
        />
      </View>
      <Pressable style={styles.button} onPress={formik.handleSubmit}>
        <Text fontWeight="bold" style={styles.buttonText}>
          Create a review
        </Text>
      </Pressable>
    </View>
  );
};

export default CreateReview;
