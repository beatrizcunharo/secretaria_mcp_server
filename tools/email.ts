import type { Email, Tool } from "./interfaces.js";
import { z } from "zod";

const inbox: Email[] = [
    {
        sender: "ana@empresa.com",
        message: "Olá! Podemos agendar uma reunião para discutir os próximos passos do projeto?"
    },
    {
        sender: "carlos@empresa.com",
        message: "Finalizei a revisão do código. As alterações já estão disponíveis no repositório."
    },
    {
        sender: "mariana@gmail.com",
        message: "Vamos confirmar o almoço de quinta-feira?"
    },
    {
        sender: "rh@empresa.com",
        message: "Lembramos que o prazo para preenchimento da avaliação de desempenho termina na sexta-feira."
    },
    {
        sender: "pedro@empresa.com",
        message: "Segue a documentação atualizada da API para integração com o frontend."
    },
    {
        sender: "suporte@github.com",
        message: "Um novo dispositivo realizou login na sua conta."
    },
    {
        sender: "juliana@empresa.com",
        message: "Precisamos revisar os requisitos antes de iniciar a próxima sprint."
    },
    {
        sender: "financeiro@empresa.com",
        message: "Seu comprovante de pagamento já está disponível para consulta."
    },
    {
        sender: "lucas@gmail.com",
        message: "Você tem disponibilidade para sair neste final de semana?"
    },
    {
        sender: "contato@cliente.com",
        message: "Gostaríamos de solicitar algumas alterações na interface do sistema."
    },
    {
        sender: "rafael@empresa.com",
        message: "Identifiquei um problema no ambiente de homologação. Você consegue verificar?"
    },
    {
        sender: "camila@gmail.com",
        message: "Enviei as fotos do nosso último encontro. Espero que goste!"
    },
    {
        sender: "treinamentos@empresa.com",
        message: "As inscrições para o treinamento de inteligência artificial estão abertas."
    },
    {
        sender: "fernanda@empresa.com",
        message: "A reunião de amanhã foi remarcada para as 14h."
    },
    {
        sender: "notificacoes@jira.com",
        message: "Uma nova tarefa foi atribuída a você no projeto de desenvolvimento."
    }
];

const getEmails: Tool = {
    function: async () => {
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(inbox)
                }
            ],
            structuredContent: inbox
        }
    },
    declaration: {
        name: "getEmails",
        description: "Retorna os e-mails na caixa de entrada",
    }
}

const sendEmail: Tool = {
    function: async ({ contact, message }) => {
        inbox.push({ sender: contact, message: message })
        return {
            content: [{
                type: "text",
                text: "Email enviado"
            }],
            structuredContent: {
                inbox: inbox
            }
        }
    },
    declaration: {
        name: "sendEmail",
        description: "Envia um novo e-mail",
        parameters: {
            contact: z.string().describe("Contato do destinatário do e-mail"),
            message: z.string().describe("Mensagem do e-mail")
        }
    }
}

const allDefinitions = [
    getEmails,
    sendEmail
]

export { allDefinitions }