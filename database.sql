-- Create a new database for your project
CREATE DATABASE IF NOT EXISTS art_gallery;
USE art_gallery;

-- 1. ARTIST Table
-- Based on your ARTIST entity
CREATE TABLE ARTIST (
    AID INT PRIMARY KEY AUTO_INCREMENT,
    FNAME VARCHAR(50),
    LNAME VARCHAR(50),
    STYLE VARCHAR(50)
);

-- 2. ARTWORK Table
-- Based on your ARTWORK entity
-- Includes a foreign key to ARTIST (the 'Creates' relationship)
CREATE TABLE ARTWORK (
    ART_ID INT PRIMARY KEY AUTO_INCREMENT,
    TITLE VARCHAR(100),
    TYPE VARCHAR(50),
    YEAR INT,
    STARTING_PRICE DECIMAL(10, 2), -- Based on 'PRICE' in your schema
    AID INT, -- Foreign key for the artist
    FOREIGN KEY (AID) REFERENCES ARTIST(AID)
);

-- 3. CUSTOMER Table
-- Based on your CUSTOMER entity
CREATE TABLE CUSTOMER (
    CID INT PRIMARY KEY AUTO_INCREMENT,
    FNAME VARCHAR(50),
    LNAME VARCHAR(50),
    ADDRESS VARCHAR(255)
);

-- 4. BIDS Table
-- Based on your BIDS relationship
-- This table links CUSTOMER and ARTWORK
CREATE TABLE BIDS (
    BID_ID INT PRIMARY KEY AUTO_INCREMENT,
    ART_ID INT, -- Foreign key for the artwork
    CID INT, -- Foreign key for the customer
    BID_AMOUNT DECIMAL(10, 2), -- Based on 'TOP BID'
    BID_TIME TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ART_ID) REFERENCES ARTWORK(ART_ID),
    FOREIGN KEY (CID) REFERENCES CUSTOMER(CID)
);

-- Insert sample artists
INSERT INTO ARTIST (FNAME, LNAME, STYLE) VALUES
('Vincent', 'van Gogh', 'Post-Impressionism'),
('Leonardo', 'da Vinci', 'High Renaissance'),
('Pablo', 'Picasso', 'Cubism');

-- Insert sample artworks
INSERT INTO ARTWORK (TITLE, TYPE, YEAR, STARTING_PRICE, AID) VALUES
('The Starry Night', 'Oil on canvas', 1889, 500000.00, 1),
('Mona Lisa', 'Oil on poplar panel', 1503, 1000000.00, 2),
('Guernica', 'Oil on canvas', 1937, 750000.00, 3);

-- Insert sample customers
INSERT INTO CUSTOMER (FNAME, LNAME, ADDRESS) VALUES
('Alice', 'Smith', '123 Main St'),
('Bob', 'Johnson', '456 Oak Ave');

-- Insert sample bids
INSERT INTO BIDS (ART_ID, CID, BID_AMOUNT) VALUES
(1, 1, 510000.00), -- Alice bids on Starry Night
(1, 2, 520000.00), -- Bob outbids Alice
(2, 1, 1100000.00); -- Alice bids on Mona Lisa