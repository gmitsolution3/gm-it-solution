const logoUrl = process.env.EMAIL_LOGO_URL;

export function emailLayout({
  preview,
  children,
}: {
  preview: string;
  children: string;
}) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>GM IT Solution</title>
</head>
<body style="margin:0;padding:0;background-color:#f0f4f8;color:#1e293b;font-family:Arial, Helvetica, sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    ${preview}
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#f0f4f8;">
    <tr>
      <td align="center" style="padding:42px 20px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
          <tr>
            <td align="center" style="padding:0 0 26px;">
              ${
                logoUrl
                  ? `<img src="${logoUrl}" alt="GM IT Solution" width="56" height="56" style="display:block;width:56px;height:56px;object-fit:contain;border:0;" />`
                  : `<div style="color:#0f172a;font-size:24px;line-height:30px;font-weight:800;letter-spacing:-0.7px;">GM IT <span style="color:#0284c7;">Solution</span></div>`
              }
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:0 0 20px;">
              <div style="width:28px;height:2px;background-color:#0284c7;font-size:0;line-height:0;">&nbsp;</div>
            </td>
          </tr>
          <tr>
            <td style="background-color:#ffffff;border:1px solid #e2e8f0;border-radius:16px;padding:42px;">
              ${children}
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:26px 10px 0;color:#475569;font-size:12px;line-height:20px;">
              <div style="color:#0f172a;font-size:12px;line-height:20px;font-weight:800;">
                GM IT Solution
              </div>
              <div style="margin-top:4px;color:#64748b;">
                Innovative technology &amp; digital solutions.
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
}
