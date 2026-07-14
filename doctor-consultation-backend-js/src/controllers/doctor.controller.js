const doctorService = require("../services/doctor.service");

class DoctorController {

    async getAllDoctors(req, res) {

        try {

            const doctors =
                await doctorService.getAllDoctors();

            return res.status(200).json({

                success: true,

                data: doctors

            });

        } catch (error) {

            return res.status(500).json({

                success: false,

                message: error.message

            });

        }

    }

    async getDoctorById(req, res) {

        try {

            const doctor =
                await doctorService.getDoctorById(req.params.id);

            return res.status(200).json({

                success: true,

                data: doctor

            });

        } catch (error) {

            return res.status(404).json({

                success: false,

                message: error.message

            });

        }

    }

}

module.exports = new DoctorController();