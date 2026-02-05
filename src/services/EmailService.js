import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

const resend = new Resend(process.env.RESEND_API_KEY);

export const SendThankYouEmail = async ({ name, email, joinAs }) => {
  try {
    const response = await resend.emails.send({
      from: "HOCA Africa <Vantagecareug@gmail.com>",
      to: email,
      subject: "Welcome to HOCA Africa! 🎉",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: 'Poppins', Arial, sans-serif;
                line-height: 1.6;
                color: #030229;
                margin: 0;
                padding: 0;
                background-color: #f8f9fa;
              }
              .container {
                max-width: 650px;
                margin: 0 auto;
                background: white;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 4px 20px rgba(3, 2, 41, 0.08);
              }
              .header {
                background: linear-gradient(135deg, #8B0000 0%, #B22222 100%);
                color: white;
                padding: 40px 30px;
                text-align: center;
              }
              .header h1 {
                margin: 0;
                font-size: 28px;
                font-weight: 600;
              }
              .content {
                padding: 40px 30px;
              }
              .greeting {
                font-size: 18px;
                margin-bottom: 25px;
                font-weight: 500;
              }
              .highlight-box {
                background: #f8f9fa;
                padding: 25px;
                border-radius: 10px;
                margin: 25px 0;
                border-left: 5px solid #8B0000;
              }
              .highlight-box h3 {
                color: #030229;
                margin-top: 0;
                font-size: 18px;
                font-weight: 600;
                margin-bottom: 15px;
              }
              .next-steps {
                margin: 15px 0;
                padding-left: 20px;
              }
              .next-steps li {
                margin-bottom: 10px;
                font-size: 15px;
              }
              .cta-button {
                display: inline-block;
                padding: 15px 35px;
                background: #8B0000;
                color: white;
                text-decoration: none;
                border-radius: 8px;
                font-weight: 600;
                font-size: 16px;
                margin: 25px 0;
                transition: background 0.3s ease;
              }
              .cta-button:hover {
                background: #700000;
              }
              .footer {
                background: #f9f9f9;
                padding: 25px 30px;
                text-align: center;
                font-size: 14px;
                border-top: 1px solid #e0e0e0;
              }
              .contact-info {
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #e0e0e0;
                color: #666;
                font-size: 14px;
              }
              .text-muted {
                color: #666;
              }
              .text-primary {
                color: #030229;
                font-weight: 600;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Welcome to HOCA Africa! 🎉</h1>
                <p style="margin: 10px 0 0 0; opacity: 0.95; font-size: 16px;">
                  Building Professional Home Care Across Africa
                </p>
              </div>
              
              <div class="content">
                <p class="greeting">Dear <span class="text-primary">${name}</span>,</p>
                
                <p style="font-size: 16px; margin-bottom: 20px;">
                  Thank you for expressing interest in joining HOCA Africa as a 
                  <span class="text-primary">${joinAs}</span>. We're thrilled to have you as part of our community dedicated to transforming elder care across Africa.
                </p>
                
                <div class="highlight-box">
                  <h3>📋 What Happens Next?</h3>
                  <ul class="next-steps">
                    <li><strong>Application Received:</strong> We've successfully received your application</li>
                    <li><strong>Review Process:</strong> Our team will carefully review your information</li>
                    <li><strong>Team Contact:</strong> We'll reach out to you within 1-2 business days</li>
                    <li><strong>Onboarding:</strong> Get ready to join Africa's premier home care alliance</li>
                  </ul>
                </div>
                
                <p style="font-size: 16px; margin-bottom: 25px;">
                  In the meantime, you can learn more about our mission, standards, and training programs by visiting our website.
                </p>
                
                <div style="text-align: center;">
                  <a href="https://hocaafrica.com" class="cta-button">Visit Our Website</a>
                </div>
                
                <div class="contact-info">
                  <p style="margin: 0 0 10px 0;">
                    If you have any questions, please don't hesitate to contact us at 
                    <a href="mailto:info@hocaafrica.com" style="color: #8B0000;">info@hocaafrica.com</a>
                  </p>
                  
                  <p style="margin: 30px 0 0 0;">
                    <strong>Best regards,</strong><br>
                    <span style="color: #8B0000; font-weight: 600;">The HOCA Africa Team</span><br>
                    <em class="text-muted">Transforming Elder Care Across Africa</em>
                  </p>
                </div>
              </div>
              
              <div class="footer">
                <p style="margin: 0 0 5px 0; font-weight: 600; color: #030229;">
                  HOCA Africa - Home Care Alliance
                </p>
                <p style="margin: 0 0 15px 0; font-size: 13px; color: #666;">
                  Building professional, compassionate care systems for Africa's elders
                </p>
                <p style="margin: 0; font-size: 12px; color: #999;">
                  © ${new Date().getFullYear()} HOCA Africa. All rights reserved.
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    console.log("✅ Thank you email sent successfully:", response);
    return response;
  } catch (error) {
    console.error("❌ Error sending thank you email:", error);
    throw error;
  }
};

export const SendAdminNotification = async (data) => {
  try {
    const response = await resend.emails.send({
      from: "HOCA Africa <onboarding@resend.dev>",
      to: process.env.ADMIN_EMAIL || "admin@hocaafrica.com",
      subject: `New Join-Us Application - ${data.joinAs}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: 'Poppins', Arial, sans-serif;
                line-height: 1.6;
                color: #030229;
                margin: 0;
                padding: 0;
                background-color: #f8f9fa;
              }
              .container {
                max-width: 700px;
                margin: 0 auto;
                background: white;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 4px 20px rgba(3, 2, 41, 0.08);
              }
              .header {
                background: #ffffff;
                padding: 30px;
                text-align: center;
                border-bottom: 1px solid #e0e0e0;
              }
              .header h1 {
                margin: 0;
                font-size: 26px;
                font-weight: 600;
                color: #030229;
              }
              .header p {
                margin: 10px 0 0 0;
                font-size: 16px;
                color: #666;
                font-weight: 500;
              }
              .content {
                padding: 35px;
              }
              .badge {
                display: inline-block;
                padding: 8px 20px;
                background: #f8f9fa;
                color: #030229;
                border: 2px solid #e0e0e0;
                border-radius: 20px;
                font-size: 14px;
                font-weight: 600;
                margin-bottom: 25px;
                text-transform: uppercase;
                letter-spacing: 0.5px;
              }
              .info-table {
                width: 100%;
                border-collapse: collapse;
                margin: 25px 0;
                background: white;
                border-radius: 10px;
                overflow: hidden;
                border: 1px solid #e0e0e0;
              }
              .info-table tr {
                border-bottom: 1px solid #e0e0e0;
              }
              .info-table tr:last-child {
                border-bottom: none;
              }
              .info-table td {
                padding: 18px 20px;
                vertical-align: top;
              }
              .info-label {
                font-weight: 600;
                color: #030229;
                width: 160px;
                font-size: 15px;
              }
              .info-value {
                color: #030229;
                font-size: 15px;
              }
              .timestamp {
                background: #f8f9fa;
                padding: 20px;
                border-radius: 10px;
                margin: 25px 0;
                border-left: 4px solid #8B0000;
                font-size: 14px;
              }
              .timestamp strong {
                font-weight: 600;
              }
              .action-buttons {
                margin: 30px 0;
                display: flex;
                gap: 15px;
                flex-wrap: wrap;
              }
              .action-button {
                display: inline-block;
                padding: 12px 25px;
                background: white;
                color: #030229;
                text-decoration: none;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                font-weight: 600;
                font-size: 14px;
                transition: all 0.3s ease;
              }
              .action-button:hover {
                background: #f8f9fa;
                border-color: #030229;
              }
              .next-steps {
                background: #f8f9fa;
                padding: 20px;
                border-radius: 10px;
                margin: 30px 0 0 0;
                border-left: 4px solid #8B0000;
              }
              .next-steps h3 {
                margin: 0 0 15px 0;
                font-size: 16px;
                font-weight: 600;
                color: #030229;
              }
              .next-steps ul {
                margin: 0;
                padding-left: 20px;
                font-size: 14px;
              }
              .next-steps li {
                margin-bottom: 10px;
                color: #666;
              }
              .footer {
                background: #f9f9f9;
                padding: 20px 35px;
                text-align: center;
                font-size: 13px;
                color: #666;
                border-top: 1px solid #e0e0e0;
              }
              .highlight {
                color: #8B0000;
                font-weight: 600;
              }
              .section-title {
                font-size: 18px;
                font-weight: 600;
                color: #030229;
                margin: 25px 0 15px 0;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>New Join-Us Application Received</h1>
                <p>HOCA Africa Admin Portal</p>
              </div>
              
              <div class="content">
                <div style="text-align: center;">
                  <div class="badge">${data.joinAs.toUpperCase()}</div>
                </div>
                
                <div class="section-title">Applicant Information</div>
                
                <table class="info-table">
                  <tr>
                    <td class="info-label">👤 Full Name</td>
                    <td class="info-value">${data.name}</td>
                  </tr>
                  <tr>
                    <td class="info-label">📧 Email Address</td>
                    <td class="info-value">
                      <a href="mailto:${data.email}" style="color: #030229; text-decoration: underline;">
                        ${data.email}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td class="info-label">📱 Phone Number</td>
                    <td class="info-value">${data.phoneNumber || "Not provided"}</td>
                  </tr>
                  <tr>
                    <td class="info-label">🏢 Organization</td>
                    <td class="info-value">${data.organization || "Not provided"}</td>
                  </tr>
                  <tr>
                    <td class="info-label">🌍 Country</td>
                    <td class="info-value">${data.country}</td>
                  </tr>
                  <tr>
                    <td class="info-label">🎯 Application Type</td>
                    <td class="info-value"><span class="highlight">${data.joinAs}</span></td>
                  </tr>
                  ${
                    data.message
                      ? `
                  <tr>
                    <td class="info-label">💬 Additional Message</td>
                    <td class="info-value">${data.message}</td>
                  </tr>
                  `
                      : ""
                  }
                </table>
                
                <div class="timestamp">
                  <strong>⏰ Submission Time:</strong><br>
                  ${new Date().toLocaleString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZoneName: "short",
                  })}
                </div>
                
                <div class="section-title">Quick Actions</div>
                <div class="action-buttons">
                  <a href="mailto:${data.email}" class="action-button">
                    📧 Reply to ${data.name}
                  </a>
                  ${
                    data.phoneNumber
                      ? `
                  <a href="tel:${data.phoneNumber}" class="action-button">
                    📞 Call Applicant
                  </a>
                  `
                      : ""
                  }
                </div>
                
                <div class="next-steps">
                  <h3>📋 Recommended Next Steps</h3>
                  <ul>
                    <li>Review the application details for completeness</li>
                    <li>Contact the applicant within <strong>24-48 hours</strong></li>
                    <li>Schedule an interview or onboarding session</li>
                    <li>Update the application status in your CRM system</li>
                    <li>Send follow-up materials or documentation</li>
                  </ul>
                </div>
              </div>
              
              <div class="footer">
                <p style="margin: 0 0 5px 0; font-weight: 600; color: #030229;">
                  HOCA Africa - Administrative Notification
                </p>
                <p style="margin: 0; font-size: 12px;">
                  This email was automatically generated. Please do not reply to this message.
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    console.log("✅ Admin notification email sent successfully:", response);
    return response;
  } catch (error) {
    console.error("❌ Error sending admin notification:", error);
    throw error;
  }
};
