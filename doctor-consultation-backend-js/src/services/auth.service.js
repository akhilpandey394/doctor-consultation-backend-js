const bcrypt = require("bcrypt");
const generateToken = require("../utils/jwt");

const userRepository = require("../repositories/user.repository");
const doctorRepository = require("../repositories/doctor.repository");

class AuthService {

    async register(userData) {

        const {
            name,
            email,
            password,
            role,
            specialization,
            yearsOfExperience
        } = userData;

        // Validate required fields
        if (!name || !email || !password || !role) {
            throw new Error("All fields are required.");
        }

        // Validate doctor-specific fields BEFORE creating user
        if (role === "DOCTOR") {

            if (!specialization || !yearsOfExperience) {
                throw new Error(
                    "Doctor specialization and years of experience are required."
                );
            }

        }

        // Check duplicate email
        const existingUser = await userRepository.findByEmail(email);

        if (existingUser) {
            throw new Error("Email already registered.");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await userRepository.create({
            name,
            email,
            password: hashedPassword,
            role,
        });

        // Create doctor profile if role is DOCTOR
        if (role === "DOCTOR") {

            await doctorRepository.createDoctorProfile({

                specialization,

                yearsOfExperience: Number(yearsOfExperience),

                userId: user.id

            });

        }

        // Remove password before sending response
        const { password: _, ...safeUser } = user;

        return safeUser;
    }

    async login(email, password) {

        const user = await userRepository.findByEmail(email);

        if (!user) {
            throw new Error("Invalid email or password");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            throw new Error("Invalid email or password");
        }

        const token = generateToken(user);

        return {
            token
        };
    }

    async getProfile(userId) {

        const user = await userRepository.findById(userId);

        if (!user) {
            throw new Error("User not found");
        }

        const { password: _, ...safeUser } = user;

        return safeUser;
    }

}

module.exports = new AuthService();