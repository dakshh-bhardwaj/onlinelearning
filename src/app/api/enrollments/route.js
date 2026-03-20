import { NextResponse } from 'next/server';
import { getEnrollments } from '@/lib/db';

export async function GET() {
    try {
        const enrollments = getEnrollments();
        // Sort newest first
        enrollments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        return NextResponse.json(enrollments);
    } catch (error) {
        console.error('Fetch Enrolments API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
