input.onButtonPressed(Button.A, function () {
    music.play(music.stringPlayable("B C G C5 B E B E ", 120), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        # # # # #
        . . . . .
        . # # # .
        . . . . .
        # # # # #
        `)
})
