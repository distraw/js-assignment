"use strict";

const { Appliance } = require('./index');

function Fridge(name, productionYear, model, volume) {
    Appliance.call(this, name, productionYear, model);

    var _volume = volume;

    this.getVolume = function() {
        return _volume;
    }
}

Fridge.prototype = Object.create(Appliance.prototype);
Fridge.prototype.constructor = Fridge;

Fridge.prototype.getInfo = function() {
    return `${Appliance.prototype.getInfo.call(this)}`
        + `Volume: ${this.getVolume()}\n`;
}

Fridge.prototype.printInfo = function() {
    console.log(this.getInfo());
}

module.exports = { Fridge };