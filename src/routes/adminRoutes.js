const express = require ("express");
const adminControllers = require("../controllers/adminControllers");
const router = express.Router();

// Solo los administradores pueden entrar al panel
const soloAdmin = (req, res, next) => {
  if (req.session.user?.tipo === 'usuario_admin') return next();
  res.redirect('/auth/login');
};
router.use(soloAdmin);

router.get("/admin", adminControllers.admin);
router.get("/create", adminControllers.create);
router.post("/create", adminControllers.createNew);
router.get("/edit/:id", adminControllers.edit);
router.put("/edit/:id", adminControllers.update);
router.delete("/delete/:id", adminControllers.delete);

module.exports = router;