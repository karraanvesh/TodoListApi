module.exports = {
  async up (queryInterface) {
    await queryInterface.sequelize.query(`
      CREATE TABLE IF NOT EXISTS TASKS (
      ID INT AUTO_INCREMENT PRIMARY KEY,
      TITLE VARCHAR(255) NOT NULL,
      DESCRIPTION VARCHAR(255) NOT NULL,
      USER_ID INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (USER_ID) REFERENCES USERS(ID)
      ON DELETE CASCADE
      ON UPDATE CASCADE
      );
      `);
  },

  async down (queryInterface) {
    await queryInterface.sequelize.query(`
      DROP TABLE IF EXISTS TASKS;
      `);
  }
};
