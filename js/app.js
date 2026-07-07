// Área onde o conteúdo será exibido
const pesquisa = document.getElementById("pesquisa");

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

pesquisa.addEventListener("keyup", pesquisarGlobal);

async function pesquisarGlobal() {

    const termo = pesquisa.value.toLowerCase();

    if (termo.length < 3) {

        if (termo.length === 0) {
            mostrar("inicio");
        }

        return;
    }

    const arquivos = [
        "academia-digital",
        "cursos-informais",
        "docente",
        "einstein-prepara",
        "etim",
        "faq",
        "graduacao",
        "mestrado-doutorado",
        "monitoria",
        "pos-graduacao",
        "residencia",
        "salesforce",
        "tecnico",
        "telefonia",
        "whatsapp"
    ];

    let resultados = [];

    for (const arquivo of arquivos) {

        try {

            const resposta = await fetch(`data/${arquivo}.json`);

            const dados = await resposta.json();

            dados.forEach(item => {

                const texto = `
                    ${item.categoria || ""}
                    ${item.pergunta || ""}
                    ${item.criterio || ""}
                `.toLowerCase();

                if (texto.includes(termo)) {

                    resultados.push({
                        produto: arquivo,
                        pergunta: item.pergunta,
                        criterio: item.criterio
                    });

                }

            });

        } catch {

        }

    }

    let html = `<h2>Resultados encontrados (${resultados.length})</h2>`;

    if (resultados.length === 0) {

        html += `
            <p>Nenhum resultado encontrado.</p>
        `;
    }

    resultados.forEach(item => {

        html += `
            <div class="card">

                <div class="titulo">
                    📚 ${item.produto}
                </div>

                <div class="conteudo-card mostrar">

                    <p><strong>Pergunta:</strong></p>

                    <p>${item.pergunta}</p>

                    <br>

                    <p><strong>Critério:</strong></p>

                    <p>${item.criterio}</p>

                </div>

            </div>
        `;
    });

    conteudo.innerHTML = html;
}
