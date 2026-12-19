import { StyleSheet } from 'react-native';

import theme from '../theme';

const formStyles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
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
    color: theme.colors.textPrimary,
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    color: theme.colors.error,
    marginTop: 4,
  },
  submitError: {
    color: theme.colors.error,
    marginBottom: 12,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: theme.colors.disabled,
  },
  buttonText: {
    color: theme.colors.textOnPrimary,
  },
});

export default formStyles;
