// import { type NextRequest, NextResponse } from "next/server"
// import nodemailer from "nodemailer"

// export async function POST(request: NextRequest) {
//   try {
//     const { name, email, message } = await request.json()

//     // Validate the input
//     if (!name || !email || !message) {
//       return NextResponse.json({ error: "All fields are required" }, { status: 400 })
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
//     if (!emailRegex.test(email)) {
//       return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
//     }

//     // Create transporter (using Gmail as example)
//     // You'll need to set up environment variables for this
//     const transporter = nodemailer.createTransporter({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER, // Your email
//         pass: process.env.EMAIL_PASS, // Your app password
//       },
//     })

//     // Email content
//     const mailOptions = {
//       from: process.env.EMAIL_USER,
//       to: "kumarmanojmanjhi2406@gmail.com", // Your email where you want to receive messages
//       subject: `Portfolio Contact: Message from ${name}`,
//       html: `
//         <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
//           <h2 style="color: #3b82f6; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">
//             New Contact Form Submission
//           </h2>
          
//           <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
//             <h3 style="color: #374151; margin-top: 0;">Contact Details:</h3>
//             <p><strong>Name:</strong> ${name}</p>
//             <p><strong>Email:</strong> ${email}</p>
//           </div>
          
//           <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
//             <h3 style="color: #374151; margin-top: 0;">Message:</h3>
//             <p style="line-height: 1.6; color: #4b5563;">${message}</p>
//           </div>
          
//           <div style="margin-top: 20px; padding: 15px; background-color: #dbeafe; border-radius: 8px;">
//             <p style="margin: 0; color: #1e40af; font-size: 14px;">
//               This message was sent from your portfolio website contact form.
//             </p>
//           </div>
//         </div>
//       `,
//       // Also send a plain text version
//       text: `
//         New Contact Form Submission
        
//         Name: ${name}
//         Email: ${email}
        
//         Message:
//         ${message}
        
//         This message was sent from your portfolio website contact form.
//       `,
//     }

//     // Send email
//     await transporter.sendMail(mailOptions)

//     return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 })
//   } catch (error) {
//     console.error("Error sending email:", error)
//     return NextResponse.json({ error: "Failed to send email. Please try again later." }, { status: 500 })
//   }
// }



import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.RECEIVER_EMAIL,
      // replyTo: email, // 👈 allows you to click 'Reply' in Gmail and it goes to the sender
      subject: `New Contact Message from ${name}`,
      html: `
        <h3>New Message via Portfolio Contact Form</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
      text: `
        Name: ${name}
        Email: ${email}

        Message:
        ${message}
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Mail error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
