import { NextResponse } from 'next/server';
import { addEnrollment } from '@/lib/db';

export async function POST(req) {
    try {
        const data = await req.json();
        const { name, email, courseTitle, price, duration, level } = data;

        if (!email || !courseTitle || !name) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Add to our JSON "database"
        addEnrollment({ name, email, courseTitle, price, duration, level });

        return NextResponse.json({ message: 'Enrollment recorded as pending.' }, { status: 201 });
    } catch (error) {
        console.error('Enroll API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
