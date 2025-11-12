const express = require('express');
const mysql = require('mysql2');
const cors = require('cors'); // Import cors
const app = express();
const port = 3000;

// Middleware
app.use(cors()); // Use cors
app.use(express.json());

// --- !! UPDATE THIS WITH YOUR MYSQL DETAILS !! ---
const db_config = {
  host: 'localhost',
  user: 'root',       // e.g., 'root'
  password: 'Amogh@0705', // e.g., 'password123'
  database: 'art_gallery'
};

const db = mysql.createConnection(db_config);

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database "art_gallery".');
});

// --- API ENDPOINTS ---

// 1. GET all artworks
app.get('/artworks', (req, res) => {
  const query = `
    SELECT A.ART_ID, A.TITLE, A.TYPE, A.YEAR, A.STARTING_PRICE, 
           CONCAT(AR.FNAME, ' ', AR.LNAME) AS artist,
           (SELECT MAX(BID_AMOUNT) FROM BIDS WHERE ART_ID = A.ART_ID) AS current_bid
    FROM ARTWORK A
    JOIN ARTIST AR ON A.AID = AR.AID
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// 2. GET a single artwork and its bid history
app.get('/artworks/:id', (req, res) => {
  const artId = req.params.id;
  const artQuery = `
    SELECT A.ART_ID, A.TITLE, A.TYPE, A.YEAR, A.STARTING_PRICE, 
           CONCAT(AR.FNAME, ' ', AR.LNAME) AS artist
    FROM ARTWORK A
    JOIN ARTIST AR ON A.AID = AR.AID
    WHERE A.ART_ID = ?
  `;
  const bidsQuery = `
    SELECT B.BID_AMOUNT, B.BID_TIME, CONCAT(C.FNAME, ' ', C.LNAME) AS customer
    FROM BIDS B
    JOIN CUSTOMER C ON B.CID = C.CID
    WHERE B.ART_ID = ?
    ORDER BY B.BID_AMOUNT DESC
  `;

  db.query(artQuery, [artId], (err, artResult) => {
    if (err) return res.status(500).send(err);
    if (artResult.length === 0) return res.status(404).send('Artwork not found');

    db.query(bidsQuery, [artId], (err, bidsResult) => {
      if (err) return res.status(500).send(err);
      res.json({
        details: artResult[0],
        bids: bidsResult
      });
    });
  });
});

// 3. POST a new bid
app.post('/bids', (req, res) => {
  const { art_id, cid, bid_amount } = req.body;

  // Simple validation for the demo
  if (!art_id || !cid || !bid_amount) {
    return res.status(400).send('Missing art_id, cid, or bid_amount');
  }

  const query = 'INSERT INTO BIDS (ART_ID, CID, BID_AMOUNT) VALUES (?, ?, ?)';
  db.query(query, [art_id, cid, bid_amount], (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).json({ message: 'Bid placed successfully!', bidId: result.insertId });
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});