USE abgeordneten;

DROP TABLE IF EXISTS votes;
DROP TABLE IF EXISTS files;
DROP TABLE IF EXISTS abstimmung;
DROP TABLE IF EXISTS persons;

CREATE TABLE persons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    title VARCHAR(255),
    party VARCHAR(255),
    age INT,
    foto_url VARCHAR(255)
);

CREATE TABLE abstimmung (
    id INT AUTO_INCREMENT PRIMARY KEY,
    topic VARCHAR(255) NOT NULL,
    summary TEXT,
    date DATE
);

CREATE TABLE votes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    person_id INT,
    abstimmung_id INT,
    vote VARCHAR(50) NOT NULL,
    FOREIGN KEY (person_id) REFERENCES persons(id),
    FOREIGN KEY (abstimmung_id) REFERENCES abstimmung(id)
);

CREATE TABLE files (
    id INT AUTO_INCREMENT PRIMARY KEY,
    abstimmung_id INT,
    file_url VARCHAR(255) NOT NULL,
    description TEXT,
    FOREIGN KEY (abstimmung_id) REFERENCES abstimmung(id)
);