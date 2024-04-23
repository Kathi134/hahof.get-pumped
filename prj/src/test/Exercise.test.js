import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom'; // for additional matchers
import { UserProvider } from '../context/UserContext';
import Exercises from '../pages/Exercises'; // Import your Exercises component
import MemoryRouter from 'react-router-dom'

describe('Exercises Component', () => {
  it('adds a new exercise when save button is clicked', async () => {
    // Mock Exercise.add method
    const addMock = jest.fn();

    // Render Exercises component wrapped with UserProvider
    const { getByText, getByLabelText } = render(
        <MemoryRouter>
      <UserProvider>
            <Exercises />
      </UserProvider>
        </MemoryRouter>
    );

    // Find and click the add button
    const addButton = getByLabelText('add-exercise');
    fireEvent.click(addButton);

    // Wait for the add dialog to appear
    await waitFor(() => getByText('Neue Übung'));

    // Fill in the form fields
    const nameInput = getByLabelText('Name');
    const categoryInput = getByLabelText('Kategorien');
    const descriptionInput = getByLabelText('Beschreibung');
    fireEvent.change(nameInput, { target: { value: 'Test Exercise' } });
    fireEvent.change(categoryInput, { target: { value: 'Test Category' } });
    fireEvent.change(descriptionInput, { target: { value: 'Test Description' } });

    // Find and click the save button
    const saveButton = getByLabelText('save');
    fireEvent.click(saveButton);

    // Ensure Exercise.add was called with the correct parameters
    expect(addMock).toHaveBeenCalledWith(expect.objectContaining({
      name: 'Test Exercise',
      categories: ['Test Category'],
      description: 'Test Description',
    }));
  });
});
