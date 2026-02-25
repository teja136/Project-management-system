import React, { useState, useEffect } from 'react';
import { LogOut, Plus, Users, CheckCircle, Clock, BarChart3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const StatCard = ({ icon, label, value }) => (
    <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{ padding: '10px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)' }}>{icon}</div>
        <div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{label}</div>
            <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{value}</div>
        </div>
    </div>
);

const TeacherDashboard = () => {
    const { user, logout } = useAuth();
    const [projects, setProjects] = useState([]);
    const [showCreate, setShowCreate] = useState(false);
    const [newProject, setNewProject] = useState({ title: '', description: '', groups: [] });

    useEffect(() => {
        const saved = localStorage.getItem('projects');
        if (saved) setProjects(JSON.parse(saved));
        else {
            const initial = [
                { id: 1, title: 'AI Ethics Research', progress: 65, groups: 4, status: 'Active' },
                { id: 2, title: 'Web Frameworks Study', progress: 40, groups: 3, status: 'Active' },
                { id: 3, title: 'Database Design', progress: 100, groups: 5, status: 'Completed' }
            ];
            setProjects(initial);
            localStorage.setItem('projects', JSON.stringify(initial));
        }
    }, []);

    const handleCreate = () => {
        if (!newProject.title) return;
        const p = { ...newProject, id: Date.now(), progress: 0, groups: 0, status: 'Active' };
        const updated = [...projects, p];
        setProjects(updated);
        localStorage.setItem('projects', JSON.stringify(updated));
        setShowCreate(false);
        setNewProject({ title: '', description: '', groups: [] });
    };

    return (
        <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                    <h1 className="gradient-text">Teacher Hub</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Welcome back, Prof. {user.name}</p>
                </div>
                <button className="glass-btn" onClick={logout}><LogOut size={18} /> Logout</button>
            </header>

            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                <StatCard icon={<Users color="#6366f1" />} label="Total Groups" value="12" />
                <StatCard icon={<CheckCircle color="#10b981" />} label="Completed" value="8" />
                <StatCard icon={<Clock color="#f59e0b" />} label="Ongoing" value="4" />
                <StatCard icon={<BarChart3 color="#f472b6" />} label="Avg. Progress" value="72%" />
            </section>

            <div className="glass-card" style={{ padding: '20px', marginBottom: '40px' }}>
                <h3 style={{ marginBottom: '20px' }}>Progress Overview</h3>
                <div style={{ height: '200px' }}>
                    <Bar
                        data={{
                            labels: projects.map(p => p.title),
                            datasets: [{
                                label: 'Progress %',
                                data: projects.map(p => p.progress),
                                backgroundColor: '#6366f1',
                                borderRadius: 5,
                            }]
                        }}
                        options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            scales: {
                                y: { beginAtZero: true, max: 100, grid: { color: 'rgba(255,255,255,0.05)' }, border: { display: false }, ticks: { color: '#94a3b8' } },
                                x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                            },
                            plugins: { legend: { display: false } }
                        }}
                    />
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Active Projects</h2>
                <button className="glass-btn" onClick={() => setShowCreate(true)} style={{ background: 'var(--primary)' }}>
                    <Plus size={18} /> New Project
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {projects.map(p => (
                    <motion.div key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <h3>{p.title}</h3>
                            <span style={{
                                padding: '4px 8px', borderRadius: '4px', fontSize: '12px',
                                background: p.status === 'Completed' ? 'var(--success)' : 'var(--primary)',
                                opacity: 0.8
                            }}>{p.status}</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>{p.groups} Groups Participating</p>
                        <div style={{ width: '100%', height: '8px', background: 'var(--border)', borderRadius: '10px', overflow: 'hidden', marginBottom: '10px' }}>
                            <motion.div initial={{ width: 0 }} animate={{ width: `${p.progress}%` }} style={{ height: '100%', background: 'var(--primary)' }} />
                        </div>
                        <div style={{ textAlign: 'right', fontSize: '14px' }}>{p.progress}% Completed</div>
                    </motion.div>
                ))}
            </div>

            {showCreate && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
                    <div className="glass-card" style={{ padding: '30px', width: '100%', maxWidth: '500px' }}>
                        <h2>Create New Project</h2>
                        <div style={{ marginTop: '20px' }}>
                            <input
                                type="text" placeholder="Project Title" className="glass-btn"
                                style={{ width: '100%', marginBottom: '15px', textAlign: 'left', background: 'var(--background)' }}
                                value={newProject.title} onChange={e => setNewProject({ ...newProject, title: e.target.value })}
                            />
                            <textarea
                                placeholder="Description" className="glass-btn"
                                style={{ width: '100%', marginBottom: '15px', minHeight: '100px', textAlign: 'left', background: 'var(--background)' }}
                                value={newProject.description} onChange={e => setNewProject({ ...newProject, description: e.target.value })}
                            />
                            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                                <button className="glass-btn" onClick={() => setShowCreate(false)}>Cancel</button>
                                <button className="glass-btn" style={{ background: 'var(--primary)' }} onClick={handleCreate}>Create</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};


export default TeacherDashboard;
