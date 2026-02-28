import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserRegistrationSchema, UserRegistration } from 'shared-schemas';

//  Changing schema updates both frontend and backend
// If we update the schema in `shared-schemas/src/index.ts`,
// we immediately get validation and type updates here in the client.

function App() {
    const [serverMessage, setServerMessage] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<UserRegistration>({
        resolver: zodResolver(UserRegistrationSchema),
        mode: 'onChange', // Validate instantly instead of just on touched
    });

    const onSubmit = async (data: UserRegistration) => {
        try {
            const response = await fetch('http://localhost:3001/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            const result = await response.json();
            if (response.ok) {
                setServerMessage('Success: ' + result.message);
            } else {
                setServerMessage('Backend Validation Error: ' + JSON.stringify(result.errors));
            }
        } catch (error) {
            setServerMessage('Request failed: ' + String(error));
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
                <h2>Register Account</h2>
                <p>Single Source of Truth Validation Example</p>

                <div className="input-group">
                    <label>Username</label>
                    <input {...register('username')} placeholder="3+ characters" autoComplete="new-username" />
                    {errors.username && <div className="error">{errors.username.message}</div>}
                </div>

                <div className="input-group">
                    <label>Email</label>
                    <input type="email" {...register('email')} placeholder="john@example.com" />
                    {errors.email && <div className="error">{errors.email.message}</div>}
                </div>

                <div className="input-group">
                    <label>Password</label>
                    <input type="password" {...register('password')} placeholder="8+ characters" autoComplete="new-password" />
                    {errors.password && <div className="error">{errors.password.message}</div>}
                </div>

                <div className="input-group">
                    <label>Confirm Password</label>
                    <input type="password" {...register('confirmPassword')} placeholder="Must match password" />
                    {errors.confirmPassword && <div className="error">{errors.confirmPassword.message}</div>}
                </div>

                <div className="input-group">
                    <label>Age (Optional)</label>
                    <input
                        type="number"
                        {...register('age', { valueAsNumber: true })}
                        placeholder="18"
                    />
                    {errors.age && <div className="error">{errors.age.message}</div>}
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Registering...' : 'Register'}
                </button>

                {serverMessage && (
                    <div style={{ marginTop: '1rem', padding: '1rem', background: '#eef' }}>
                        <small>{serverMessage}</small>
                    </div>
                )}
            </form>
        </div>
    );
}

export default App;
