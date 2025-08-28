import React from 'react';

const ObservationModal = ({ record, tools, observation, onObservationChange, onSave, onClose }) => {
    const tool = tools.find(t => t.id === record.tool_id);
    
    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h3 className="modal-title">Observação da Ferramenta</h3>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>
                
                <div className="form-group">
                    <label>Ferramenta</label>
                    <input
                        type="text"
                        className="form-control"
                        value={tool ? `${tool.code} - ${tool.description}` : 'N/A'}
                        disabled
                    />
                </div>
                
                <div className="form-group">
                    <label>Registro</label>
                    <input
                        type="text"
                        className="form-control"
                        value={`ID: ${record.id} - ${record.machine} - ${record.pieces} peças`}
                        disabled
                    />
                </div>
                
                <div className="form-group">
                    <label>Motivo da Falha/Observação</label>
                    <textarea
                        className="form-control"
                        rows="4"
                        value={observation}
                        onChange={(e) => onObservationChange(e.target.value)}
                        placeholder="Descreva o motivo da falha ou observações relevantes..."
                    />
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                    <button className="btn" onClick={onClose} style={{ background: 'var(--light-gray)' }}>
                        Cancelar
                    </button>
                    <button className="btn btn-primary" onClick={onSave}>
                        Salvar Observação
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ObservationModal;
