const doctorRepository = require("../repositories/doctor.repository");

class DoctorService {

    async getAllDoctors() {

        const doctors = await doctorRepository.getAllDoctors();

        return doctors.map((doctor) => ({

            id: doctor.id,

            name: doctor.name,

            email: doctor.email,

            specialization: doctor.doctorProfile?.specialization,

            yearsOfExperience:
                doctor.doctorProfile?.yearsOfExperience

        }));

    }

    async getDoctorById(id) {

        const doctor =
            await doctorRepository.getDoctorById(id);

        if (!doctor) {
            throw new Error("Doctor not found");
        }

        return {

            id: doctor.id,

            name: doctor.name,

            email: doctor.email,

            specialization:
                doctor.doctorProfile?.specialization,

            yearsOfExperience:
                doctor.doctorProfile?.yearsOfExperience

        };

    }

}

module.exports = new DoctorService();