import { NextResponse } from 'next/server';
import { updateEnrollmentStatus } from '@/lib/db';
import nodemailer from 'nodemailer';

export async function POST(req) {
    try {
        const { id, action } = await req.json();

        if (!id || !action) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        if (action === 'approve') {
            // Update the status in our local db
            const updated = updateEnrollmentStatus(id, 'approved');

            // Set up Nodemailer with Ethereal (For testing/development)
            // In Production, use your real SMTP credentials here (e.g., Gmail, Resend, AWS SES)
            let testAccount = await nodemailer.createTestAccount();
            const transporter = nodemailer.createTransport({
                host: "smtp.ethereal.email",
                port: 587,
                secure: false, // true for 465, false for other ports
                auth: {
                    user: testAccount.user, // generated ethereal user
                    pass: testAccount.pass, // generated ethereal password
                },
            });

            // Send Official Receipt Email
            const info = await transporter.sendMail({
                from: '"Admin @ Antigravity Payments" <support@antigravity.com>',
                to: updated.email,
                subject: "Payment Receipt - " + updated.courseTitle,
                html: `
    <div style="font-family: Arial, sans-serif; padding: 30px; color: #333; max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 8px; border: 1px solid #e4e4e7;">
        <h1 style="color: #4F46E5; margin-top: 0;">Payment Received!</h1>
        <p style="font-size: 16px; line-height: 1.5;">Hi <strong>${updated.name || 'Student'}</strong>,</p>
        <p style="font-size: 16px; line-height: 1.5;">We have successfully verified your payment for <strong>${updated.courseTitle}</strong>.</p>
        
        <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 24px 0;" />
        
        <h3 style="color: #18181b; margin-bottom: 16px;">Receipt Details:</h3>
        
        <table style="width: 100%; border-collapse: collapse;">
            <tr>
                <td style="padding: 8px 0; color: #71717a; width: 40%;"><strong>Course:</strong></td>
                <td style="padding: 8px 0; color: #18181b;">${updated.courseTitle}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #71717a;"><strong>Level:</strong></td>
                <td style="padding: 8px 0; color: #18181b;">${updated.level || 'Standard'}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #71717a;"><strong>Duration:</strong></td>
                <td style="padding: 8px 0; color: #18181b;">${updated.duration || 'Standard'}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #71717a;"><strong>Price Paid:</strong></td>
                <td style="padding: 8px 0; color: #10b981; font-weight: bold;">${updated.price}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #71717a;"><strong>Transaction Date:</strong></td>
                <td style="padding: 8px 0; color: #18181b;">${new Date(updated.createdAt).toLocaleString()}</td>
            </tr>
        </table>

        <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 24px 0;" />
        
        <p style="font-size: 16px; line-height: 1.5; color: #3f3f46;">You now have full access to your course materials. Let us know if you have any questions.</p>
        
        <p style="font-size: 16px; line-height: 1.5; color: #3f3f46; margin-bottom: 0;">
            Best Regards,<br />
            <strong>The Skillshare Plus Team</strong>
        </p>
    </div>
                `,
            });

            console.log("Message sent: %s", info.messageId);
            // Preview URL for the ethereal test email
            const previewUrl = nodemailer.getTestMessageUrl(info);
            console.log("Preview URL: %s", previewUrl);

            return NextResponse.json({ message: 'Enrollment approved and receipt emailed.', previewUrl, success: true });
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
