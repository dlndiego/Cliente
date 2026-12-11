const url = "https://reqres.in/api/users?page=1";
        const urlPost = "https://reqres.in/api/users";

        fetch(url)
            .then(response => response.json())
            .then(data => {
                console.log(data);
            })
            .catch(error => console.error('Error fetching data:', error));

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Error en la respuesta");
                }
                return response.json();
            })
            .then(data => {
                const lista = document.getElementById("lista-usuarios");
                data.data.forEach(user => {
                    lista.innerHTML += `<li>${user.first_name} - ${user.email}</li>`;
                });
            })
            .catch(error => {
                console.error('Error:', error);
                document.getElementById("error").textContent = "Error al cargar los datos";
            });

        const nuevoUsuario = {
            name: "Morpheus",
            job: "Leader"
        };

        fetch(urlPost, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoUsuario)
        })
            .then(response => response.json())
            .then(data => {
                console.log('Data posted successfully:', data);
            })
            .catch(error => console.error('Error posting data:', error));