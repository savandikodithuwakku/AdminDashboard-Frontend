import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import bodyParser from "body-parser";

export const middlewares = [
  helmet(),
  helmet.crossOriginResourcePolicy({ policy: "cross-origin" }),
  cors(),
  morgan("common"),
  bodyParser.json(),
  bodyParser.urlencoded({ extended: false })
];
