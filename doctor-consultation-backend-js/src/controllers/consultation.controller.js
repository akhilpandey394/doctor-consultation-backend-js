const consultationService = require("../services/consultation.service");

class ConsultationController {

    async create(req, res) {

        try {

            const consultation =
                await consultationService.createConsultation(
                    req.user,
                    req.body.doctorId
                );

            return res.status(201).json({
                success: true,
                message: "Consultation created successfully",
                data: consultation
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }

    }

    async getAll(req, res) {

    try {

        const consultations =
            await consultationService.getConsultations(req.user);

        return res.status(200).json({
            success: true,
            data: consultations
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });

    }

}

async getById(req, res) {

    try {

        const consultation =
            await consultationService.getConsultationById(
                req.params.id
            );

        return res.status(200).json({
            success: true,
            data: consultation
        });

    } catch (error) {

        return res.status(404).json({
            success: false,
            message: error.message
        });

    }

}

async updateStatus(req, res) {

    try {

        const consultation =
            await consultationService.updateConsultationStatus(
                req.params.id,
                req.body.status,
                req.user
            );

        return res.status(200).json({
            success: true,
            message: "Consultation status updated",
            data: consultation
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });

    }

}

}

module.exports = new ConsultationController();