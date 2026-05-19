"use strict";

const { Appliance } = require('./index');

function Lamp(name, productionYear, model, brightness) {
    Appliance.call(this, name, productionYear, model);

    var _brightness = brightness;

    this.getBrightness = function() {
        return _brightness;
    }
}

Lamp.prototype = Object.create(Lamp.prototype);
Lamp.prototype.constructor = Lamp;

Lamp.prototype.getInfo = function() {
    return `${Appliance.prototype.getInfo.call(this)}`
        + `Brightness: ${this.getBrightness()} lumens\n`;
}

Lamp.prototype.printInfo = function() {
    console.log(this.getInfo());
}

module.exports = { Lamp };