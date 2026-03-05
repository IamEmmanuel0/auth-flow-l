const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: process.env.EMAIL_SECURE === "true",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

transporter.verify((e, s) => {
  if (e) console.error("Email config error", e);
  else console.log("Email server is ready!");
});

const sendResetPassword = async (email, token) => {
  const mailOptions = {
    from: `"Auth-Flow" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Reset Password",
    html: `
  <div style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f8; padding:40px 0;">
      <tr>
        <td align="center">
          
          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:10px; box-shadow:0 4px 12px rgba(0,0,0,0.08); padding:40px;">
            
            <tr>
              <td align="center" style="padding-bottom:20px;">
                <h1 style="margin:0; font-size:26px; color:#333333;">Reset Your Password</h1>
              </td>
            </tr>

            <tr>
              <td style="color:#555555; font-size:16px; line-height:24px; padding-bottom:20px;">
                <p style="margin:0;">Hello <strong>${email}</strong>,</p>
              </td>
            </tr>

            <tr>
              <td style="color:#555555; font-size:16px; line-height:24px; padding-bottom:30px;">
                <p style="margin:0;">
                  We received a request to reset your password. Click the button below to set a new one.
                </p>
              </td>
            </tr>

            <tr>
              <td align="center" style="padding-bottom:30px;">
                <a href="http://127.0.0.1:5500/client/reset-password.html?token=${token}"
                   style="background-color:#4f46e5; color:#ffffff; text-decoration:none; padding:14px 28px; border-radius:6px; font-size:16px; font-weight:bold; display:inline-block;">
                  Reset Password
                </a>
              </td>
            </tr>

            <tr>
              <td style="color:#777777; font-size:14px; line-height:22px; padding-bottom:20px;">
                <p style="margin:0;">
                  If the button doesn't work, copy and paste this link into your browser:
                </p>
                <p style="word-break:break-all; margin:10px 0 0 0;">
                  <a href="http://127.0.0.1:5500/client/reset-password.html?token=${token}" 
                     style="color:#4f46e5; text-decoration:none;">
                    http://127.0.0.1:5500/client/reset-password.html?token=${token}
                  </a>
                </p>
              </td>
            </tr>

            <tr>
              <td style="border-top:1px solid #eeeeee; padding-top:20px; color:#999999; font-size:12px; text-align:center;">
                <p style="margin:0;">
                  If you didn’t request this, you can safely ignore this email.
                </p>
                <p style="margin:8px 0 0 0;">
                  © ${new Date().getFullYear()} Auth-Flow. All rights reserved.
                </p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>
  </div>
  `,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (e) {
    console.error("Error sending email:", e);
  }
};

module.exports = sendResetPassword;
