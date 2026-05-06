require("dotenv").config();
const Hapi = require("@hapi/hapi");
const Inert = require("@hapi/inert");
const contactRoutes = require("./routes/contact");

const init = async () => {
  const server = Hapi.server({
    port: 3000,
    host: "localhost",
  });

  await server.register(Inert);
  await server.register(contactRoutes);

  server.route({
    method: "GET",
    path: "/{param*}",
    handler: {
      directory: {
        path: "public",
        index: ["index.html"],
      },
    },
  });

  await server.start();
  console.log("Server running on %s", server.info.uri);
};

process.on("unhandledRejection", (err) => {
  console.log(err);
  process.exit(1);
});

init();
