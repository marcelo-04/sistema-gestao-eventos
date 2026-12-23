/* 1. CAPTURAR ELEMENTOS DO HTML */
// Localiza o formulário pelo ID.
const formCliente = document.getElementById("formCliente");

// Localiza a área onde os clientes serão exibidos.
const listaClientes = document.getElementById("listaClientes");

// Localiza o campo de pesquisa no HTML.
const pesquisarCliente = document.getElementById("pesquisarCliente");

/* 2. CARREGAR CLIENTES SALVOS */

// Recupera os clientes armazenados no navegador.
// Se não existir nenhum cadastro, utiliza uma lista vazia.

let clientes = [];

try {

    // Busca os dados salvos anteriormente.
    const dadosSalvos = localStorage.getItem("clientes");

    // Converte o texto JSON em uma lista JavaScript.
    const dadosConvertidos = dadosSalvos
        ? JSON.parse(dadosSalvos)
        : [];

    // Confirma que os dados recuperados são uma lista.
    clientes = Array.isArray(dadosConvertidos)
        ? dadosConvertidos
        : [];

} catch (erro) {

    // Evita que dados inválidos interrompam a aplicação.
    console.error("Erro ao carregar clientes:", erro);
}

/* 3. CADASTRAR CLIENTE */
// Executa quando o formulário é enviado.
// Captura o envio do formulário
formCliente.addEventListener("submit", function(event) {

    // Impede que a página seja recarregada.
    event.preventDefault();

    // Captura os valores digitados.
    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const email = document.getElementById("email").value.trim();
    const endereco = document.getElementById("endereco").value.trim();

    // Verifica os campos obrigatórios.
    if (nome === "" || telefone === "") {

        alert("Preencha o nome e o telefone!");

        return;

    }

    /* CRIAR OBJETO CLIENTE */

    // Cada cliente será representado por um objeto.
    const cliente = {

        // Identificador único gerado pelo navegador.
        id: crypto.randomUUID(),
        nome: nome,
        telefone: telefone,
        email: email,
        endereco: endereco

    };

    /* ADICIONAR CLIENTE À LISTA */
    clientes.push(cliente);

    /* SALVAR NO NAVEGADOR */
    try {

        // Converte a lista para texto JSON.
        localStorage.setItem(
            "clientes",
            JSON.stringify(clientes)
        );

    } catch (erro) {

        // Desfaz a inclusão caso não consiga salvar.
        clientes.pop();

        console.error("Erro ao salvar cliente:", erro);

        alert("Não foi possível salvar o cliente.");

        return;

    }

    /* CONFIRMAR CADASTRO */
    alert("Cliente cadastrado com sucesso!");

    /* LIMPAR FORMULÁRIO */
    formCliente.reset();

    /* ATUALIZAR LISTA */
    mostrarClientes();

});

/* 4. MOSTRAR CLIENTES CADASTRADOS */

// Recebe uma lista de clientes.
// Se nenhuma lista for informada, utiliza todos os clientes.
function mostrarClientes(lista = clientes) {

    // Limpa a lista antes de atualizar.
    listaClientes.replaceChildren();

    /* VERIFICAR RESULTADOS DA PESQUISA */
    // Verifica se a lista está vazia.
    if (lista.length === 0) {

        // Cria um parágrafo para exibir a mensagem
        const mensagem = document.createElement("p");

        //Verifica se existem clientes cadastrados
        if (clientes.length === 0) {

            // Nenhum cliente foi cadastrado ainda.
            mensagem.textContent = "Nenhum cliente cadastrado.";
        } else {
            // Existem clientes, mas a pesquisa não encontrou resultados
            mensagem.textContent = "Nenhum cliente encontrado para esta pesquisa."
        }

        // Mostra a mensagem na tela
        listaClientes.appendChild(mensagem);
        
        // Encerra a função
        return;
    }

    // Percorre todos os clientes cadastrados.
    lista.forEach(function(cliente) {

        // Cria um elemento para representar o cliente.
        const div = document.createElement("div");

        // Aplica a classe CSS.
        div.classList.add("cliente-item");

        // Função auxiliar para criar linhas de informação.
        function adicionarInformacao(rotulo, valor) {

            const paragrafo = document.createElement("p");

            const destaque = document.createElement("strong");

            destaque.textContent = rotulo + ": ";

            paragrafo.appendChild(destaque);

            // textContent evita interpretar dados como HTML.
            paragrafo.appendChild(
                document.createTextNode(valor || "Não informado")
            );

            div.appendChild(paragrafo);

        }

        // Adiciona os dados do cliente.
        adicionarInformacao("Nome", cliente.nome);
        adicionarInformacao("Telefone", cliente.telefone);
        adicionarInformacao("E-mail", cliente.email);
        adicionarInformacao("Endereço", cliente.endereco);

        // Insere o cliente na lista exibida.
        listaClientes.appendChild(div);

    });
}

/* 5. PESQUISAR CLIENTES PELO NOME */

/* NORMALIZAR TEXTOS PARA PESQUISA */
// Remove acentos e converte o texto para minúsculas
function normalizarTexto(texto) {

    return texto
        .normalize("NFD") // Separa letras dos acentos
        .replace(/[\u0300-\u036f]/g, "") // Remove os acentos
        .toLowerCase(); // Converte para minúsculas
}

// Detecta quando o usuário digita no campo
pesquisarCliente.addEventListener("input", function() {

    //Noemaliza o texto digitado
    const textoPesquisa = normalizarTexto (
        pesquisarCliente.value.trim()
    );

    // Filtra os clientes pelo nome
    const clientesFiltrados = clientes.filter(function(cliente) {

        // Converte o nome para letras minúsculas
        const nomeCliente = normalizarTexto(cliente.nome);

        // Verifica se o nome contém o texto pesquisado
        return nomeCliente.includes(textoPesquisa);
    });

    // Atualiza a lista com os resultados
    mostrarClientes(clientesFiltrados);
});

/* 6. INICIALIZAR SISTEMA */

// Mostra os clientes existentes ao abrir a página.
mostrarClientes();