
module.exports = {
  async up (queryInterface) {
    await queryInterface.sequelize.query(`
      CREATE TABLE IF NOT EXISTS USERS (
      ID INT AUTO_INCREMENT PRIMARY KEY,
      NAME VARCHAR(255),
      EMAIL VARCHAR(255) NOT NULL UNIQUE,
      PASSWORD VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );
      `);
  },

  async down (queryInterface) {
    await queryInterface.sequelize.query(`
      DROP TABLE IF EXISTS USERS;
      `);
  }
};
