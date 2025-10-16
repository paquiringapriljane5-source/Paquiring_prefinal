odule.exports = (sequelize,DataTypes) => {
const  Course = sequelize.define("Course", {
  enrollment_date: {
        type: DataTypes.DATE,
        allowNull: false, 
    },
   
    status: {
        type: DataTypes.STRING,
           allowNull: false,
    },
  
    
    
});
Enrollment.associate =  (models) => {
    Enrollment.belongsTo(models.Course)
    Enrollment.hasMany(models.Student)
}
 
    };
         return Enrollment;