import { render, fireEvent, screen, waitFor } from '@testing-library/react-native';

import SignUpForm from '../SignUpForm';

describe('SignUpForm', () => {
  it('calls onSubmit with valid credentials and displays Sign up button', async () => {
    const onSubmit = jest.fn();

    await render(<SignUpForm onSubmit={onSubmit} />);

    await fireEvent.changeText(screen.getByPlaceholderText('Username'), 'newuser');
    await fireEvent.changeText(screen.getByPlaceholderText('Password'), 'password123');
    await fireEvent.changeText(
      screen.getByPlaceholderText('Password confirmation'),
      'password123'
    );

    await fireEvent.press(screen.getByText('Sign up'));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0][0]).toEqual({
      username: 'newuser',
      password: 'password123',
      passwordConfirmation: 'password123',
    });
  });

  it('shows validation error when passwords do not match', async () => {
    const onSubmit = jest.fn();

    await render(<SignUpForm onSubmit={onSubmit} />);

    await fireEvent.changeText(screen.getByPlaceholderText('Username'), 'newuser');
    await fireEvent.changeText(screen.getByPlaceholderText('Password'), 'password123');
    await fireEvent.changeText(
      screen.getByPlaceholderText('Password confirmation'),
      'different'
    );

    await fireEvent.press(screen.getByText('Sign up'));

    expect(await screen.findByText('Passwords must match')).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
