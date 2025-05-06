function createTableWithTime(tableName, columns, extra) {
 return `
    CREATE TABLE IF NOT EXISTS ${tableName} (
      ${columns},
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    ${extra || ""}

    -- Drop trigger if it exists
    DROP TRIGGER IF EXISTS update_${tableName}_timestamp ON ${tableName};

    -- Create trigger to update 'updated_at' on row update
    CREATE TRIGGER update_${tableName}_timestamp
    BEFORE UPDATE ON ${tableName}
    FOR EACH ROW
    EXECUTE FUNCTION update_timestamp();
  `;
}

exports.Q_functionUpdateTimestamp = `CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;`;

/* User Table */
exports.Q_createUserTable = createTableWithTime(
 "users",
 `
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'moderator' CHECK (role IN ('moderator', 'admin'))
`
);

/*Session Table */
exports.Q_createSessionTable = createTableWithTime(
 "sessions",
 `
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  token TEXT NOT NULL,
  device_info VARCHAR(255),
  expires_at TIMESTAMP NOT NULL
`
);

/* Member Table */
exports.Q_createMemberTable = createTableWithTime(
 "members",
 `
  id SERIAL PRIMARY KEY,
  member_id VARCHAR(20) UNIQUE NOT NULL,
  member_type VARCHAR(50) NOT NULL DEFAULT 'Member',
  email VARCHAR(150),
  accepted BOOLEAN DEFAULT FALSE,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100),
  phone VARCHAR(20),
  sex VARCHAR(6) NOT NULL CHECK (sex IN ('male', 'female')),
  education_institution VARCHAR(200) NOT NULL,
  major VARCHAR(150) NOT NULL,
  payment_reference_code VARCHAR(50) NOT NULL
`
);

/* Event Table */
exports.Q_createEventTable = createTableWithTime(
 "events",
 `
  event_id SERIAL PRIMARY KEY,
  title VARCHAR(255) UNIQUE NOT NULL,
  picture VARCHAR(500),
  description TEXT,
  event_date DATE NOT NULL, -- YYYY-MM-DD
  direct_link VARCHAR(500),
  registration_link VARCHAR(500)
`
);

exports.Q_createResourcesTable = createTableWithTime(
 "resources",
 `
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  url VARCHAR(500),
  thumbnail_url VARCHAR(500),
  tags TEXT[]
`
);

/* Member Roles Table */
exports.Q_createMemberRolesTable = createTableWithTime(
 "member_roles",
 `
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  description TEXT
`,
 `
-- 'Member' is default role
INSERT INTO member_roles (name, description) VALUES ('Member', 'Default') ON CONFLICT DO NOTHING;
`
);
