document.getElementById("formCadastro").addEventListener("submit", function(event){
        //submete dados sem que outra pagina seja carregada
        event.preventDefault()
        //declara as variaveis e pega os valores das caixas de texto
        var nome = document.getElementById("nome").value
        var idade = document.getElementById("idade").value
        //declara o objeto com os atributos nome e idade e atribui os dados que estão nas variaveis acima(nome e idade)
        var aluno = {nome:nome, idade: idade}
        //criar lista de alunos, carregar os alunos pré existentes ou carregar uma lista vazia
        var listaAlunos = JSON.parse(localStorage.getItem('listagem'))||[]
        //inserir aluno na lista
        listaAlunos.push(aluno)
        //adicionar o aluno no Local Storage
        localStorage.setItem('listagem', JSON.stringify(listaAlunos))
        //limpa os campos do formulario
        document.getElementById("formCadastro").reset()
        exibir_alunos()
    } )

function exibir_alunos(){
    var listaAlunos=JSON.parse(localStorage.getItem('listagem'))||[]
    var output = document.getElementById("output")
    output.innerHTML = ""
    for(let i=0; i<listaAlunos.length; i++){
        let li = document.createElement('li')
        li.textContent = 'Nome:' + listaAlunos[i].nome + ' Idade:' + listaAlunos[i].idade
        output.appendChild(li)
    }
    
}