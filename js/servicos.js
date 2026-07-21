let servicos = JSON.parse(localStorage.getItem("servicos")) || [];


let indiceEditar = -1;


listarServicos();



function salvarServico() {


    let servico = {


        nome:
            document.getElementById("nomeServico").value,


        valor:
            document.getElementById("valor").value,


        tempo:
            document.getElementById("tempo").value,


        descricao:
            document.getElementById("descricao").value



    };



    if (indiceEditar == -1) {


        servicos.push(servico);


    } else {


        servicos[indiceEditar] = servico;

        indiceEditar = -1;


    }



    localStorage.setItem(
        "servicos",
        JSON.stringify(servicos)
    );



    limparCampos();


    listarServicos();



}






function listarServicos() {


    let tabela =
        document.getElementById("tabelaServicos");



    tabela.innerHTML = "";



    servicos.forEach((servico, index) => {



        tabela.innerHTML += `


<tr>


<td>${servico.nome}</td>


<td>
R$ ${servico.valor}
</td>


<td>${servico.tempo}</td>


<td>${servico.descricao}</td>



<td>


<button onclick="editarServico(${index})">

Editar

</button>



<button onclick="excluirServico(${index})">

Excluir

</button>


</td>


</tr>


`;



    });


}





function excluirServico(index) {


    let confirmar =
        confirm("Deseja realmente excluir este Servico?");


    if (confirmar) {


        servicos.splice(index, 1);


        localStorage.setItem(
            "servicos",
            JSON.stringify(servicos)
        );


        listarServicos();


    }


}





function editarServico(index) {


    let servico = servicos[index];



    document.getElementById("nomeServico").value =
        servico.nome;



    document.getElementById("valor").value =
        servico.valor;



    document.getElementById("tempo").value =
        servico.tempo;



    document.getElementById("descricao").value =
        servico.descricao;



    indiceEditar = index;


}





function pesquisarServico() {


    let pesquisa =
        document.getElementById("pesquisa")
            .value
            .toLowerCase();



    let tabela =
        document.getElementById("tabelaServicos");



    tabela.innerHTML = "";



    servicos.forEach((servico, index) => {


        if (servico.nome.toLowerCase()
            .includes(pesquisa)) {



            tabela.innerHTML += `


<tr>


<td>${servico.nome}</td>


<td>R$ ${servico.valor}</td>


<td>${servico.tempo}</td>


<td>${servico.descricao}</td>



<td>


<button onclick="editarServico(${index})">

Editar

</button>



<button onclick="excluirServico(${index})">

Excluir

</button>


</td>


</tr>


`;



        }



    });



}






function limparCampos() {


    document.getElementById("nomeServico").value = "";


    document.getElementById("valor").value = "";


    document.getElementById("tempo").value = "";


    document.getElementById("descricao").value = "";


}