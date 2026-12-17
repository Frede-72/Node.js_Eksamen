import nodemailer from 'nodemailer';

const testAccount = await nodemailer.createTestAccount();

const transporter = nodemailer.createTransport({
  host: 'smtp.ethereal.email',
  port: 587,
  secure: false,
  auth: {
    user: testAccount.user,
    pass: testAccount.pass,
  },
});

export async function sendMail(email) {
    console.log(email);
    const info = await transporter.sendMail({
        from: '"Auth System" AuthSystem.email@example.com',
        to: `${email}`,
        subject: 'Hello and welcome to Auth System',
        text: 'Congrats you can now log out. And after that you can log in. Have fun',
        html: '<b>Congrats you can now log out. And after that you can log in. Have fun</b>',
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
}