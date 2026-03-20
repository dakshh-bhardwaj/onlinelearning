import { NextResponse } from 'next/server';
import { updateEnrollmentStatus } from '@/lib/db';

export async function POST(req) {
    try {
        const { id, action } = await req.json();

        if (!id || !action) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        if (action === 'approve') {
            // Update the status in our local db
            updateEnrollmentStatus(id, 'approved');
            return NextResponse.json({ message: 'Enrollment approved.', success: true });
            
        } else if (action === 'reject') {
            updateEnrollmentStatus(id, 'rejected');
            return NextResponse.json({ message: 'Enrollment rejected.', success: true });
        }

        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });

    } catch (error) {
        console.error('Approve API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
