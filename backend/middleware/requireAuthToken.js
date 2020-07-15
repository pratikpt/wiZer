const jwt = require('jsonwebtoken')
const mongoose = require('mongoose');


const User = require('../models/user.model');

module.exports = (req, res, next) => {
    const { authorization } = req.headers
    if (!authorization) {
        return res.status(401).send({ error: "You are not authorized" })
    }
    const token = authorization.replace("Token ", "")
    jwt.verify(token, process.env.JWT_kEY, async (err, payload) => {
        if (err) {
            return res.status(401).send({ error: "Token is not authorized" })
        }
        const { userId } = payload
        const user = await User.findById(userId)
        req.user = user
        next()
    })
}
