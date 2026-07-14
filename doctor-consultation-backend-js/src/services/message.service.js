const consultationRepository = require("../repositories/consultation.repository");
const messageRepository = require("../repositories/message.repository");

class MessageService {

    async sendMessage(consultationId, user, message) {

        const consultation =
            await consultationRepository.findById(consultationId);

        if (!consultation)
            throw new Error("Consultation not found");

        if (consultation.status !== "ACTIVE")
            throw new Error("Messages can only be sent in active consultations");

        const allowed =
            consultation.patientId === user.id ||
            consultation.doctorId === user.id;

        if (!allowed)
            throw new Error("Unauthorized");

        return messageRepository.create({

            consultationId: Number(consultationId),

            senderId: user.id,

            message

        });

    }

    async getMessages(consultationId, user) {

        const consultation =
            await consultationRepository.findById(consultationId);

        if (!consultation)
            throw new Error("Consultation not found");

        const allowed =
            consultation.patientId === user.id ||
            consultation.doctorId === user.id;

        if (!allowed)
            throw new Error("Unauthorized");

        return messageRepository.getMessages(consultationId);

    }

}

module.exports = new MessageService();