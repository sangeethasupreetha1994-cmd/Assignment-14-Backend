const validateCustomer = (req, res, next) => {
    const { customerName, email, phone, company } = req.body;

    if (!customerName || !email || !phone || !company) {
        return res.status(400).json({
            message: "All fields are required",
        });
    }

    next();
};

module.exports = validateCustomer;