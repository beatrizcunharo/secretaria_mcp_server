import { z } from "zod";
import type { Calendar, Tool } from "./interfaces.js";

const calendar: Calendar = {
    "2025-04-27": [
        {
            "title": "Planejamento semanal",
            "time": "18:00",
            "attendees": []
        }
    ],
    "2025-04-28": [
        {
            "title": "Reunião de alinhamento do projeto",
            "time": "09:00",
            "attendees": ["Ana", "Carlos", "Mariana"]
        },
        {
            "title": "Revisão de código",
            "time": "15:30",
            "attendees": ["Carlos", "Lucas"]
        }
    ],
    "2025-04-29": [
        {
            "title": "Consulta médica",
            "time": "14:30",
            "attendees": []
        }
    ],
    "2025-04-30": [
        {
            "title": "Apresentação de resultados",
            "time": "10:00",
            "attendees": ["Pedro", "Juliana", "Lucas"]
        }
    ],
    "2025-05-01": [
        {
            "title": "Almoço de feriado",
            "time": "12:30",
            "attendees": ["Fernanda", "Rafael", "Camila"]
        },
        {
            "title": "Passeio no parque",
            "time": "16:00",
            "attendees": []
        },
        {
            "title": "Jantar com amigos",
            "time": "20:00",
            "attendees": ["Ana", "Mariana", "Pedro"]
        }
    ],
    "2025-05-02": [
        {
            "title": "Revisão de tarefas pendentes",
            "time": "09:30",
            "attendees": []
        }
    ],
    "2025-05-03": [
        {
            "title": "Cinema com amigos",
            "time": "19:00",
            "attendees": ["Mariana", "Lucas"]
        }
    ],
    "2025-05-04": [
        {
            "title": "Organização pessoal",
            "time": "16:00",
            "attendees": []
        }
    ],
    "2025-05-05": [
        {
            "title": "Reunião de planejamento da sprint",
            "time": "10:00",
            "attendees": ["Ana", "Pedro", "Carlos", "Juliana"]
        }
    ],
    "2025-05-06": [
        {
            "title": "Treinamento de desenvolvimento",
            "time": "15:00",
            "attendees": ["Rafael", "Camila"]
        }
    ],
    "2025-05-07": [
        {
            "title": "Entrega de documentação",
            "time": "17:00",
            "attendees": []
        }
    ],
    "2025-05-08": [
        {
            "title": "Reunião com cliente",
            "time": "11:30",
            "attendees": ["Carlos", "Fernanda", "Pedro"]
        }
    ]
}

const getTodayDate: Tool = {
    function: async () => {
        return {
            content: [
                {
                    type: "text",
                    text: "2025-04-27"
                }
            ]
        }
    },
    declaration: {
        name: "getTodayDate",
        description: "Retorna a data atual no formato YYYY-MM-DD",
    }
}

const getEvents: Tool = {
    function: async ({ date }) => {
        const events = calendar[date] ?? []
        return {
            content: [{
                type: "text",
                text: JSON.stringify(events)
            }],
            structuredContent: {
                events: events
            }
        }
    },
    declaration: {
        name: "getEvents",
        description: "Retorna os eventos do calendário para uma data específica",
        parameters: {
            date: z.string().describe("Data retornada dos eventos no formato YYYY-MM-DD")
        }
    }

}

const scheduleEvent: Tool = {
    function: async ({ title, date, time, attendees }) => {
        const eventList = calendar[date] ?? []
        eventList.push({ title: title, time: time, attendees: attendees ?? [] })

        calendar[date] = eventList
        return {
            content: [
                {
                    type: "text",
                    text: `Evento "${title}" agendado para ${date} às ${time}.`
                }
            ]
        }
    },
    declaration: {
        name: "scheduleEvent",
        description: "Agenda um novo evento no calendário",
        parameters: {
            title: z.string().describe("Título do evento"),
            date: z.string().describe("Data retornada dos eventos no formato YYYY-MM-DD"),
            time: z.string().describe("Horário do evento no formato HH:MM"),
            attendees: z.array(z.string()).optional().describe("Lista de participantes do evento")
        }
    }
}

const rescheduleEvent: Tool = {
    function: async ({ title, date, newTime }) => {
        const eventList = calendar[date]
        const eventIndex = eventList?.findIndex((event) => event.title === title) ?? -1
        const event = eventList?.[eventIndex]
        var res: string

        if (!event) {
            res = `Evento "${title}" não encontrado para ${date}.`
        } else {
            event.time = newTime
            res = `Evento "${title}" reagendado para ${date} às ${newTime}.`
        }
        return {
            content: [
                {
                    type: "text",
                    text: res
                }
            ]
        }

    },
    declaration: {
        name: "rescheduleEvent",
        description: "Reagenda um evento existente no calendário",
        parameters: {
            title: z.string().describe("Título do evento para remarcar"),
            date: z.string().describe("Data retornada dos eventos no formato YYYY-MM-DD"),
            newTime: z.string().describe("Novo horário do evento no formato HH:MM")
        }
    }
}

const allDefinitions = [
    getTodayDate,
    getEvents,
    scheduleEvent,
    rescheduleEvent
]

export { allDefinitions }