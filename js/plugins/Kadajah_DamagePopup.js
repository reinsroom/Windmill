/*:
 * @target MZ
 * @plugindesc v3.3 - Ultimate Damage Popups. Animations, Presets, and Compatibility Mode.
 * @author Kadajah
 *
 * @help
 * ============================================================================
 * Kadajah_DamagePopup v3.3
 * ============================================================================
 * 
 * ============================================================================
 * UPDATES v3.3
 * ============================================================================
 * - Added "Compatibility Mode" section in parameters.
 * - Added "Debug Mode" to log popup steps to the Console (F8).
 * - Added "Prevent NaN" logic to fix issues where VisuStella or other plugins
 *   pass invalid data (like icons/text) into the damage value field.
 * - Improved rendering logic to suppress default engine conflicts.
 *
 * ============================================================================
 * NEW ANIMATIONS (from v3.2)
 * ============================================================================
 * 1. ZigZag: Moves left and right while floating up. (Best for Poison/Gas).
 * 2. Fountain: Shoots up fast and falls in an arc. (Best for Water/Blood).
 * 3. Pulse: Scales up and down repeatedly. (Best for Silence/Mental).
 * 4. Boom: Explodes outward massively then shrinks fast. (Best for Fire/Explosions).
 *
 * ============================================================================
 * HOW TO USE STATE PRESETS
 * ============================================================================
 *   Put <PopupElement: x> in a Skill/Item/State notetag to force a preset.
 *
 * ============================================================================
 *
 * @param --- Compatibility ---
 * 
 * @param Debug Mode
 * @parent --- Compatibility ---
 * @desc If true, logs detailed popup info to the console (F8). Use this to find errors.
 * @type boolean
 * @default false
 *
 * @param Prevent NaN
 * @parent --- Compatibility ---
 * @desc If true, strictly checks damage values. If a value is NaN (error), it hides the popup instead of showing "NaN".
 * @type boolean
 * @default true
 * 
 * @param Disable Default Popup
 * @parent --- Compatibility ---
 * @desc Aggressively attempts to override the default RPG Maker popup system behavior.
 * @type boolean
 * @default true
 *
 * @param --- Element Presets ---
 * 
 * @param Element Settings
 * @parent --- Element Presets ---
 * @desc Configuration for specific Element IDs. Overrides global settings.
 * @type struct<ElementPreset>[]
 * @default ["{\"Element Id\":\"1\",\"Name\":\"Physical\",\"Entrance Style\":\"bounce\",\"Exit Style\":\"fade\",\"Entrance Duration\":\"20\",\"Gravity\":\"-0.5\",\"Effect Type\":\"shadow\",\"Text Color\":\"#ffffff\",\"Outline Color\":\"#000000\",\"Crit Color\":\"#ffcc00\",\"Shadow Color\":\"rgba(0,0,0,0.6)\",\"Shadow Blur\":\"4\",\"Font Bold\":\"false\",\"Font Italic\":\"false\",\"Text Rotation\":\"0\"}","{\"Element Id\":\"2\",\"Name\":\"Fire\",\"Entrance Style\":\"boom\",\"Exit Style\":\"fade\",\"Entrance Duration\":\"25\",\"Gravity\":\"-0.6\",\"Effect Type\":\"glow\",\"Text Color\":\"#ff4400\",\"Outline Color\":\"#330000\",\"Crit Color\":\"#ffcc00\",\"Shadow Color\":\"#ffaa00\",\"Shadow Blur\":\"8\",\"Font Bold\":\"true\",\"Font Italic\":\"true\",\"Text Rotation\":\"-5\"}","{\"Element Id\":\"3\",\"Name\":\"Ice\",\"Entrance Style\":\"drop\",\"Exit Style\":\"falldown\",\"Entrance Duration\":\"20\",\"Gravity\":\"0.2\",\"Effect Type\":\"shadow\",\"Text Color\":\"#aaddff\",\"Outline Color\":\"#003366\",\"Crit Color\":\"#ffffff\",\"Shadow Color\":\"rgba(0,0,255,0.5)\",\"Shadow Blur\":\"4\",\"Font Bold\":\"false\",\"Font Italic\":\"false\",\"Text Rotation\":\"0\"}","{\"Element Id\":\"4\",\"Name\":\"Thunder\",\"Entrance Style\":\"shake\",\"Exit Style\":\"zoomout\",\"Entrance Duration\":\"15\",\"Gravity\":\"-0.5\",\"Effect Type\":\"glow\",\"Text Color\":\"#ffff00\",\"Outline Color\":\"#4d4d00\",\"Crit Color\":\"#ffffff\",\"Shadow Color\":\"#ffffaa\",\"Shadow Blur\":\"10\",\"Font Bold\":\"true\",\"Font Italic\":\"false\",\"Text Rotation\":\"0\"}","{\"Element Id\":\"5\",\"Name\":\"Water\",\"Entrance Style\":\"fountain\",\"Exit Style\":\"fade\",\"Entrance Duration\":\"35\",\"Gravity\":\"0.3\",\"Effect Type\":\"shadow\",\"Text Color\":\"#3366ff\",\"Outline Color\":\"#001a4d\",\"Crit Color\":\"#80bfff\",\"Shadow Color\":\"rgba(0,0,0,0.5)\",\"Shadow Blur\":\"4\",\"Font Bold\":\"false\",\"Font Italic\":\"true\",\"Text Rotation\":\"0\"}","{\"Element Id\":\"6\",\"Name\":\"Earth\",\"Entrance Style\":\"expand\",\"Exit Style\":\"fade\",\"Entrance Duration\":\"30\",\"Gravity\":\"-0.1\",\"Effect Type\":\"shadow\",\"Text Color\":\"#d9b38c\",\"Outline Color\":\"#331a00\",\"Crit Color\":\"#ffffcc\",\"Shadow Color\":\"rgba(0,0,0,0.8)\",\"Shadow Blur\":\"2\",\"Font Bold\":\"true\",\"Font Italic\":\"false\",\"Text Rotation\":\"0\"}","{\"Element Id\":\"7\",\"Name\":\"Wind\",\"Entrance Style\":\"spiral\",\"Exit Style\":\"spin\",\"Entrance Duration\":\"25\",\"Gravity\":\"-0.9\",\"Effect Type\":\"shadow\",\"Text Color\":\"#66ff66\",\"Outline Color\":\"#003300\",\"Crit Color\":\"#ccff66\",\"Shadow Color\":\"rgba(0,100,0,0.5)\",\"Shadow Blur\":\"4\",\"Font Bold\":\"false\",\"Font Italic\":\"true\",\"Text Rotation\":\"10\"}","{\"Element Id\":\"8\",\"Name\":\"Light\",\"Entrance Style\":\"zoom\",\"Exit Style\":\"fade\",\"Entrance Duration\":\"20\",\"Gravity\":\"-0.5\",\"Effect Type\":\"glow\",\"Text Color\":\"#ffffcc\",\"Outline Color\":\"#b38600\",\"Crit Color\":\"#ffffff\",\"Shadow Color\":\"#ffffaa\",\"Shadow Blur\":\"15\",\"Font Bold\":\"true\",\"Font Italic\":\"false\",\"Text Rotation\":\"0\"}","{\"Element Id\":\"9\",\"Name\":\"Darkness\",\"Entrance Style\":\"implode\",\"Exit Style\":\"implode\",\"Entrance Duration\":\"30\",\"Gravity\":\"0\",\"Effect Type\":\"shadow\",\"Text Color\":\"#b366ff\",\"Outline Color\":\"#1a0033\",\"Crit Color\":\"#ffccff\",\"Shadow Color\":\"#000000\",\"Shadow Blur\":\"10\",\"Font Bold\":\"true\",\"Font Italic\":\"false\",\"Text Rotation\":\"0\"}","{\"Element Id\":\"10\",\"Name\":\"Poison\",\"Entrance Style\":\"zigzag\",\"Exit Style\":\"fade\",\"Entrance Duration\":\"60\",\"Gravity\":\"-0.7\",\"Effect Type\":\"glow\",\"Text Color\":\"#77ff00\",\"Outline Color\":\"#113300\",\"Crit Color\":\"#ccff66\",\"Shadow Color\":\"#336600\",\"Shadow Blur\":\"5\",\"Font Bold\":\"false\",\"Font Italic\":\"true\",\"Text Rotation\":\"0\"}","{\"Element Id\":\"11\",\"Name\":\"Silence\",\"Entrance Style\":\"pulse\",\"Exit Style\":\"fade\",\"Entrance Duration\":\"40\",\"Gravity\":\"-0.2\",\"Effect Type\":\"shadow\",\"Text Color\":\"#cccccc\",\"Outline Color\":\"#333333\",\"Crit Color\":\"#ffffff\",\"Shadow Color\":\"#000000\",\"Shadow Blur\":\"2\",\"Font Bold\":\"false\",\"Font Italic\":\"false\",\"Text Rotation\":\"0\"}","{\"Element Id\":\"12\",\"Name\":\"Curse\",\"Entrance Style\":\"shake\",\"Exit Style\":\"implode\",\"Entrance Duration\":\"30\",\"Gravity\":\"0\",\"Effect Type\":\"glow\",\"Text Color\":\"#cc0000\",\"Outline Color\":\"#000000\",\"Crit Color\":\"#ff0000\",\"Shadow Color\":\"#330000\",\"Shadow Blur\":\"10\",\"Font Bold\":\"true\",\"Font Italic\":\"false\",\"Text Rotation\":\"0\"}"]
 *
 * @param --- Global / Fallback ---
 * 
 * @param Entrance Style
 * @parent --- Global / Fallback ---
 * @desc Default animation style if no element preset is found.
 * @type select
 * @option Bounce (Elastic)
 * @value bounce
 * @option Zoom In
 * @value zoom
 * @option Slide Up
 * @value slide
 * @option Shake
 * @value shake
 * @option Spiral (Rotate In)
 * @value spiral
 * @option Expand (Stretch)
 * @value expand
 * @option Drop (Fall & Bounce)
 * @value drop
 * @option ZigZag (Wavy Up)
 * @value zigzag
 * @option Fountain (Arc)
 * @value fountain
 * @option Pulse (Beat)
 * @value pulse
 * @option Boom (Explosion)
 * @value boom
 * @default bounce
 *
 * @param Exit Style
 * @parent --- Global / Fallback ---
 * @desc Default exit style.
 * @type select
 * @option Fade Out
 * @value fade
 * @option Zoom Out
 * @value zoomout
 * @option Fly Up
 * @value flyup
 * @option Fall Down
 * @value falldown
 * @option Spin Out
 * @value spin
 * @option Implode (Shrink)
 * @value implode
 * @default fade
 *
 * @param Entrance Duration
 * @parent --- Global / Fallback ---
 * @desc Frames for the entrance animation.
 * @type number
 * @default 20
 *
 * @param Popup Duration
 * @parent --- Global / Fallback ---
 * @desc Total frames the popup stays on screen.
 * @type number
 * @default 90
 *
 * @param Gravity
 * @parent --- Global / Fallback ---
 * @desc Vertical movement (Negative = floats up).
 * @type string
 * @default -0.5
 * 
 * @param Effect Type
 * @parent --- Global / Fallback ---
 * @desc Visual effect style.
 * @type select
 * @option None
 * @value none
 * @option Drop Shadow
 * @value shadow
 * @option Glow
 * @value glow
 * @default shadow
 * 
 * @param Shadow Color
 * @parent --- Global / Fallback ---
 * @desc Color of the Shadow or Glow.
 * @type string
 * @default rgba(0, 0, 0, 0.6)
 * 
 * @param Shadow Blur
 * @parent --- Global / Fallback ---
 * @desc Blur strength.
 * @type number
 * @default 4
 *
 * @param Font Bold
 * @parent --- Global / Fallback ---
 * @desc Enable bold text?
 * @type boolean
 * @default false
 *
 * @param Font Italic
 * @parent --- Global / Fallback ---
 * @desc Enable italic text?
 * @type boolean
 * @default false
 * 
 * @param Text Rotation
 * @parent --- Global / Fallback ---
 * @desc Rotate text in degrees.
 * @type number
 * @min -360
 * @max 360
 * @default 0
 *
 * @param --- Fallback Colors ---
 *
 * @param Phys Color
 * @parent --- Fallback Colors ---
 * @desc Default Physical Color.
 * @type string
 * @default #ffffff
 *
 * @param Phys Outline
 * @parent --- Fallback Colors ---
 * @desc Default Physical Outline.
 * @type string
 * @default #000000
 *
 * @param Phys Crit Color
 * @parent --- Fallback Colors ---
 * @desc Default Physical Crit Color.
 * @type string
 * @default #ffcc00
 *
 * @param Mag Color
 * @parent --- Fallback Colors ---
 * @desc Default Magical Color.
 * @type string
 * @default #00ccff
 *
 * @param Mag Outline
 * @parent --- Fallback Colors ---
 * @desc Default Magical Outline.
 * @type string
 * @default #000033
 *
 * @param Mag Crit Color
 * @parent --- Fallback Colors ---
 * @desc Default Magical Crit Color.
 * @type string
 * @default #ff99cc
 *
 * @param Heal Color
 * @parent --- Fallback Colors ---
 * @desc Hex color for Healing.
 * @type string
 * @default #76ff03
 *
 * @param Heal Outline
 * @parent --- Fallback Colors ---
 * @desc Hex color for Healing Outline.
 * @type string
 * @default #003300
 *
 * @param --- General Settings ---
 *
 * @param Font Face
 * @parent --- General Settings ---
 * @desc Font family. Leave blank for system default.
 * @type string
 *
 * @param Offset Y
 * @parent --- General Settings ---
 * @desc Vertical starting position adjustment.
 * @type number
 * @min -100
 * @max 100
 * @default -40
 *
 * @param Spread X
 * @parent --- General Settings ---
 * @desc Random horizontal variance.
 * @type number
 * @default 10
 *
 * @param Show Icons
 * @parent --- General Settings ---
 * @desc Display the Skill/Item icon?
 * @type boolean
 * @default true
 *
 * @param Show Weakness
 * @parent --- General Settings ---
 * @desc Show "Weak" or "Resist" labels?
 * @type boolean
 * @default true
 *
 * @param Weak Text
 * @parent --- General Settings ---
 * @desc Text for Weakness.
 * @type string
 * @default WEAK
 *
 * @param Weak Color
 * @parent --- General Settings ---
 * @desc Color for Weakness text.
 * @type string
 * @default #ff3333
 *
 * @param Resist Text
 * @parent --- General Settings ---
 * @desc Text for Resistance.
 * @type string
 * @default RESIST
 *
 * @param Resist Color
 * @parent --- General Settings ---
 * @desc Color for Resistance text.
 * @type string
 * @default #888888
 *
 * @param Base Font Size
 * @parent --- General Settings ---
 * @desc Font size for normal hits.
 * @type number
 * @default 24
 *
 * @param Crit Font Size
 * @parent --- General Settings ---
 * @desc Font size for critical hits.
 * @type number
 * @default 36
 *
 * @param Outline Width
 * @parent --- General Settings ---
 * @desc Width of the text border.
 * @type number
 * @default 4
 *
 * @param Pop Scale
 * @parent --- General Settings ---
 * @desc Max scale for Bounce/Zoom effects.
 * @type string
 * @default 1.5
 *
 */

