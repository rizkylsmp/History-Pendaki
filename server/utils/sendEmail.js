import nodemailer from "nodemailer";

// Development: uses Ethereal (fake SMTP for testing)
// Production: replace with real SMTP credentials (Gmail, SendGrid, etc.)
const createTransporter = async () => {
  // For development — creates a test account automatically
  const testAccount = await nodemailer.createTestAccount();

  return nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  // === PRODUCTION EXAMPLE (Gmail) ===
  // return nodemailer.createTransport({
  //   service: "gmail",
  //   auth: {
  //     user: process.env.EMAIL_USER,
  //     pass: process.env.EMAIL_PASS,
  //   },
  // });
};

export const sendVerificationEmail = async (email, token) => {
  const transporter = await createTransporter();

  const verificationUrl = `http://localhost:5173/verify/${token}`;

  const mailOptions = {
    from: '"History Pendaki" <noreply@historypendaki.com>',
    to: email,
    subject: "Verify Your Email - History Pendaki",
    html: `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #f1f5f3; padding: 32px;">
        <div style="background: #1a2f23; border-radius: 16px; padding: 32px; text-align: center;">
          <div style="display: inline-block; background: #4ade80; color: #1a2f23; font-weight: bold; font-size: 18px; width: 44px; height: 44px; line-height: 44px; border-radius: 12px; margin-bottom: 16px;">
            HP
          </div>
          <h1 style="color: #ffffff; font-size: 22px; margin: 0 0 8px;">Verify Your Email</h1>
          <p style="color: #ffffff99; font-size: 14px; margin: 0 0 24px;">
            Thank you for signing up! Please verify your email address to activate your account.
          </p>
          <a href="${verificationUrl}" 
             style="display: inline-block; background: #4ade80; color: #1a2f23; font-weight: 600; font-size: 14px; padding: 12px 32px; border-radius: 8px; text-decoration: none;">
            Verify Email
          </a>
          <p style="color: #ffffff50; font-size: 12px; margin-top: 24px;">
            Or copy this link:<br/>
            <a href="${verificationUrl}" style="color: #4ade80; word-break: break-all;">${verificationUrl}</a>
          </p>
        </div>
        <p style="text-align: center; color: #6b7280; font-size: 11px; margin-top: 16px;">
          If you didn't create an account, you can safely ignore this email.
        </p>
      </div>
    `,
  };

  const info = await transporter.sendMail(mailOptions);

  // Log the Ethereal preview URL (development only)
  console.log(
    "📧 Verification email preview:",
    nodemailer.getTestMessageUrl(info),
  );

  return info;
};
