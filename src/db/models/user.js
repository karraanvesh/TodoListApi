const { Model , DataTypes } = require("sequelize");
const sequelize = require("./sequelize.js");

class User extends Model {

    static associate(models) {
        // define association here
        this.hasMany(models.Task , {
            foreignKey: id
        });
    }
}

User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    }
} , {
    tableName: "users", // mapping the User table in ( models ) to users table in database
    sequelize : sequelize, // sequelize configurable object , which contains database details
    underscored: true, // automatically handles the snake case (createdAt -> created_at)
    timestamps: true
});

module.exports = User;