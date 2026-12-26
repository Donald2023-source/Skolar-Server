import nodemailer from "nodemailer";
import { google } from "googleapis";

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_SECRET;
const REDIRECT_URI = process.env.REDIRECT_URI;
const REFRESH_TOKEN = process.env.REFRESH_TOKEN;

const MAIL_USER = process.env.GOOGLE_EMAIL!;

console.log("MAIL_USER:", MAIL_USER);
console.log("REDIRECT_URI:", REDIRECT_URI);
console.log("REFRESH_TOKEN:", REFRESH_TOKEN);

if (
  !CLIENT_ID ||
  !CLIENT_SECRET ||
  !REDIRECT_URI ||
  !REFRESH_TOKEN ||
  !MAIL_USER
) {
  throw new Error("Google Mail credentials are not fully configured");
}

const oAuth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI,
);

oAuth2Client.setCredentials({
  refresh_token: REFRESH_TOKEN,
});

interface MailProps {
  to: string;
  subject: string;
  html: string;
}

async function sendMail({ to, subject, html }: MailProps) {
  try {
    const accessTokenResponse = await oAuth2Client.getAccessToken();

    const accessToken = accessTokenResponse.token;

    if (!accessToken) {
      throw new Error("Failed to obtain Google access token");
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: MAIL_USER,
        clientId: CLIENT_ID,
        clientSecret: CLIENT_SECRET,
        refreshToken: REFRESH_TOKEN,
        accessToken,
      },
    });

    const info = await transporter.sendMail({
      from: `"School Portal" <${MAIL_USER}>`,
      to,
      subject,
      html,
    });

    console.log(`Email sent successfully to ${to}`);

    return {
      success: true,
      messageId: info.messageId,
    };
  } catch (error) {
    console.error(`Error sending email to ${to}:`, error);
    throw error;
  }
}

export default sendMail;
