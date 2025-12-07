/*import React, { useEffect, useState } from "react";
import keycloak from "./keycloak";
function App() {
const [authenticated, setAuthenticated] = useState(false);
const [notes, setNotes] = useState([]);
useEffect(() => {
keycloak
.init({ onLoad: "login-required", checkLoginIframe: false, pkceMethod: "S256" })
.then((auth) => {
setAuthenticated(auth);
if (auth) {
console.log("Token:", keycloak.token);
loadNotes();
}
})
.catch((err) => {
console.error("Keycloak init error:", err);
});
}, []);
const loadNotes = () => {
fetch
("http://localhost:8090/api/notes", {
headers: {
Authorization:

"Bearer " + keycloak.token
,

},
})
.then((res) => res.json())
.then((data) => setNotes(data))
.catch((err) => console
.error
("Erreur API:", err));

};
const logout = () => {
keycloak.logout({ redirectUri: "http://localhost:5173" });
};
if (!authenticated) {
return

<div>Connexion en cours...</div>;

}
return (
<div style={{ padding: "20px" }}>
<h1>Espace étudiant</h1>
<p>Connecté en tant que : {keycloak.tokenParsed?.preferred_username}</p>
<button onClick={logout}>Se déconnecter</button>
<h2>Mes notes</h2>
<ul>
{notes.map((note, idx) => (
<li key={idx}>
{note.module} : {note.note} ({note.etudiant})
</li>
))}
</ul>
</div>
);
}
export default App;*/


import { useEffect, useState } from "react";

function App({ keycloak }) {

  const [me, setMe] = useState(null);

  useEffect(() => {

    if (!keycloak || !keycloak.authenticated) return;

    fetch("http://localhost:8090/me", {
      headers: {
        Authorization: "Bearer " + keycloak.token
      }
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unauthorized");
        }
        return res.json();
      })
      .then((data) => setMe(data))
      .catch((err) => console.error(err));

  }, [keycloak.token]); 

  return (
    <div>
      <h2>Bienvenue dans l'application OIDC</h2>

      <button onClick={() => keycloak.logout()}>Se déconnecter</button>

      <h3>Données utilisateur :</h3>
      <pre>{JSON.stringify(me, null, 2)}</pre>
    </div>
  );
}

export default App;
