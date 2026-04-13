/*:
 * @target MZ
 * @plugindesc Adds configurable camera viewport offset and visible area sizing.
 * @author Me
 *
 * @param offsetX
 * @text Offset X
 * @type number
 * @default 10
 * @desc Horizontal offset of the gameplay viewport in pixels.
 *
 * @param offsetY
 * @text Offset Y
 * @type number
 * @default 0
 * @desc Vertical offset of the gameplay viewport in pixels.
 *
 * @param widthReduction
 * @text Width Reduction
 * @type number
 * @default 100
 * @desc Amount subtracted from total screen width.
 *
 * @param heightReduction
 * @text Height Reduction
 * @type number
 * @default 40
 * @desc Amount subtracted from total screen height.
 */

(() => {
    const pluginName = document.currentScript.src.match(/([^/]+)\.js$/)[1];
    const params = PluginManager.parameters(pluginName);

    const CameraOffset = {
        X: Number(params.offsetX || 10),
        Y: Number(params.offsetY || 0),
        WIDTH: Graphics.width - Number(params.widthReduction || 100),
        HEIGHT: Graphics.height - Number(params.heightReduction || 40),
        TILE_SIZE: 48.0
    };

    const _Game_Player_initialize = Game_Player.prototype.initialize;
    Game_Player.prototype.initialize = function() {
        _Game_Player_initialize.call(this);
        this.refreshCameraViewport();
    };

    Game_Player.prototype.refreshCameraViewport = function() {
        this.cam_x = CameraOffset.X;
        this.cam_y = CameraOffset.Y;
        this.cam_w = CameraOffset.WIDTH;
        this.cam_h = CameraOffset.HEIGHT;
    };

    Game_Player.prototype.centerX = function() {
        return ((this.cam_w / CameraOffset.TILE_SIZE) - 1) / 2.0;
    };

    Game_Player.prototype.centerY = function() {
        return ((this.cam_h / CameraOffset.TILE_SIZE) - 1) / 2.0;
    };

    Game_Map.prototype.screenTileX = function() {
        return $gamePlayer.cam_w / CameraOffset.TILE_SIZE;
    };

    Game_Map.prototype.screenTileY = function() {
        return $gamePlayer.cam_h / CameraOffset.TILE_SIZE;
    };

    const _Spriteset_Map_update = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _Spriteset_Map_update.call(this);
        this.updateCameraViewport();
    };

    Spriteset_Map.prototype.updateCameraViewport = function() {
        this.x = $gamePlayer.cam_x;
        this.y = $gamePlayer.cam_y;
        this.setFrame(0, 0, $gamePlayer.cam_w, $gamePlayer.cam_h);
    };
})();
