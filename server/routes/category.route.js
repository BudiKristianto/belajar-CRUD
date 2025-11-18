const express = require('express');
const route = express.Router();
const { Category, Product } = require('../models');
const category = require('../models/category');
const product = require('../models/product');

route.get('/', async(req, res) => {
    try {
        const categories = await Category.findAll({
            include: [{
                model: Product,
                as: 'products'
            }]
        });
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: 'Gagal mendapatkan data'});
    }
});

route.get('/:id', async(req, res) => {
  try {
    const categories = await Category.findByPk(req.params.id, {
            include: [{
                model: Product,
                as: 'products'
            }]
        });
      if (categories) {
        res.json(categories);
      } else {
        res.status(404).json({message : 'Data not found'});
      }
  } catch (error) {
      res.status(500).json({error: 'Gagal Dpt Data'});
  }
});

route.post('/', async (req, res) => {
    try {
        const newCategory = await Category.create(req.body);
        res.status(201).json(newCategory);
    } catch(error) {
        res.status(500).json({ error: error.message});
    }
});

route.put('/:id', async (req, res) =>{
    try {
        const [updated] = await Category.update(req.body, {
            where: { id: req.params.id}
        });

        if (updated) {
            const Categories = await Category.findByPk(req.params.id);
            res.json(Categories);
        } else {
            res.status(404).json({ message: 'Data not found'});

        }
    }catch (error) {
        res.status(400).json({ error: error.message});
    }
});

route.delete('/:id', async (req, res) => {
    try {
        const deleted = await Category.destroy({
            where: {id: req.params.id}
        });

        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Data not foound'});
        }
    } catch (error) {
        res.status(500).json({ error: 'Gagal menghapus data'});
    }
});

module.exports = route;