input.onLogoEvent(TouchButtonEvent.Touched, function () {
    if (energie > 10000) {
        music.play(music.builtinPlayableSoundEffect(soundExpression.hello), music.PlaybackMode.UntilDone)
        basic.showIcon(IconNames.Happy)
        basic.pause(100)
        basic.showIcon(IconNames.Meh)
        basic.pause(100)
        basic.showIcon(IconNames.Asleep)
    } else {
        music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.UntilDone)
        basic.showIcon(IconNames.Meh)
        basic.pause(100)
        basic.showIcon(IconNames.Silly)
        basic.pause(100)
        basic.showIcon(IconNames.Asleep)
    }
})
let energie = 0
basic.showIcon(IconNames.Happy)
basic.pause(100)
basic.showIcon(IconNames.Meh)
basic.pause(100)
basic.showIcon(IconNames.Asleep)
basic.forever(function () {
    energie = input.runningTime()
})
