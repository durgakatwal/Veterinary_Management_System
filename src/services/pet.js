import Pet from "../models/pet.js";

const createPet = async (req, res) => {
  try {
    const pet = await Pet.create(req.body);
    res.status(201).json(pet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPets = async (req, res) => {
  try {
    const pets = await Pet.findAll();
    res.json(pets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPetById = async (req, res) => {
  try {
    const pet = await Pet.findByPk(req.params.id);
    if (!pet) return res.status(404).json({ message: "Pet not found!" });
    res.json(pet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatePet = async (req, res) => {
  try {
    const pet = await Pet.findByPk(req.params.id);
    if (!pet) return res.status(404).json({ message: "pet not found!!" });
    await pet.update(req.body);
    res.json(pet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deletePet = async (req, res) => {
  try {
    const pet = await Pet.findByPk(req.params.id);
    if (!pet) return res.status(404).json({ message: "Pet not found!!" });
    await pet.destroy();
    res.json({ message: "Pet deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { createPet, getPets, getPetById, updatePet, deletePet };
