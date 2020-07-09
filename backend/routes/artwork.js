const router = require('express').Router();
let Artwork = require('../models/artwork.model');

router.route('/').get((req, res) => {
    Artwork.find()
        .then(art => res.json(art))
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/add').post((req, res) => {
    const username = req.body.username;
    const title = req.body.title;
    const content = req.body.content;
    const description = req.body.description;
    const duration = Number(req.body.duration);
    const date = Date.parse(req.body.date);

    const newArtwork = new Artwork({
        username,
        description,
        duration,
        date,
        title,
        content
    });

    newArtwork.save()
        .then(() => res.json('Art added!'))
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').get((req, res) => {
    Artwork.findById(req.params.id)
        .then(art => res.json(art))
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').delete((req, res) => {
    Artwork.findByIdAndDelete(req.params.id)
        .then(() => res.json('Art deleted.'))
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/update/:id').post((req, res) => {
    Artwork.findById(req.params.id)
        .then(art => {
            art.username = req.body.username;
            art.title = req.body.title;
            art.content = req.body.content;
            art.description = req.body.description;
            art.duration = Number(req.body.duration);
            art.date = Date.parse(req.body.date);

            art.save()
                .then(() => res.json('Art updated!'))
                .catch(err => res.status(400).json('Error: ' + err));
        })
        .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;