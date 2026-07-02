-- Starter data for the listings table.
INSERT INTO
  listings (
    title,
    location,
    price,
    bedrooms,
    description,
    is_available
  )
VALUES
  (
    'Sunny 2BHK Near Metro',
    'Anna Nagar',
    22000,
    2,
    'Good sunlight, close to shops and public transport.',
    true
  ),
  (
    'Compact Studio Apartment',
    'Velachery',
    12000,
    1,
    'Simple studio for one person or a student.',
    true
  ),
  (
    'Family House With Parking',
    'Tambaram',
    28000,
    3,
    'Spacious home with covered parking.',
    false
  ),
  (
    'liver-side view',
    'Ladhak',
    1500,
    2,
    'wonderful lake-view',
    false
  );