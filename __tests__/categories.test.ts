import { CATEGORIES, doodleSvg, guessCategory } from '../src/categories';
import { categoryOf } from '../src/model';

test('guesses a category from the expense title', () => {
  expect(guessCategory('Pizza and pasta')).toBe('food');
  expect(guessCategory('Samgyup sa Kapitolyo')).toBe('food');
  expect(guessCategory('Bar tab')).toBe('drinks');
  expect(guessCategory('Beer and pizza')).toBe('drinks');
  expect(guessCategory('Starbucks')).toBe('coffee');
  expect(guessCategory('Grab to airport')).toBe('transport');
  expect(guessCategory('Airbnb Baguio')).toBe('stay');
  expect(guessCategory('7-Eleven run')).toBe('groceries');
  expect(guessCategory('Island hopping')).toBe('fun');
  expect(guessCategory('Pasalubong')).toBe('shopping');
  expect(guessCategory('Barbecue')).toBe('other'); // "bar" only as a whole word
  expect(guessCategory('Misc')).toBe('other');
});

test('a picked category wins over the guess', () => {
  expect(categoryOf({ title: 'Bar tab', category: 'food' })).toBe('food');
  expect(categoryOf({ title: 'Bar tab' })).toBe('drinks');
});

test('every category has a doodle', () => {
  for (const c of CATEGORIES) expect(doodleSvg(c)).toMatch(/^<svg .*<\/svg>$/s);
});
