CREATE TABLE IF NOT EXISTS experiments (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 60),
    length_m REAL NOT NULL CHECK (length_m BETWEEN 0.25 AND 3),
    gravity_m_s2 REAL NOT NULL CHECK (gravity_m_s2 BETWEEN 1 AND 25),
    initial_angle_deg INTEGER NOT NULL CHECK (initial_angle_deg BETWEEN -120 AND 120),
    created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS experiments_created_at
    ON experiments (created_at DESC, id DESC);
