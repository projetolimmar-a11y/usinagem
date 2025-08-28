import React, { useState, useEffect } from 'react';
import LoginScreen from './LoginScreen';
import RegisterScreen from './RegisterScreen';
import DashboardScreen from './DashboardScreen';
import RecordsScreen from './RecordsScreen';
import NewRecordScreen from './NewRecordScreen';

const App = () => {
    const [currentUser , setCurrentUser ] = useState(null);
    const [currentScreen, setCurrentScreen] = useState('login');
    const [tools, setTools] = useState([]);
    const [records, setRecords] = useState([]);
    const [failures, setFailures] = useState([]);
    const [error, setError] = useState('');

    // Function to initialize mock data in localStorage if not present
    const initializeMockData = () => {
        if (!localStorage.getItem('tools')) {
            localStorage.setItem('tools', JSON.stringify([
                { id: 1, name: 'Tool A', type: 'Type 1' },
                { id: 2, name: 'Tool B', type: 'Type 2' }
            ]));
        }
        if (!localStorage.getItem('production_records')) {
            localStorage.setItem('production_records', JSON.stringify([]));
        }
        if (!localStorage.getItem('tool_failures')) {
            localStorage.setItem('tool_failures', JSON.stringify([]));
        }
    };

    useEffect(() => {
        // Initialize mock data and load data
        initializeMockData();
        loadData();
        const user = localStorage.getItem('currentUser ');
        if (user) {
            setCurrentUser (JSON.parse(user));
            setCurrentScreen('dashboard');
        }
    }, []);

    const loadData = () => {
    const toolsData = JSON.parse(localStorage.getItem('tools') || '[]');
    const recordsData = JSON.parse(localStorage.getItem('production_records') || '[]');
    const failuresData = JSON.parse(localStorage.getItem('tool_failures') || '[]');
    
    setTools(toolsData);
    setRecords(recordsData);
    setFailures(failuresData);
};


    const login = (cpf, password) => {
    // Trim the input values to remove any leading/trailing whitespace
    const trimmedCpf = cpf.trim();
    const trimmedPassword = password.trim();

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.cpf === trimmedCpf && u.password === trimmedPassword);
    
    console.log('Attempting login with:', { cpf: trimmedCpf, password: trimmedPassword }); // Debugging log

    if (user) {
    setCurrentUser (user);
    localStorage.setItem('currentUser ', JSON.stringify(user));
    setCurrentScreen('dashboard'); // Ensure this is set correctly
    return true;
}
    
};

    const logout = () => {
        // Logout logic
    };

    // Simple CPF validation function (checks for 11 digits, you can improve as needed)
    const validateCPF = (cpf) => {
        const cleaned = cpf.replace(/\D/g, '');
        return cleaned.length === 11;
    };

    const register = (name, cpf, password, confirmPassword) => {
    if (password !== confirmPassword) {
        setError('As senhas não coincidem');
        return false;
    }

    // Check if CPF is valid (you can comment this out for testing)
    if (!validateCPF(cpf)) {
        setError('CPF inválido');
        return false;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if user already exists
    const existingUser  = users.find(user => user.cpf === cpf);
    if (existingUser ) {
        setError('Usuário já cadastrado com este CPF');
        return false;
    }

    const newUser  = {
        id: users.length + 1,
        name,
        cpf,
        password,
        created_at: new Date().toISOString()
    };

    users.push(newUser );
    localStorage.setItem('users', JSON.stringify(users));
    return true;
};


    // Add the missing addProductionRecord function
    const addProductionRecord = (newRecord) => {
        // Example logic to add a new record to localStorage and state
        const recordsData = JSON.parse(localStorage.getItem('production_records') || '[]');
        const updatedRecords = [...recordsData, newRecord];
        localStorage.setItem('production_records', JSON.stringify(updatedRecords));
        setRecords(updatedRecords);
        setCurrentScreen('records'); // Optionally navigate to records screen after adding
    };

    // Add the missing editProductionRecord function
    const editProductionRecord = (updatedRecord) => {
        // Example logic to update a record in localStorage and state
        const recordsData = JSON.parse(localStorage.getItem('production_records') || '[]');
        const newRecords = recordsData.map(record =>
            record.id === updatedRecord.id ? updatedRecord : record
        );
        localStorage.setItem('production_records', JSON.stringify(newRecords));
        setRecords(newRecords);
    };

    return (
    <div>
        {currentUser  && (
            <header className="header">
                {/* Header content */}
            </header>
        )}

        <main className="main-content">
            {currentScreen === 'login' && (
                <LoginScreen onLogin={login} onSwitchToRegister={() => setCurrentScreen('register')} />
            )}
            {currentScreen === 'register' && (
                <RegisterScreen onRegister={register} onSwitchToLogin={() => setCurrentScreen('login')} />
            )}
               {currentScreen === 'dashboard' && (
       <div>
           <h1>Dashboard de Produção</h1>
           <p>Status das Ferramentas</p>
           <p>Registros Recentes</p>
       </div>
   )}
   
            {currentScreen === 'records' && currentUser  && (
                <RecordsScreen
                    records={records}
                    tools={tools}
                    failures={failures}
                    onEditRecord={editProductionRecord}
                />
            )}
            {currentScreen === 'new-record' && currentUser  && (
                <NewRecordScreen
                    tools={tools}
                    onAddRecord={addProductionRecord}
                    onCancel={() => setCurrentScreen('dashboard')}
                />
            )}
        </main>

        {currentUser  && (
            <footer className="footer">
                {/* Footer content */}
            </footer>
        )}
    </div>
);

};

export default App;
