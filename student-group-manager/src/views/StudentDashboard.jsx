import React, { useState, useEffect } from 'react';
import { LogOut, Calendar, CheckSquare, MessageSquare, Flag, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const ChatMessage = ({ name, text, time, isUser }) => (
    <div style={{
        padding: '10px',
        borderRadius: '8px',
        background: isUser ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
        maxWidth: '90%',
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        color: isUser ? 'white' : 'inherit'
    }}>
        <div style={{ fontSize: '11px', color: isUser ? 'rgba(255,255,255,0.7)' : 'var(--primary)', marginBottom: '4px', fontWeight: 'bold' }}>{name} <span style={{ color: isUser ? 'rgba(255,255,255,0.5)' : 'var(--text-muted)', fontWeight: 'normal', marginLeft: '5px' }}>{time}</span></div>
        <div style={{ fontSize: '13px' }}>{text}</div>
    </div>
);

const StudentDashboard = () => {
    const { user, logout } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [project] = useState({
        title: 'AI Ethics Research',
        team: ['Alice', 'Bob', 'Charlie'],
        deadline: '2026-03-15',
        milestones: ['Research Phase', 'Drafting Report', 'Final Submission']
    });

    useEffect(() => {
        const savedTasks = localStorage.getItem('student_tasks');
        if (savedTasks) setTasks(JSON.parse(savedTasks));
        else {
            const initial = [
                { id: 1, text: 'Analyze dataset for bias', status: 'In Progress' },
                { id: 2, text: 'Review existing literature', status: 'Done' },
                { id: 3, text: 'Draft introduction section', status: 'Todo' }
            ];
            setTasks(initial);
            localStorage.setItem('student_tasks', JSON.stringify(initial));
        }
    }, []);

    const toggleTask = (id) => {
        const updated = tasks.map(t =>
            t.id === id ? { ...t, status: t.status === 'Done' ? 'Todo' : 'Done' } : t
        );
        setTasks(updated);
        localStorage.setItem('student_tasks', JSON.stringify(updated));
    };

    return (
        <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div>
                    <h1 className="gradient-text">SyncGroup Student</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Working on <strong>{project.title}</strong></p>
                </div>
                <button className="glass-btn" onClick={logout}><LogOut size={18} /> Logout</button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
                <main>
                    <section className="glass-card" style={{ padding: '25px', marginBottom: '30px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2>My Tasks</h2>
                            <span style={{ fontSize: '14px', color: 'var(--primary)' }}>{tasks.filter(t => t.status === 'Done').length}/{tasks.length} Completed</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <AnimatePresence>
                                {tasks.map(task => (
                                    <motion.div
                                        key={task.id}
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '15px', padding: '15px',
                                            borderRadius: '10px', background: 'rgba(255,255,255,0.03)',
                                            borderLeft: task.status === 'Done' ? '4px solid var(--success)' : '4px solid var(--primary)'
                                        }}
                                    >
                                        <input
                                            type="checkbox" checked={task.status === 'Done'}
                                            onChange={() => toggleTask(task.id)}
                                            style={{ width: '20px', height: '20px' }}
                                        />
                                        <span style={{ flex: 1, textDecoration: task.status === 'Done' ? 'line-through' : 'none', opacity: task.status === 'Done' ? 0.6 : 1 }}>
                                            {task.text}
                                        </span>
                                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{task.status}</span>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </section>

                    <section className="glass-card" style={{ padding: '25px' }}>
                        <h2>Milestones</h2>
                        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '15px', left: 0, right: 0, height: '2px', background: 'var(--border)', zIndex: 0 }} />
                            {project.milestones.map((m, i) => (
                                <div key={i} style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                                    <div style={{
                                        width: '30px', height: '30px', borderRadius: '50%', background: i === 0 ? 'var(--success)' : 'var(--background)',
                                        border: '2px solid var(--primary)', margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        {i === 0 ? <CheckSquare size={16} /> : i + 1}
                                    </div>
                                    <div style={{ fontSize: '12px', color: i === 0 ? 'white' : 'var(--text-muted)' }}>{m}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                <aside>
                    <div className="glass-card" style={{ padding: '20px', marginBottom: '25px' }}>
                        <h3>Team Members</h3>
                        <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {project.team.map((member, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
                                        {member[0]}
                                    </div>
                                    <span>{member}</span>
                                </div>
                            ))}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--success)' }}>
                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: 'white' }}>
                                    {user.name[0]}
                                </div>
                                <span>{user.name} (You)</span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '20px', height: '400px', display: 'flex', flexDirection: 'column' }}>
                        <h3>Group Chat</h3>
                        <div style={{ flex: 1, margin: '15px 0', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <ChatMessage name="Alice" text="Has everyone finished their research?" time="10:30 AM" />
                            <ChatMessage name="Bob" text="Almost, just reviewing the last paper." time="10:32 AM" />
                            <ChatMessage name="Charlie" text="I'll start drafting the report today." time="10:45 AM" />
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <input type="text" placeholder="Type a message..." className="glass-btn" style={{ flex: 1, textAlign: 'left', background: 'rgba(0,0,0,0.2)' }} />
                            <button className="glass-btn" style={{ padding: '10px', background: 'var(--primary)' }}><Send size={18} /></button>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};


export default StudentDashboard;
