let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

let indiceEditar = -1;

listarClientes();

function salvarCliente() {

    let cliente = {

        nome: document.getElementById("nome").value,

        cpf: document.getElementById("cpf").value,

        telefone: document.getElementById("telefone").value,

        email: document.getElementById("email").value,

        endereco: document.getElementById("endereco").value

    };

    if (indiceEditar == -1) {

        clientes.push(cliente);

    } else {

        clientes[indiceEditar] = cliente;

        indiceEditar = -1;

    }

    localStorage.setItem("clientes", JSON.stringify(clientes));

    limparCampos();

    listarClientes();

}

function listarClientes() {

    let tabela = document.getElementById("tabelaClientes");

    tabela.innerHTML = "";

    clientes.forEach((cliente, index) => {

        tabela.innerHTML += `

        <tr>

        <td>${cliente.nome}</td>

        <td>${cliente.cpf}</td>

        <td>${cliente.telefone}</td>

        <td>${cliente.email}</td>

        <td>${cliente.endereco}</td>

        <td>

        <button onclick="editarCliente(${index})">Editar</button>

        <button onclick="excluirCliente(${index})">Excluir</button>

        </td>

        </tr>

        `;

    });

}

function excluirCliente(index) {


    let confirmar =
        confirm("Deseja realmente excluir este cliente?");


    if (confirmar) {


        clientes.splice(index, 1);


        localStorage.setItem(
            "clientes",
            JSON.stringify(clientes)
        );


        listarClientes();


    }


}

function editarCliente(index) {

    let cliente = clientes[index];

    document.getElementById("nome").value = cliente.nome;

    document.getElementById("cpf").value = cliente.cpf;

    document.getElementById("telefone").value = cliente.telefone;

    document.getElementById("email").value = cliente.email;

    document.getElementById("endereco").value = cliente.endereco;

    indiceEditar = index;

}

function limparCampos() {

    document.getElementById("nome").value = "";

    document.getElementById("cpf").value = "";

    document.getElementById("telefone").value = "";

    document.getElementById("email").value = "";

    document.getElementById("endereco").value = "";

}

function pesquisarCliente() {

    let pesquisa = document.getElementById("pesquisa").value.toLowerCase();

    let tabela = document.getElementById("tabelaClientes");

    tabela.innerHTML = "";

    clientes.forEach((cliente, index) => {

        if (cliente.nome.toLowerCase().includes(pesquisa)) {

            tabela.innerHTML += `

            <tr>

            <td>${cliente.nome}</td>

            <td>${cliente.cpf}</td>

            <td>${cliente.telefone}</td>

            <td>${cliente.email}</td>

            <td>${cliente.endereco}</td>

            <td>

            <button onclick="editarCliente(${index})">Editar</button>

            <button onclick="excluirCliente(${index})">Excluir</button>

            </td>

            </tr>

            `;

        }

    });

}