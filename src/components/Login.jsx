import { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import app from "../firebase";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate(); // Esto es utilizado para redirigir al usuario después del login exitoso
  const auth = getAuth(app);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError('')
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      const user = userCredential.user;
      console.log("Usuario logueado:", user);

      navigate("/muro"); // Redirige al usuario al muro después del login exitoso
    } catch (err) {
      setError("Error al iniciar sesión: " + err.code);

      if (err.code === "auth/user-not-found") {
        setError("Usuario no encontrado. Por favor, verifica tus credenciales.");
      } else if (err.code === "auth/wrong-password") {
        setError("Contraseña incorrecta. Inténtalo de nuevo.");
      }else {
        setError("Error al iniciar sesión: " + err.message);
      }
    }
};
    return (
    <div className="login-container">
      <h2>Iniciar Sesión en ITLA CRUSH</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Contraseña:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p style = {{color: 'red'}}>{error}</p>}
        <button type="submit">Iniciar Sesión</button>
      </form>
    </div>
  );
};

export default Login;