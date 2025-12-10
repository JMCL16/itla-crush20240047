import { useEffect, useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, getDocs, addDoc, collection } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import app from "../firebase";

const CrearConfesion = () => {
  const [cuerpo, setCuerpo] = useState("");
  const [destinatarioSelect, setDestinatarioSelect] = useState("");
  const [destinatarioManual, setDestinatarioManual] = useState("");
  const [esPublica, setEsPublica] = useState(true);
  const [esAnonima, setEsAnonima] = useState(false);

  const [listaUsuarios, setListaUsuarios] = useState([]); // Estado para almacenar la lista de usuarios

  const navigate = useNavigate();
  const auth = getAuth(app);
  const db = getFirestore(app);

  useEffect(() => {
    const cargarUsuarios = async () => {
        try{

            const querySnapshot = await getDocs(collection(db, "users"));
            console.log("usuarios encontrados:", querySnapshot.size)
            const usuarios = [];
            querySnapshot.forEach((doc) => {
                console.log("Datos usuario:", doc.data())
                usuarios.push(doc.data());
            });
            setListaUsuarios(usuarios);     // Actualiza el estado con la lista de usuarios
        }catch (e){
            console.error("Error leyendo usuarios", e)
        }
    }
    cargarUsuarios();
    }, []);

    const handleSubmit = async (e) => {
    e.preventDefault();

    if(!auth.currentUser){
        alert("Debes iniciar sesión para crear una confesión.");
        return;
    }

    let destinatarioFinal = destinatarioSelect;
    if(destinatarioSelect === "Otro"){
        if(destinatarioManual.trim() === ""){
            alert("Si seleccionas 'Otro', debes especificar el destinatario.");
            return;
        }
        destinatarioFinal = destinatarioManual;
    }
    try {
        await addDoc(collection(db, "confessions"), {
            cuerpo: cuerpo,
            destinatario: destinatarioFinal,
            autorUid: auth.currentUser.uid,
            autorNombre: esAnonima ? "Anónimo" : (auth.currentUser.displayName || auth.currentUser.email),
            esAnonima: esAnonima,
            esPublica: esPublica,
            fecha: new Date()
        });
        alert("Confesión creada exitosamente.");
        navigate("/muro");
    }catch(error){
        console.error("Error enviando confesion: ", error);
    }
}
return (
    <div className="confession-container">
        <h2>Confiesa tu Amor</h2>
        <form onSubmit={handleSubmit}>
            {/* Seleccion de destinatario*/}
            <div>
                <label>Para quien es tu crush:</label>
                <select
                    value={destinatarioSelect}
                    onChange={(e) => setDestinatarioSelect(e.target.value)}
                    required
                >
                    <option value="">Seleccion a alguien</option>
                    {listaUsuarios.map((u) => (
                        <option key = {u.uid} value={`'${u.nombre} ${u.apellido}'`}>
                            {u.nombre} {u.apellido} ({u.usuarios})
                        </option>
                    ))}
                    <option value = "Otro">Otro (Escribir Manualmente)</option>
                </select>
            </div>

            {/*Campo manual si es seleccionado Otro */}
            {destinatarioSelect === 'Otro' && (
                <div>
                    <input type="text"
                        placeholder="Esribe el nombre de tu crush"
                        value={destinatarioManual}
                        onChange={(e) => setDestinatarioManual(e.target.value)}
                        required
                    />
                </div>
            )}

            {/*Campo Confesion*/}
            <div>
                <textarea
                    placeholder="Escribe aqui tu declaracion"
                    value={cuerpo}
                    onChange={(e) => setCuerpo(e.target.value)}
                    required
                    rows="5"
                />
            </div>

            {/*Campo Privacidad */}
            <div className="checkboxes">
                <label>
                    <input 
                        type="checkbox"
                        checked={esPublica}
                        onChange={(e) => setEsPublica(e.target.checked)}
                    />
                    Hacer Publica
                </label>

                <br />  

                <label>
                    <input 
                        type="checkbox"
                        checked={esAnonima}
                        onChange={(e) => setEsAnonima(e.target.checked)}
                    />
                    Enviar como Anonimo
                </label>
            </div>

            <div className="botones-accion">

            <button type="submit" className="btn-enviar">Enviar tu Confesion</button>
            <button type="button" className="btn-cancelar" onClick={() => navigate('/muro')}>Cancelar</button>
            </div>
        </form>
    </div>

);
};

export default CrearConfesion;