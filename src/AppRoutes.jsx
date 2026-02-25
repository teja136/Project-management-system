import React from 'react';
import { useAuth } from './context/AuthContext';
import Login from './views/Login';
import TeacherDashboard from './views/TeacherDashboard';
import StudentDashboard from './views/StudentDashboard';

const AppRoutes = () => {
    const { user } = useAuth();

    if (!user) {
        return <Login />;
    }

    return user.role === 'teacher' ? <TeacherDashboard /> : <StudentDashboard />;
};

export default AppRoutes;
