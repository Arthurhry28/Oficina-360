let clientes =
    JSON.parse(localStorage.getItem("clientes")) || [];


let veiculos =
    JSON.parse(localStorage.getItem("veiculos")) || [];


let servicos =
    JSON.parse(localStorage.getItem("servicos")) || [];


let ordens =
    JSON.parse(localStorage.getItem("ordens")) || [];




let editar = -1;



carregarDados();

listarOrdens();




function carregarDados() {


    let cliente =
        document.getElementById("cliente");


    clientes.forEach(c => {


        cliente.innerHTML +=
            `
<option>${c.nome}</option>
`;


    });





    let servico =
        document.getElementById("servico");



    servicos.forEach(s => {


        servico.innerHTML +=
            `
<option>${s.nome}</option>
`;



    });



    atualizarVeiculos();



    cliente.addEventListener(
        "change",
        atualizarVeiculos
    );



}






function atualizarVeiculos() {


    let select =
        document.getElementById("veiculo");

    select.innerHTML = "";



    let clienteSelecionado =
        document.getElementById("cliente").value;



    veiculos.forEach(v => {


        if (v.cliente == clienteSelecionado) {


            select.innerHTML +=
                `

<option>

${v.marca} ${v.modelo} - ${v.placa}

</option>

`;

        }


    });



}







function salvarOrdem() {



    let ordem = {


        cliente:
            document.getElementById("cliente").value,


        veiculo:
            document.getElementById("veiculo").value,


        servico:
            document.getElementById("servico").value,


        mecanico:
            document.getElementById("mecanico").value,


        data:
            document.getElementById("data").value,


        status:
            document.getElementById("status").value,


        observacao:
            document.getElementById("observacao").value



    };





    if (editar == -1) {


        ordens.push(ordem);


    } else {


        ordens[editar] = ordem;


        editar = -1;


    }




    localStorage.setItem(

        "ordens",

        JSON.stringify(ordens)

    );



    limpar();

    listarOrdens();



}








function listarOrdens() {



    let tabela =
        document.getElementById("tabelaOrdens");



    tabela.innerHTML = "";



    ordens.forEach((o, index) => {


        tabela.innerHTML +=

            `

<tr>


<td>${o.cliente}</td>


<td>${o.veiculo}</td>


<td>${o.servico}</td>


<td>${o.mecanico}</td>


<td>${o.data}</td>


<td>${o.status}</td>



<td>


<button onclick="editarOrdem(${index})">

Editar

</button>



<button onclick="excluirOrdem(${index})">

Excluir

</button>


</td>


</tr>


`;



    });



}






function excluirOrdem(index) {


    let confirmar =
        confirm("Deseja realmente excluir esta orden?");


    if (confirmar) {


        ordens.splice(index, 1);


        localStorage.setItem(
            "ordens",
            JSON.stringify(ordens)
        );


        listarOrdens();


    }


}







function editarOrdem(index) {


    let o = ordens[index];


    document.getElementById("cliente").value = o.cliente;


    atualizarVeiculos();


    document.getElementById("veiculo").value = o.veiculo;


    document.getElementById("servico").value = o.servico;


    document.getElementById("mecanico").value = o.mecanico;


    document.getElementById("data").value = o.data;


    document.getElementById("status").value = o.status;


    document.getElementById("observacao").value = o.observacao;



    editar = index;



}







function limpar() {


    document.getElementById("mecanico").value = "";


    document.getElementById("data").value = "";


    document.getElementById("observacao").value = "";


}