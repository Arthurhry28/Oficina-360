let clientes =
    JSON.parse(localStorage.getItem("clientes")) || [];


let veiculos =
    JSON.parse(localStorage.getItem("veiculos")) || [];


let servicos =
    JSON.parse(localStorage.getItem("servicos")) || [];


let ordens =
    JSON.parse(localStorage.getItem("ordens")) || [];



document.getElementById("clientes").innerHTML =
    clientes.length;


document.getElementById("veiculos").innerHTML =
    veiculos.length;


document.getElementById("servicos").innerHTML =
    servicos.length;


document.getElementById("ordens").innerHTML =
    ordens.length;