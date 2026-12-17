-- Assignment 4 - Part 2
-- Mapping of the Musicana ERD to a relational schema

CREATE DATABASE IF NOT EXISTS musicana;
USE musicana;

-- Musician(musician_id, name, street, city, phone)
CREATE TABLE Musician (
  musician_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  street VARCHAR(100),
  city VARCHAR(50),
  phone VARCHAR(20)
);

-- Instrument(name, musical_key)
-- name is unique so we use it as PK
CREATE TABLE Instrument (
  name VARCHAR(50) PRIMARY KEY,
  musical_key VARCHAR(20)
);

-- Album(album_id, title, copyright_date, producer_id)
-- producer_id comes from the "produces" relationship (1 musician produces many albums)
CREATE TABLE Album (
  album_id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL UNIQUE,
  copyright_date DATE,
  producer_id INT NOT NULL,
  FOREIGN KEY (producer_id) REFERENCES Musician(musician_id)
);

-- Song(title, author, album_id)
-- album_id comes from the "contains" relationship
-- a song appears on only one album, so album_id is on Song
CREATE TABLE Song (
  title VARCHAR(100) PRIMARY KEY,
  author VARCHAR(100),
  album_id INT NOT NULL,
  FOREIGN KEY (album_id) REFERENCES Album(album_id)
);

-- M:N plays -> new table
CREATE TABLE Plays (
  musician_id INT,
  instrument_name VARCHAR(50),
  PRIMARY KEY (musician_id, instrument_name),
  FOREIGN KEY (musician_id) REFERENCES Musician(musician_id),
  FOREIGN KEY (instrument_name) REFERENCES Instrument(name)
);

-- M:N performs -> new table
CREATE TABLE Performs (
  musician_id INT,
  song_title VARCHAR(100),
  PRIMARY KEY (musician_id, song_title),
  FOREIGN KEY (musician_id) REFERENCES Musician(musician_id),
  FOREIGN KEY (song_title) REFERENCES Song(title)
);