/*~struct~ElementPreset:
 * @param Element Id
 * @desc The ID of the element in the Database.
 * @type number
 * @default 1
 *
 * @param Name
 * @desc Just for reference (e.g., Fire).
 * @type string
 * @default New Element
 *
 * @param --- Animation ---
 * 
 * @param Entrance Style
 * @parent --- Animation ---
 * @type select
 * @option Bounce (Elastic)
 * @value bounce
 * @option Zoom In
 * @value zoom
 * @option Slide Up
 * @value slide
 * @option Shake
 * @value shake
 * @option Spiral (Rotate In)
 * @value spiral
 * @option Expand (Stretch)
 * @value expand
 * @option Drop (Fall & Bounce)
 * @value drop
 * @option ZigZag (Wavy Up)
 * @value zigzag
 * @option Fountain (Arc)
 * @value fountain
 * @option Pulse (Beat)
 * @value pulse
 * @option Boom (Explosion)
 * @value boom
 * @default bounce
 *
 * @param Exit Style
 * @parent --- Animation ---
 * @type select
 * @option Fade Out
 * @value fade
 * @option Zoom Out
 * @value zoomout
 * @option Fly Up
 * @value flyup
 * @option Fall Down
 * @value falldown
 * @option Spin Out
 * @value spin
 * @option Implode (Shrink)
 * @value implode
 * @default fade
 *
 * @param Entrance Duration
 * @parent --- Animation ---
 * @type number
 * @default 20
 *
 * @param Gravity
 * @parent --- Animation ---
 * @desc Vertical speed.
 * @type string
 * @default -0.5
 *
 * @param --- Visuals ---
 *
 * @param Effect Type
 * @parent --- Visuals ---
 * @type select
 * @option None
 * @value none
 * @option Drop Shadow
 * @value shadow
 * @option Glow
 * @value glow
 * @default shadow
 * 
 * @param Shadow Color
 * @parent --- Visuals ---
 * @desc Color of the Shadow or Glow.
 * @type string
 * @default rgba(0, 0, 0, 0.6)
 * 
 * @param Shadow Blur
 * @parent --- Visuals ---
 * @type number
 * @default 4
 * 
 * @param Font Bold
 * @parent --- Visuals ---
 * @type boolean
 * @default false
 *
 * @param Font Italic
 * @parent --- Visuals ---
 * @type boolean
 * @default false
 * 
 * @param Text Rotation
 * @parent --- Visuals ---
 * @desc Degrees.
 * @type number
 * @default 0
 *
 * @param --- Colors ---
 *
 * @param Text Color
 * @parent --- Colors ---
 * @type string
 * @default #ffffff
 *
 * @param Outline Color
 * @parent --- Colors ---
 * @type string
 * @default #000000
 *
 * @param Crit Color
 * @parent --- Colors ---
 * @type string
 * @default #ffff00
 */

