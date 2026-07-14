const messageService = require("../services/message.service");

class MessageController {

    async send(req, res) {

        try {

            const result =
                await messageService.sendMessage(

                    req.params.id,

                    req.user,

                    req.body.message

                );

            res.status(201).json({
                success: true,
                data: result
            });

        } catch (error) {

            res.status(400).json({
                success: false,
                message: error.message
            });

        }

    }

    async getAll(req, res) {

        try {

            const messages =
                await messageService.getMessages(

                    req.params.id,

                    req.user

                );

            res.status(200).json({
                success: true,
                data: messages
            });

        } catch (error) {

            res.status(400).json({
                success: false,
                message: error.message
            });

        }

    }

}

module.exports = new MessageController();