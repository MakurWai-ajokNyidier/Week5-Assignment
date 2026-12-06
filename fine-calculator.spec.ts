import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateFine } from './fine-calculator';

describe('Fine Calculator', () => {

  it('should calculate the fine for overdue books', () => {

    const dueDate = new Date('2026-12-01');

    const returnDate = new Date('2026-12-05');

    const ratePerDay = 2;

    const result = calculateFine(
      dueDate,
      returnDate,
      ratePerDay,
    );

    assert.equal(result, 8);

  });

  it('should return zero when a book is returned on time', () => {

    const dueDate = new Date('2026-12-05');

    const returnDate = new Date('2026-12-05');

    assert.equal(calculateFine(dueDate, returnDate, 2), 0);

  });

  it('should return zero when a book is returned early', () => {

    const dueDate = new Date('2026-12-10');

    const returnDate = new Date('2026-12-05');

    assert.equal(calculateFine(dueDate, returnDate, 2), 0);

  });

  it('should reject negative fine rates', () => {

    assert.throws(() =>
      calculateFine(
        new Date('2026-12-01'),
        new Date('2026-12-05'),
        -2,
      ),
    , /Fine rate cannot be negative/);

  });

});