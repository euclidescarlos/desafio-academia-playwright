# language: pt
Funcionalidade: Depósito em conta
    Como usuario da plataforma
    Quero ir até a página de Banco QA
    Para fazer um depósito em minha conta
    
    @desafio
    Cenário: Deposito realizado com sucesso
        Dado que acesso a plataforma
        E faço login com o meu usuário do arquivo .env
        Quando clico no botão para ir à página do Banco QA
        E deposito 100
        Então vejo a mensagem "Saldo adicionado com sucesso."
        
