import { createRoot } from "react-dom/client";

import App from "./App";
import keycloak from "./keycloak";

keycloak
  .init({ onLoad: "login-required", checkLoginIframe: false })
  .then((authenticated) => {
    if (!authenticated) {
      keycloak.login();
      return;
    }

    // Auto-refresh du token
    setInterval(() => {
      keycloak.updateToken(30).catch(() => {
        keycloak.login();
      });
    }, 10000);

    console.log("Access Token :", keycloak.token);
    console.log("ID Token :", keycloak.idToken);
    console.log("Refresh Token :", keycloak.refreshToken);

    const root = createRoot(document.getElementById("root"));
    root.render(<App keycloak={keycloak} />);
  })
  .catch((e) => console.error("Keycloak init error:", e));
