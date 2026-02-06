const express = require('express');
const router = express.Router();
const Trainer = require('../models/Trainer');
const auth = require('../middleware/auth');

router.get('/', async (req,res)=>{ const items = await Trainer.find(); res.json({ items }) });
router.post('/', auth, async (req,res)=>{ const p = new Trainer(req.body); await p.save(); res.json({ p }) });
router.put('/:id', auth, async (req,res)=>{ const p=await Trainer.findById(req.params.id); Object.assign(p,req.body); await p.save(); res.json({ p }) });
router.delete('/:id', auth, async (req,res)=>{ await Trainer.findByIdAndDelete(req.params.id); res.json({ ok:true }) });

module.exports = router;
