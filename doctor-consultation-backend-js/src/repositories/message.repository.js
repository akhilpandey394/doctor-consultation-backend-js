const prisma = require("../config/prisma");

class MessageRepository {

    async create(data) {

        return prisma.message.create({
            data,
            include: {
                sender: {
                    select: {
                        id: true,
                        name: true,
                        role: true
                    }
                }
            }
        });

    }

    async getMessages(consultationId) {

        return prisma.message.findMany({

            where: {
                consultationId: Number(consultationId)
            },

            include: {
                sender: {
                    select: {
                        id: true,
                        name: true,
                        role: true
                    }
                }
            },

            orderBy: {
                createdAt: "asc"
            }

        });

    }

}

module.exports = new MessageRepository();