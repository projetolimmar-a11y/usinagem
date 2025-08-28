import React, { useState } from 'react';

const LoginScreen = ({ onLogin, onSwitchToRegister }) => {
    const [cpf, setCpf] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        
        if (!cpf || !password) {
            setError('CPF e senha são obrigatórios');
            return;
        }

        const success = onLogin(cpf.replace(/\D/g, ''), password);
        if (!success) {
            setError('CPF ou senha incorretos');
        }
    };

    return (
        <div className="auth-container">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary-color)' }}>
                Login no Sistema
            </h2>
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>CPF</label>
                    <input
                        type="text"
                        className="form-control"
                        value={cpf}
                        onChange={(e) => setCpf(e.target.value)}
                        placeholder="000.000.000-00"
                        maxLength="14"
                    />
                </div>
                
                <div className="form-group">
                    <label>Senha</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Digite sua senha"
                    />
                </div>
                
                {error && <div className="error">{error}</div>}
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Entrar
                </button>
            </form>
            
            <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                Não tem uma conta?{' '}
                <a href="#" onClick={onSwitchToRegister} style={{ color: 'var(--secondary-color)' }}>
                    Cadastre-se aqui
                </a>
            </p>
        </div>
    );
};

export default LoginScreen;
