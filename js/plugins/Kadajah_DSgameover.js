/*:
 * @target MZ
 * @plugindesc v1.1 - Dark Souls Style Game Over Screen. Fully customizable. Loads Autosave (Slot 0).
 * @author Kadajah
 *
 * @param ---General Settings---
 * @default
 *
 * @param Text String
 * @parent ---General Settings---
 * @desc The text displayed on Game Over (e.g., YOU DIED).
 * @type string
 * @default YOU DIED
 *
 * @param Font Face
 * @parent ---General Settings---
 * @desc The font name to use. Leave empty for default.
 * @type string
 * @default
 *
 * @param Font Size
 * @parent ---General Settings---
 * @desc The size of the text.
 * @type number
 * @default 96
 *
 * @param Text Color
 * @parent ---General Settings---
 * @desc The color of the text in Hex or Web format.
 * @type string
 * @default #8b0000
 *
 * @param ---Visual Settings---
 * @default
 *
 * @param Background Image
 * @parent ---Visual Settings---
 * @desc Image filename from img/pictures. Leave empty for black background.
 * @type file
 * @dir img/pictures
 * @require 1
 *
 * @param Animation Duration
 * @parent ---Visual Settings---
 * @desc How long (in frames) the text takes to fade in.
 * @type number
 * @default 180
 *
 * @param Wait Time
 * @parent ---Visual Settings---
 * @desc How long (in frames) to wait before transition.
 * @type number
 * @default 300
 *
 * @param ---Audio Settings---
 * @default
 *
 * @param Game Over BGM
 * @parent ---Audio Settings---
 * @desc Background music for Game Over.
 * @type file
 * @dir audio/bgm
 *
 * @param BGM Volume
 * @parent ---Audio Settings---
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param Game Over SE
 * @parent ---Audio Settings---
 * @desc Sound Effect for the "YOU DIED" moment.
 * @type file
 * @dir audio/se
 *
 * @param SE Volume
 * @parent ---Audio Settings---
 * @type number
 * @min 0
 * @max 100
 * @default 100
 *
 * @param ---Behavior Settings---
 * @default
 *
 * @param Auto Load Save
 * @parent ---Behavior Settings---
 * @desc If true, loads Autosave (Slot 0). If false, goes to Title Screen.
 * @type boolean
 * @default true
 *
 * @help
 * ============================================================================
 * Kadajah_DSgameover.js v1.0
 * ============================================================================
 *
 * 1. GENERAL EXPLANATION
 * ============================================================================
 * This plugin transforms the default RPG Maker MZ Game Over screen into a 
 * cinematic, dramatic experience inspired by the "Souls" video game series.
 *
 * Instead of immediately sending the player to the Title Screen, it displays 
 * a customizable message (like "YOU DIED") with a slow zoom animation, plays 
 * a specific sound effect, and allows the game to automatically reload the 
 * latest Autosave, keeping the player in the action without menu navigation.
 *
 * ============================================================================
 * 2. KEY FUNCTIONALITIES
 * ============================================================================
 *
 * [Visual Customization]
 * - Custom Text: Change "YOU DIED" to anything (e.g., "GAME OVER", "WASTED").
 * - Typography: Change the font, the size, and the color (Hex codes).
 * - Animation: The text slowly fades in and zooms towards the screen.
 * - Background: Use a solid black screen or a custom picture.
 *
 * [Audio Control]
 * - Sound Effect (SE): Plays a sound the moment the screen appears (Impact).
 * - Background Music (BGM): Plays a somber track during the screen.
 * - Volume Control: Adjust volume for both BGM and SE independently.
 *
 * [Game Flow Logic]
 * - Instant Retry: Can automatically load the Autosave (Slot 0).
 * - Traditional Mode: Can be set to return to the Title Screen instead.
 *
 * ============================================================================
 * 3. INSTRUCTIONS FOR USE
 * ============================================================================
 *
 * A. Installation
 *    1. Place this file in your project's "js/plugins" folder.
 *    2. Open the Plugin Manager in RPG Maker MZ and enable it.
 *
 * B. Setting up Images
 *    1. If you want a background image, place a PNG/JPG file in:
 *       "img/pictures/"
 *    2. Select this file in the "Background Image" parameter.
 *    3. If you leave this empty, the background will be solid Black.
 *
 * C. Setting up Audio
 *    1. Place your impact sound in "audio/se/".
 *    2. Place your background music in "audio/bgm/".
 *    3. Select these files in the Audio Settings parameters.
 *
 * D. Setting up Fonts
 *    1. By default, the plugin uses your game's Main Font (System 2 tab).
 *    2. If you want a specific unique font, type its name in "Font Face".
 *       (Note: The font must already be loaded by the game/engine).
 *
 * E. Auto Save Configuration
 *    - Set "Auto Load Save" to TRUE to instantly reload the Autosave.
 *    - Note: RPG Maker MZ stores Autosaves in Slot 0. If the player has not
 *      triggered an autosave yet, the plugin will safely default back to the
 *      Title Screen.
 *
 * ============================================================================
 * 4. APPLICATIONS & EXAMPLES
 * ============================================================================
 *
 * [Example 1: The "Souls-Like" RPG]
 * - Text String: "YOU DIED"
 * - Text Color: #8b0000 (Dark Red)
 * - Background: (Empty/Black)
 * - Auto Load Save: True
 * - Result: A punishing but quick loop. The player dies and immediately 
 *   reappears at the last checkpoint.
 *
 * [Example 2: The Retro Arcade Game]
 * - Text String: "INSERT COIN"
 * - Text Color: #00ff00 (Neon Green)
 * - Font Size: 72
 * - Auto Load Save: False
 * - Result: A classic arcade feel. After death, the player is sent to the 
 *   Title Screen to start over or load manually.
 *
 * [Example 3: Narrative Horror]
 * - Text String: "It is over..."
 * - Background Image: "BloodyScreenOverlay" (A semi-transparent image)
 * - Animation Duration: 300 (Very slow fade in)
 * - Result: Creates high tension and atmosphere.
 *
 */

