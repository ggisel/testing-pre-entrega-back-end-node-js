// ======================================================
// CAPTURA DE ARGUMENTOS DESDE LA TERMINAL
// ======================================================

// process.argv contiene:
// [0] node
// [1] index.js
// [2] método HTTP
// [3] endpoint
// [4...] argumentos extra

const [,, method, endpoint, ...args] = process.argv;


// ======================================================
// SEPARACIÓN DEL ENDPOINT
// ======================================================

// Ejemplo:
// "products/7" => ["products", "7"]

const [resource, id] = (endpoint || "").split("/");


// ======================================================
// FUNCIÓN PRINCIPAL
// ======================================================

const main = async () => {

    try {

        // ======================================================
        // VALIDACIÓN DEL RECURSO
        // ======================================================

        if (resource !== "products") {

            console.log(`
Recurso inválido.

Los comandos válidos son:

npm run start GET products
npm run start GET products/:id
npm run start POST products :title :price :category
npm run start DELETE products/:id
            `);

            return;
        }


        // ======================================================
        // SWITCH DE MÉTODOS HTTP
        // ======================================================

        switch (method?.toLowerCase()) {

            // ======================================================
            // GET
            // ======================================================

            case "get":

                // ------------------------------------------
                // GET PRODUCTO POR ID
                // ------------------------------------------

                if (id) {

                    const response = await fetch(
                        `https://fakestoreapi.com/products/${id}`
                    );

                    // Verificamos si la petición salió bien
                    if (!response.ok) {
                        throw new Error("No se pudo obtener el producto");
                    }

                    const data = await response.json();

                    console.log(data);

                } else {

                    // ------------------------------------------
                    // GET TODOS LOS PRODUCTOS
                    // ------------------------------------------

                    const response = await fetch(
                        "https://fakestoreapi.com/products"
                    );

                    if (!response.ok) {
                        throw new Error("No se pudieron obtener los productos");
                    }

                    const data = await response.json();

                    console.log(data);
                }

                break;


            // ======================================================
            // POST
            // ======================================================

            case "post":

                // Validamos argumentos mínimos
                // title price category

                if (args.length < 3) {

                    console.log(`
Faltan datos.

Uso correcto:

npm run start POST products :title :price :category

Ejemplo:

npm run start POST products T-Shirt-Rex 300 remeras
                    `);

                    break;
                }


                // ======================================================
                // EXTRACCIÓN DE DATOS
                // ======================================================

                // Usamos pop() desde atrás para permitir
                // títulos con múltiples palabras

                const category = args.pop();

                const price = args.pop();

                // Todo lo restante es el título

                const title = args.join(" ");


                // ======================================================
                // CREACIÓN DEL OBJETO PRODUCTO
                // ======================================================

                const product = {
                    title: title,
                    price: Number(price),
                    category: category
                };


                // ======================================================
                // PETICIÓN POST
                // ======================================================

                const postResponse = await fetch(
                    "https://fakestoreapi.com/products",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(product)
                    }
                );

                if (!postResponse.ok) {
                    throw new Error("No se pudo crear el producto");
                }

                const postData = await postResponse.json();

                console.log(postData);

                break;


            // ======================================================
            // DELETE
            // ======================================================

            case "delete":

                // Validamos que exista ID

                if (!id) {

                    console.log(`
Falta el ID del producto.

Uso correcto:

npm run start DELETE products/:id

Ejemplo:

npm run start DELETE products/7
                    `);

                    break;
                }


                // ======================================================
                // PETICIÓN DELETE
                // ======================================================

                const deleteResponse = await fetch(
                    `https://fakestoreapi.com/products/${id}`,
                    {
                        method: "DELETE"
                    }
                );

                if (!deleteResponse.ok) {
                    throw new Error("No se pudo eliminar el producto");
                }

                const deleteData = await deleteResponse.json();

                console.log(deleteData);

                break;


            // ======================================================
            // DEFAULT
            // ======================================================

            default:

                console.log(`
Comando no reconocido.

Comandos disponibles:

npm run start GET products
npm run start GET products/:id

npm run start POST products :title :price :category

npm run start DELETE products/:id
                `);
        }

    } catch (error) {

        // ======================================================
        // MANEJO DE ERRORES
        // ======================================================

        console.error("Ocurrió un error:", error.message);
    }
};


// ======================================================
// EJECUCIÓN DEL PROGRAMA
// ======================================================

main();