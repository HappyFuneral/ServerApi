import React, { useEffect, useState } from 'react';
import '../App.css';

const API_BASE = 'http://api.oldmestermc.hu/api/compose';
const API2_BASE = 'http://api.oldmestermc.hu/api/docker';
function ConsoleView() {
    const [projects, setProjects] = useState([]);
    const [selectedProject, setSelectedProject] = useState('');
    const [services, setServices] = useState([]);
    const [containers, setContainers] = useState([]);
    const [logs, setLogs] = useState('');
    const [selectedService, setSelectedService] = useState('');
    const [statusMessage, setStatusMessage] = useState('');
    const token = localStorage.getItem("accessToken");

    useEffect(() => {
        fetch(`${API_BASE}`,{
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(res => res.json())
            .then(setProjects);
    }, []);

    const fetchServices = async () => {
        if (!selectedProject) return;
        const res = await fetch(`${API_BASE}/${selectedProject}/services` ,{
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        const data = await res.json();
        setServices(data.services);
    };

    const fetchContainers = async () => {
        if (!selectedProject) return;
        const res = await fetch(`${API_BASE}/${selectedProject}/containers`,{
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        const data = await res.json();
        setContainers(data);
    };

    const fetchLogs = async (service) => {
        setSelectedService(service);
        const res = await fetch(`${API_BASE}/${selectedProject}/logs`,{
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        const data = await res.json();
        setLogs(data || 'Nincs log.');
    };

    const composeUp = async () => {
        await fetch(`${API_BASE}/${selectedProject}/up`, {
            method: 'POST' ,
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        setStatusMessage('✅ Konténerek elindítva');
        fetchContainers();
    };

    const composeDown = async () => {
        await fetch(`${API_BASE}/${selectedProject}/down`, {
            method: 'POST' ,
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        setStatusMessage('🛑 Konténerek leállítva');
        setContainers([]);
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
                            <pre>{logs.map(log =>
                                (
                                    <p>{log}</p>
                                ))}</pre>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default ConsoleView;
