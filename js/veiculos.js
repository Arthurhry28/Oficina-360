let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

let veiculos = JSON.parse(localStorage.getItem("veiculos")) || [];

let editar = -1;

carregarClientes();

listarVeiculos();

function carregarClientes() {

    let select = document.getElementById("cliente");

    select.innerHTML = "";

    clientes.forEach(cliente => {

        select.innerHTML += `
        <option>${cliente.nome}</option>
        `;

    });

}

function salvarVeiculo() {

    let veiculo = {

        cliente: document.getElementById("cliente").value,

        marca: document.getElementById("marca").value,

        modelo: document.getElementById("modelo").value,

        ano: document.getElementById("ano").value,

        placa: document.getElementById("placa").value,

        cor: document.getElementById("cor").value

    };

    if (editar == -1) {

        veiculos.push(veiculo);

    } else {

        veiculos[editar] = veiculo;

        editar = -1;

    }

    localStorage.setItem("veiculos", JSON.stringify(veiculos));

    limpar();

    listarVeiculos();

}

function listarVeiculos() {

    let tabela = document.getElementById("tabelaVeiculos");

    tabela.innerHTML = "";

    veiculos.forEach((v, index) => {

        tabela.innerHTML += `

        <tr>

        <td>${v.cliente}</td>

        <td>${v.marca}</td>

        <td>${v.modelo}</td>

        <td>${v.ano}</td>

        <td>${v.placa}</td>

        <td>${v.cor}</td>

        <td>

        <button onclick="editarVeiculo(${index})">

        Editar

        </button>

        <button onclick="excluirVeiculo(${index})">

        Excluir

        </button>

        </td>

        </tr>

        `;

    });

}

function excluirVeiculo(index) {


    let confirmar =
        confirm("Deseja realmente excluir este veiculo?");


    if (confirmar) {


        veiculos.splice(index, 1);


        localStorage.setItem(
            "veiculos",
            JSON.stringify(veiculos)
        );


        listarVeiculos();


    }


}

function editarVeiculo(index) {

    let v = veiculos[index];

    document.getElementById("cliente").value = v.cliente;

    document.getElementById("marca").value = v.marca;

    document.getElementById("modelo").value = v.modelo;

    document.getElementById("ano").value = v.ano;

    document.getElementById("placa").value = v.placa;

    document.getElementById("cor").value = v.cor;

    editar = index;

}

function limpar() {

    document.getElementById("marca").value = "";

    document.getElementById("modelo").value = "";

    document.getElementById("ano").value = "";

    document.getElementById("placa").value = "";

    document.getElementById("cor").value = "";

}