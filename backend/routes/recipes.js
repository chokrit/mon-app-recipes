const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Recipe = require('../models/Recipe');
const multer = require('multer');
const path = require('path');

// Set up storage engine for multer
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: function (req, file, cb) {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// @route   GET api/recipes
// @desc    Get all recipes
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { search } = req.query;
        let query = {};

        if (search) {
            query = { title: { $regex: search, $options: 'i' } };
        }

        const recipes = await Recipe.find(query).populate('author', ['username']).sort({ date: -1 });
        res.json(recipes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/recipes/:id
// @desc    Get recipe by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id).populate('author', ['username']).populate('comments.user', ['username']);
        if (!recipe) {
            return res.status(404).json({ msg: 'Recipe not found' });
        }
        res.json(recipe);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Recipe not found' });
        }
        res.status(500).send('Server Error');
    }
});

// @route   POST api/recipes
// @desc    Create a recipe
// @access  Private
router.post('/', [auth, upload.single('photo')], async (req, res) => {
    try {
        const { title, ingredients, instructions } = req.body;

        // Ingredients might come as a string or array depending on frontend implementation
        // Assuming string separated by commas or newlines for simplicity if not JSON
        let ingredientsList = Array.isArray(ingredients) ? ingredients : ingredients.split(',').map(item => item.trim());

        const newRecipe = new Recipe({
            title,
            ingredients: ingredientsList,
            instructions,
            photo: req.file ? `/uploads/${req.file.filename}` : '',
            author: req.user.id,
        });

        const recipe = await newRecipe.save();
        res.json(recipe);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/recipes/:id
// @desc    Update recipe
// @access  Private
router.put('/:id', [auth, upload.single('photo')], async (req, res) => {
    const { title, ingredients, instructions } = req.body;

    // Build recipe object
    const recipeFields = {};
    if (title) recipeFields.title = title;
    if (ingredients) recipeFields.ingredients = Array.isArray(ingredients) ? ingredients : ingredients.split(',').map(item => item.trim());
    if (instructions) recipeFields.instructions = instructions;
    if (req.file) recipeFields.photo = `/uploads/${req.file.filename}`;

    try {
        let recipe = await Recipe.findById(req.params.id);

        if (!recipe) return res.status(404).json({ msg: 'Recipe not found' });

        // Make sure user owns recipe
        if (recipe.author.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        recipe = await Recipe.findByIdAndUpdate(
            req.params.id,
            { $set: recipeFields },
            { new: true }
        );

        res.json(recipe);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/recipes/:id
// @desc    Delete recipe
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        let recipe = await Recipe.findById(req.params.id);

        if (!recipe) return res.status(404).json({ msg: 'Recipe not found' });

        // Make sure user owns recipe
        if (recipe.author.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        await Recipe.findByIdAndDelete(req.params.id);

        res.json({ msg: 'Recipe removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/recipes/comment/:id
// @desc    Comment on a recipe
// @access  Private
router.post('/comment/:id', [auth], async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        const newComment = {
            text: req.body.text,
            user: req.user.id,
        };

        recipe.comments.unshift(newComment);

        await recipe.save();

        res.json(recipe.comments);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
