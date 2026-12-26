import { readFile } from "node:fs/promises";
import path from "node:path";

interface PasswordResetTemplateOptions {
  resetToken: string;
  companyName?: string;
}

const escapeHtml = (value: string): string => {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
};

export async function passwordResetTemplate({
  resetToken,
  companyName = "School Portal",
}: PasswordResetTemplateOptions): Promise<string> {
  const frontendUrl = process.env.FRONTEND_URL;

  if (!frontendUrl) {
    throw new Error("FRONTEND_URL is not configured");
  }

  if (!resetToken) {
    throw new Error("Reset token is required");
  }

  // Read HTML template
  const templatePath = path.resolve(
    process.cwd(),
    "src/templates/resetPassword.html",
  );

  let html = await readFile(templatePath, "utf-8");

  
  const now = new Date();

  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(now);

  const formattedTime = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Africa/Lagos",
  }).format(now);

  // Generate password reset URL
  const resetUrl = new URL("/reset-password", frontendUrl);

  resetUrl.searchParams.set("token", resetToken);

  // Prepare replacements
  const replacements: Record<string, string> = {
    companyName: escapeHtml(companyName),
    formattedDate: escapeHtml(formattedDate),
    formattedTime: escapeHtml(formattedTime),
    currentYear: String(now.getFullYear()),

    resetUrl: escapeHtml(resetUrl.toString()),

    privacyUrl: escapeHtml(new URL("/privacy-policy", frontendUrl).toString()),

    unsubscribeUrl: escapeHtml(new URL("/unsubscribe", frontendUrl).toString()),

    termsUrl: escapeHtml(new URL("/terms", frontendUrl).toString()),
  };

  // Inject values into HTML
  for (const [key, value] of Object.entries(replacements)) {
    html = html.split(`{{${key}}}`).join(value);
  }

  return html;
}
