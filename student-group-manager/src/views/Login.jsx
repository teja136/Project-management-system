import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, User } from 'lucide-react';

const Login = () => {
    const { login } = useAuth();
    const [name, setName] = useState('');

    const handleLogin = (role) => {
        if (!name.trim()) return alert('Please enter your name');
        login(role, name);
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', padding: '20px' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card"
                style={{ padding: '40px', maxWidth: '400px', width: '100%', textAlign: 'center' }}
            >
                <h1 className="gradient-text" style={{ marginBottom: '10px' }}>SyncGroup</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Project management for students</p>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '12px',
                        background: 'var(--glass-bg)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '8px',
                        color: 'white',
                        marginBottom: '20px',
                        outline: 'none'
                    }}
                />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <button className="glass-btn" onClick={() => handleLogin('student')} style={{ justifyContent: 'center' }}>
                        <GraduationCap size={20} /> Login as Student
                    </button>
                    <button className="glass-btn" onClick={() => handleLogin('teacher')} style={{ justifyContent: 'center' }}>
                        <Briefcase size={20} /> Login as Teacher
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
