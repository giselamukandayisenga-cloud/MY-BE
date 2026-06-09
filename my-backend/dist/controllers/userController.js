import prisma from "../config/prisma.js";
export const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        const user = await prisma.user.create({
            data: {
                name,
                email
            }
        });
        res.status(201).json(user);
    }
    catch (error) {
        res.status(500).json({
            message: "Error creating user"
        });
    }
};
//# sourceMappingURL=userController.js.map