const productsModel = require('../models/productsModel');

// Listas para los desplegables de los formularios (las categorías vienen del menú de la tienda)
const categories = ["Figuras coleccionables", "Remeras", "Llaveros"].map(category_name => ({ category_name }));
const getLicences = (items) => [...new Set(items.map(item => item.licence_name))].map(licence_name => ({ licence_name }));

const adminControllers ={
    
    admin: async (req, res) => {
        const products = await productsModel.getAll();

        res.render( "admin/admin", {
          view: {
            title: "Admin | Funkoshop"
          },
          items: products.data,
          enableGlide: true,
       
        });
      },
    
    create: async (req, res) => {
        const products = await productsModel.getAll();
        res.render( "admin/create", {
          view: {
            title: "Create | Funkoshop"
          },
          categories,
          licences: getLicences(products.data),
        });
      },

     createNew: (req, res) => res.send("Route for admin create post"),
 

    edit: async (req, res) => {
        const products = await productsModel.getAll();
        const { data: item } = await productsModel.getItem({ product_id: req.params.id });
        if (!item) return res.status(404).render("404", { view: { title: "404 | Funkoshop" } });

        const licences = getLicences(products.data);
        res.render( "admin/edit", {
          view: {
            title: "Edit | Funkoshop"
          },
          item: {
            ...item,
            price: item.product_price,
            sku: item.product_sku,
            image_front: item.img_front,
            image_back: item.img_back,
            discount: item.discount ?? 0,
            category_id: categories.findIndex(c => c.category_name === item.category_name) + 1,
            licence_id: licences.findIndex(l => l.licence_name === item.licence_name) + 1,
          },
          categories,
          licences,
        });
      },

    update: (req, res) => res.send("Route for edit ID put"),
    delete: (req, res) => res.send("Route for delete ID"),

}
module.exports = adminControllers;