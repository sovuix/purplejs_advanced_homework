const timerPanel = document.querySelector('.timer');

const callBack = (time) => {
  timerPanel.textContent = time;
};

const getDaysBeforeTheNY = (cb) => {
  const nf = new Intl.NumberFormat('ru-RU');
  setInterval(() => {
    const now = new Date().getTime();
    const newYear = new Date(2026, 0, 1).getTime();
    const msBeforeTheNY = newYear - now;
    const seconds = Math.floor(msBeforeTheNY / 1000) % 60;
    const minutes = Math.floor(msBeforeTheNY / (1000 * 60)) % 60;
    const hours = Math.floor(msBeforeTheNY / (1000 * 60 * 60)) % 24;
    const days = Math.floor(msBeforeTheNY / (1000 * 60 * 60 * 24));

    const result = `До Нового Года осталось ${nf.format(
      days
    )} дней, ${nf.format(hours)} часов, ${nf.format(
      minutes
    )} минут, ${nf.format(seconds)} секунд`;
    cb(result);
  }, 1000);
};

getDaysBeforeTheNY(callBack);
