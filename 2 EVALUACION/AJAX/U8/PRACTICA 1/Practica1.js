const url = "https://randomuser.me/api/";

        fetch(url)
            .then(response => response.json())
            .then(data => {
                const user = data.results[0];
                console.log(user);
                document.body.innerHTML = `
                    <h1>${user.name.first} ${user.name.last}</h1>
                    <img src="${user.picture.large}" alt="User Picture">
                    <p>Email: ${user.email}</p>
                    <br>
                    <p>Location: ${user.location.city}</p>
                    <br>
                    <p>Country: ${user.location.country}</p>
                    
                `;
            })
            .catch(error => console.error('Error fetching data:', error));