"use strict";

function Ambulance() {
    const _PHONE_NUMBER = "911";

    this.getPhoneNumber = function() {
        return _PHONE_NUMBER;
    }
}

Ambulance.prototype.dial = function(emergencyMessage) {
    console.log(
        `<<< Ambulance was called!!! >>>\n` +
        ` Dialed: ${this.getPhoneNumber()}\n` +
        ` Message: \'${emergencyMessage}\'\n` +
        ` Answer: \'Ambulance is coming!\'\n`
    );
}

module.exports = { Ambulance };