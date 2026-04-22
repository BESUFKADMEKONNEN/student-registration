const ENV = import.meta.env;

export const env = {
  backendUrl: ENV.VITE_BACKEND_URL as string,

  appName: ENV.VITE_APP_NAME as string,
  appShortName: ENV.VITE_APP_SHORT_NAME as string,
  systemName: ENV.VITE_SYSTEM_NAME as string,

  universityName: ENV.VITE_UNIVERSITY_NAME as string,
  universityShortName: ENV.VITE_UNIVERSITY_SHORT_NAME as string,
  universityOfficialSite: ENV.VITE_UNIVERSITY_OFFICIAL_SITE as string,

  isDev: ENV.DEV,
  isProd: ENV.PROD,
  mode: ENV.MODE,
};
