import { faker } from '@faker-js/faker';

export const generatePets = (qty = 1) => {
  const pets = [];
  for (let i = 0; i < qty; i++) {
    pets.push({
      name: faker.animal.petName(),
      type: faker.animal.type(),
      age: faker.number.int({ min: 1, max: 15 })
    });
  }
  return pets;
};