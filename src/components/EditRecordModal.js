import React, { useState, useEffect } from 'react';

const EditRecordModal = ({ record, tools, onEditRecord, onClose }) => {
    const [formData, setFormData] = useState({ ...record });

    useEffect(() => {
        setFormData(record);
    }, [record]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onEditRecord(formData);
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3>Editar Registro</h3>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Ferramenta</label>
                        <select
                            value={formData.tool_id}
                            onChange={(e) => setFormData({ ...formData, tool_id: e.target.value })}
                        >
                            {tools.map(tool => (
                                <option key={tool.id} value={tool.id}>
                                    {tool.code}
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
                    <button type="submit">Salvar</button>
                    <button type="button" onClick={onClose}>Cancelar</button>
                </form>
            </div>
        </div>
    );
};

export default EditRecordModal; // Ensure this export is present
