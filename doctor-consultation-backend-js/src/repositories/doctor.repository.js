const prisma = require("../config/prisma");

class DoctorRepository {

    async createDoctorProfile(data) {

        return prisma.doctorProfile.create({
            data
        });

    }

    async getAllDoctors() {

        return prisma.user.findMany({

            where: {
                role: "DOCTOR"
            },

            include: {
                doctorProfile: true
            }

        });

    }

    async getDoctorById(id) {

        return prisma.user.findFirst({

            where: {
                id: Number(id),
                role: "DOCTOR"
            },

            include: {
                doctorProfile: true
            }

        });

    }

}

module.exports = new DoctorRepository();