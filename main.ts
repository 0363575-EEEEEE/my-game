namespace SpriteKind {
    export const key = SpriteKind.create()
}
let list: Image = null
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile19`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level1`)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(15, 7))
    game.splash("You don't have a good feeling about this place.")
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile22`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level5`)
    game.splash("You dropped down a very big hole.")
    tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 0))
    mySprite3 = sprites.create(img`
        . . . . 2 2 2 2 2 . . . . . . . 
        . . . . 2 1 2 1 2 . . . . . . . 
        . . . . 2 2 2 2 2 . . . . . . . 
        . . . . 2 2 2 2 2 . . . . . . . 
        . . . . 2 2 2 2 2 . . . . . . . 
        . . . b b b b b b b . . . . . . 
        . . . b . b b b . b . . . . . . 
        . . . b . b b b . b . . . . . . 
        . . . b . b b b . b . . . . . . 
        . . . b . b b b . b . . . . . . 
        . . . b . b . b . b . . . . . . 
        . . . b . b . b . b . . . . . . 
        . . . b . b . b . b . . . . . . 
        . . . b . b . b . b . . . . . . 
        . . . b . b . b . b . . . . . . 
        . . . . . b . b . . . . . . . . 
        `, SpriteKind.Enemy)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile24`, function (sprite, location) {
    music.play(music.melodyPlayable(music.buzzer), music.PlaybackMode.InBackground)
    game.splash("you where brutally shredded by a grinder at the end of the pipe.")
    game.gameOver(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile25`, function (sprite, location) {
    tiles.placeOnTile(mySprite, tiles.getTileLocation(15, 8))
    tiles.setCurrentTilemap(tilemap`level4`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile9`, function (sprite, location) {
    tiles.placeOnTile(mySprite, tiles.getTileLocation(8, 15))
    info.setLife(5)
    tiles.setCurrentTilemap(tilemap`level3`)
    mySprite2 = sprites.create(img`
        . f . f f . . . . . . . . . . . 
        . . f f . . . f f f f . . 2 2 . 
        . . f . f f f f f 2 2 2 2 2 1 . 
        . f f f f . . 2 2 2 2 2 1 2 2 . 
        . f f f . . 1 2 1 2 2 2 2 1 2 . 
        f . f f f 2 2 2 2 2 1 2 2 2 1 . 
        f . f f 2 2 2 1 1 2 2 2 1 2 2 . 
        f f . f 1 2 2 2 2 2 2 2 2 2 2 f 
        f . . f 2 2 2 1 2 1 2 2 1 2 2 f 
        f . . f 2 2 1 2 2 2 2 2 2 2 2 f 
        f . f . f 2 2 2 2 1 2 1 2 1 2 . 
        f . . . f 1 2 2 1 2 2 2 2 2 2 2 
        f f f f f . 2 1 2 2 1 2 2 f f . 
        f f . f f f f f f f f f . f f . 
        . . f f f f f f f f f f f f f . 
        . . . . . . . . . . . . . . f . 
        `, SpriteKind.Enemy)
    mySprite2.follow(mySprite, 70)
    game.splash("you entered the facility the doors lock behind you, escape.")
})
function key2 () {
    for (let value of tiles.getTilesByType(assets.tile`myTile29`)) {
        mySprite4 = sprites.create(img`
            . . . . . . . . . . 
            . . . . . . . . . . 
            . . . . . . . . . . 
            5 5 5 . . . . . . . 
            5 . 5 5 5 5 5 5 . . 
            5 5 5 . 5 . 5 . . . 
            . . . . . . . . . . 
            . . . . . . . . . . 
            `, SpriteKind.key)
        tiles.placeOnTile(mySprite, value)
        tiles.setTileAt(value, assets.tile`myTile26`)
    }
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.key, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    for (let value of tiles.getTilesByType(list)) {
    	
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile23`, function (sprite, location) {
    music.play(music.melodyPlayable(music.footstep), music.PlaybackMode.UntilDone)
    game.splash("you have escaped you feel good about yourself.")
    info.changeScoreBy(1)
    game.gameOver(true)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile26`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level6`)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.setGameOverMessage(false, "you died")
    music.play(music.melodyPlayable(music.buzzer), music.PlaybackMode.UntilDone)
    info.changeLifeBy(-1)
})
let mySprite4: Sprite = null
let mySprite2: Sprite = null
let mySprite3: Sprite = null
let mySprite: Sprite = null
mySprite = sprites.create(img`
    . . . . f f f f . . . . 
    . . f f e e e e f f . . 
    . f f e e e e e e f f . 
    f f f f 4 e e e f f f f 
    f f f 4 4 4 e e f f f f 
    f f f 4 4 4 4 e e f f f 
    f 4 e 4 4 4 4 4 4 e 4 f 
    f 4 4 f f 4 4 f f 4 4 f 
    f e 4 d d d d d d 4 e f 
    . f e d d b b d d e f . 
    . f f e 4 4 4 4 e f f . 
    e 4 f b 1 1 1 1 b f 4 e 
    4 d f 1 1 1 1 1 1 f d 4 
    4 4 f 6 6 6 6 6 6 f 4 4 
    . . . f f f f f f . . . 
    . . . f f . . f f . . . 
    `, SpriteKind.Player)
