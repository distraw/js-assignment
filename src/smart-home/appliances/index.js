"use strict";

function Appliance(name, productionYear, model) {
    var _name = name;
    var _productionYear = productionYear;
    var _model = model;

    var _turned = false;

    this.getName = function() {
        return _name;
    }

    this.getProductionYear = function() {
        return _productionYear;
    }

    this.getModel = function() {
        return _model;
    }

    this.getTurned = function() {
        return _turned;
    }

    this.setTurned = function(value) {
        _turned = value;
    }
}

Appliance.prototype.getInfo = function() {
    return `=== ${this.getName()} ===\n` +
        `Name: ${this.getName()}\n` +
        `Production year: ${this.getProductionYear()}\n` +
        `Model: ${this.getModel()}\n`;
}

Appliance.prototype.printInfo = function() {
    console.log(this.getInfo());
}

Appliance.prototype.turnOn = function() {
    this.setTurned(true);
}

Appliance.prototype.turnOff = function() {
    this.setTurned(false);
}

module.exports = { Appliance };