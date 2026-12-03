PRAGMA foreign_keys = ON;

CREATE TABLE users(
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    fullName TEXT NOT NULL,
    phone TEXT NOT NULL
);

CREATE TABLE technicians(
    tech_id INTEGER PRIMARY KEY  REFERENCES users(user_id) ON DELETE CASCADE,
    profession TEXT NOT NULL
);

CREATE TABLE services(
    service_id INTEGER PRIMARY KEY AUTOINCREMENT,
    tech_id INTEGER NOT NULL  REFERENCES technicians(tech_id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    price INTEGER NOT NULL
);

INSERT INTO users(user_id, fullName, phone) VALUES
(1, 'Jana Zawal', '011'),
(2, 'Jana Sherif', '012'),
(3, 'Malak Usama', '010');

INSERT INTO technicians(tech_id,profession) VALUES
(2, 'Plumber'),
(3, 'Mechanic');

INSERT INTO services(tech_id,title,price) VALUES
(2,'leak repair',100),
(3,'pipe repair',120);

SELECT * FROM users;

SELECT fullName, profession
FROM technicians
JOIN users ON user_id=tech_id;

SELECT title, price, fullName
FROM services
JOIN users ON user_id = tech_id
ORDER BY price;