let id = prompt("Bienvenido a la practica 2 de AJAX, por favor ingrese un ID");

        const url = "https://dummyjson.com/products/" + id;
        const url2 = "https://httpbin.org/post";

        fetch(url)
            .then(response => response.json())
            .then(data => {

                document.getElementById("producto").innerHTML = `
                    <h1>${data.title}</h1>
                    <img src="${data.images[0]}" alt="Producto">
                    <p>Precio: ${data.price}</p>
                    <br>
                    <p>Descripcion: ${data.description}</p>
                    <br>
                    <p>Categoria: ${data.category}</p>
                `;

                const datos = {
                    id: data.id,
                    title: data.title,
                    price: data.price
                };

                console.log(datos);

                fetch(url2, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(datos)
                })
                    .then(response => response.json())
                    .then(data => {

                        console.log('Data posted successfully:', data);

                        document.querySelector("footer").innerHTML = `
                            <h2>DATOS DEL POST</h2>
                            <p>ID: ${data.json.id}</p>
                            <br>
                            <p>Titulo: ${data.json.title}</p>
                            <br>
                            <p>Precio: ${data.json.price}</p>
                        `;
                    })
                    .catch(error => console.error('Error posting data:', error));
            })
            .catch(error => console.error('Error fetching data:', error));