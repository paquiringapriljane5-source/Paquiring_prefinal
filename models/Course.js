module.exports = (sequelize,DataTypes) => {
const  Course = sequelize.define("Course", {
  WebTransportBidirectionalStream: {
        type: DataTypes.STRING,
        allowNull: false, 
    },
   
    description: {
        type: DataTypes.STRING,
           allowNull: false,
    },
    units: {
        type: DataTypes.INT,
           allowNull: false,
    },
  
    
    
});
Course.associate =  (models) => {
    Course.belongs(models.Enrollment);
   
    };
 
    };
         return Course;