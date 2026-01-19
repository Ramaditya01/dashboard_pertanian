const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/produksi', (req, res) => {
    const sql = `
        SELECT wilayah.nama_wilayah, produksi_padi.tahun,
               produksi_padi.luas_panen, produksi_padi.produksi_ton
        FROM produksi_padi
        JOIN wilayah ON produksi_padi.wilayah_id = wilayah.id
    `;
    db.query(sql, (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

module.exports = router;
