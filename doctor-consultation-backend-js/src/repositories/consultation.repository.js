const prisma = require("../config/prisma");


class ConsultationRepository {

    async create(data) {
        return prisma.consultation.create({
            data,
            include: {
                patient: true,
                doctor: true
            }
        });
    }

    async findAllByUser(userId, role) {

        if (role === "PATIENT") {
            return prisma.consultation.findMany({
                where: {
                    patientId: userId
                },
                include: {
                    doctor: {
                        include: {
                            doctorProfile: true
                        }
                    }
                }
            });
        }

        return prisma.consultation.findMany({
            where: {
                doctorId: userId
            },
            include: {
                patient: true
            }
        });
    }

    async findById(id) {
        return prisma.consultation.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                patient: true,
                doctor: {
                    include: {
                        doctorProfile: true
                    }
                }
            }
        });
    }

    async updateStatus(id, status) {
        return prisma.consultation.update({
            where: {
                id: Number(id)
            },
            data: {
                status
            }
        });
    }

}

module.exports = new ConsultationRepository();