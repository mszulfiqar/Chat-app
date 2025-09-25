// export const emailTemplate = (verification_link) => {
//     return `
//     <!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>Email Verification</title>
//   <style>
//     /* Fallback for email clients that support embedded styles */
//     @media screen and (max-width: 600px) {
//       .container {
//         width: 100% !important;
//       }
//       .content {
//         padding: 20px !important;
//       }
//     }
//   </style>
// </head>
// <body style="margin:0; padding:0; background-color:#f4f4f4; font-family: Arial, sans-serif;">
//   <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
//     <tr>
//       <td align="center" style="padding: 20px 0;">
//         <!-- Outer container -->
//         <table class="container" role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background:#ffffff; border-radius:8px; overflow:hidden;">
//           <tr>
//             <td class="content" style="padding: 30px; text-align:center;">
              
//               <!-- Top Div: Welcome -->
//               <h1 style="margin:0; font-size: 24px; color:#333;">Welcome!</h1>
              
//               <!-- Animated GIF -->
//               <div style="margin: 20px 0;">
                
//               <!--- <img src="https://media.giphy.com/media/xTiN0L7EW5trfOvEk0/giphy.gif" alt="Welcome GIF" width="100%" style="max-width: 300px; border-radius:8px;">-->
//               <h6>WECHAT</h6>
//               </div>

              
//               <!-- Verify Email Text -->
//               <p style="font-size: 16px; color:#555; line-height:1.5;">
//                 Please verify your email address to get started. Click the button below to confirm your account.
//               </p>
              
//               <!-- Button -->
//               <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="margin: 20px auto;">
//                 <tr>
//                   <td bgcolor="#007BFF" style="border-radius: 5px;">
//                     <a href="${verification_link}" 
//                        target="_blank" 
//                        style="display:inline-block; padding:12px 24px; font-size:16px; color:#ffffff; text-decoration:none; font-weight:bold;">
//                       Verify Email
//                     </a>
//                   </td>
//                 </tr>
//               </table>

//               <!-- Footer -->
//               <p style="font-size: 12px; color:#999; margin-top:30px;">
//                 © 2025 Your Company. All rights reserved.<br>
//                 If you didn’t request this, you can safely ignore this email.
//               </p>

//             </td>
//           </tr>
//         </table>
//         <!-- End Outer container -->
//       </td>
//     </tr>
//   </table>
// </body>
// </html>`
// }


export const emailTemplate = (verification_link) => {
  return `
  <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Email Verification</title>
  <style>
    /* Responsive fallback */
    @media screen and (max-width: 600px) {
      .container {
        width: 100% !important;
      }
      .content {
        padding: 20px !important;
      }
    }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#f4f4f4; font-family: Arial, sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
    <tr>
      <td align="center" style="padding: 20px 0;">
        <!-- Outer container -->
        <table class="container" role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.08);">
          <tr>
            <td class="content" style="padding: 40px 30px; text-align:center;">
              
              <!-- Logo / Title -->
              <h1 style="margin:0; font-size: 28px; color:#222; font-weight:bold; font-style:italic; letter-spacing:1px; text-transform:uppercase;">
                 𝑾𝑬𝑪𝑯𝑨𝑻 
              </h1>
              
              <!-- Divider line -->
              <hr style="border:none; height:2px; background:#007BFF; width:60px; margin:20px auto;">

              <!-- Welcome Message -->
              <h2 style="margin:10px 0; font-size:22px; color:#333; font-weight:bold;">
                Welcome to the Community 👋
              </h2>

              <p style="font-size: 16px; color:#555; line-height:1.6; max-width:450px; margin:20px auto;">
                We're excited to have you here! Please verify your email address to activate your account and join the Wechat family.
              </p>
              
              <!-- Button -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="margin: 25px auto;">
                <tr>
                  <td bgcolor="#007BFF" style="border-radius: 6px;">
                    <a href="${verification_link}" 
                       target="_blank" 
                       style="display:inline-block; padding:14px 28px; font-size:16px; color:#ffffff; text-decoration:none; font-weight:bold; font-family:Arial, sans-serif;">
                       Verify Email
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Footer -->
              <p style="font-size: 13px; color:#888; margin-top:30px; line-height:1.5;">
                © 2025 Wechatians. All rights reserved.<br>
                If you didn’t request this, you can safely ignore this email.
              </p>

            </td>
          </tr>
        </table>
        <!-- End Outer container -->
      </td>
    </tr>
  </table>
</body>
</html>`;
}
