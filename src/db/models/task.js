const { Model , DataTypes } = require('sequelize');
const sequelize = require('./sequelize.js');

class Task extends Model{

    static associate(models) {
        Task.belongsTo(models.User , {
            foreignKey : 'userId',
            onDelete   : 'CASCADE',
            onUpdate   : 'CASCADE'
        });
    }
}

Task.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER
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
    tableName: "tasks",
    sequelize: sequelize,
    underscored: true,
    timestamps: true
});

module.exports = {
    Task
};