const userList = [
  { id: 1, name: 'Вася' },
  { id: 2, name: 'Петя' },
  { id: 1, name: 'Вася' },
];

const uniqUserId = new Set(
  userList.map((item) => {
    return item.id;
  })
);

const result = [...uniqUserId].map((num) => {
  return userList.find((item) => item.id === num);
});


