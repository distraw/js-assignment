"use strict";

const { TV } = require('./smart-home/appliances/tv');
const { Dishwasher } = require('./smart-home/appliances/dishwasher');
const { Lamp } = require('./smart-home/appliances/lamp');
const { Fridge } = require('./smart-home/appliances/fridge');

const { SmartHome } = require(`./smart-home/index`);
const { Ambulance } = require(`./ambulance/index`);

async function main() {
    var smartHome = new SmartHome("My lovely Smarthome", 160);

    smartHome.addAppliance(new Lamp("My lovely Lamp", 1993, "LightBreaker 3000", 3000));
    smartHome.addAppliance(new TV("My lovely TV (the same model as mine)) )", 2025, "Ergo QLED", 50));
    smartHome.addAppliance(new Fridge("My lovely Fridge", 2016, "HyperFreezer 2016 Pro Super Mega Ultra Hyper Edition Limited"));
    smartHome.addAppliance(new Dishwasher("My lovely Dishwasher", 2009, "MudBreaker Ultra", 35));

    smartHome.printFullInfo();

    var dishwasher = smartHome.findApplianceByName("My lovely Dishwasher");
    dishwasher.turnOn();

    dishwasher.washDishes(10, function(err, result) {
        if (err) {
            console.log(err);
            return;
        }

        console.log(result);
    });

    var ambulance = new Ambulance();
    smartHome.attachAmbulance(ambulance);

    // newline
    console.log("");

    smartHome.raiseTemperatureToDangerousLevel();
    smartHome.checkTemperature();
}

main();