tiles.setCurrentTilemap(tilemap`level0`)
tiles.setWallAt(tiles.getTileLocation(0, 9), true)
scene.cameraFollowSprite(mySprite)
controller.moveSprite(mySprite)
tiles.placeOnTile(mySprite, tiles.getTileLocation(8, 15))
animation.runImageAnimation(
mySprite,
[img`
    . . . . f f f f . . . . 
    . . f f e e e e f f . . 
    . f f e e e e e e f f . 
    f f f f 4 e e e f f f f 
    f f f 4 4 4 e e f f f f 
    f f f 4 4 4 4 e e f f f 
    f 4 e 4 4 4 4 4 4 e 4 f 
    f 4 4 f f 4 4 f f 4 4 f 
    f e 4 d d d d d d 4 e f 
    . f e d d b b d d e f . 
    . f f e 4 4 4 4 e f f . 
    e 4 f b 1 1 1 1 b f 4 e 
    4 d f 1 1 1 1 1 1 f d 4 
    4 4 f 6 6 6 6 6 6 f 4 4 
    . . . f f f f f f . . . 
    . . . f f . . f f . . . 
    `,img`
    . . . . . . . . . . . . 
    . . . f f f f f f . . . 
    . f f f e e e e f f f . 
    f f f e e e e e e f f f 
    f f f f 4 e e e f f f f 
    f f f 4 4 4 e e f f f f 
    f f f 4 4 4 4 e e f f f 
    f 4 e 4 4 4 4 4 4 e 4 f 
    f 4 4 f f 4 4 f f 4 4 f 
    f e 4 d d d d d d 4 e f 
    . f e d d b b d 4 e f e 
    f f f e 4 4 4 4 d d 4 e 
    e 4 f b 1 1 1 e d d e . 
    . . f 6 6 6 6 f e e . . 
    . . f f f f f f f . . . 
    . . f f f . . . . . . . 
    `,img`
    . . . . . . . . . . . . 
    . . . f f f f f f . . . 
    . f f f e e e e f f f . 
    f f f e e e e e e f f f 
    f f f f 4 e e e f f f f 
    f f f 4 4 4 e e f f f f 
    f f f 4 4 4 4 e e f f f 
    f 4 e 4 4 4 4 4 4 e 4 f 
    f 4 4 f f 4 4 f f 4 4 f 
    f e 4 d d d d d d 4 e f 
    e f e 4 d b b d d e f . 
    e 4 d d 4 4 4 4 e f f f 
    . e d d e 1 1 1 b f 4 e 
    . . e e f 6 6 6 6 f . . 
    . . . f f f f f f f . . 
    . . . . . . . f f f . . 
    `,img`
    . . . . . . . . . . . . 
    . . . f f f f f f . . . 
    . f f f e e e e e f . . 
    f f f e e e e e e e f . 
    f f f f e e e e e e e f 
    f f f f f e e e 4 e e f 
    f f f f e e e 4 4 e e f 
    f f f f 4 4 4 4 4 e f f 
    f f 4 e 4 f f 4 4 e f . 
    f f 4 d 4 d d d d f . . 
    . f f f 4 d d b b f . . 
    . 4 d d e 4 4 4 e f . . 
    . e d d e 1 1 1 1 f . . 
    . f e e f 6 6 6 6 f f . 
    . f f f f f f f f f f . 
    . . f f . . . f f f . . 
    `,img`
    . . . . . . . . . . . . 
    . . . f f f f f f . . . 
    . . f e e e e e f f f . 
    . f e e e e e e e f f f 
    f e e e e e e e f f f f 
    f e e 4 e e e f f f f f 
    f e e 4 4 e e e f f f f 
    f f e 4 4 4 4 4 f f f f 
    . f e 4 4 f f 4 e 4 f f 
    . . f d d d d 4 d 4 f f 
    . . f b b d d 4 f f f . 
    . . f e 4 4 4 e d d 4 . 
    . . f 1 1 1 1 e d d e . 
    . f f 6 6 6 6 f e e f . 
    . f f f f f f f f f f . 
    . . f f f . . . f f . . 
    `],
500,
true
)
key2()
