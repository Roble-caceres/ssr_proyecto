import express from "express";// Importar express
import{leerDatos,crearDatos,borrarDatos} from "./datos.js";// Importar funciones de datos

const servidor = express();// Crear una instancia de express

servidor.set("view engine", "ejs");// Motor de plantillas EJS

servidor.use(express.urlencoded());//si la peticion viene con el content-type application/x-www-form-urlencoded

servidor.use(express.static("./public"));// Archivos estáticos en la carpeta public

servidor.get("/",  async (peticion, respuesta) => {// Ruta raíz
    try{// Manejo de errores
        let personas =  await leerDatos();// Leer datos de personas

        personas = personas.trim().length == 0 ? [] : personas.split(",");// Manejar caso de datos vacíos

        respuesta.render("index", { personas , mensaje : "<span>x cosa</span>" });// Renderizar la vista index con los datos de personas

    }catch(e){// Capturar errores
        respuesta.status(500);// Establecer el estado 500
        respuesta.send("...Error en el servidor");
    }
});

servidor.post("/nuevo", async (peticion, respuesta) => {// Ruta para crear un nuevo dato
    let {nombre} = peticion.body;// Obtener el nombre del cuerpo de la petición

    try{
        await crearDatos(nombre);// Crear un nuevo dato

        respuesta.redirect("/");// Redirigir a la ruta raíz

    }catch(e){// Capturar errores
        respuesta.status(500);// Establecer el estado 500
        respuesta.send("...Error en el servidor");
    }
    

});

servidor.get("/borrar", async (peticion, respuesta) => {// Ruta para borrar un dato
    let {nombre} = peticion.query;// Obtener el nombre del cuerpo de la petición

    try{
        await borrarDatos(nombre);// Crear un nuevo dato

        respuesta.redirect("/");// Redirigir a la ruta raíz

    }catch(e){// Capturar errores
        respuesta.status(500);// Establecer el estado 500
        respuesta.send("...Error en el servidor");
    
    }

});
    

servidor.listen(process.env.PORT || 4000);// Iniciar el servidor en el puerto 4000