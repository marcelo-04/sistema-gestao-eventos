/* ==========================================
   1. CAPTURAR ELEMENTOS DO HTML
========================================== */

// Localiza o formulário pelo ID.
const formCliente = document.getElementById("formCliente");

// Localiza a área onde os clientes serão exibidos.
const listaClientes = document.getElementById("listaClientes");

/* ==========================================
   2. CARREGAR CLIENTES SALVOS
========================================== */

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

/* ==========================================
   3. CADASTRAR CLIENTE
========================================== */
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

/* ==========================================
   4. MOSTRAR CLIENTES CADASTRADOS
========================================== */

function mostrarClientes() {

    // Limpa a lista antes de atualizar.
    listaClientes.replaceChildren();

    // Verifica se existem clientes cadastrados.
    if (clientes.length === 0) {

        const mensagem = document.createElement("p");

        mensagem.textContent = "Nenhum cliente cadastrado.";

        listaClientes.appendChild(mensagem);

        return;
    }

    // Percorre todos os clientes cadastrados.
    clientes.forEach(function(cliente) {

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

/* ==========================================
   5. INICIALIZAR SISTEMA
========================================== */

// Mostra os clientes existentes ao abrir a página.
mostrarClientes();