// src/dao/models/Ticket.model.js
const mongoose = require('mongoose'); 

const ticketSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true }, 
    purchase_datetime: { type: Date, default: Date.now, required: true }, 
    amount: { type: Number, required: true, min: 0 }, 
    purchaser: { type: String, required: true }, 
    items: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        quantity: { type: Number },
        priceAtPurchase: { type: Number } 
    }]
}, {
    timestamps: true 
});

const TicketModel = mongoose.model('Ticket', ticketSchema);

module.exports = TicketModel;
