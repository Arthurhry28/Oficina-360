let clientes =
    JSON.parse(localStorage.getItem("clientes")) || [];


let veiculos =
    JSON.parse(localStorage.getItem("veiculos")) || [];


let servicos =
    JSON.parse(localStorage.getItem("servicos")) || [];


let ordens =
    JSON.parse(localStorage.getItem("ordens")) || [];




// Quantidades

document.getElementById("totalClientes").innerHTML =
    clientes.length;


document.getElementById("totalVeiculos").innerHTML =
    veiculos.length;


document.getElementById("totalServicos").innerHTML =
    servicos.length;


document.getElementById("totalOrdens").innerHTML =
    ordens.length;




// Status das ordens


let abertas = 0;

let andamento = 0;

let finalizadas = 0;



ordens.forEach(ordem => {


    if (ordem.status == "Aberta") {

        abertas++;

    }


    if (ordem.status == "Em andamento") {

        andamento++;

    }



    if (ordem.status == "Finalizada") {

        finalizadas++;

    }


});



document.getElementById("abertas")
    .innerHTML = abertas;


document.getElementById("andamento")
    .innerHTML = andamento;


document.getElementById("finalizadas")
    .innerHTML = finalizadas;





// Valor dos serviços


let total = 0;



servicos.forEach(servico => {


    total += Number(servico.valor);


});



document.getElementById("valorTotal")
    .innerHTML = total.toFixed(2);