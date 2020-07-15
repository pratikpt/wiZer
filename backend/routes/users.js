const router = require('express').Router();
const jwt = require('jsonwebtoken')
let User = require('../models/user.model');

router.route('/').get((req, res) => {
    User.find()
        .then(users => res.json(users))
        .catch(err => res.status(400).json('Error: ' + err));

    //testing
    // const { authorization } = req.headers
    // if (!authorization) {
    //     return res.status(401).send({ error: "You are not authorized" })
    // }
    // const token = authorization.replace("Token ", "")
    // jwt.verify(token, process.env.JWT_kEY, async (err, payload) => {
    //     if (err) {
    //         return res.status(401).send({ error: "You are not authorized" })
    //     }
    //     const { userId } = payload
    //     const user = await User.findById(userId)
    //     req.user = user
    //     // next()
    //     res.send("your email is" + req.user.username)
    // })

});

router.route('/add').post((req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const newUser = new User({ username, password });

    newUser.save()
        .then(() => {
            const token = jwt.sign({ userId: newUser._id }, process.env.JWT_kEY);
            res.send({ token })
            res.json('User added!')
        })
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/login').post(async (req, res) => {


    const { username, password } = req.body
    if (!username || !password) {
        return res.status(422).send({ error: "must provide username or password" })
    }
    const user = await User.findOne({ username })
    if (!user) {
        return res.status(422).send({ error: "must provide email or password" })
    }
    try {
        await user.comparePassword(password);
        const token = jwt.sign({ userId: user._id }, process.env.JWT_kEY)
        res.send({ token })
    } catch (err) {
        return res.status(422).send({ error: "must provide email or password" })
    }




});

module.exports = router;