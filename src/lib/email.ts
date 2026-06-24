// lib/email.ts
import nodemailer from 'nodemailer';

// Define the shape of your order data
export interface OrderDetails {
  orderId: string;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  items: { name: string; quantity: number; price: number }[];
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const sendOrderConfirmationEmail = async (order: OrderDetails) => {
  // Generate the HTML for the items
  const itemsHtml = order.items
    .map(
      (item) => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name} (x${item.quantity})</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `
    )
    .join('');

  // Clean, responsive HTML template
  const htmlTemplate = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
      <h2 style="color: #1a202c; text-align: center;">Order Confirmed! 🎉</h2>
      <p style="color: #4a5568; font-size: 16px;">Hello ${order.customerName},</p>
      <p style="color: #4a5568; font-size: 16px;">Thank you for your order. We are currently processing it and will notify you once it ships.</p>
      
      <div style="background-color: #f7fafc; padding: 15px; border-radius: 6px; margin: 20px 0;">
        <h3 style="margin-top: 0; color: #2d3748;">Order Summary (#${order.orderId})</h3>
        <table style="width: 100%; border-collapse: collapse;">
          ${itemsHtml}
          <tr>
            <td style="padding: 10px; font-weight: bold; text-align: right;">Total:</td>
            <td style="padding: 10px; font-weight: bold; text-align: right;">$${order.totalAmount.toFixed(2)}</td>
          </tr>
        </table>
      </div>
      
      <p style="color: #718096; font-size: 14px; text-align: center;">If you have any questions, reply directly to this email.</p>
    </div>
  `;

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: order.customerEmail,
    subject: `Order Confirmation - #${order.orderId}`,
    html: htmlTemplate,
  };

  await transporter.sendMail(mailOptions);
};