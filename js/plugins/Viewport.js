/*:
 
@target MZ
@plugindesc Restricts map display to custom viewport*/

(() => {
    const VIEW_X = 0;
    const VIEW_Y = 0;
    const VIEW_W = 783;
    const VIEW_H = 513;

    const _createUpperLayer = Spriteset_Map.prototype.createUpperLayer;
    Spriteset_Map.prototype.createUpperLayer = function() {
        _createUpperLayer.call(this);

        this._viewportMask = new PIXI.Graphics();
        this._viewportMask.beginFill(0xffffff);
        this._viewportMask.drawRect(0, 0, VIEW_W, VIEW_H);
        this._viewportMask.endFill();

        this._viewportMask.x = VIEW_X;
        this._viewportMask.y = VIEW_Y;

        this.addChild(this._viewportMask);
        this.mask = this._viewportMask;
    };

    const _updatePosition = Spriteset_Map.prototype.updatePosition;
    Spriteset_Map.prototype.updatePosition = function() {
        _updatePosition.call(this);

        const scaleX = VIEW_W / Graphics.width;
        const scaleY = VIEW_H / Graphics.height;

        this.scale.set(scaleX, scaleY);

        this.x = VIEW_X;
        this.y = VIEW_Y;
    };

    const _updateScroll = Game_Player.prototype.updateScroll;
    Game_Player.prototype.updateScroll = function(lastScrolledX, lastScrolledY) {
        _updateScroll.call(this, lastScrolledX, lastScrolledY);
        this.center(this.x, this.y);
    };
})();