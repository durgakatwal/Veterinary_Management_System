import Pet from "./pet.js";
import Appointment from "./appointment.js";

const applyAssociations = () => {
  //1 Pet => many appointments
  Pet.hasMany(Appointment, {
    foreignKey: "pet_id",
    onDelete: "CASCADE",
  });

  Appointment.belongsTo(Pet, {
    foreignKey: "pet_id",
  });
};
export default applyAssociations;