(() => {
    const parameters = PluginManager.parameters('Kadajah_DamagePopup');
    
    // --- Helper to parse boolean strings ---
    const toBool = (val) => String(val) === 'true';

    // --- 1. Compatibility & Debug Settings ---
    const debugMode = toBool(parameters['Debug Mode']);
    const preventNaN = toBool(parameters['Prevent NaN']);
    const disableDefault = toBool(parameters['Disable Default Popup']);

    // --- Debug Helper ---
    function debugLog(message, ...args) {
        if (debugMode) {
            console.log(`%c[Kadajah_Popup] ${message}`, 'color: #00ff00; font-weight: bold;', ...args);
        }
    }

    // --- 2. Parse Element Presets ---
    const elementConfigs = {};
    if (parameters['Element Settings']) {
        try {
            const rawList = JSON.parse(parameters['Element Settings']);
            rawList.forEach(str => {
                const preset = JSON.parse(str);
                const id = Number(preset['Element Id']);
                
                elementConfigs[id] = {
                    entranceStyle: String(preset['Entrance Style'] || 'bounce'),
                    exitStyle: String(preset['Exit Style'] || 'fade'),
                    entranceDuration: Number(preset['Entrance Duration'] || 20),
                    gravity: Number(preset['Gravity'] || -0.5),
                    
                    effectType: String(preset['Effect Type'] || 'none'),
                    shadowColor: String(preset['Shadow Color'] || 'rgba(0,0,0,0.6)'),
                    shadowBlur: Number(preset['Shadow Blur'] || 4),
                    
                    fontBold: toBool(preset['Font Bold']),
                    fontItalic: toBool(preset['Font Italic']),
                    textRotation: (Number(preset['Text Rotation'] || 0) * Math.PI) / 180,
                    
                    textColor: String(preset['Text Color'] || '#ffffff'),
                    outlineColor: String(preset['Outline Color'] || '#000000'),
                    critColor: String(preset['Crit Color'] || '#ffff00')
                };
            });
        } catch (e) {
            console.error("Kadajah_DamagePopup: Failed to parse Element Presets", e);
        }
    }

    // --- 3. Global / Fallback Settings ---
    const globalSettings = {
        entranceStyle: String(parameters['Entrance Style'] || 'bounce'),
        exitStyle: String(parameters['Exit Style'] || 'fade'),
        entranceDuration: Number(parameters['Entrance Duration'] || 20),
        duration: Number(parameters['Popup Duration'] || 90),
        
        gravity: Number(parameters['Gravity'] || -0.5),
        
        effectType: String(parameters['Effect Type'] || 'none'),
        shadowColor: String(parameters['Shadow Color'] || 'rgba(0,0,0,0.6)'),
        shadowBlur: Number(parameters['Shadow Blur'] || 4),
        
        fontBold: toBool(parameters['Font Bold']),
        fontItalic: toBool(parameters['Font Italic']),
        textRotation: (Number(parameters['Text Rotation'] || 0) * Math.PI) / 180,

        // General
        fontFace: String(parameters['Font Face'] || ''),
        offsetY: Number(parameters['Offset Y'] || -40),
        spreadX: Number(parameters['Spread X'] || 10),
        showIcons: toBool(parameters['Show Icons']),
        
        // Colors
        physColor: String(parameters['Phys Color'] || '#ffffff'),
        physOutline: String(parameters['Phys Outline'] || '#000000'),
        physCritColor: String(parameters['Phys Crit Color'] || '#ffcc00'),
        
        magColor: String(parameters['Mag Color'] || '#00ccff'),
        magOutline: String(parameters['Mag Outline'] || '#000033'),
        magCritColor: String(parameters['Mag Crit Color'] || '#ff99cc'),

        healColor: String(parameters['Heal Color'] || '#76ff03'),
        healOutline: String(parameters['Heal Outline'] || '#003300'),

        // Weakness
        showWeakness: toBool(parameters['Show Weakness']),
        weakText: String(parameters['Weak Text'] || 'WEAK'),
        weakColor: String(parameters['Weak Color'] || '#ff3333'),
        resistText: String(parameters['Resist Text'] || 'RESIST'),
        resistColor: String(parameters['Resist Color'] || '#888888'),

        baseFontSize: Number(parameters['Base Font Size'] || 24),
        critFontSize: Number(parameters['Crit Font Size'] || 36),
        outlineWidth: Number(parameters['Outline Width'] || 4),
        popScale: Number(parameters['Pop Scale'] || 1.5)
    };

    //=============================================================================
    // Data Handling (ActionResult & GameAction)
    //=============================================================================
    const _Game_ActionResult_clear = Game_ActionResult.prototype.clear;
    Game_ActionResult.prototype.clear = function() {
        _Game_ActionResult_clear.call(this);
        this.hitType = 0;
        this.iconIndex = 0;
        this.elementRate = 1.0;
        this.damageElementId = 0; 
    };

    const _Game_Action_makeDamageValue = Game_Action.prototype.makeDamageValue;
    Game_Action.prototype.makeDamageValue = function(target, critical) {
        const value = _Game_Action_makeDamageValue.call(this, target, critical);
        if (target.result()) {
            target.result().hitType = this.item().hitType;
            target.result().iconIndex = this.item().iconIndex;
            target.result().damageElementId = this.calcPopupElementId();
            debugLog("Calculated Damage", { value: value, elementId: target.result().damageElementId });
        }
        return value;
    };

    const _Game_Action_calcElementRate = Game_Action.prototype.calcElementRate;
    Game_Action.prototype.calcElementRate = function(target) {
        const rate = _Game_Action_calcElementRate.call(this, target);
        if (target.result()) {
            target.result().elementRate = rate;
        }
        return rate;
    };

    Game_Action.prototype.calcPopupElementId = function() {
        const item = this.item();
        const subject = this.subject();
        
        // 1. Check for Override Notetag <PopupElement: x>
        if (item.meta && item.meta.PopupElement) {
            return Number(item.meta.PopupElement);
        }

        // 2. Weapon override (Normal Attack)
        if (item.damage.elementId < 0 && subject.isActor()) {
            const weapons = subject.weapons();
            for (const weapon of weapons) {
                if (weapon && weapon.meta && weapon.meta.PopupElement) {
                    return Number(weapon.meta.PopupElement);
                }
            }
        }
        
        // 3. Actual Element
        if (item.damage.elementId < 0) {
            const attackElements = subject.attackElements();
            if (attackElements.length > 0) {
                return attackElements[0]; 
            } else {
                return 0; // Physical
            }
        }

        return item.damage.elementId;
    };

    //=============================================================================
    // Easing Functions
    //=============================================================================
    function getEaseOutElastic(x) {
        const c4 = (2 * Math.PI) / 3;
        return x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * c4) + 1;
    }

    function getEaseOutQuad(x) {
        return 1 - (1 - x) * (1 - x);
    }

    function getEaseOutBounce(x) {
        const n1 = 7.5625;
        const d1 = 2.75;
        if (x < 1 / d1) {
            return n1 * x * x;
        } else if (x < 2 / d1) {
            return n1 * (x -= 1.5 / d1) * x + 0.75;
        } else if (x < 2.5 / d1) {
            return n1 * (x -= 2.25 / d1) * x + 0.9375;
        } else {
            return n1 * (x -= 2.625 / d1) * x + 0.984375;
        }
    }

    function getEaseOutBack(x) {
        const c1 = 1.70158;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    }

    //=============================================================================
    // Sprite_Damage
    //=============================================================================
    
    // --- Compatibility: Force Override if Default is Disabled ---
    // If VisuStella is loaded, it might alias this. If we strictly override certain methods,
    // we ensure our logic runs.
    
    Sprite_Damage.prototype.initialize = function() {
        Sprite.prototype.initialize.call(this);
        this._duration = globalSettings.duration;
        this._maxDuration = globalSettings.duration;
        this.anchor.x = 0.5;
        this.anchor.y = 0.5;
        this._config = { ...globalSettings };
        if (debugMode) debugLog("Sprite Initialized");
    };

    Sprite_Damage.prototype.setup = function(target) {
        // --- Debug Start ---
        debugLog("Setup called for target:", target.name ? target.name() : "Unknown");
        // --- End Debug ---

        const result = target.result();
        
        this._hitType = result.hitType; 
        this._iconIndex = result.iconIndex || 0;
        this._elementRate = result.elementRate || 1.0;
        this._damageElementId = result.damageElementId || 0;
        
        // --- DETERMINE CONFIGURATION ---
        this.determineConfig();

        if (result.missed || result.evaded) {
            this._style = 'miss';
            this.createMiss();
        } else if (result.hpAffected) {
            const isHeal = result.hpDamage < 0;
            this._style = isHeal ? 'heal' : 'hp';
            this._isCritical = result.critical;
            
            debugLog(`HP Damage Value: ${result.hpDamage}`);
            this.createDigits(0, result.hpDamage);
            
        } else if (target.isAlive() && result.mpDamage !== 0) {
            const isHeal = result.mpDamage < 0;
            this._style = isHeal ? 'heal' : 'mp';
            this._isCritical = result.critical;
            
            debugLog(`MP Damage Value: ${result.mpDamage}`);
            this.createDigits(2, result.mpDamage);
        }
        
        if (result.critical) {
            this.setupCriticalEffect();
        }
        
        if (globalSettings.showWeakness && this._style !== 'heal' && this._style !== 'miss') {
            if (this._elementRate > 1.0) {
                this.createWeakResistLabel(globalSettings.weakText, globalSettings.weakColor);
            } else if (this._elementRate < 1.0 && this._elementRate > 0) {
                this.createWeakResistLabel(globalSettings.resistText, globalSettings.resistColor);
            }
        }

        this.setupAnimationInit();
    };

    Sprite_Damage.prototype.determineConfig = function() {
        const id = this._damageElementId;
        
        if (id > 0 && elementConfigs[id]) {
            const preset = elementConfigs[id];
            this._config = {
                ...globalSettings,
                ...preset
            };
            this._usePresetColor = true;
            debugLog(`Using Element Preset ID: ${id}`);
        } else {
            this._config = { ...globalSettings };
            this._usePresetColor = false;
        }
    };

    Sprite_Damage.prototype.setupCriticalEffect = function() {
        // Reserved for future particle effects
    };

    Sprite_Damage.prototype.setupAnimationInit = function() {
        const cfg = this._config;
        
        const rndX = (Math.random() * globalSettings.spreadX) - (globalSettings.spreadX / 2);
        this.x += rndX;
        this.y += globalSettings.offsetY;
        
        this._initialY = this.y; 
        this._initialX = this.x; 
        this.rotation = cfg.textRotation;

        this.scale.x = 1;
        this.scale.y = 1;
        this.opacity = 255;
        this._directionX = (Math.random() < 0.5 ? -1 : 1); // For Fountain/Bounce

        switch(cfg.entranceStyle) {
            case 'bounce':
            case 'zoom':
            case 'spiral':
            case 'boom':
                this.scale.x = 0;
                this.scale.y = 0;
                break;
            case 'expand':
            case 'pulse':
                this.scale.x = 0;
                break;
            case 'slide':
            case 'zigzag':
                this.y += 30;
                this.opacity = 0;
                break;
            case 'drop':
            case 'fountain':
                this.y -= 20;
                this.opacity = 0;
                break;
            case 'shake':
                this.opacity = 0;
                break;
        }
    };

    Sprite_Damage.prototype.createMiss = function() {
        const w = this.damageWidth();
        const h = this.damageHeight();
        const sprite = this.createChildSprite(w, h);
        this.drawCustomDamage(sprite.bitmap, "MISS", false);
        debugLog("Created MISS popup");
    };

    Sprite_Damage.prototype.createDigits = function(baseRow, value) {
        // --- PREVENT NaN / VISUSTELLA CONFLICTS ---
        let finalValue = value;
        
        // If VisuStella passes a string with icons or formatting (e.g. "\i[10] 500"), Math.abs fails.
        // We sanitize:
        if (preventNaN) {
            if (typeof value === 'string') {
                // Remove non-numeric characters except minus sign
                const cleaned = value.replace(/[^\d-]/g, '');
                finalValue = parseInt(cleaned, 10);
                debugLog(`Sanitized string value "${value}" to number ${finalValue}`);
            }

            if (isNaN(finalValue) || finalValue === undefined || finalValue === null) {
                console.warn("[Kadajah_DamagePopup] Error: Value is NaN. Skipping popup to prevent glitches.");
                debugLog("NaN Detected - Creation Aborted");
                return; // Stop creation
            }
        }
        
        let string = Math.abs(finalValue).toString();
        
        if (this._style === 'heal') {
            string = "+" + string;
        }

        let w = this.damageWidth() * string.length;
        const h = this.damageHeight();

        const hasIcon = globalSettings.showIcons && this._iconIndex > 0;
        if (hasIcon) w += ImageManager.iconWidth + 4;

        const sprite = this.createChildSprite(w, h);
        this.drawCustomDamage(sprite.bitmap, string, hasIcon);
    };

    Sprite_Damage.prototype.createWeakResistLabel = function(text, color) {
        const w = 120;
        const h = 30;
        const sprite = new Sprite(new Bitmap(w, h));
        sprite.anchor.x = 0.5;
        sprite.anchor.y = 1;
        sprite.y = -50;
        sprite.rotation = this._config.textRotation; 
        
        sprite.bitmap.fontSize = 18;
        sprite.bitmap.fontFace = globalSettings.fontFace || $gameSystem.mainFontFace();
        sprite.bitmap.fontBold = globalSettings.fontBold;
        
        sprite.bitmap.textColor = color;
        sprite.bitmap.outlineColor = "black";
        sprite.bitmap.outlineWidth = 3;
        sprite.bitmap.drawText(text, 0, 0, w, h, "center");
        this.addChild(sprite);
    };

    Sprite_Damage.prototype.damageWidth = function() {
        return globalSettings.critFontSize * 1.2; 
    };

    Sprite_Damage.prototype.damageHeight = function() {
        return globalSettings.critFontSize + 30; 
    };

    Sprite_Damage.prototype.createChildSprite = function(w, h) {
        const sprite = new Sprite();
        sprite.bitmap = new Bitmap(w, h);
        sprite.anchor.x = 0.5;
        sprite.anchor.y = 0.5;
        sprite.y = -10;
        this.addChild(sprite);
        return sprite;
    };

    Sprite_Damage.prototype.drawCustomDamage = function(bitmap, string, hasIcon) {
        const isPhys = (this._hitType === 1);
        const isMag = (this._hitType === 2);
        const isCrit = this._isCritical;
        const isHeal = (this._style === 'heal');
        
        const cfg = this._config;

        let fontSize = globalSettings.baseFontSize;
        let color = '#ffffff';
        let outline = '#000000';

        // --- Determine Color ---
        if (this._style === 'miss') {
            color = '#aaaaaa';
            outline = '#000000';
        } else if (isHeal) {
            color = globalSettings.healColor;
            outline = globalSettings.healOutline;
        } else if (this._usePresetColor) {
            color = cfg.textColor;
            outline = cfg.outlineColor;
            if (isCrit) color = cfg.critColor;
        } else {
            if (isPhys) {
                color = globalSettings.physColor;
                outline = globalSettings.physOutline;
                if (isCrit) color = globalSettings.physCritColor;
            } else if (isMag) {
                color = globalSettings.magColor;
                outline = globalSettings.magOutline;
                if (isCrit) color = globalSettings.magCritColor;
            } else {
                if (isCrit) color = globalSettings.physCritColor;
            }
        }
        
        if (isCrit) {
            fontSize = globalSettings.critFontSize;
        }

        const context = bitmap.context;
        context.save(); 

        // Apply Visual Effects
        if (cfg.effectType !== 'none') {
            context.shadowColor = cfg.shadowColor;
            context.shadowBlur = cfg.shadowBlur;
            if (cfg.effectType === 'shadow') {
                context.shadowOffsetX = 3; 
                context.shadowOffsetY = 3;
            } else {
                context.shadowOffsetX = 0;
                context.shadowOffsetY = 0;
            }
        }

        bitmap.fontFace = globalSettings.fontFace || $gameSystem.mainFontFace();
        bitmap.fontSize = fontSize;
        bitmap.fontBold = cfg.fontBold;
        bitmap.fontItalic = cfg.fontItalic;
        bitmap.outlineColor = outline;
        bitmap.outlineWidth = globalSettings.outlineWidth;

        let textX = 0;
        
        if (hasIcon) {
            const iconSet = ImageManager.loadSystem("IconSet");
            const pw = ImageManager.iconWidth;
            const ph = ImageManager.iconHeight;
            const sx = (this._iconIndex % 16) * pw;
            const sy = Math.floor(this._iconIndex / 16) * ph;
            
            const dy = (bitmap.height - ph) / 2;
            
            const totalContentWidth = bitmap.measureTextWidth(string) + pw + 4;
            const startX = (bitmap.width - totalContentWidth) / 2;
            
            bitmap.blt(iconSet, sx, sy, pw, ph, startX, dy);
            textX = (pw + 4) / 2; 
        }

        bitmap.textColor = color;
        bitmap.drawText(string, textX, 0, bitmap.width, bitmap.height, "center");

        context.restore(); 
    };

    Sprite_Damage.prototype.update = function() {
        Sprite.prototype.update.call(this);
        if (this._duration > 0) {
            this._duration--;
            this.processAnimation();
        }
    };

    Sprite_Damage.prototype.processAnimation = function() {
        const cfg = this._config; 
        
        const playedFrames = this._maxDuration - this._duration;
        const entDur = cfg.entranceDuration;
        
        // Base Gravity for most animations
        if (cfg.entranceStyle !== 'fountain') {
            this.y += cfg.gravity;
        }

        if (playedFrames <= entDur) {
            const t = playedFrames / entDur; 
            this.applyEntrance(t, cfg);
        } else if (this._duration < 20) {
            const t = 1 - (this._duration / 20); 
            this.applyExit(t, cfg);
        } else {
            // Idle State behavior (post-entrance)
            if (cfg.entranceStyle === 'bounce') {
                 this.scale.x = 1;
                 this.scale.y = 1;
            }
            if (cfg.entranceStyle === 'zigzag') {
                 // Continue gentle weave
                 const t = playedFrames / 30;
                 this.x = this._initialX + Math.sin(t) * 10;
            }
            if (cfg.entranceStyle === 'pulse') {
                 // Gentle heartbeat
                 const t = playedFrames / 10;
                 const s = 1.0 + (Math.sin(t) * 0.1);
                 this.scale.x = s;
                 this.scale.y = s;
            }
            
            this.rotation = cfg.textRotation;
        }
    };

    Sprite_Damage.prototype.applyEntrance = function(t, cfg) {
        switch (cfg.entranceStyle) {
            case 'bounce':
                const easeVal = getEaseOutElastic(t);
                const maxScale = globalSettings.popScale;
                if (t < 1) {
                    let s = maxScale - ((maxScale - 1.0) * easeVal);
                    if (s < 1.0) s = 1.0; 
                    this.scale.x = easeVal * 1.0;
                    this.scale.y = easeVal * 1.0;
                }
                break;

            case 'zoom':
                const zoomVal = getEaseOutQuad(t);
                this.scale.x = zoomVal;
                this.scale.y = zoomVal;
                break;
            
            case 'boom':
                const boomVal = getEaseOutBack(t);
                // Start huge, shrink to 1
                const startScale = 2.5;
                const currentScale = startScale - ((startScale - 1) * boomVal);
                this.scale.x = currentScale;
                this.scale.y = currentScale;
                this.opacity = t * 255;
                break;

            case 'spiral':
                const sVal = getEaseOutQuad(t);
                this.scale.x = sVal;
                this.scale.y = sVal;
                this.rotation = (1 - sVal) * Math.PI * 2; 
                break;

            case 'expand':
                const eVal = getEaseOutElastic(t);
                this.scale.x = eVal;
                this.scale.y = 1.0;
                break;

            case 'slide':
                const slideStart = 30;
                const slideCurrent = slideStart * (1 - getEaseOutQuad(t));
                this.y = (this._initialY + slideCurrent); 
                this.opacity = t * 255;
                break;

            case 'zigzag':
                // Move up and wave
                const zStart = 30;
                const zCurrent = zStart * (1 - t);
                this.y = (this._initialY + zCurrent) - (t * 20); // Float up
                this.x = this._initialX + (Math.sin(t * Math.PI * 4) * 15);
                this.opacity = t * 255;
                break;

            case 'drop':
                const dropVal = getEaseOutBounce(t);
                const dropStart = -60;
                const yPos = dropStart + (dropVal * 60);
                this.y = this._initialY + yPos;
                this.opacity = t * 255;
                break;
            
            case 'fountain':
                // Parabolic arc
                const gravity = 0.8;
                const velocityY = -12; // Shoot up fast
                const velocityX = 2 * this._directionX;
                
                const frame = t * cfg.entranceDuration; // Current frame in entrance
                
                // y = v0*t + 0.5*g*t^2
                const newY = (velocityY * frame) + (0.5 * gravity * frame * frame);
                const newX = (velocityX * frame);
                
                this.y = this._initialY + newY;
                this.x = this._initialX + newX;
                this.opacity = Math.min(255, t * 500);
                break;

            case 'shake':
                this.x = this._initialX + (Math.random() * 10 - 5);
                this.opacity = t * 255; 
                if (t >= 0.9) this.x = this._initialX;
                break;
                
            case 'pulse':
                this.opacity = t * 255;
                this.scale.x = t;
                this.scale.y = t;
                break;
        }
    };

    Sprite_Damage.prototype.applyExit = function(t, cfg) {
        switch (cfg.exitStyle) {
            case 'fade':
                this.opacity = 255 * (1 - t);
                break;

            case 'zoomout':
                this.scale.x = 1 + t;
                this.scale.y = 1 + t;
                this.opacity = 255 * (1 - t);
                break;

            case 'flyup':
                this.y -= t * 2; 
                this.opacity = 255 * (1 - t);
                break;

            case 'falldown':
                this.y += t * 5; 
                this.opacity = 255 * (1 - t);
                this.scale.x = 1 - (t * 0.5); 
                this.scale.y = 1 + (t * 0.5); 
                break;

            case 'spin':
                this.rotation += 0.2;
                this.scale.x = 1 - t;
                this.scale.y = 1 - t;
                this.opacity = 255 * (1 - t);
                break;

            case 'implode':
                const iScale = 1 - getEaseOutQuad(t);
                this.scale.x = iScale;
                this.scale.y = iScale;
                this.opacity = 255; 
                if (t > 0.9) this.opacity = 0;
                break;
        }
    };

    Sprite_Damage.prototype.isPlaying = function() {
        return this._duration > 0;
    };
})();