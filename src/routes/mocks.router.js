import { Router } from 'express';
import { generateUsers } from '../mocking/users.mock.js';
import { generatePets } from '../mocking/pets.mock.js';
import { UserModel } from '../models/user.model.js';
import { PetModel } from '../models/pet.model.js';

const router = Router();

router.get('/mockingusers', async (req, res) => {
  const users = await generateUsers(50);
  res.json(users);
});

router.get('/mockingpets', (req, res) => {
  const pets = generatePets(10);
  res.json(pets);
});

router.post('/generateData', async (req, res) => {
  const { users = 0, pets = 0 } = req.body;
  const usersData = await generateUsers(users);
  const petsData = generatePets(pets);

  await UserModel.insertMany(usersData);
  await PetModel.insertMany(petsData);

  res.json({ status: 'success', users, pets });
});

export default router;