(() => {
    const pluginName = "Kadajah_DSgameover";
    const parameters = PluginManager.parameters(pluginName);

    const dsTextString = String(parameters['Text String'] || "YOU DIED");
    const dsFontFace = String(parameters['Font Face'] || "");
    const dsFontSize = Number(parameters['Font Size'] || 96);
    const dsTextColor = String(parameters['Text Color'] || "#8b0000");
    const dsBgImage = String(parameters['Background Image'] || "");
    const dsAnimDuration = Number(parameters['Animation Duration'] || 180);
    const dsWaitTime = Number(parameters['Wait Time'] || 300);
    const dsBgmName = String(parameters['Game Over BGM'] || "");
    const dsBgmVol = Number(parameters['BGM Volume'] || 90);
    const dsSeName = String(parameters['Game Over SE'] || "");
    const dsSeVol = Number(parameters['SE Volume'] || 100);
    const dsAutoLoad = parameters['Auto Load Save'] === "true";

    Scene_Gameover.prototype.create = function() {
        Scene_Base.prototype.create.call(this);
        this.createBackground();
        this.createMessageSprite();
    };

    Scene_Gameover.prototype.start = function() {
        Scene_Base.prototype.start.call(this);
        this.playGameoverMusic();
        this._animationTimer = 0;
    };

    Scene_Gameover.prototype.update = function() {
        if (!this.isBusy()) {
            this._animationTimer++;
            this.updateAnimation();
            
            if (this._animationTimer >= dsWaitTime) {
                this.gotoNextScene();
            }
        }
        Scene_Base.prototype.update.call(this);
    };

    Scene_Gameover.prototype.createBackground = function() {
        this._backSprite = new Sprite();
        if (dsBgImage) {
            this._backSprite.bitmap = ImageManager.loadPicture(dsBgImage);
        } else {
            this._backSprite.bitmap = new Bitmap(Graphics.width, Graphics.height);
            this._backSprite.bitmap.fillAll("black");
        }
        this.addChild(this._backSprite);
    };

    Scene_Gameover.prototype.createMessageSprite = function() {
        this._msgSprite = new Sprite();
        this._msgSprite.bitmap = new Bitmap(Graphics.width, Graphics.height);
        
        const bitmap = this._msgSprite.bitmap;
        bitmap.fontFace = dsFontFace || $gameSystem.mainFontFace();
        bitmap.fontSize = dsFontSize;
        bitmap.textColor = dsTextColor;
        
        const y = (Graphics.height - dsFontSize) / 2;
        bitmap.drawText(dsTextString, 0, y, Graphics.width, dsFontSize, "center");
        
        this._msgSprite.anchor.x = 0.5;
        this._msgSprite.anchor.y = 0.5;
        this._msgSprite.x = Graphics.width / 2;
        this._msgSprite.y = Graphics.height / 2;
        this._msgSprite.opacity = 0;
        this._msgSprite.scale.x = 1.0;
        this._msgSprite.scale.y = 1.0;
        
        this.addChild(this._msgSprite);
    };

    Scene_Gameover.prototype.playGameoverMusic = function() {
        AudioManager.stopBgm();
        AudioManager.stopBgs();
        
        if (dsSeName) {
            AudioManager.playSe({ name: dsSeName, volume: dsSeVol, pitch: 100, pan: 0 });
        }
        
        if (dsBgmName) {
            AudioManager.playBgm({ name: dsBgmName, volume: dsBgmVol, pitch: 100, pan: 0 });
        }
    };

    Scene_Gameover.prototype.updateAnimation = function() {
        const progress = Math.min(this._animationTimer / dsAnimDuration, 1);
        this._msgSprite.opacity = progress * 255;
        
        const zoomScale = 1.0 + (0.2 * (this._animationTimer / dsWaitTime));
        this._msgSprite.scale.x = zoomScale;
        this._msgSprite.scale.y = zoomScale;
    };

    Scene_Gameover.prototype.gotoNextScene = function() {
        this.startFadeOut(this.fadeSpeed(), false);
        
        // 0 is the specific ID for Autosave in MZ
        const autoSaveId = 0;

        if (dsAutoLoad) {
            DataManager.loadGame(autoSaveId)
                .then(() => {
                    SoundManager.playLoad();
                    
                    $gameSystem.onAfterLoad();
                    
                    const mapId = $gameMap.mapId();
                    const x = $gamePlayer.x;
                    const y = $gamePlayer.y;
                    const d = $gamePlayer.direction();
                    
                    $gamePlayer.reserveTransfer(mapId, x, y, d, 0);
                    $gamePlayer.requestMapReload();
                    // -----------------------------

                    SceneManager.goto(Scene_Map);
                })
                .catch(() => {
                    console.warn("Autosave (Slot 0) not found. Going to Title.");
                    SceneManager.goto(Scene_Title);
                });
        } else {
            SceneManager.goto(Scene_Title);
        }
    };

    Scene_Gameover.prototype.stop = function() {
        Scene_Base.prototype.stop.call(this);
        this.fadeOutAll();
    };

    Scene_Gameover.prototype.terminate = function() {
        Scene_Base.prototype.terminate.call(this);
    };
})();