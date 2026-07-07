// Área onde o conteúdo será exibido
const conteudo = document.getElementById("conteudo");

// Função principal
async function mostrar(modulo){

    // Página inicial
    if(modulo === "inicio"){

        conteudo.innerHTML = `
            <h2>Bem-vindo!</h2>

            <p>
                Selecione um módulo no menu lateral.
            </p>
        `;

        return;
    }

    // Carrega o JSON
    const resposta = await fetch(`data/${modulo}.json`);

    const perguntas = await resposta.json();

    let html = `<h2>${modulo.toUpperCase()}</h2>`;

    let categoriaAtual = "";

    perguntas.forEach(item=>{

        if(item.categoria !== categoriaAtual){

            categoriaAtual = item.categoria;

            html += `<h3 style="margin-top:40px;">${categoriaAtual}</h3>`;
        }

       html += `

<div class="card">

    <div class="titulo">

        ${item.id}. ${item.pergunta}

    </div>

    <div class="conteudo-card">

        <p><strong>Critério:</strong></p>

        <p>${item.criterio}</p>

        <br>

       
${item.peso ? `<p><strong>Peso:</strong> ⭐ ${item.peso}</p>` : ""}

${item.avaliacao ? `<p><strong>Avaliação:</strong> ${item.avaliacao}</p>` : ""}


    </div>

</div>

`;

    });

    conteudo.innerHTML = html;

    document.querySelectorAll(".titulo").forEach(titulo=>{

        titulo.addEventListener("click",()=>{

            titulo.nextElementSibling.classList.toggle("mostrar");

        });

    });

}

// Página inicial
mostrar("inicio");
function mostrarProdutos(){

conteudo.innerHTML = `

<h2>📚 Produtos</h2>

<p>Escolha um produto abaixo.</p>

<div class="grid-produtos">

<button onclick="mostrar('academia-digital')">
Academia Digital
</button>

<button onclick="mostrar('cursos-informais')">
Cursos Informais
</button>

<button onclick="mostrar('etim')">
ETIM
</button>

<button onclick="mostrar('graduacao')">
Graduação
</button>

<button onclick="mostrar('pos-graduacao')">
Pós-Graduação
</button>

<button onclick="mostrar('mestrado-doutorado')">
Mestrado/Doutorado
</button>

<button onclick="mostrar('residencia')">
Residência
</button>

<button onclick="mostrar('docente')">
Docente
</button>

<button onclick="mostrar('einstein-prepara')">
Einstein Prepara
</button>

<button onclick="mostrar('tecnico')">
Técnico
</button>

</div>

`;

}