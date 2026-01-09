import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

const resend = new Resend(process.env.RESEND_API_KEY);

export const SendThankYouEmail = async ({ name, email, joinAs }) => {
  try {
    console.log("📧 Attempting to send thank you email to:", email);
    console.log("📧 Recipient name:", name);
    console.log("📧 Join as:", joinAs);

    const response = await resend.emails.send({
      from: "HOCA Africa <bernabazubagira@gmail.com>", // Make sure this is correct
      to: email,
      subject: "Welcome to HOCA Africa! 🎉",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
          </head>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto;">
              <div style="background: linear-gradient(135deg, #8B0000 0%, #B22222 100%); color: white; padding: 40px 30px; text-align: center; border-radius: 10px 10px 0 0;">
                <div style="font-size: 28px; font-weight: bold; margin-bottom: 10px;">🏥 HOCA AFRICA</div>
                <h1 style="margin: 0; font-size: 32px;">Welcome to Our Community!</h1>
              </div>
              
              <div style="background: #ffffff; padding: 40px 30px; border: 1px solid #e0e0e0; border-top: none;">
                <p style="font-size: 18px; margin-bottom: 20px;">Dear <strong>${name}</strong>,</p>
                
                <p style="font-size: 16px;">Thank you for joining HOCA Africa as a <strong>${joinAs}</strong>! 🎉</p>
                
                <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; margin: 25px 0; border-left: 5px solid #8B0000;">
                  <h3 style="color: #8B0000; margin-top: 0;">What's Next?</h3>
                  <p style="margin: 10px 0;">✅ Your application has been received</p>
                  <p style="margin: 10px 0;">📧 Our team will review your information</p>
                  <p style="margin: 10px 0;">🤝 We'll contact you within 24-48 hours</p>
                  <p style="margin: 10px 0;">💼 Get ready to transform elder care across Africa!</p>
                </div>
                
                <p>In the meantime, feel free to explore our website and learn more about our mission.</p>
                
                <div style="text-align: center; margin: 30px 0;">
                  <a href="https://hocaafrica.com" style="display: inline-block; padding: 15px 35px; background: #8B0000; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;">Visit Our Website</a>
                </div>
                
                <p style="color: #666; font-size: 14px; margin-top: 30px;">
                  If you have any questions, please reach out to us at 
                  <a href="mailto:info@hocaafrica.com" style="color: #8B0000;">info@hocaafrica.com</a>
                </p>
                
                <p style="margin-top: 40px;">
                  Best regards,<br>
                  <strong>The HOCA Africa Team</strong><br>
                  <em style="color: #8B0000;">Transforming Elder Care Across Africa</em>
                </p>
              </div>
              
              <div style="background: #f9f9f9; padding: 25px; text-align: center; color: #666; font-size: 14px; border-radius: 0 0 10px 10px; border: 1px solid #e0e0e0; border-top: none;">
                <p style="margin: 5px 0; font-weight: bold;">HOCA Africa - Home Care Alliance</p>
                <p style="margin: 5px 0;">Building professional, compassionate care systems</p>
                <p style="margin: 15px 0 5px 0; font-size: 12px; color: #999;">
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
    console.error("Error details:", {
      message: error.message,
      name: error.name,
      stack: error.stack,
    });
    throw error;
  }
};

export const SendAdminNotification = async (data) => {
  try {
    const response = await resend.emails.send({
      from: "HOCA Africa <onboarding@resend.dev>", // Change after domain verification
      to: process.env.ADMIN_EMAIL || "admin@hocaafrica.com",
      subject: `New Join-Us Application - ${data.joinAs}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: Poppins;
                line-height: 1.6;
                color: #030229;
                margin: 0;
                padding: 0;
              }
              .container {
                max-width: 650px;
                margin: 0 auto;
                padding: 0;
              }
              .header {
                background: white;
                color: #030229;
                padding: 30px;
                text-align: center;
                border-radius: 10px 10px 0 0;
              }
              .content {
                background: #ffffff;
                padding: 30px;
                border: 1px solid #e0e0e0;
                border-top: none;
                border-radius: 0 0 10px 10px;
              }
              .info-table {
                width: 100%;
                border-collapse: collapse;
                margin: 20px 0;
                background: #f8f9fa;
                border-radius: 8px;
                overflow: hidden;
              }
              .info-table tr {
                border-bottom: 1px solid #e0e0e0;
              }
              .info-table tr:last-child {
                border-bottom: none;
              }
              .info-table td {
                padding: 15px;
              }
              .info-label {
                font-weight: semi-bold;
                color: #8B0000;
                width: 150px;
              }
              .badge {
              background: #8B0000;
                display: inline-block;
                padding: 8px 16px;
                color: white;
                border-radius: 20px;
                font-size: 14px;
                font-weight: semi-bold;
              }
              .action-button {
              background: #f8f9fa;
                display: inline-block;
                padding: 12px 25px;
                background: white;
                color: #03022990 !important;
                text-decoration: none;
                border-radius: 10px;
                border: .5px solid #03022930;
                font-weight: bold;
                margin: 20px 10px 20px 0;
              }
              .timestamp {
                background: #fff3cd;
                padding: 15px;
                border-radius: 8px;
                border-left: 4px solid #ffc107;
                margin: 20px 0;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1 style="margin: 0; font-size: 28px;">📬 New Join-Us Application</h1>
                <p style="margin: 10px 0 0 0; opacity: 0.9; font-weight: medium;font-size: 17px;">HOCA-Africa Admin Portal</p>
              </div>
              
              <div class="content">
                <div style="text-align: center; margin-bottom: 25px;">
                  <span class="badge">${data.joinAs.toUpperCase()}</span>
                </div>
                
                <p style="color: #8B0000; font-weight: semi-bold; font-size: 18px; margin-bottom: 15px;">
                  Application Details:
                </p>
                
                <table class="info-table">
                  <tr>
                    <td class="info-label">👤 Full Name:</td>
                    <td>${data.name}</td>
                  </tr>
                  <tr>
                    <td class="info-label">📧 Email:</td>
                    <td><a href="mailto:${
                      data.email
                    }" style="color: #8B0000;">${data.email}</a></td>
                  </tr>
                  <tr>
                    <td class="info-label">📱 Phone:</td>
                    <td>${data.phoneNumber || "Not provided"}</td>
                  </tr>
                  <tr>
                    <td class="info-label">🏢 Organization:</td>
                    <td>${data.organization || "Not provided"}</td>
                  </tr>
                  <tr>
                    <td class="info-label">🌍 Country:</td>
                    <td>${data.country}</td>
                  </tr>
                  <tr>
                    <td class="info-label">🎯 Join As:</td>
                    <td><strong>${data.joinAs}</strong></td>
                  </tr>
                  ${
                    data.message
                      ? `
                  <tr>
                    <td class="info-label">💬 Message:</td>
                    <td>${data.message}</td>
                  </tr>
                  `
                      : ""
                  }
                </table>
                
                <div class="timestamp">
                  <strong>⏰ Submitted:</strong> ${new Date().toLocaleString(
                    "en-US",
                    {
                      dateStyle: "full",
                      timeStyle: "short",
                    }
                  )}
                </div>
                
                <div style="margin-top: 30px;">
                  <a href="mailto:${
                    data.email
                  }" class="action-button">Reply to ${data.name}</a>
                  <a href="tel:${
                    data.phoneNumber
                  }" class="action-button">Call Applicant</a>
                </div>
                
                <div style="margin-top: 30px; padding: 20px; background: #e7f3ff; border-radius: 8px; border-left: 4px solid #0066cc;">
                  <p style="margin: 0; font-size: 14px; color: #0066cc;">
                    <strong>💡 Next Steps:</strong><br>
                    1. Review the application details<br>
                    2. Contact the applicant within 24-48 hours<br>
                    3. Schedule an interview or onboarding session<br>
                    4. Update the CRM system
                  </p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    return response;
  } catch (error) {
    console.error("Error sending admin notification:", error);
    throw error;
  }
};
