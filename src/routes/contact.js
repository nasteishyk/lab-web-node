const Joi = require("joi");
const nodemailer = require("nodemailer");

module.exports = {
  name: "contact-routes",
  register: async (server) => {
    server.route({
      method: "POST",
      path: "/api/contact",
      options: {
        validate: {
          payload: Joi.object({
            name: Joi.string().min(2).required(),
            email: Joi.string().email().required(),
            subject: Joi.string().min(3).required(),
            message: Joi.string().min(10).required(),
          }),
          failAction: (request, h, err) => {
            throw err;
          },
        },
      },
      handler: async (request, h) => {
        const { name, email, subject, message } = request.payload;

        let transporter = nodemailer.createTransport({
          host: "smtp-relay.brevo.com",
          port: 587,
          auth: {
            user: process.env.BREVO_EMAIL,
            pass: process.env.BREVO_PASS,
          },
        });

        try {
          await transporter.sendMail({
            from: `"Anastasiia Kletsko" <nastasiia.kletsko@gmail.com>`,
            to: "nastasiia.kletsko@gmail.com",
            replyTo: email,
            subject: subject,
            html: `
              <h3>Нове повідомлення з форми зворотного зв'язку</h3>
              <p><b>Від кого:</b> ${name} (${email})</p>
              <p><b>Тема:</b> ${subject}</p>
              <p><b>Текст повідомлення:</b></p>
              <p>${message}</p>
            `,
          });

          console.log("Email sent successfully to nastasiia.kletsko@gmail.com");
          return h.response({ status: "success" }).code(200);
        } catch (error) {
          console.error("Nodemailer Error:", error);
          return h
            .response({ status: "error", message: "Failed to send email" })
            .code(500);
        }
      },
    });
  },
};
