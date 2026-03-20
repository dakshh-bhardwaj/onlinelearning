import fs from 'fs';
import path from 'path';

// Path to store our JSON file in the project wrapper
const DB_PATH = path.join(process.cwd(), 'data.json');

// Initialize if it doesn't exist
const initializeDb = () => {
    if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify({ enrollments: [] }, null, 2));
    }
};

export const getEnrollments = () => {
    initializeDb();
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data).enrollments;
};

export const addEnrollment = (enrollment) => {
    const enrollments = getEnrollments();
    enrollments.push({ ...enrollment, id: Date.now().toString(), status: 'pending', createdAt: new Date().toISOString() });
    
    fs.writeFileSync(DB_PATH, JSON.stringify({ enrollments }, null, 2));
};

export const updateEnrollmentStatus = (id, status) => {
    const enrollments = getEnrollments();
    const updated = enrollments.map(e => e.id === id ? { ...e, status } : e);
    
    fs.writeFileSync(DB_PATH, JSON.stringify({ enrollments: updated }, null, 2));
    return updated.find(e => e.id === id);
};
