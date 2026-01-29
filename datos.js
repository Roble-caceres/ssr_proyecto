import {readFile,writeFile} from "fs";

export function leerDatos(){
    return new Promise((ok,ko) => {
        readFile("./personas.txt", (error,contenido) => {
            if(!error){
                return ok(contenido.toString());
            }
            ko("error leyendo loa dTatos");

        });

    });
}

export function crearDatos(nombre){
    return new Promise((ok,ko) => {
        leerDatos()
        .then( datos => {
            let personas = datos.trim().length == 0 ? [] : datos.split(",");
            personas.push(nombre);
            writeFile("./personas.txt", personas.join(",") ,error => {
                if(!error){
                    return ok();

                }
                ko("error escribiendo datos");

            });
        })
        .catch( error => ko(error))

    });

}
export function borrarDatos(nombre){
    return new Promise((ok,ko) => {
        leerDatos()
        .then( datos => {
            let personas = datos.trim().length == 0 ? [] : datos.split(",");
            personas = personas.filter( personas => personas != nombre );
            writeFile("./personas.txt", personas.join(",") ,error => {
                if(!error){
                    return ok();

                }
                ko("error escribiendo datos");

            });
        })
        .catch( error => ko(error))

    });
} 
