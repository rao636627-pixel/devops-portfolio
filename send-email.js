const { Resend } = require("resend");

const resend = new Resend("(process.env.RESEND_API_KEY");

async function sendEmail() {
  try {
    const response = await resend.emails.send({
      from: "onboarding@hamzamuratib.site",
      to: "rao636627@gmail.com",
      subject: "Task 3 - DevOps Internship",
      html: "<h2>Hello Hamza!</h2><p>This is my first email sent using Resend API.</p>",
    });

    console.log("Email Sent Successfully!");
    console.log(response);
  } catch (error) {
    console.error(error);
  }
}

sendEmail();