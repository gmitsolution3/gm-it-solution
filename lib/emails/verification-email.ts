import { emailLayout } from "./email-layout";

export function verificationEmail({ url }: { url: string }) {
  const html = emailLayout({
    preview: "Verify your GM IT Solution email address.",
    children: `
      <div style="margin-bottom:10px;color:#086fb3;font-size:11px;line-height:16px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;">
        Welcome to GM IT Solution
      </div>

      <div style="color:#2a384c;font-size:26px;line-height:32px;font-weight:700;letter-spacing:-0.5px;">
        Verify your email
      </div>

      <p style="margin:18px 0 0;color:#526071;font-size:15px;line-height:25px;">
        Welcome to GM IT Solution. Please verify your email address to activate your account and continue.
      </p>

      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px;">
        <tr>
          <td align="center" style="border-radius:999px;background-color:#086fb3;">
            <a href="${url}" style="display:inline-block;padding:13px 28px;color:#ffffff;font-size:14px;line-height:20px;font-weight:600;text-decoration:none;">
              Verify email
            </a>
          </td>
        </tr>
      </table>

      <p style="margin:26px 0 0;color:#526071;font-size:13px;line-height:21px;">
        This verification link will expire after 1 hour.
      </p>

      <div style="margin:22px 0 0;padding-top:20px;border-top:1px solid #e4ebf2;color:#7c8798;font-size:12px;line-height:20px;word-break:break-all;">
        If the button doesn&apos;t work, copy and paste this link into your browser:
        <div style="margin-top:8px;padding:10px 12px;background-color:#eef3f8;border-radius:8px;">
          <a href="${url}" style="color:#086fb3;text-decoration:none;">${url}</a>
        </div>
      </div>
    `,
  });

  const text = `
Verify your GM IT Solution email

Welcome to GM IT Solution. Please verify your email address to activate your account.

Verify your email:
${url}

This verification link will expire after 1 hour.

If you did not create this account, you can safely ignore this email.
`;

  return { html, text };
}
