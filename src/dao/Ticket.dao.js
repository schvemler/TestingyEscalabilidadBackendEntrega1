// src/dao/Ticket.dao.js
const TicketModel = require('./models/Ticket.model'); 
const create = async (ticketData) => {
    try {
        const newTicket = await TicketModel.create(ticketData);
        return newTicket.toObject(); 
    } catch (error) {
        console.error("Error DAO al crear el ticket:", error);
        throw new Error("Fallo en la persistencia del Ticket."); 
    }
};
const getByIdOrCode = async (identifier) => {
    return await TicketModel.findOne({ 
        $or: [
            { _id: identifier },
            { code: identifier }
        ]
    }).lean();
};

module.exports = {
    create,
    getByIdOrCode,
};
