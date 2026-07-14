const consultationRepository = require("../repositories/consultation.repository");

class ConsultationService {

    async createConsultation(user, doctorId) {

        if (user.role !== "PATIENT") {
            throw new Error("Only patients can create consultations");
        }

        return consultationRepository.create({
            patientId: user.id,
            doctorId: Number(doctorId),
            status: "PENDING"
        });

    }

    async getConsultations(user) {

    return consultationRepository.findAllByUser(
        user.id,
        user.role
    );

}

async getConsultationById(id) {

    const consultation =
        await consultationRepository.findById(id);

    if (!consultation) {
        throw new Error("Consultation not found");
    }

    return consultation;

}

async updateConsultationStatus(id, status, user) {

    const consultation =
        await consultationRepository.findById(id);

    if (!consultation) {
        throw new Error("Consultation not found");
    }

    if (user.role !== "DOCTOR") {
        throw new Error("Only doctors can update consultation status");
    }

    if (consultation.doctorId !== user.id) {
        throw new Error("You are not assigned to this consultation");
    }

    if (consultation.status === "COMPLETED") {
        throw new Error("Completed consultation cannot be modified");
    }

    const validTransitions = {
        PENDING: "ACTIVE",
        ACTIVE: "COMPLETED"
    };

    if (validTransitions[consultation.status] !== status) {
        throw new Error("Invalid consultation status transition");
    }

    return consultationRepository.updateStatus(id, status);
}

}

module.exports = new ConsultationService();