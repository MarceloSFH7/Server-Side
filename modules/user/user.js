const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const User = sequelize.define(
    'User',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        username: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validade: { isEmail: true }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },

        fullName: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        profilePic: {
            type: DataTypes.STRING,
            allowNull: true
        },
        bio: {
            type: DataTypes.STRING,
            allowNull: true,
            validade: { len: [0, 255] }
        },
        followersCount: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        },
        followeingCount: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        },
        videosCount: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        },
        isBlocked: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        isAdmin: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    },
{
    timestamps: true,
    tableName: 'users'
}
);

module.exports = User;