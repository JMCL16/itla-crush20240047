import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword , updateProfile} from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import app from "../firebase";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const auth = getAuth(app);
  const db = getFirestore(app);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        await updateProfile(user, {
            displayName: username
        })
        console.log("Usuario registrado:", user);
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            username: username,
            nombre: nombre,
            apellido: apellido,
            email: email
        });
        console.log("El usuario ha sido registrado y el perfil creado");
        navigate("/muro");
    } catch (error) {
        setError("Error al registrar el usuario: " + error);
        if (error.code === "auth/email-already-in-use") {
            setError("El correo electrónico ya está en uso. Por favor, utiliza otro.");
        }else{
            setError("Error al registrar el usuario: " + error.message);
        }
    }
  };
    return (
    <div className="register-container">
      <h2>Registrar en ITLA CRUSH</h2>
      <form onSubmit={handleRegister}>
        <div>
            <input
                type="text"
                placeholder="Nombre" required
                onChange={(e) => setNombre(e.target.value)}
            /> 
        </div>
        <div>
            <input
                type="text"
                placeholder="Apellido" required
                onChange={(e) => setApellido(e.target.value)}
            />
        </div>
        <div>
            <input
                type="text"
                placeholder="Nombre de usuario" required
                onChange={(e) => setUsername(e.target.value)}
            />
        </div>
        <div>
            <label>Email:</label>
            <input
                type="email"
                placeholder="Email" required
                onChange={(e) => setEmail(e.target.value)}
            />
        </div>
        <div>
            <label>Contraseña:</label>
            <input
                type="password"
                placeholder="Contraseña" required
                onChange={(e) => setPassword(e.target.value)}
            />
        </div>
        {error && <p style = {{color: 'red'}}>{error}</p>}
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}
export default Register;