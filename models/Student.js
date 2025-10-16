odule.exports = (sequelize,DataTypes) => {
const  Course = sequelize.define("Course", {
  fullname: {
        type: DataTypes.STRING,
        allowNull: false, 
    },
   
    email: {
        type: DataTypes.STRING,
           allowNull: false,
    },
  
    
    
});
 Student.associate =  (models) => {
    Student.belongs(models.Enrollment);
 }
    };
         return Student;