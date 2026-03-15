use abgeordneten;

-- Insert sample persons (politicians)
INSERT INTO persons (name, title, party, age, foto_url) VALUES
('Angela Merkel', 'Dr.', 'CDU', 68, 'https://example.com/merkel.jpg'),
('Olaf Scholz', NULL, 'SPD', 64, 'https://example.com/scholz.jpg'),
('Christian Lindner', NULL, 'FDP', 44, 'https://example.com/lindner.jpg'),
('Alice Weidel', 'Dr.', 'AfD', 44, 'https://example.com/weidel.jpg'),
('Katrin Göring-Eckardt', NULL, 'Die Grünen', 57, 'https://example.com/goering.jpg');

-- Insert sample abstimmungen (votes/ballots)
INSERT INTO abstimmung (topic, summary, date) VALUES
('Klimaschutzgesetz 2023', 'Abstimmung über verschärfte Klimaschutzmaßnahmen', '2023-03-15'),
('Mindestlohn Erhöhung', 'Erhöhung des Mindestlohns auf 12 Euro', '2023-02-20'),
('Digitalisierung Schulen', 'Investitionen in digitale Infrastruktur für Schulen', '2023-04-10');

-- Insert sample votes
INSERT INTO votes (person_id, abstimmung_id, vote) VALUES
(1, 1, 'Ja'),
(2, 1, 'Ja'),
(3, 1, 'Nein'), 
(4, 1, 'Nein'),
(5, 1, 'Ja'),
(1, 2, 'Ja'),
(2, 2, 'Ja'),
(3, 2, 'Enthaltung'),
(4, 2, 'Nein'),
(5, 2, 'Ja'),
(1, 3, 'Ja'),
(2, 3, 'Ja'),
(3, 3, 'Ja'),
(4, 3, 'Nein'),
(5, 3, 'Ja');

-- Insert sample files
INSERT INTO files (abstimmung_id, file_url, description) VALUES
(1, 'https://example.com/klimaschutz_2023.pdf', 'Gesetzentwurf Klimaschutz 2023'),
(1, 'https://example.com/klimaschutz_debatte.pdf', 'Protokoll der Parlamentsdebatte'),
(2, 'https://example.com/mindestlohn_begründung.pdf', 'Begründung der Mindestlohn-Erhöhung'),
(3, 'https://example.com/digital_schools_plan.pdf', 'Digitalisierungsplan für Schulen');