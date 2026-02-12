const usuario = "AldoTorresMalagon";

// PERFIL
fetch(`https://api.github.com/users/${usuario}`)
    .then(res => res.json())
    .then(data => {

        const perfil = `
            <div class="card shadow-lg">

                <div class="card-body">

                    <img src="${data.avatar_url}" 
                         alt="avatar">

                    <h2>${data.name ?? data.login}</h2>

                    <p>
                        ${data.bio ?? "Sin biografía"}
                    </p>

                    <span class="badge mb-2">
                        ${data.location ?? "No especificada"}
                    </span>

                    <div class="mt-3">
                        <a href="${data.html_url}" 
                           target="_blank"
                           class="btn btn-outline-info btn-sm">
                           Ver GitHub
                        </a>
                    </div>

                </div>

            </div>
        `;

        document.getElementById("perfil").innerHTML = perfil;
    });



// REPOSITORIOS
fetch(`https://api.github.com/users/${usuario}/repos?sort=updated&per_page=6&type=owner&direction=desc`)
    .then(res => res.json())
    .then(repos => {

        const lista = repos.map(repo => {

            const fecha = new Date(repo.updated_at).toLocaleDateString("es-MX", {
                year: "numeric",
                month: "short",
                day: "numeric"
            });

            return `
                    <div class="col-md-6 col-lg-4">
    
                        <div class="card h-100 shadow border-0 repo-card">
    
                            <div class="card-body d-flex flex-column">
    
                                <h5 class="fw-bold">${repo.name}</h5>
    
                                <p class="flex-grow-1">
                                    ${repo.description ?? "Sin descripción"}
                                </p>
    
                                <p class="repo-date">
                                    Actualizado: ${fecha}
                                </p>
    
                                <div class="mt-auto">
    
                                    <a href="${repo.html_url}" 
                                       target="_blank"
                                       class="btn btn-info w-100">
                                       Ver Proyecto
                                    </a>
    
                                </div>
    
                            </div>
    
                        </div>
    
                    </div>
                `;
        }).join("");

        document.getElementById("repos").innerHTML = lista;
        });


// SEGUIDORES
fetch(`https://api.github.com/users/${usuario}/followers?per_page=6`)
    .then(res => res.json())
    .then(followers => {

        let html = `
            <div class="d-flex justify-content-center flex-wrap gap-3">
        `;

        followers.forEach(f => {

            html += `
                <a href="${f.html_url}" target="_blank">

                    <img src="${f.avatar_url}" 
                         width="70"
                         class="rounded-circle shadow follower">

                </a>
            `;
        });

        html += `</div>`;

        document.getElementById("seguidores").innerHTML = html;
    });
