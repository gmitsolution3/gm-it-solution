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
<body style="margin:0;padding:0;background-color:#f4f7fa;color:#526071;font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    ${preview}
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#f4f7fa;">
    <tr>
      <td align="center" style="padding:42px 20px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
          <tr>
            <td align="center" style="padding:0 0 26px;">
              ${
                logoUrl
                  ? `<img src="${logoUrl}" alt="GM IT Solution" width="56" height="56" style="display:block;width:56px;height:56px;object-fit:contain;border:0;" />`
                  : `<div style="color:#2a384c;font-size:24px;line-height:30px;font-weight:700;letter-spacing:-0.6px;">GM IT <span style="color:#086fb3;">Solution</span></div>`
              }
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:0 0 20px;">
              <div style="width:32px;height:2px;background-color:#229eda;font-size:0;line-height:0;">&nbsp;</div>
            </td>
          </tr>
          <tr>
            <td style="background-color:#ffffff;border:1px solid #e4ebf2;border-radius:20px;padding:40px;box-shadow:0 16px 40px -24px rgba(8,111,179,0.22);">
              ${children}
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:26px 10px 0;color:#526071;font-size:12px;line-height:20px;">
              <div style="color:#2a384c;font-size:12px;line-height:20px;font-weight:700;">
                GM IT Solution
              </div>
              <div style="margin-top:4px;color:#7c8798;">
                Software &amp; Digital Engineering Agency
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
