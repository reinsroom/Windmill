/*:
 * @target MZ
 * @plugindesc Offsets map viewport and message window (PC98-style layout helper)
 * @author ChatGPT
 *
 * @param Map Offset X
 * @type number
 * @default 120
 *
 * @param Map Offset Y
 * @type number
 * @default 80
 *
 * @param Message Offset X
 * @type number
 * @default 120
 *
 * @param Message Offset Y
 * @type number
 * @default 0
 *
 * @help
 * Offsets:
 * - Map rendering position (player/camera)
 * - Message window position
 *
 * Use this to fit gameplay inside a custom UI frame.
 */

(() => {
    const pluginName = "ViewportOffset";
    const params = PluginManager.parameters(pluginName);

    const mapOffsetX = Number(params["Map Offset X"] || 120);
    const mapOffsetY = Number(params["Map Offset Y"] || 80);
    const msgOffsetX = Number(params["Message Offset X"] || 120);
    const msgOffsetY = Number(params["Message Offset Y"] || 0);

    // --- Offset Map View ---
    const _Spriteset_Map_updatePosition = Spriteset_Map.prototype.updatePosition;
    Spriteset_Map.prototype.updatePosition = function() {
        _Spriteset_Map_updatePosition.call(this);
        this.x = mapOffsetX;
        this.y = mapOffsetY;
    };

    // --- Offset Message Window ---
    const _Window_Message_updatePlacement = Window_Message.prototype.updatePlacement;
    Window_Message.prototype.updatePlacement = function() {
        _Window_Message_updatePlacement.call(this);

        this.x += msgOffsetX;
        this.y += msgOffsetY;
    };

})();