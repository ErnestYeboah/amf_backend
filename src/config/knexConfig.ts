import k from "knex";
import { env } from "../env.js";
import config from "../knexfile.js";

const environment = env.nodeEnv || "development";
const newConfig = config[environment];
const knex = k(newConfig!);
export default knex;
