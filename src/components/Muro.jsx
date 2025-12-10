import { useState, useEffect } from 'react';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, query, where, getDocs, orderBy, or } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import app, { auth } from '../firebase';

const Muro = () =>{
    const [revisandoUsuario, setRevisandoUsuario] = useState(true);
    const [confesiones, setConfesiones] = useState([]);
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);

    const Auth = getAuth(app);
    const db = getFirestore(app);

    useEffect(() => {
        const unsuscribe = onAuthStateChanged(auth, (userFirebase) => {
            setUsuario(userFirebase)
            setRevisandoUsuario(false);
        });
        return () => unsuscribe();
    }, []);

    //Deteccion de usuario logueado

    useEffect(() => {
        const cargarDatos = async () => {
            setCargando(true);
            try{
                const collectionRef = collection(db, "confessions")
                let q;

                if (usuario){
                    //Leer declaraciones privadas y publicas de amor (requiere autenticación) = Usuario logueado
                    q = query(collectionRef, orderBy("fecha", "desc")) //ordenados por fecha
                }
                else {
                    //Leer declaraciones públicas de amor (no requiere autenticación)
                    q = query(collectionRef, where("esPublica", "==", true), orderBy("fecha", "desc"));
                }

                const querySnapshot = await getDocs(q)
                const datos = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                setConfesiones(datos);
            }
            catch (error){
                console.error("Error cargando el muro", error)
            }
            finally{
                setCargando(false)
            }
        };
        cargarDatos();
    }, [usuario]);

    if(revisandoUsuario){
        return <h2>Cargando usuario... </h2>;
    }

    return(
        <div className='muro-container'>
            <h1>ITLA CRUSH - TU MURO DE CONFESIONES</h1>
            <nav>
                {usuario ?(
                    <>
                        <p>Hola, {usuario.displayName || usuario.email}</p>
                        <Link to ="/crear-confesion"><button>Nueva Confesion</button></Link>
                        <button onClick={() => Auth.signOut()}>Cerrar sesion</button>
                    </>
                ):(
                    <>
                        <Link to="/login"><button>Iniciar Sesion</button></Link>
                        <Link to="/registro"><button>Registrarse</button></Link>
                    </>
                )}
            </nav>

            <div className='lista-confesiones'>
                {cargando ? <p>Cargando confesiones</p> : null}
                {confesiones.map((confesion) => (
                    <div key={confesion.id} className='card-confesion' style={{border: '1px solid pink'
                        ,margin: '10 px', padding:'10px'
                    }}>
                        {/*destinatario*/}
                        <h3>Para: {confesion.destinatario}</h3>
                        {/*cuerpo confesion*/}
                        <p style={{fontStyle: 'italic', fontSize:'1.2em'}}>
                            "{confesion.cuerpo}"
                        </p>

                        <hr />

                        <div className='info-footer'>
                            <span>
                                <strong>De: </strong>
                                {confesion.esAnonima ? "Un admirador secreto": confesion.autorNombre}
                            </span>

                            <span style={{float: 'right', fontSize: '0.8em', color: 'gray'}}>
                                {confesion.esPublica ? "Publica" : "Privada"}
                            </span>
                        </div>
                    </div>
                ))}
                {confesiones.length === 0 && !cargando && (
                    <p>No hay confesiones aun. Se el primero en declarar tu amor!</p>
                )}
            </div>
        </div>
    );
};

export default Muro;