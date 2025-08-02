exports.getProducts = (req, res) => {
  res.json([
    { id: 1, name: 'Keyboard', quantity: 15 },
    { id: 2, name: 'Monitor', quantity: 5 }
  ]);
};
