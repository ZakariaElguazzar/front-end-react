import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
url: "http://localhost:8080",
realm: "sdia-realm",
clientId: "front-end_react",
});

export default keycloak;