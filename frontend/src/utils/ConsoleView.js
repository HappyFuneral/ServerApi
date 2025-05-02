import React, { useEffect, useState } from 'react';
import '../App.css';
import axiosInstance from '../axiosInstance'; // Importáljuk az axiosInstance-t

const API_BASE = '/api/compose';

function ConsoleView() {
    const [projects, setProjects] = useState([]);
    const [selectedProject, setSelectedProject] = useState('');
    const [services, setServices] = useState([]);
    const [containers, setContainers] = useState([]);
    const [logs, setLogs] = useState('');
    const [selectedService, setSelectedService] = useState('');
    const [statusMessage, setStatusMessage] = useState('');

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await axiosInstance.get(`${API_BASE}`);
                setProjects(res.data);
            } catch (error) {
                console.error("Error fetching projects:", error);
            }
        };
        fetchProjects();
    }, []);

    const fetchServices = async () => {
        if (!selectedProject) return;
        try {
            const res = await axiosInstance.get(`${API_BASE}/${selectedProject}/services`);
            setServices(res.data.services);
        } catch (error) {
            console.error("Error fetching services:", error);
        }
    };

    const fetchContainers = async () => {
        if (!selectedProject) return;
        try {
            const res = await axiosInstance.get(`${API_BASE}/${selectedProject}/containers`);
            setContainers(res.data);
        } catch (error) {
            console.error("Error fetching containers:", error);
        }
    };

    const fetchLogs = async (service) => {
        setSelectedService(service);
        try {
            const res = await axiosInstance.get(`${API_BASE}/${selectedProject}/logs`);
            setLogs(res.data || 'Nincs log.');
        } catch (error) {
            console.error("Error fetching logs:", error);
            setLogs('Hiba történt a logok lekérésekor.');
        }
    };

    const composeUp = async () => {
        try {
            await axiosInstance.post(`${API_BASE}/${selectedProject}/up`);
            setStatusMessage('✅ Konténerek elindítva');
            fetchContainers();
        } catch (error) {
            console.error("Error starting containers:", error);
        }
    };

    const composeDown = async () => {
        try {
            await axiosInstance.post(`${API_BASE}/${selectedProject}/down`);
            setStatusMessage('🛑 Konténerek leállítva');
            setContainers([]);
        } catch (error) {
            console.error("Error stopping containers:", error);
        }
    };

    const handleProjectChange = (e) => {
        const proj = e.target.value;
        setSelectedProject(proj);
        setLogs('');
        setStatusMessage('');
        setContainers([]);
        setServices([]);
        setSelectedService('');
        if (proj) {
            fetchServices();
            fetchContainers();
        }
    };

    return (
        <div className="App">
            <h1>Docker Compose Kezelő GUI</h1>

            <label>Válassz projektet:
                <select onChange={handleProjectChange} value={selectedProject}>
                    <option value="">-- válassz --</option>
                    {projects.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
            </label>

            {selectedProject && (
                <>
                    <div className="buttons">
                        <button onClick={composeUp}>Indítás (compose up)</button>
                        <button onClick={composeDown}>Leállítás (compose down)</button>
                    </div>

                    {statusMessage && <p><strong>{statusMessage}</strong></p>}

                    <h2>Szolgáltatások</h2>
                    <ul>
                        {services.map(service => (
                            <li key={service}>
                                {service} <button onClick={() => fetchLogs(service)}>Log</button>
                            </li>
                        ))}
                    </ul>

                    <h2>Futó konténerek</h2>
                    <table>
                        <thead>
                        <tr><th>Név</th><th>Státusz</th><th>Port</th></tr>
                        </thead>
                        <tbody>
                        {containers.map((c, i) => (
                            <tr key={i}>
                                <td>{c.name}</td>
                                <td>{c.status}</td>
                                <td>{c.port}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    {logs && (
                        <div className="log-section">
                            <h2>📜 Logok: {selectedService}</h2>
                            <pre>{logs}</pre>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default ConsoleView;
