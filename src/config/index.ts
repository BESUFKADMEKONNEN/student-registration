import { env } from "./env";
import { CONSTANTS } from "./constants";

export const config = {
  env,
  constants: CONSTANTS,

  apiBaseUrl: env.backendUrl,

  app: {
    name: env.appName,
    shortName: env.appShortName,
  },

  university: {
    name: env.universityName,
    shortName: env.universityShortName,
  },
};
