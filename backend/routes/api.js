const express = require('express');
const router = express.Router();
const { searchWeb } = require('../services/serperService');
const { summarizeArticle, compareSummaries } = require('../services/llmService');
const Research = require('../models/Research');

// /api/search -> returns search results + summaries
router.post('/search', async (req, res) => {
  try {
    const { query } = req.body;
    if(!query) return res.status(400).json({error:'Missing query'});
    const results = await searchWeb(query);
    const summaries = await Promise.all(results.map(r => summarizeArticle(r)));
    res.json({ results, summaries });
  } catch (err) {
    console.error(err);
    res.status(500).json({error:'Server error'});
  }
});

// /api/compare -> accepts list of summaries
router.post('/compare', async (req, res) => {
  try {
    const { summaries } = req.body;
    if(!summaries || !Array.isArray(summaries)) return res.status(400).json({error:'Missing summaries array'});
    const comparison = await compareSummaries(summaries);
    res.json(comparison);
  } catch (err) {
    console.error(err);
    res.status(500).json({error:'Server error'});
  }
});

// /api/save -> save research to DB
router.post('/save', async (req, res) => {
  try {
    const { query, summaries, citations } = req.body;
    const doc = new Research({ query, summaries, citations });
    await doc.save();
    res.json({ success:true, id:doc._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({error:'Server error'});
  }
});

// /api/history -> get saved research
router.get('/history', async (req, res) => {
  try {
    const docs = await Research.find().sort({createdAt:-1}).limit(50);
    res.json(docs);
  } catch (err) {
    console.error(err);
    res.status(500).json({error:'Server error'});
  }
});

module.exports = router;
