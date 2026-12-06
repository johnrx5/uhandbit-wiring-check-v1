/**
 * uHandbit wiring check — original Startbit extension.
 * Extension to add in MakeCode: https://github.com/LOBOT-ROBOT/Startbit
 *
 * Moves ONE servo at a time and shows its number on the LEDs, so you can
 * see which finger (or the wrist) is plugged into each servo number.
 *
 * Controls
 *   Button A   pick the next servo number (1 to 6); the number shows on the LEDs
 *   Button B   wiggle the servo whose number is showing
 *   A + B      wiggle all six in order, 1 to 6
 *
 * The wiggle stays between 65 and 115 degrees, inside the range Hiwonder's
 * own lessons use for every servo, so no finger is driven against its stop.
 */

let current = 1

function moveServo(index: number, angle: number, ms: number) {
    startbit.setPWMServo(startbit.startbit_servorange.range1, index, angle, ms)
}

function wiggle(index: number) {
    basic.showNumber(index)
    moveServo(index, 115, 500)
    basic.pause(700)
    moveServo(index, 65, 800)
    basic.pause(1000)
    moveServo(index, 90, 500)
    basic.pause(700)
}

startbit.startbit_Init()
for (let i = 1; i <= 6; i++) {
    moveServo(i, 90, 1000)
}
basic.pause(1000)
basic.showNumber(current)

input.onButtonPressed(Button.A, function () {
    current = current % 6 + 1
    basic.showNumber(current)
})

input.onButtonPressed(Button.B, function () {
    wiggle(current)
})

input.onButtonPressed(Button.AB, function () {
    for (let n = 1; n <= 6; n++) {
        wiggle(n)
    }
    basic.showNumber(current)
})
