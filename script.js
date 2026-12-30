/* ==========================================
   BOTÃO SALVAR CLIENTE
========================================== */
/* 1. CAPTURAR ELEMENTOS DO HTML */
// Localiza o formulário pelo ID.
const formCliente = document.getElementById("formCliente");

// Localiza a área onde os clientes serão exibidos.
const listaClientes = document.getElementById("listaClientes");

// Localiza o campo de pesquisa no HTML.
const pesquisarCliente = document.getElementById("pesquisarCliente");

// Localiza o botão responsável por salvar clientes.
const btnSalvarCliente = document.getElementById("btnSalvarCliente");

// Localiza o botão Cancelar Edição.
const btnCancelarEdicao = document.getElementById("btnCancelarEdicao");

/* 2. CARREGAR CLIENTES SALVOS */
// Recupera os clientes armazenados no navegador.
// Se não existir nenhum cadastro, utiliza uma lista vazia.
let clientes = [];

/* CONTROLE DE EDIÇÃO DE CLIENTES */
// Armazena o ID do cliente que está sendo editado.
// null significa que estamos cadastrando um novo cliente.
let clienteEmEdicao = null;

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

    /* CADASTRAR OU EDITAR CLIENTE */
    // Guarda uma cópia dos clientes antes de modificar os dados.
    // Será utilizada caso ocorra algum erro ao salvar.
    const clientesAntesDaAlteracao = structuredClone(clientes);

    // Verifica se estamos cadastrando um novo cliente.
    if (clienteEmEdicao === null) {
        // Cria um novo objeto cliente
        const cliente = {

            // Gera um identificador único
            id: crypto.randomUUID(),
            nome: nome,
            telefone: telefone,
            email: email,
            endereco: endereco
        };

        // Adiciona o novo cliente à lista
        clientes.push(cliente);

    } else {
        // Localiza o cliente que está sendo editado
        const cliente = clientes.find(function(c) {
            return c.id === clienteEmEdicao;
        });
        
        // Atualiza os dados do cliente encontrado
        if (cliente) {
            cliente.nome = nome;
            cliente.telefone = telefone;
            cliente.email = email;
            cliente.endereco = endereco;
            
        } else {
            // Informa caso o cliente não seja encontrado.
            alert("Cliente não encontrado para edição.");

            // Interrompe a operação.
            return;
        }
    }

    /* SALVAR NO NAVEGADOR */
    try {

        // Converte a lista para texto JSON.
        localStorage.setItem(
            "clientes",
            JSON.stringify(clientes)
        );

    } catch (erro) {

        // Restaura os dados anteriores caso o salvamento falhe.
        clientes = clientesAntesDaAlteracao;

        // Registra o erro no Console.
        console.error("Erro ao salvar cliente:", erro);

        // Informa o problema ao usuário.
        alert("Não foi possível salvar o cliente.");

        // Interrompe a operação.
        return;
    }

    // Exibe a mensagem conforme a operação
    if (clienteEmEdicao === null) {
        alert("Cliente cadastrado com sucesso!");
    }else {
        alert("Cliente atualizado com sucesso!");
    }
    
    /* LIMPAR FORMULÁRIO */
    formCliente.reset();

    // Encerra o modo de edição.
    clienteEmEdicao = null;

    // Restaura o texto original do botão.
    btnSalvarCliente.textContent = "Salvar Cliente";

    // Oculta o botão Cancelar Edição após salvar.
    btnCancelarEdicao.hidden = true;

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
            mensagem.textContent = "Nenhum cliente encontrado para esta pesquisa.";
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

        /* BOTÃO EDITAR CLIENTE */
        // Cria um botão HTML
        const botaoEditar = document.createElement("button");

        // Define o texto exibido no botão
        botaoEditar.textContent = "✏️ Editar";

        // Define o tipo do botão
        botaoEditar.type = "button";

        // Adiciona uma classe para personalização no CSS.
        botaoEditar.classList.add("btn-editar");

        /* CARREGAR CLIENTE PARA EDIÇÃO */
        // Detecta o clique no botão Editar
        botaoEditar.addEventListener("click", function() {

            // Guarda o ID do cliente selecionado
            clienteEmEdicao = cliente.id;

            // Altera o texto do botão para indicar qu estamos editando
            btnSalvarCliente.textContent = "Salvar Alterações";

            // Mostra o botão Cancelar Edição.
            btnCancelarEdicao.hidden = false;

            // Preencher o formulário com os dados do cliente
            document.getElementById("nome").value = cliente.nome;
            document.getElementById("telefone").value = cliente.telefone;
            document.getElementById("email").value = cliente.email;
            document.getElementById("endereco").value = cliente.endereco;

            // Leva a página até o formulário
            formCliente.scrollIntoView ({
                behavior: "smooth",
                block: "start"
            });
            // Coloca o cursor no campo Nome
            document.getElementById("nome").focus({
                preventScroll: true
            });

        });
        // Adiciona o botão ao cartão.
        div.appendChild(botaoEditar);

        /* BOTÃO EXCLUIR CLIENTE */

        // Cria o botão Excluir.
        const botaoExcluir = document.createElement("button");

        // Define o texto apresentado no botão.
        botaoExcluir.textContent = "🗑️ Excluir";

        // Define o tipo do botão.
        botaoExcluir.type = "button";

        // Adiciona a classe CSS para personalização.
        botaoExcluir.classList.add("btn-excluir");

        // Detecta quando o usuário clica no botão.
        botaoExcluir.addEventListener("click", function() {

            // Solicita confirmação antes da exclusão.
            const confirmar = confirm(
                "Deseja realmente excluir o cliente " +
                cliente.nome + "?"
            );

            // Se o usuário cancelar, interrompe a operação.
            if (!confirmar) {
                return;
            }

            // Cria uma nova lista sem o cliente selecionado.
            const clientesAtualizados = clientes.filter(function(c) {

                // Mantém os clientes com IDs diferentes.
                return c.id !== cliente.id;

            });

            // Tenta salvar a lista atualizada no navegador.
            try {

                localStorage.setItem(
                    "clientes",
                    JSON.stringify(clientesAtualizados)
                );

            } catch (erro) {

                // Registra o erro no Console.
                console.error("Erro ao excluir cliente:", erro);

                // Informa que a exclusão não foi concluída.
                alert("Não foi possível excluir o cliente.");

                return;
            }

            // Atualiza a lista em memória somente após salvar.
            clientes = clientesAtualizados;

            // Verifica se o cliente excluído estava sendo editado.
            if (clienteEmEdicao === cliente.id) {

                // Limpa o formulário.
                formCliente.reset();

                // Encerra o modo de edição.
                clienteEmEdicao = null;

                // Restaura o texto do botão principal.
                btnSalvarCliente.textContent = "Salvar Cliente";

                // Oculta o botão Cancelar Edição.
                btnCancelarEdicao.hidden = true;
            }

            // Atualiza a lista, respeitando a pesquisa atual.
            pesquisarCliente.dispatchEvent(
                new Event("input")
            );

            // Confirma a exclusão.
            alert("Cliente excluído com sucesso!");

        });
        // Adiciona o botão Excluir ao cartão.
        div.appendChild(botaoExcluir);
        // Adiciona o cartão completo à lista de clientes.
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

/* CANCELAR EDIÇÃO DE CLIENTE */

// Detecta o clique no botão Cancelar Edição.
btnCancelarEdicao.addEventListener("click", function() {

    // Limpa os campos do formulário.
    formCliente.reset();

    // Encerra o modo de edição.
    clienteEmEdicao = null;

    // Restaura o texto do botão principal.
    btnSalvarCliente.textContent = "Salvar Cliente";

    // Oculta novamente o botão Cancelar Edição.
    btnCancelarEdicao.hidden = true;

});

/* 6. INICIALIZAR SISTEMA */

// Mostra os clientes existentes ao abrir a página.
mostrarClientes();