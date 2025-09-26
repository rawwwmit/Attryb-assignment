const express = require('express')
const router = express.Router();


router.post("/createUser", async (req, res) => {

    const name = req.body.name;

    const email = req.body.email;
    const password = req.body.password;
    const role = req.body.role

    console.log(name)

    try {
        const newUser = await User.create({
            name: name,
            email: email,
            password: password,
            role: role,
    
        })
        if (newUser) {
            res.json({
                msg: "User Created Successfully"
            })
        }
    } catch (error) {
        console.log(error)
    }


})

router.get("/test", (req, res) => {
    res.json({
        msg: "success"
    })
})

module.exports = router