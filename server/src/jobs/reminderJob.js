import cron from 'node-cron';
import { prisma } from '../prisma/client.js';
import { sendEmail } from '../utils/sendEmail.js';
import { addHours, format } from 'date-fns';

export const startReminderJob = () => {
  // Run every hour
  cron.schedule('0 * * * *', async () => {
    try {
      const now = new Date();
      const reminderTime = addHours(now, 24);

      const bookings = await prisma.booking.findMany({
        where: {
          status: 'CONFIRMED',
          date: {
            gte: reminderTime,
            lt: addHours(reminderTime, 1),
          },
        },
        include: {
          customer: { select: { email: true, name: true } },
          service: { select: { title: true } },
        },
      });

      for (const booking of bookings) {
        await sendEmail({
          to: booking.customer.email,
          subject: `Reminder: Your booking tomorrow - ${booking.service.title}`,
          html: `
            <h2>Booking Reminder</h2>
            <p>Hi ${booking.customer.name},</p>
            <p>This is a reminder for your upcoming booking:</p>
            <ul>
              <li><strong>Service:</strong> ${booking.service.title}</li>
              <li><strong>Date:</strong> ${format(booking.date, 'MMMM d, yyyy')}</li>
              <li><strong>Time:</strong> ${booking.startTime}</li>
            </ul>
          `,
        });
      }
    } catch (err) {
      console.error('Reminder job error:', err);
    }
  });
};
