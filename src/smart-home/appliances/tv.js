"use strict";

const { Appliance } = require('./index');

function TV(name, productionYear, model, size) {
    Appliance.call(this, name, productionYear, model);

    var _size = size;
    var _antenna = new Antenna(30);

    this.getSize = function() {
        return _size;
    }

    this.getAntenna = function() {
        return _antenna;
    }
}

TV.prototype = Object.create(Appliance.prototype);
TV.prototype.constructor = TV;

TV.prototype.getInfo = function() {
    return `${Appliance.prototype.getInfo.call(this)}`
        + `Inches: ${this.getSize()}\'\n`
        + `Antenna length: ${this.getAntenna().getLength()} cm\n`;
}

TV.prototype.printInfo = function() {
    console.log(this.getInfo());
}

function Antenna(length) {
    var _length = length;

    this.getLength = function() {
        return _length;
    }
}

module.exports = { TV };