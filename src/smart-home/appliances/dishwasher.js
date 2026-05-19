"use strict";

const { Appliance } = require('./index');
const { sleep } = require('../../utils');

function Dishwasher(name, productionYear, model, capacity) {
    Appliance.call(this, name, productionYear, model);

    var _capacity = capacity;
    var _fullness = 0;

    this.getCapacity = function() {
        return _capacity;
    }

    this.getFullness = function() {
        return _fullness;
    }

    this.setCapacity = function(value) {
        _capacity = value;
    }

    this.setFullness = function(value) {
        _fullness = value;
    }

    this.addToFullness = function(value) {
        _fullness += value;
    }
}

Dishwasher.prototype = Object.create(Appliance.prototype);
Dishwasher.prototype.constructor = Dishwasher;

Dishwasher.prototype.washDishes = function(quantity, callback) {
    var name = this.getName();

    if (!this.getTurned()) {
        callback(
            `Dishwasher '${name}' can not wash dishes => it is turned off!!!`
        );
        return;
    }

    if (this.getFullness() + quantity > this.getCapacity()) {
        callback(
            `Dishwasher '${name}' can not wash dishes => it is filled up already!!!`
        );
        return;
    }

    this.addToFullness(quantity);
    console.log(`Dishwasher '${name}' started washing ${quantity} dishes...`);

    setTimeout(() => {
        this.addToFullness(-quantity);

        callback(
            null,
            `Dishwasher '${name}' finished ${quantity} dishes!`
        );
    }, 5000);
};

Dishwasher.prototype.getInfo = function() {
    return `${Appliance.prototype.getInfo.call(this)}` +
        `Capacity: ${this.getCapacity()} dishes\n`;
}

Dishwasher.prototype.printInfo = function() {
    console.log(this.getInfo());
}

module.exports = { Dishwasher };