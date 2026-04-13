/*:
 * @target MZ
 * @plugindesc PC-98 Vanilla: Manually positioned gameplay window with correct layering.
 */

(() => {
    // 1. SET YOUR DIMENSIONS
    const W_W = 500;   
    const W_H = 500;   
    
    // 2. SET YOUR TOP-LEFT CORNER (Offsets)
    const OFF_X = -100; 
    const OFF_Y = -100;

    // 3. SHIFT THE MAP BUT NOT THE PICTURES
    // We shift '_baseSprite' (map/events) instead of 'this' (the whole container).
    const _Spriteset_Map_update = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _Spriteset_Map_update.call(this);
        if (this._baseSprite) {
            this._baseSprite.x = OFF_X;
            this._baseSprite.y = OFF_Y;
        }
    };

    // 4. THE BLACK BARS (Now added as a child of the Map, but below Pictures)
    const _Spriteset_Map_createLowerLayer = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() {
        _Spriteset_Map_createLowerLayer.call(this);
        this.createPC98Bars();
    };

    Spriteset_Map.prototype.createPC98Bars = function() {
        this._pc98Bars = new PIXI.Graphics();
        this._pc98Bars.beginFill(0x000000); 
        
        // These bars stay at (0,0) relative to the screen
        this._pc98Bars.drawRect(0, 0, OFF_X, 720); // Left
        this._pc98Bars.drawRect(OFF_X + W_W, 0, 1280 - (OFF_X + W_W), 720); // Right
        this._pc98Bars.drawRect(OFF_X, 0, W_W, OFF_Y); // Top
        this._pc98Bars.drawRect(OFF_X, OFF_Y + W_H, W_W, 720 - (OFF_Y + W_H)); // Bottom
        
        this._pc98Bars.endFill();
        // Adding it here puts it above the map tiles but below the 'Upper Layer' (Pictures)
        this.addChild(this._pc98Bars); 
    };

    // 5. CAMERA FOCUS (Centered in the 800x500 area)
    Game_Player.prototype.centerX = function() { return (W_W / 48 - 1) / 2.0; };
    Game_Player.prototype.centerY = function() { return (W_H / 48 - 1) / 2.0; };
    Game_Map.prototype.screenTileX = function() { return W_W / 48; };
    Game_Map.prototype.screenTileY = function() { return W_H / 48; };

    // 6. MOUSE FIX
    const _Game_Map_canvasToMapX = Game_Map.prototype.canvasToMapX;
    Game_Map.prototype.canvasToMapX = function(x) {
        return _Game_Map_canvasToMapX.call(this, x - OFF_X);
    };
    const _Game_Map_canvasToMapY = Game_Map.prototype.canvasToMapY;
    Game_Map.prototype.canvasToMapY = function(y) {
        return _Game_Map_canvasToMapY.call(this, y - OFF_Y);
    };
})();