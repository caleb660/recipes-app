import {render, screen} from '@testing-library/react';
import {MemoryRouter, Routes, Route} from 'react-router-dom';
import {ProtectedRoute} from './protectedRoute';

describe('ProtectedRoute', () => {
    it('renders children when authenticated', () => {
        render(
            <MemoryRouter initialEntries={['/recipes/add']}>
                <Routes>
                    <Route path="/recipes/add" element={
                        <ProtectedRoute isLoggedIn={true} path="add">
                            <div>Add form</div>
                        </ProtectedRoute>
                    }/>
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByText('Add form')).toBeInTheDocument();
    });

    it('redirects unauthenticated users to login with intended path', () => {
        render(
            <MemoryRouter initialEntries={['/recipes/add']}>
                <Routes>
                    <Route path="/login" element={<div>Login page</div>}/>
                    <Route path="/recipes/add" element={
                        <ProtectedRoute isLoggedIn={false} path="add">
                            <div>Add form</div>
                        </ProtectedRoute>
                    }/>
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByText('Login page')).toBeInTheDocument();
        expect(screen.queryByText('Add form')).not.toBeInTheDocument();
    });
});
