CREATE TABLE "Users" (
  id SERIAL PRIMARY KEY,
  username VARCHAR(255),
  password VARCHAR(255),
  "createdAt" TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP NOT NULL
);
CREATE TABLE "Attendances" (
  id SERIAL PRIMARY KEY,
  "checkIn" TIMESTAMP,
  "checkOut" TIMESTAMP,
  "createdAt" TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP NOT NULL
);
CREATE TABLE "Leaves" (
  id SERIAL PRIMARY KEY,
  "startDate" TIMESTAMP,
  "endDate" TIMESTAMP,
  "type" VARCHAR(255),
  "reason" VARCHAR(255),
  "status" VARCHAR(255) DEFAULT 'Pending',
  "createdAt" TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP NOT NULL
);
INSERT INTO "Users" (username, password, "createdAt", "updatedAt")
VALUES ('admin', '1234', NOW(), NOW());