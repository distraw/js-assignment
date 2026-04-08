"use strict";

function SmartHome(name, area) {
    var _name = name;
    var _area = area;
    var _temperature = 0;

    var _appliances = [];
    var _ambulance;

    this.getName = function() {
        return _name;
    }

    this.getArea = function() {
        return _area;
    }

    this.getAppliances = function() {
        return _appliances;
    }

    this.getAmbulance = function() {
        return _ambulance;
    }

    this.getTemperature = function() {
        return _temperature;
    }

    this.setAmbulance = function(ambulance) {
        _ambulance = ambulance;
    }

    this.setTemperature = function(temperature) {
        _temperature = temperature;
    }

    this.pushToAppliances = function(appliance) {
        _appliances.push(appliance)
    }
}

SmartHome.prototype.attachAmbulance = function(ambulance) {
    this.setAmbulance(ambulance);
}

SmartHome.prototype.checkTemperature = function() {
    var temperature = this.getTemperature();
    if (temperature < 45 && temperature > 0) {
        console.log(`Temperature is ${temperature} => acceptable`);    
        return;
    }

    console.log(`Temperature is at a dangerous level!!!`);

    var ambulance = this.getAmbulance();
    if (ambulance === undefined) {
        console.log(`There is no ambulance. You are dead X(`);
        return;
    }

    ambulance.dial("I feel dizzy!");
}

SmartHome.prototype.raiseTemperatureToDangerousLevel = function() {
    const DANGEROUS_TEMPERATURE = 65;
    console.log(`Temperature was raised to ${DANGEROUS_TEMPERATURE} degrees celsium`);

    this.setTemperature(DANGEROUS_TEMPERATURE);
}

SmartHome.prototype.addAppliance = function(appliance) {
    this.pushToAppliances(appliance);
};

SmartHome.prototype.findApplianceByName = function(name) {
    return this.getAppliances().find(a => a.getName() === name) || null;
};

SmartHome.prototype.getAppliances = function() {
    var res = "";
    this.getAppliances.forEach(a => {
        res += a.getInfo() + "\n";
    });

    return res;
}

SmartHome.prototype.printAppliances = function() {
    console.log(this.getAppliances());
}

SmartHome.prototype.getGeneralInfo = function() {
    return `General info:\n` +
        `   Name: ${this.getName()}\n` +
        `   Area: ${this.getArea()} m^2\n`;
}

SmartHome.prototype.printAppliances = function() {
    this.getAppliances().forEach(a => console.log(a.getInfo()));
}

SmartHome.prototype.printGeneralInfo = function() {
    console.log(this.getGeneralInfo());
}

SmartHome.prototype.printFullInfo = function() {
    console.log(`==================== ${this.getName()} ====================`);
    this.printGeneralInfo();
    this.printAppliances();
}

module.exports = { SmartHome };