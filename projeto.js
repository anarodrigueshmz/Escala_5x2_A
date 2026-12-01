
const dias = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

const A = ["Kailane", "Camila", "Reismar", "Girlene"];
const B = ["Elita", "Sara", "Lucilene"];
const C = ["Gabriel", "Wyrla", "Marcilene"];
const D = ["Sofia", "Luana", "Alextander", "Niliane"];
const E = ["Ana", "Lucyane", "Mirelio"];
const F = ["Aurea", "Noeli", "Claudia", "Lucimara", "Kimberly"];

const grupos = [A, B, C, D, E, F];

document.getElementById("botao1").addEventListener("click", mostrar);

function mostrar() {
    document.getElementById("saida1").innerHTML = "";
    document.getElementById("saida2").innerHTML = "";
    document.getElementById("saida3").innerHTML = "";
    document.getElementById("saida4").innerHTML = "";
    document.getElementById("saida5").innerHTML = "";
    document.getElementById("saida6").innerHTML = "";
    const nome = document.getElementById("nome").value;

    let html = "";
    let grupo = -1;

    if (nome === "Kailane" || nome === "Camila" || nome === "Reismar" || nome === "Girlene") {
        grupo = 0;
    }
    else if (nome === "Elita" || nome === "Sara" || nome === "Lucilene") {
        grupo = 1;
    }
    else if (nome === "Gabriel" || nome === "Wyrla" || nome === "Marcilene") {
        grupo = 2;
    }
    else if (nome === "Sofia" || nome === "Luana" || nome === "Alextander" || nome === "Niliane") {
        grupo = 3;
    }
    else if (nome === "Ana" || nome === "Lucyane" || nome === "Mirelio") {
        grupo = 4;
    }
    else if (nome === "Aurea" || nome === "Noeli" || nome === "Claudia" || nome === "Lucimara" || nome === "Kimberly") {
        grupo = 5;
    }
    else {
        alert("Digite um nome valido");
        return;
    }

    for (let  semana = 0; semana < 53; semana++)  {

        for (let i = 0; i < grupos.length; i++) {

            const posicao = (semana + i) % 6;

            const data = new Date(2026, 11, 14 + semana * 7 + posicao);

if (data <= new Date(2027, 11, 15) && i === grupo) {

            if (i === grupo) {

                html += `<tr>
                    <td>${data.toLocaleDateString("pt-BR")}</td>
                    <td>${dias[posicao]}</td>
                    <td>Domingo</td>
                </tr>`;

            }

        }

    }



    document.getElementById("saida" + (grupo + 1)).innerHTML =
    `<h2>Escala de folgas</h2>
    <table border="1">
        <tr>
            <th>Data</th>
            <th>Folga </th>
            <th>Folga fixa</th>
        </tr>
        ${html}
    </table>`;

    }
}
