import React, { useState } from 'react';

const RegisterScreen = ({ onRegister, onSwitchToLogin }) => {
    const [name, setName] = useState('');
    const [cpf, setCpf] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        
        if (!name || !cpf || !password || !confirmPassword) {
            setError('Todos os campos são obrigatórios');
            return;
        }

        if (password !== confirmPassword) {
            setError('As senhas não coincidem');
            return;
        }

        const success = onRegister(name, cpf.replace(/\D/g, ''), password, confirmPassword);
        if (success) {
            setSuccess('Cadastro realizado com sucesso!');
            setTimeout(() => onSwitchToLogin(), 2000);
        } else {
            setError('Erro ao realizar cadastro');
        }
    };

    return (
        <div className="auth-container">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary-color)' }}>
                Cadastro de Usuário
            </h2>
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nome Completo</label>
                    <input
                        type="text"
                        className="form-control"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Digite seu nome completo"
                    />
                </div>
                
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
                
                <div className="form-group">
                    <label>Confirmar Senha</label>
                    <input
                        type="password"
                        className="form-control"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirme sua senha"
                    />
                </div>
                
                {error && <div className="error">{error}</div>}
                {success && <div className="success">{success}</div>}
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Cadastrar
                </button>
            </form>
            
            <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                Já tem uma conta?{' '}
                <a href="#" onClick={onSwitchToLogin} style={{ color: 'var(--secondary-color)' }}>
                    Faça login aqui
                </a>
            </p>
        </div>
    );
};

export default RegisterScreen;
