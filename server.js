app.post("/login", (req, res) => {

    const { email, senha } = req.body;

    if(email === "admin" && senha === "123") {

        res.json({
            logado: true
        });

    } else {

        res.json({
            logado: false
        });

    }

});