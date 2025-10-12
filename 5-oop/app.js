const Character = function(race, name, lang) {
    this.race = race;
    this.name = name;
    this.lang = lang;
}

Character.prototype.speak = function () {
  console.log(`Язык - ${this.lang}, Имя - ${this.name}`);
};

const Ork = function(name, lang, weapon) {
    Character.call(this, 'Орк', name, lang);
    this.weapon = weapon;
}

Ork.prototype = Object.create(Character.prototype);
Ork.prototype.constructor = Ork;

Ork.prototype.useHit = function() {
    console.log(`${this.name} берет ${this.weapon} и наносит физический удар`);
}

const Elf = function(name, lang, spells) {
    Character.call(this, 'Эльф', name, lang);
    this.spells = spells;
}

Elf.prototype = Object.create(Character.prototype);
Elf.prototype.constructor = Elf;

Elf.prototype.createSpell = function() {
    const randomIndex = Math.floor(Math.random() * this.spells.length);
    const spell = this.spells[randomIndex];
    console.log(`${this.name} произносит заклинание: ${spell}`);
}

const ork = new Ork('Тралл', 'Орочий', 'Молот');
const elf = new Elf('Малфурион', 'Эльфийский', [
    'Лунное затмение', 
    'Солнечное затмение', 
    'Звездопад'
]);