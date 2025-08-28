import React, { useState } from 'react';
import EditRecordModal from './EditRecordModal';

const RecordsScreen = ({ records, tools, failures, onEditRecord }) => {
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedRecord, setSelectedRecord] = useState(null);

    const handleEditClick = (record) => {
        setSelectedRecord(record);
        setShowEditModal(true);
    };

    return (
        <div>
            <h1>Consulta de Registros</h1>
            <table className="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Ferramenta</th>
                        <th>Máquina</th>
                        <th>Peças</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {records.map(record => (
                        <tr key={record.id}>
                            <td>{record.id}</td>
                            <td>{tools.find(tool => tool.id === record.tool_id)?.code}</td>
                            <td>{record.machine}</td>
                            <td>{record.pieces}</td>
                            <td>
                                <button onClick={() => handleEditClick(record)}>Editar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {showEditModal && (
                <EditRecordModal
                    record={selectedRecord}
                    tools={tools}
                    onEditRecord={onEditRecord}
                    onClose={() => setShowEditModal(false)}
                />
            )}
        </div>
    );
};

export default RecordsScreen;
