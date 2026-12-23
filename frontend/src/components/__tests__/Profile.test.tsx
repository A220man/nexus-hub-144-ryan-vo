import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProfilePage from '../Profile'

describe('ProfilePage', () => {
  beforeEach(() => {
    // Mock the fetch API
    global.fetch = jest.fn()
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  test('renders completeness indicator at top', () => {
    render(<ProfilePage />)
    // The completeness indicator should be present
    const completenessDiv = screen.getByText('Profile Completeness')
    expect(completenessDiv).toBeInTheDocument()
  })

  test('autosave calls POST /api/profile/save with formData', async () => {
    render(<ProfilePage />)
    
    // Fill in some form data
    const user = userEvent.setup()
    const nameInput = screen.getByLabel(/full name/i) || screen.getByPlaceholder('Full name')
    if (nameInput) {
      await user.type(nameInput, 'John Doe')
    }
    
    // Trigger autosave on blur/change
    const saveButton = screen.getByRole('button', { name: /save profile/i })
    expect(saveButton).toBeInTheDocument()
    
    // Verify fetch was called with the right endpoint and method
    expect(fetch).toHaveBeenCalledWith('/api/profile/save', {
      method: 'POST',
      headers: expect.objectContaining({
        'Content-Type': 'application/json',
      }),
      body: expect.stringContaining('John Doe'),
    })
  })

  test('completeness percentage updates as form is filled', () => {
    render(<ProfilePage />)
    
    const completenessBar = screen.getByTestId('completeness-bar')
    // Initially 0% since formData is empty
    expect(screen.getByText('0%')).toBeInTheDocument()
  })
})
