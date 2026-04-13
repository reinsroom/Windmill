(() => {

    const SCALE = 0.6;   // size of your "screen"
    const OFFSET_X = 200; // position inside the overlay
    const OFFSET_Y = 100;

    const _Scene_Map_createDisplayObjects = Scene_Map.prototype.createDisplayObjects;
    Scene_Map.prototype.createDisplayObjects = function() {
        _Scene_Map_createDisplayObjects.call(this);

        // Scale gameplay only
		this._spriteset.scale.set(SCALE, SCALE);

        // Position it where the "screen" is on your overlay
        this._spriteset.x = OFFSET_X;
        this._spriteset.y = OFFSET_Y;
		console.log("PLUGIN LOADED");
    };

})();