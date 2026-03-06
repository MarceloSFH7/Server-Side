const User = require('./userModel');
const bcrypt = require('bcryptjs');

exports.register = async(req, res) => {
    const {username, email, password, confirmPassword, fullName } = req.body;
    
    try
    {
        // 1 - verificar se as senhas batem
        if(password !== confirmPassword) {
            req.flash('error', 'As senhas não coincidem');
            return res.direct('/register');
        }

        // 2 - verificar se o usuario e o e-mail já existem no banco.
        const emailExists = await User.findOne({where: {email}});
        const usernameExists = await User.findOne({where:{username}});
        if(emailExists || usernameExists){
            req.flash('error','Este e-mail ou usuario já está cadastrado');
            return res.redirect('/register');
        }

        // 3 - já que o e-mail e username estão OJ, e as senhas batem, encriptar senha.
        // encriptar a senha
        const slat = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log(password, hashedPassword);

        // 4 - inserir o registro no banco de dados
        await User.create({
            username,
            email,
            password:hashedPassword,
            fullName
        });

        // 5 - redireciona  usuario para o login
        req.flash('success','Conta criada com sucesso! Faça seu login.')
        res.redirect("/login");

    }
    catch (error)
    {
        console.log(error);
        req.flash('erro','Erro a criar conta. Tente novamente.');
        res.redirect('/register');
    }
    
};