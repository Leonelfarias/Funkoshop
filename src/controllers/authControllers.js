const productsModel = require("../models/productsModel");

/* const { clearCache } = require("ejs"); */
const fs = require ("fs")
const bcrypt = require("bcryptjs");
const usuarios = JSON.parse(fs.readFileSync('./src/data/usuarios.json', 'utf-8'));

const authControllers ={
    index: (req, res) => 
    {
        res.render( "auth/login", {
            view: {
              title: "Login | Funkoshop"
            },
            nombre_usuario: ""           
          });
          
    }, login : async (req, res) => {
      const { email, password } = req.body;
      const usuarioEncontrado = usuarios.find(u => u.email === email);
      const claveCorrecta = usuarioEncontrado && await bcrypt.compare(password || '', usuarioEncontrado.contrasena);

      if (!claveCorrecta) {
        return res.status(401).render("auth/login", {
          view: { title: "Login | Funkoshop" },
          nombre_usuario: "",
          error: "Email o contraseña incorrectos"
        });
      }

      req.session.user = {
        nombre: usuarioEncontrado.nombre,
        email: usuarioEncontrado.email,
        tipo: usuarioEncontrado.tipo
      };
      res.redirect("/");
    },

   
    register: (req, res) => {res.render( "auth/register", {
      view: {
        title: "Register | Funkoshop"
      },
      nombre_usuario: ""           
    });
    
}, 
    registerUser: async (req, res) =>{
      const { name, lastname, email, password, repassword } = req.body;
      const error = password !== repassword
        ? "Las contraseñas no coinciden"
        : usuarios.some(u => u.email === email) ? "Ya existe una cuenta con ese email" : null;

      if (error) {
        return res.status(409).render("auth/register", {
          view: { title: "Register | Funkoshop" },
          nombre_usuario: "",
          error
        });
      }

      const nuevoUsuario = {
        nombre: name,
        apellido: lastname,
        usuario: email,
        email,
        contrasena: await bcrypt.hash(password, 10),
        tipo: 'usuario_normal',
      };
      usuarios.push(nuevoUsuario);
      fs.writeFileSync('./src/data/usuarios.json', JSON.stringify(usuarios, null, 2), 'utf8');
      res.redirect('/auth/login');
    },
    
    logout: (req, res) => {
      req.session.destroy()
      res.redirect("/")
    }
    
    //res.send("Route for logout View"),
    //registerUser: (req, res) => res.send("Route for register post View"),
    //login: (req, res) => res.send("Route for login View"),
    //login: (req, res) => res.send("Route for login post View"),
    //res.send("Route for register View"),
}
module.exports = authControllers;