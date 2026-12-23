import app from "./app.js";
import env from "./config/env.js";

const server = app.listen(
  env.PORT,
  env.HOST,
  () => {
    console.log("================================");
    console.log("FallSense Backend API");
    console.log("================================");
    console.log(
      `Server: http://${env.HOST}:${env.PORT}`
    );
    console.log(`Environment: ${env.NODE_ENV}`);
    console.log("Version: 0.2.0");
    console.log("Status: Running");
    console.log("================================");
  }
);

server.on("error", (error) => {
  console.error(
    "[SERVER ERROR]",
    error.message
  );

  process.exit(1);
});