import app from "./app.js";
import { env } from "./env.js";

app.listen(env.port, () => {
  console.log(
    `Server is listening on http://localhost:${env.port}\t  health-check: http://localhost:${env.port}/health`,
  );
});
