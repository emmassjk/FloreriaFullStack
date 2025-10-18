import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css'; // You'll need to create this CSS file
import { Navbar } from '../../componentes/Navbar/Navbar';

export function Home() {
    const [productos, setProductos] = useState([]);

    const cargarProductos = async () => {
        try {
            const response = await fetch('http://localhost:8081/api/productos');
            if (!response.ok) {
                throw new Error('Error en la respuesta del servidor');
            }
            const data = await response.json();

            // Normalize the 'activo' property
            const productosNormalizados = data.map(p => ({
                ...p,
                activo: p.activo === true || p.activo === 'true',
            }));
            setProductos(productosNormalizados);

        } catch (error) {
            console.error('Error al obtener los productos:', error);
        }
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    return (
        <>
            <Navbar />
            <div className="container">
                <h1>¡Bienvenido a la Floreria Julia Rosa!</h1>
                <p>¡Mira nuestra hermosa selección de flores y arreglos!</p>

                <div className="row">
                    {productos.map(producto => (
                        <div key={producto.id} className="col-md-4 mb-3">
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">{producto.nombre}</h5>
                                    <p className="card-text">{producto.descripcion}</p>
                                    <p className="card-text">Price: ${producto.precio}</p>
                                    <Link to={`/producto/${producto.id}`} className="btn btn-primary">View Details</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}