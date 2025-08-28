import React, { useState } from 'react';

const NewRecordScreen = ({ tools, onAddRecord, onCancel }) => {
    const [formData, setFormData] = useState({
        tool_id: '',
        machine: '',
        pieces: '',
        entry_datetime: '',
        exit_datetime: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddRecord({
            ...formData,
            pieces: parseInt(formData.pieces),
            entry_datetime: new Date(formData.entry_datetime).toISOString(),
            exit_datetime: new Date(formData.exit_datetime).toISOString()
        });
        onCancel();
    };

    return (
        <div>
            <h1>Novo Registro de Produção</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Ferramenta</label>
                    <select
                        value={formData.tool_id}
                        onChange={(e) => setFormData({ ...formData, tool_id: e.target.value })}
                    >
                        <option value="">Selecione uma ferramenta</option>
                        {tools.map(tool => (
                            <option key={tool.id} value={tool.id}>
                                {tool.code} - {tool.description}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label>Máquina</label>
                    <input
                        type="text"
                        value={formData.machine}
                        onChange={(e) => setFormData({ ...formData, machine: e.target.value })}
                    />
                </div>
                <div>
                    <label>Peças</label>
                    <input
                        type="number"
                        value={formData.pieces}
                        onChange={(e) => setFormData({ ...formData, pieces: e.target.value })}
                    />
                </div>
                <div>
                    <label>Data/Hora de Entrada</label>
                    <input
                        type="datetime-local"
                        value={formData.entry_datetime}
                        onChange={(e) => setFormData({ ...formData, entry_datetime: e.target.value })}
                    />
                </div>
                <div>
                    <label>Data/Hora de Saída</label>
                    <input
                        type="datetime-local"
                        value={formData.exit_datetime}
                        onChange={(e) => setFormData({ ...formData, exit_datetime: e.target.value })}
                    />
                </div>
                <button type="submit">Salvar</button>
                <button type="button" onClick={onCancel}>Cancelar</button>
            </form>
        </div>
    );
};

export default NewRecordScreen;
