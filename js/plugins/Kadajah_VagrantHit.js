/*:
 * @target MZ
 * @plugindesc [v4.0] Vagrant Story Targeting - Precision, FX, Breaks & Layers.
 * @author Kadajah
 *
 * @help Kadajah_VagrantHit.js
 * 
 * ============================================================================
 * OVERVIEW
 * ============================================================================
 * This plugin introduces a "Vagrant Story" style targeting system. 
 * When a player attacks an enemy, the game zooms in, dims the background, 
 * and opens a sub-menu allowing the player to target specific body parts 
 * (Head, Arms, Legs, Core, etc.).
 * 
 * Each body part can have its own Hitbox, Damage Multiplier, Accuracy Modifier,
 * Break Limits, and visual Overlays that visually shatter when destroyed.
 *
 * ============================================================================
 * WHAT'S NEW IN v4.0
 * ============================================================================
 * - Part Overlays: Bind images to body parts that change when damaged and 
 *   shatter physically when the part is broken!
 *
 * ============================================================================
 * HOW TO USE (ENEMY NOTE TAGS)
 * ============================================================================
 * The plugin uses JSON format inside the <VagrantHit> tags in the Enemy's 
 * Note box. You MUST use valid JSON format (double quotes for keys/strings).
 * 
 * Basic Example:
 * ----------------------------------------------------------------------------
 * <VagrantHit>
 * [
 *   {
 *     "name": "Head",
 *     "rect": [0, -60, 40, 40],
 *     "rate": 1.5,
 *     "hitMod": -15,
 *     "iconIndex": 15
 *   },
 *   {
 *     "name": "Body",
 *     "rect": [0, 10, 60, 80],
 *     "rate": 1.0,
 *     "hitMod": 0,
 *     "iconIndex": 16
 *   }
 * ]
 * </VagrantHit>
 *
 * ============================================================================
 * JSON PROPERTIES EXPLAINED
 * ============================================================================
 * --- Basic Stats ---
 * "name"        : (String) The name of the body part shown in the menu.
 * "rect"        : (Array) [X, Y, Width, Height] of the Hitbox relative to the 
 *                 enemy's center.
 * "rate"        : (Float) Damage multiplier. (e.g., 1.5 = +50% damage).
 * "hitMod"      : (Int) Accuracy modifier. (e.g., -20 = 20% harder to hit).
 * "iconIndex"   : (Int) Icon ID displayed next to the part's name.
 * "offsetX"     : (Int) Fine-tunes the X position of the hitbox.
 * "offsetY"     : (Int) Fine-tunes the Y position of the hitbox.
 *
 * --- Break System ---
 * "breakLimit"  : (Int) % of Enemy's Max HP needed to break this part.
 *                 (e.g., 30 means it breaks after taking 30% of max HP).
 * "breakStateId": (Int) State applied to the enemy when this part breaks.
 * "breakRate"   : (Float) New damage multiplier AFTER the part is broken.
 * "breakHitMod" : (Int) New accuracy modifier AFTER the part is broken.
 *
 * --- Overlay System (Requires Images in img/pictures/) ---
 * "overlayImg"      : (String) Image filename attached to this body part.
 * "overlayOpacity"  : (Int) 0-255 Opacity of the normal overlay.
 * "damagedImg"      : (String) Image filename shown when heavily damaged.
 * "damageThreshold" : (Int) % of "breakLimit" needed to show damagedImg.
 *                     (e.g., 50 means shows at half-way to breaking).
 * 
 * *Note: Overlays automatically scale to fit the enemy sprite! When a part 
 * is broken (reaches breakLimit), its overlay will physically shatter and fall.*
 *
 * ============================================================================
 * ADVANCED JSON EXAMPLE (WITH BREAKS & OVERLAYS)
 * ============================================================================
 * <VagrantHit>
 * [
 *   {
 *     "name": "Armored Shell",
 *     "rect": [0, 0, 100, 100],
 *     "rate": 0.5,
 *     "hitMod": 0,
 *     "breakLimit": 25,
 *     "breakStateId": 10,
 *     "breakRate": 1.2,
 *     "overlayImg": "Shell_Intact",
 *     "damagedImg": "Shell_Cracked",
 *     "damageThreshold": 50
 *   }
 * ]
 * </VagrantHit>
 * 
 * In this example: 
 * - The shell halves damage (0.5 rate). 
 * - It displays the "Shell_Intact.png" picture over the enemy.
 * - When the part takes damage equal to 12.5% of max HP (50% of the 25% limit),
 *   the image changes to "Shell_Cracked.png".
 * - When it takes 25% of max HP, it breaks, applying State 10, shattering the 
 *   image, and changing the damage rate to 1.2 (+20% damage).
 *
 * ============================================================================
 * PLUGIN PARAMETERS OVERVIEW
 * ============================================================================
 * - Visual Marker 3D: Change the rotating cursor shape (Sphere, Cube, etc.).
 * - Hitbox Style: Change the target box (Rect, Bracket, Crosshair, Circle).
 * - HP Bars: Toggle mini HP bars under body parts and the main total HP bar.
 * - Scene FX: Add Camera Zooms, Screen Dimming, and Background Filters 
 *   (Blur, Glitch, Scanlines, NightVision, Pixelate) during selection.
 * - Offsets: Reposition the selection menu globally if it hides the monster.
 *
 * ============================================================================
 * TERMS OF USE
 * ============================================================================
 * Free for commercial and non-commercial use.
 * Credit "Kadajah" in your project.
 *
 * ============================================================================
 * PARAMETERS
 * ============================================================================
 * @param --- VISUAL MARKER 3D ---
 * 
 * @param MarkerShape
 * @parent --- VISUAL MARKER 3D ---
 * @text 3D Marker Shape
 * @type select
 * @option Sphere
 * @option Cube
 * @option Pyramid
 * @option DoubleRing
 * @default Sphere
 * 
 * @param MarkerColor
 * @parent --- VISUAL MARKER 3D ---
 * @text Marker Color
 * @default #00FF00
 *
 * @param GlobeThickness
 * @parent --- VISUAL MARKER 3D ---
 * @text Globe Line Thickness
 * @type number
 * @min 1
 * @default 1
 * 
 * @param --- HITBOX STYLE ---
 * 
 * @param HitboxShape
 * @parent --- HITBOX STYLE ---
 * @text Hitbox Shape
 * @type select
 * @option Rect
 * @option Circle
 * @option Bracket
 * @option Crosshair
 * @default Rect
 * 
 * @param HitboxColor
 * @parent --- HITBOX STYLE ---
 * @text Hitbox Border Color
 * @default #FF0000
 * 
 * @param HitboxFillColor
 * @parent --- HITBOX STYLE ---
 * @text Hitbox Fill (RGBA)
 * @default rgba(255, 0, 0, 0.15)
 * 
 * @param HitboxGlow
 * @parent --- HITBOX STYLE ---
 * @text Hitbox Glow/Blur
 * @type number
 * @default 0
 * 
 * @param LineThickness
 * @parent --- HITBOX STYLE ---
 * @text Hitbox Border Thickness
 * @type number
 * @min 1
 * @default 2
 * 
 * @param ShowConnector
 * @parent --- HITBOX STYLE ---
 * @text Show Connector Line
 * @type boolean
 * @default true
 * 
 * @param ConnectorColor
 * @parent --- HITBOX STYLE ---
 * @text Connector Color
 * @default #FFFFFF
 *
 * @param ConnectorThickness
 * @parent --- HITBOX STYLE ---
 * @text Connector Thickness
 * @type number
 * @min 1
 * @default 1
 * 
 * * @param --- HP BARS (VAGRANT MODE) ---
 * 
 * @param ShowTotalHpBar
 * @parent --- HP BARS (VAGRANT MODE) ---
 * @text Show Total Enemy HP Bar
 * @type boolean
 * @default true
 *
 * @param ShowPartHpBar
 * @parent --- HP BARS (VAGRANT MODE) ---
 * @text Show Part HP Bar
 * @desc Shows a mini HP bar for parts with a Break Limit.
 * @type boolean
 * @default true
 *
 * @param HpBarColor1
 * @parent --- HP BARS (VAGRANT MODE) ---
 * @text Total HP Bar Color 1
 * @default #00ff00
 *
 * @param HpBarColor2
 * @parent --- HP BARS (VAGRANT MODE) ---
 * @text Total HP Bar Color 2
 * @default #008800
 * 
 * @param --- DAMAGE POPUP ---
 * 
 * @param PopupFontSize
 * @parent --- DAMAGE POPUP ---
 * @text Font Size
 * @type number
 * @default 32
 * 
 * @param PopupDuration
 * @parent --- DAMAGE POPUP ---
 * @text Duration (Frames)
 * @type number
 * @default 90
 * 
 * @param PopupOffsetY
 * @parent --- DAMAGE POPUP ---
 * @text Offset Y
 * @type number
 * @min -100
 * @max 100
 * @desc Vertical adjustment of the damage number position.
 * @default 0
 * 
 * @param PopupMotion
 * @parent --- DAMAGE POPUP ---
 * @text Motion Type
 * @type select
 * @option Rise
 * @option Fall
 * @option Static
 * @default Rise
 * 
 * @param PopupStartScale
 * @parent --- DAMAGE POPUP ---
 * @text Entrance Scale
 * @desc 0.0 to 1.0. Start smaller for a "pop-in" effect.
 * @default 0.5
 * 
 * @param PopupOutlineColor
 * @parent --- DAMAGE POPUP ---
 * @text Outline Color
 * @default rgba(0, 0, 0, 1)
 *
 * @param PopupCritColor
 * @parent --- DAMAGE POPUP ---
 * @text Critical Rate Color
 * @desc Color of "x1.5" text when rate is > 1.
 * @default #ffff00
 * 
 * @param --- BREAK SYSTEM ---
 * 
 * @param ShowBreakLog
 * @parent --- BREAK SYSTEM ---
 * @text Show Break in Log
 * @desc Show text message in battle log when a part breaks?
 * @type boolean
 * @default true
 * 
 * @param BreakText
 * @parent --- BREAK SYSTEM ---
 * @text Break Popup Text
 * @default BREAK!
 * 
 * @param BreakFontSize
 * @parent --- BREAK SYSTEM ---
 * @text Break Font Size
 * @type number
 * @default 40
 * 
 * @param BreakColor
 * @parent --- BREAK SYSTEM ---
 * @text Break Text Color
 * @default #ff5555
 * 
 * @param BreakOutline
 * @parent --- BREAK SYSTEM ---
 * @text Break Outline Color
 * @default #ffffff
 * 
 * @param BreakSE
 * @parent --- BREAK SYSTEM ---
 * @text Break Sound Effect
 * @desc Sound file name (SE) when popup appears.
 * @type file
 * @dir audio/se/
 * @default Collapse1
 * 
 * @param BreakVol
 * @parent --- BREAK SYSTEM ---
 * @text Break SE Volume
 * @type number
 * @min 0
 * @max 100
 * @default 90
 * 
 * @param BreakPitch
 * @parent --- BREAK SYSTEM ---
 * @text Break SE Pitch
 * @type number
 * @min 50
 * @max 150
 * @default 100
 * 
 * @param --- IMPACT FLASH ---
 * 
 * @param FlashType
 * @parent --- IMPACT FLASH ---
 * @text Flash Shape
 * @type select
 * @option None
 * @option Radial
 * @option Square
 * @option Ring
 * @default Radial
 * 
 * @param FlashColor
 * @parent --- IMPACT FLASH ---
 * @text Flash Color
 * @default #FF0000
 * 
 * @param FlashScale
 * @parent --- IMPACT FLASH ---
 * @text Flash Scale
 * @default 1.0
 * 
 * @param FlashOpacity
 * @parent --- IMPACT FLASH ---
 * @text Flash Opacity
 * @type number
 * @min 0
 * @max 255
 * @default 255
 * 
 * @param --- SCENE FX ---
 *
 * @param DimIntensity
 * @parent --- SCENE FX ---
 * @text Dim Background Intensity
 * @type number
 * @min 0
 * @max 255
 * @desc Black background opacity (0-255). Target stays above.
 * @default 180
 *
 * @param DimDuration
 * @parent --- SCENE FX ---
 * @text Fade In/Out Duration
 * @type number
 * @desc Duration in frames for dimmer transition.
 * @default 20
 * 
 * @param ZoomScale
 * @parent --- SCENE FX ---
 * @text Zoom Intensity
 * @default 1.4
 * 
 * @param FocusMode
 * @parent --- SCENE FX ---
 * @text Enable Focus Mode
 * @desc If true, backgrounds/others are filtered.
 * @type boolean
 * @default true
 * 
 * @param TargetGlow
 * @parent --- SCENE FX ---
 * @text Target Highlight Glow
 * @desc Adds brightness to the selected enemy?
 * @type boolean
 * @default true
 * 
 * @param FilterType
 * @parent --- SCENE FX ---
 * @text Background Effect
 * @type select
 * @option None
 * @option Blur
 * @option Pixelate
 * @option Chromatic
 * @option Vignette
 * @option Scanlines
 * @option Glitch
 * @option Sepia
 * @option Gray
 * @option Noise
 * @option NightVision
 * @default Blur
 * 
 * @param FilterStrength
 * @parent --- SCENE FX ---
 * @text Effect Intensity
 * @desc Strength of the chosen effect.
 * @default 8
 * 
 * @param --- IMPACT ANIMATION ---
 * 
 * @param ImpactAnimId
 * @parent --- IMPACT ANIMATION ---
 * @text Impact Animation ID
 * @type animation
 * @desc Animation played EXACTLY at the hitbox center.
 * @default 1
 *
 * @param --- OFFSETS ---
 * 
 * @param MenuOffsetX
 * @parent --- OFFSETS ---
 * @text Menu Offset X
 * @desc Horizontal offset for the part selection window.
 * @type number
 * @min -9999
 * @max 9999
 * @default 120
 *
 * @param MenuOffsetY
 * @parent --- OFFSETS ---
 * @text Menu Offset Y
 * @desc Vertical offset for the part selection window.
 * @type number
 * @min -9999
 * @max 9999
 * @default -80
 * 
 * @param GlobalHitboxOffX
 * @parent --- OFFSETS ---
 * @text Global Hitbox Offset X
 * @type number
 * @min -999
 * @default 20
 * 
 * @param GlobalHitboxOffY
 * @parent --- OFFSETS ---
 * @text Global Hitbox Offset Y
 * @type number
 * @min -999
 * @default -15
 * 
 * @param --- LOGGING ---
 * 
 * @param EnableCalcLog
 * @parent --- LOGGING ---
 * @text Enable Calc Log
 * @type boolean
 * @default true
 */

(() => {
    const pluginName = "Kadajah_VagrantHit";
    const parameters = PluginManager.parameters(pluginName);

    const pMarkerShape = parameters['MarkerShape'] || 'Sphere';
    const pMarkerColor = parameters['MarkerColor'] || '#00FF00';
    const pGlobeThickness = Number(parameters['GlobeThickness'] || 1);

    const pHitboxShape = parameters['HitboxShape'] || 'Rect';
    const pHitboxColor = parameters['HitboxColor'] || '#FF0000';
    const pHitboxFillColor = parameters['HitboxFillColor'] || 'rgba(255, 0, 0, 0.15)';
    const pHitboxGlow = Number(parameters['HitboxGlow'] || 0);
    const pLineThickness = Number(parameters['LineThickness'] || 2);
    const pShowConnector = parameters['ShowConnector'] === 'true';
    const pConnectorColor = parameters['ConnectorColor'] || '#FFFFFF';
    const pConnectorThickness = Number(parameters['ConnectorThickness'] || 1);

    const pPopupFontSize = Number(parameters['PopupFontSize'] || 32);
    const pPopupDuration = Number(parameters['PopupDuration'] || 90);
    const pPopupOffsetY = Number(parameters['PopupOffsetY'] || 0);
    const pPopupMotion = parameters['PopupMotion'] || 'Rise';
    const pPopupStartScale = parseFloat(parameters['PopupStartScale'] || 0.5);
    const pPopupOutlineColor = parameters['PopupOutlineColor'] || 'rgba(0, 0, 0, 1)';
    const pPopupCritColor = parameters['PopupCritColor'] || '#ffff00';

    const pShowBreakLog = parameters['ShowBreakLog'] === 'true';
    const pBreakText = parameters['BreakText'] || "BREAK!";
    const pBreakFontSize = Number(parameters['BreakFontSize'] || 40);
    const pBreakColor = parameters['BreakColor'] || "#ff5555";
    const pBreakOutline = parameters['BreakOutline'] || "#ffffff";
    const pBreakSE = parameters['BreakSE'] || "Collapse1";
    const pBreakVol = Number(parameters['BreakVol'] || 90);
    const pBreakPitch = Number(parameters['BreakPitch'] || 100);

    const pFlashType = parameters['FlashType'] || 'Radial';
    const pFlashColor = parameters['FlashColor'] || '#FF0000';
    const pFlashScale = parseFloat(parameters['FlashScale'] || 1.0);
    const pFlashOpacity = Number(parameters['FlashOpacity'] || 255);

    const pDimIntensity = Number(parameters['DimIntensity'] || 180);
    const pDimDuration = Number(parameters['DimDuration'] || 20);
    const pZoomScale = parseFloat(parameters['ZoomScale'] || 1.4);
    const pFocusMode = parameters['FocusMode'] === 'true';
    const pTargetGlow = parameters['TargetGlow'] === 'true';
    const pFilterType = parameters['FilterType'] || 'Blur';
    const pFilterStrength = Number(parameters['FilterStrength'] || 8);

    const pImpactAnimId = Number(parameters['ImpactAnimId'] || 0);

    const pMenuOffsetX = Number(parameters['MenuOffsetX'] || 120);
    const pMenuOffsetY = Number(parameters['MenuOffsetY'] || -80);
    const pGlobalOffX = Number(parameters['GlobalHitboxOffX'] || 0);
    const pGlobalOffY = Number(parameters['GlobalHitboxOffY'] || 0);

    const pEnableCalcLog = parameters['EnableCalcLog'] === 'true';

    const pShowTotalHpBar = parameters['ShowTotalHpBar'] === 'true';
    const pShowPartHpBar = parameters['ShowPartHpBar'] === 'true';
    const pHpBarColor1 = parameters['HpBarColor1'] || '#00ff00';
    const pHpBarColor2 = parameters['HpBarColor2'] || '#008800';



    const hexToRgb = (hex) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 255, g: 0, b: 0 };
    };

    const _vagrantFilterCache = {};

    class CustomPixelateFilter extends PIXI.Filter {
        constructor(size = 10) {
            const vertex = `attribute vec2 aVertexPosition; attribute vec2 aTextureCoord; uniform mat3 projectionMatrix; varying vec2 vTextureCoord; void main(void) { gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0); vTextureCoord = aTextureCoord; }`;
            const fragment = `varying vec2 vTextureCoord; uniform sampler2D uSampler; uniform float uSize; uniform vec4 filterArea; void main(void) { vec2 coord = vTextureCoord * filterArea.xy; vec2 pixel = vec2(uSize, uSize); vec2 mappedCoord = (floor(coord / pixel) * pixel) + (pixel / 2.0); gl_FragColor = texture2D(uSampler, mappedCoord / filterArea.xy); }`;
            super(vertex, fragment, { uSize: size });
        }
        set size(value) { this.uniforms.uSize = value; }
    }

    class CustomChromaticFilter extends PIXI.Filter {
        constructor(offset = 0.005) {
            const fragment = `varying vec2 vTextureCoord; uniform sampler2D uSampler; uniform float uOffset; void main(void) { vec2 rOffset = vec2(uOffset, 0.0); vec2 gOffset = vec2(0.0, 0.0); vec2 bOffset = vec2(-uOffset, 0.0); vec4 cr = texture2D(uSampler, vTextureCoord + rOffset); vec4 cg = texture2D(uSampler, vTextureCoord + gOffset); vec4 cb = texture2D(uSampler, vTextureCoord + bOffset); gl_FragColor = vec4(cr.r, cg.g, cb.b, cg.a); }`;
            super(null, fragment, { uOffset: offset });
        }
    }

    class CustomVignetteFilter extends PIXI.Filter {
        constructor(strength = 0.5) {
            const fragment = `varying vec2 vTextureCoord; uniform sampler2D uSampler; uniform float uStrength; void main(void) { vec4 color = texture2D(uSampler, vTextureCoord); float dist = distance(vTextureCoord, vec2(0.5, 0.5)); color.rgb *= (1.0 - dist * uStrength); gl_FragColor = color; }`;
            super(null, fragment, { uStrength: strength });
        }
    }

    class CustomScanlineFilter extends PIXI.Filter {
        constructor(strength = 0.5) {
            const fragment = `varying vec2 vTextureCoord; uniform sampler2D uSampler; uniform float uStrength; uniform vec4 filterArea; void main(void) { vec4 color = texture2D(uSampler, vTextureCoord); float count = filterArea.y * 0.5; vec2 sl = vec2(0.0, 4.0); float scanline = sin(vTextureCoord.y * count) * uStrength; color.rgb -= scanline; gl_FragColor = color; }`;
            super(null, fragment, { uStrength: strength });
        }
    }

    class CustomGlitchFilter extends PIXI.Filter {
        constructor(strength = 0.5) {
            const fragment = `varying vec2 vTextureCoord; uniform sampler2D uSampler; uniform float uStrength; uniform float uTime; float rand(vec2 co) { return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453); } void main(void) { vec2 uv = vTextureCoord; float noise = rand(vec2(0.0, floor(uv.y * 10.0) + uTime)); float shift = (noise - 0.5) * uStrength * 0.1; if(rand(vec2(uTime, 0.0)) > 0.9) { uv.x += shift; } vec4 color = texture2D(uSampler, uv); if(rand(vec2(uTime + 0.1, 0.0)) > 0.95) { color.g = texture2D(uSampler, uv + vec2(0.01, 0.0)).g; color.b = texture2D(uSampler, uv - vec2(0.01, 0.0)).b; } gl_FragColor = color; }`;
            super(null, fragment, { uStrength: strength, uTime: 0.0 });
        }
        apply(filterManager, input, output, clear) {
            this.uniforms.uTime += 0.1;
            filterManager.applyFilter(this, input, output, clear);
        }
    }

    const getCachedFilter = (type, strength) => {
        const key = type + "_" + strength;
        if (_vagrantFilterCache[key]) {
            return _vagrantFilterCache[key];
        }

        let filter = null;
        if (type === 'Blur') {
            filter = new PIXI.filters.BlurFilter();
            filter.strength = strength;
        } else if (type === 'Pixelate') {
            filter = new CustomPixelateFilter(Math.max(2, strength));
        } else if (type === 'Chromatic') {
            filter = new CustomChromaticFilter(strength / 1000);
        } else if (type === 'Vignette') {
            filter = new CustomVignetteFilter(1.5);
        } else if (type === 'Scanlines') {
            filter = new CustomScanlineFilter(0.3);
        } else if (type === 'Glitch') {
            filter = new CustomGlitchFilter(1.0);
        } else if (type === 'Sepia') {
            filter = new PIXI.filters.ColorMatrixFilter();
            filter.sepia(false);
        } else if (type === 'NightVision') {
            filter = new PIXI.filters.ColorMatrixFilter();
            filter.matrix = [0, 0, 0, 0, 0, 0, 1.2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0];
        }

        if (filter) {
            _vagrantFilterCache[key] = filter;
        }
        return filter;
    };

const getHitboxScreenPosition = (battler) => {
        const part = BattleManager._vagrantTargetPart;
        if (!part || !part.rect || battler !== BattleManager._vagrantTargetEnemy) return null;

        const scene = SceneManager._scene;
        if (!(scene instanceof Scene_Battle) || !scene._spriteset) return null;

        let sprite = scene.findEnemySprite(battler);
        if (!sprite) return null;

        const targetBitmap = (sprite._mainSprite && sprite._mainSprite.bitmap) ? sprite._mainSprite : sprite;
        if (!targetBitmap || !targetBitmap.bitmap || !targetBitmap.bitmap.isReady()) return null;

        const fw = (targetBitmap.frame && targetBitmap.frame.width > 0) ? targetBitmap.frame.width : targetBitmap.bitmap.width;
        const fh = (targetBitmap.frame && targetBitmap.frame.height > 0) ? targetBitmap.frame.height : targetBitmap.bitmap.height;
        if (fw === 0 || fh === 0) return null;
        
        const anchorX = targetBitmap.anchor ? targetBitmap.anchor.x : 0.5;
        const anchorY = targetBitmap.anchor ? targetBitmap.anchor.y : 1.0;
        const scaleX = Math.abs(sprite.scale.x);
        const scaleY = Math.abs(sprite.scale.y);

        const topLeftX = sprite.x - (fw * anchorX * scaleX);
        const topLeftY = sprite.y - (fh * anchorY * scaleY);

        const boxCenterX = (part.rect[0] + (part.rect[2] / 2)) * scaleX;
        const boxCenterY = (part.rect[1] + (part.rect[3] / 2)) * scaleY;

        const baseX = topLeftX + boxCenterX + pGlobalOffX + (part.offsetX || 0);
        const baseY = topLeftY + boxCenterY + pGlobalOffY + (part.offsetY || 0);

        const zoom = $gameScreen.zoomScale();
        const zx = $gameScreen.zoomX();
        const zy = $gameScreen.zoomY();
        const shake = $gameScreen.shake();

        const screenX = (baseX - zx) * zoom + zx + shake;
        const screenY = (baseY - zy) * zoom + zy;

        return { x: screenX, y: screenY };
    };


    const CALC_LOG = (title, details) => {
        if (!pEnableCalcLog) return;
        console.group(`%c[VAGRANT] ${title}`, "color: #00ff00;");
        details.forEach(d => console.log(d));
        console.groupEnd();
    };

    const _DataManager_extractMetadata = DataManager.extractMetadata;
    DataManager.extractMetadata = function (data) {
        _DataManager_extractMetadata.call(this, data);
        if (data.note && data.note.includes('<VagrantHit>')) {
            try {
                const regex = /<VagrantHit>([\s\S]*?)<\/VagrantHit>/i;
                const match = data.note.match(regex);
                if (match) data.vagrantParts = JSON.parse(match[1]);
            } catch (e) {
                console.error("Vagrant JSON Error:", e);
                data.vagrantParts = [];
            }
        }
    };

    const _Game_Enemy_setup = Game_Enemy.prototype.setup;
    Game_Enemy.prototype.setup = function (enemyId, x, y) {
        _Game_Enemy_setup.call(this, enemyId, x, y);
        this._vagrantPartDamage = {};
        this._vagrantBrokenParts = {};
        this._vagrantJustBroken = false;
    };

    BattleManager._vagrantTargetPart = null;
    BattleManager._vagrantTargetEnemy = null;
    BattleManager._isVagrantOpen = false;

    BattleManager.setVagrantTarget = function (enemy, partData) {
        this._vagrantTargetEnemy = enemy;
        this._vagrantTargetPart = partData;
    };

    BattleManager.clearVagrantTarget = function () {
        this._vagrantTargetEnemy = null;
        this._vagrantTargetPart = null;
        this._isVagrantOpen = false;
    };

    function showBreakPopup(x, y) {
        if (pBreakSE) {
            AudioManager.playSe({
                name: pBreakSE,
                volume: pBreakVol,
                pitch: pBreakPitch,
                pan: 0
            });
        }

        const sprite = new Sprite_VagrantPopup("BREAK", 1.0, x, y);
        sprite.bitmap.clear();
        sprite.bitmap.fontSize = pBreakFontSize;
        sprite.bitmap.fontFace = "Verdana";
        sprite.bitmap.fontItalic = true;
        sprite.bitmap.textColor = pBreakColor;
        sprite.bitmap.outlineColor = pBreakOutline;
        sprite.bitmap.outlineWidth = 4;
        sprite.bitmap.drawText(pBreakText, 0, 0, 240, 80, "center");
        SceneManager._scene.addChild(sprite);
    }

    const _Game_Action_makeDamageValue = Game_Action.prototype.makeDamageValue;
    Game_Action.prototype.makeDamageValue = function (target, critical) {
        let value = _Game_Action_makeDamageValue.call(this, target, critical);
        target._vagrantLastRate = null;

        if (this._vagrantPart && target.index() === this._vagrantEnemyIndex) {
            const originalValue = value;
            const parts = target.enemy().vagrantParts;
            const partIndex = parts.indexOf(this._vagrantPart);

            let rate = this._vagrantPart.rate || 1.0;
            if (target._vagrantBrokenParts[partIndex] && this._vagrantPart.breakRate !== undefined) {
                rate = this._vagrantPart.breakRate;
            }

            value = Math.floor(value * rate);
            target._vagrantLastRate = rate;

            BattleManager._vagrantTargetPart = this._vagrantPart;
            BattleManager._vagrantTargetEnemy = target;

            CALC_LOG("DAMAGE", [`Part: ${this._vagrantPart.name}`, `Original: ${originalValue}`, `Rate: x${rate}`, `Final: ${value}`]);
        }
        return value;
    };

    const _Game_Action_itemHit = Game_Action.prototype.itemHit;
    Game_Action.prototype.itemHit = function (target) {
        let rate = _Game_Action_itemHit.call(this, target);

        if (this._vagrantPart && target.index() === this._vagrantEnemyIndex) {
            const originalRate = rate;
            const parts = target.enemy().vagrantParts;
            const partIndex = parts.indexOf(this._vagrantPart);

            let mod = this._vagrantPart.hitMod || 0;
            if (target._vagrantBrokenParts[partIndex] && this._vagrantPart.breakHitMod !== undefined) {
                mod = this._vagrantPart.breakHitMod;
            }

            rate += (mod / 100);

            CALC_LOG("ACCURACY", [`Part: ${this._vagrantPart.name}`, `Base: ${(originalRate * 100).toFixed(1)}%`, `Mod: ${mod}%`, `Final: ${(rate * 100).toFixed(1)}%`]);
        }
        return rate;
    };

    const _Game_Action_executeHpDamage = Game_Action.prototype.executeHpDamage;
    Game_Action.prototype.executeHpDamage = function (target, value) {
        _Game_Action_executeHpDamage.call(this, target, value);

        if (value > 0 && this._vagrantPart && target.index() === this._vagrantEnemyIndex) {

            const parts = target.enemy().vagrantParts;
            const partIndex = parts.indexOf(this._vagrantPart);

            if (partIndex >= 0) {
                const part = this._vagrantPart;

                if (!target._vagrantPartDamage[partIndex]) target._vagrantPartDamage[partIndex] = 0;

                target._vagrantPartDamage[partIndex] += value;

                if (part.breakLimit > 0 && !target._vagrantBrokenParts[partIndex]) {
                    const limitDamage = Math.floor(target.mhp * (part.breakLimit / 100));

                    if (target._vagrantPartDamage[partIndex] >= limitDamage) {
                        target._vagrantBrokenParts[partIndex] = true;
                        target._vagrantJustBroken = true;

                        if (part.breakStateId && part.breakStateId > 0) {
                            const state = $dataStates[part.breakStateId];
                            if (state && !target.isStateAffected(part.breakStateId)) {
                                target.addState(part.breakStateId);

                                if (pShowBreakLog && SceneManager._scene._logWindow) {
                                    SceneManager._scene._logWindow.push('addText', `<BREAK> The ${part.name} was destroyed!`);
                                    SceneManager._scene._logWindow.push('addText', `${target.name()} is affected by ${state.name}!`);
                                }
                            }
                        } else if (pShowBreakLog && SceneManager._scene._logWindow) {
                            SceneManager._scene._logWindow.push('addText', `<BREAK> The ${part.name} was destroyed!`);
                        }
                    }
                }
            }
        }
    };

    const _Scene_Battle_createAllWindows = Scene_Battle.prototype.createAllWindows;
    Scene_Battle.prototype.createAllWindows = function () {
        _Scene_Battle_createAllWindows.call(this);
        this.createVagrantWindows();
        this._vagrantDimmerTargetOpacity = 0;
        this._vagrantDimmerCurrentOpacity = 0;
    };

    Scene_Battle.prototype.createVagrantWindows = function () {
        if (this._spriteset) {
            this._spriteset.createVagrantDimmer();
        }

        this._vagrantVisualWindow = new Window_VagrantVisual(new Rectangle(0, 0, Graphics.boxWidth, Graphics.boxHeight));
        this.addWindow(this._vagrantVisualWindow);

        this._vagrantSelectWindow = new Window_VagrantSelect(new Rectangle(0, 0, 260, 340));
        this._vagrantSelectWindow.setHandler("ok", this.onVagrantOk.bind(this));
        this._vagrantSelectWindow.setHandler("cancel", this.onVagrantCancel.bind(this));
        this._vagrantSelectWindow.setVisualWindow(this._vagrantVisualWindow);
        this.addWindow(this._vagrantSelectWindow);
    };

    Scene_Battle.prototype.findEnemySprite = function (battler) {
        if (!this._spriteset) return null;
        if (this._spriteset._enemySprites) {
            return this._spriteset._enemySprites.find(s => s._battler === battler);
        }
        return null;
    };

    const _Scene_Battle_update = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function () {
        _Scene_Battle_update.call(this);
        this.updateVagrantDimmer();

        if (BattleManager._isVagrantOpen && this._spriteset && this._spriteset._vagrantFocusSprite) {
            this._spriteset.enforceVagrantFocus();
        }
    };

    Scene_Battle.prototype.updateVagrantDimmer = function () {
        if (!this._spriteset) return;

        if (this._vagrantDimmerCurrentOpacity === this._vagrantDimmerTargetOpacity) return;

        const step = 255 / pDimDuration;

        if (this._vagrantDimmerCurrentOpacity < this._vagrantDimmerTargetOpacity) {
            this._vagrantDimmerCurrentOpacity = Math.min(this._vagrantDimmerCurrentOpacity + step, this._vagrantDimmerTargetOpacity);
        } else if (this._vagrantDimmerCurrentOpacity > this._vagrantDimmerTargetOpacity) {
            this._vagrantDimmerCurrentOpacity = Math.max(this._vagrantDimmerCurrentOpacity - step, this._vagrantDimmerTargetOpacity);
        }

        this._spriteset.setVagrantDimmerOpacity(this._vagrantDimmerCurrentOpacity);
    };

    const _Scene_Battle_onEnemyOk = Scene_Battle.prototype.onEnemyOk;
    Scene_Battle.prototype.onEnemyOk = function () {
        if (BattleManager._isVagrantOpen) return;

        const enemy = this._enemyWindow.enemy();
        if (!enemy) {
            _Scene_Battle_onEnemyOk.call(this);
            return;
        }

        if (enemy.isDead()) {
            SoundManager.playBuzzer();
            this._enemyWindow.activate();
            return;
        }

        const data = enemy.enemy();
        if (data.vagrantParts && data.vagrantParts.length > 0) {
            BattleManager._isVagrantOpen = true;

            this._enemyWindow.deactivate();
            this._enemyWindow.visible = false;
            this._statusWindow.hide();
            if (this._helpWindow) this._helpWindow.hide();

            const sprite = this.findEnemySprite(enemy);

            this._spriteset.setVagrantFocus(sprite);

            if (pFocusMode && pFilterType !== 'None') {
                const filter = getCachedFilter(pFilterType, pFilterStrength);
                this._spriteset.applyVagrantFilters(filter, sprite);
            }

            if (pTargetGlow && sprite) {
                const glow = new PIXI.filters.ColorMatrixFilter();
                glow.brightness(1.5, false);
                sprite._vagrantSavedFilters = sprite.filters;
                sprite.filters = [glow];
            }

            if (sprite) {
                const ex = enemy.screenX();
                const h = sprite.height || 64;
                const ey = enemy.screenY() - (h / 2);
                $gameScreen.startZoom(ex, ey, pZoomScale, 20);
            }
            this._vagrantDimmerTargetOpacity = pDimIntensity;

            this._vagrantVisualWindow.setup(enemy, sprite);
            this._vagrantSelectWindow.setup(enemy, sprite);

        } else {
            BattleManager.clearVagrantTarget();
            _Scene_Battle_onEnemyOk.call(this);
        }
    };

    Scene_Battle.prototype.onVagrantOk = function () {
        const part = this._vagrantSelectWindow.item();
        const enemy = this._vagrantSelectWindow._enemy;

        BattleManager.setVagrantTarget(enemy, part);

        const action = BattleManager.inputtingAction();
        if (action) {
            action.setTarget(enemy.index());
            action._vagrantPart = part;
            action._vagrantEnemyIndex = enemy.index();
        }

        this.closeVagrantMode();
        this.selectNextCommand();
    };

    Scene_Battle.prototype.onVagrantCancel = function () {
        BattleManager.clearVagrantTarget();
        this.closeVagrantMode();
        this._enemyWindow.visible = true;
        this._enemyWindow.activate();
        if (this._helpWindow) this._helpWindow.show();
    };

    Scene_Battle.prototype.closeVagrantMode = function () {
        $gameScreen.clearZoom();

        this._vagrantDimmerTargetOpacity = 0;
        this._spriteset.clearVagrantFocus();

        this._vagrantVisualWindow.visible = false;
        this._vagrantSelectWindow.visible = false;
        this._vagrantSelectWindow.deactivate();
        this._vagrantSelectWindow.close();

        this._statusWindow.show();
        BattleManager._isVagrantOpen = false;
    };

    Spriteset_Battle.prototype.createVagrantDimmer = function () {
        this._vagrantDimmer = new Sprite(new Bitmap(Graphics.boxWidth, Graphics.boxHeight));
        this._vagrantDimmer.bitmap.fillAll('black');
        this._vagrantDimmer.opacity = 0;
        this._vagrantDimmer.z = 100;
        this._battleField.addChild(this._vagrantDimmer);
    };

    Spriteset_Battle.prototype.setVagrantDimmerOpacity = function (op) {
        if (this._vagrantDimmer) this._vagrantDimmer.opacity = op;
    };

    Spriteset_Battle.prototype.setVagrantFocus = function (targetSprite) {
        if (!targetSprite || !this._vagrantDimmer) return;
        this._vagrantFocusSprite = targetSprite;
    };

    Spriteset_Battle.prototype.enforceVagrantFocus = function () {
        if (!this._vagrantFocusSprite || !this._vagrantDimmer) return;

        if (this._battleField.children[this._battleField.children.length - 2] !== this._vagrantDimmer) {
            this._battleField.removeChild(this._vagrantDimmer);
            this._battleField.addChild(this._vagrantDimmer);
        }

        if (this._battleField.children[this._battleField.children.length - 1] !== this._vagrantFocusSprite) {
            this._battleField.removeChild(this._vagrantFocusSprite);
            this._battleField.addChild(this._vagrantFocusSprite);
        }
    };

    Spriteset_Battle.prototype.clearVagrantFocus = function () {
        if (this._back1Sprite) this._back1Sprite.filters = [];
        if (this._back2Sprite) this._back2Sprite.filters = [];
        this._enemySprites.forEach(s => {
            if (s !== this._vagrantFocusSprite) s.filters = [];
        });

        if (this._vagrantFocusSprite) {
            this._vagrantFocusSprite.filters = this._vagrantFocusSprite._vagrantSavedFilters || [];
            this._vagrantFocusSprite._vagrantSavedFilters = null;
        }

        this._vagrantFocusSprite = null;
    };

    Spriteset_Battle.prototype.applyVagrantFilters = function (filter, targetSprite) {
        if (!filter) return;

        if (this._back1Sprite) this._back1Sprite.filters = [filter];
        if (this._back2Sprite) this._back2Sprite.filters = [filter];

        this._enemySprites.forEach(s => {
            if (s !== targetSprite) {
                s.filters = [filter];
            }
        });
    };

    class Window_VagrantVisual extends Window_Base {
        initialize(rect) {
            super.initialize(rect);
            this.opacity = 0;
            this.visible = false;
            this._enemy = null;
            this._sprite = null;
            this._rotation = 0;
            this._selectionIndex = 0;
        }

        setup(enemy, sprite) {
            this._enemy = enemy;
            this._sprite = sprite;
            this._rotation = 0;
            this.visible = true;
            this.refresh();
        }

        setSelectionIndex(index) {
            if (this._selectionIndex !== index) {
                this._selectionIndex = index;
                this.refresh();
            }
        }

        update() {
            super.update();
            if (this.visible && this._enemy) {
                this._rotation += 0.02;
                this.refresh();
            }
        }

        refresh() {
            this.contents.clear();
            if (!this._enemy || !this._sprite) return;

            const zoom = $gameScreen.zoomScale();
            const zx = $gameScreen.zoomX();
            const zy = $gameScreen.zoomY();
            const shake = $gameScreen.shake();

            let baseX = this._sprite.x;
            let baseY = this._sprite.y - ((this._sprite.height * Math.abs(this._sprite.scale.y)) / 2);

            let screenX = (baseX - zx) * zoom + zx + shake;
            let screenY = (baseY - zy) * zoom + zy;

            let uiOffsetX = this.padding !== undefined ? this.padding : 12;
            let uiOffsetY = this.padding !== undefined ? this.padding : 12;
            let node = this;
            while (node) {
                uiOffsetX += (node.x || 0);
                uiOffsetY += (node.y || 0);
                node = node.parent;
            }

            let ex = screenX - uiOffsetX;
            let ey = screenY - uiOffsetY;

            const w = this._sprite.width * Math.abs(this._sprite.scale.x);
            const h = this._sprite.height * Math.abs(this._sprite.scale.y);
            const diagonal = Math.sqrt((w * w) + (h * h)) / 2;
            const radius = (diagonal + 20) * zoom;

            this.draw3DMarker(ex, ey, radius);
            this.drawHitbox(); 
            if (pShowTotalHpBar) this.drawTotalHpBar(ex, ey, zoom);
        }

        draw3DMarker(cx, cy, r) {
            const ctx = this.contents.context;
            ctx.save();
            ctx.strokeStyle = pMarkerColor;

            if (pMarkerShape === 'Sphere') {
                this.drawRing(ctx, cx, cy, r, this._rotation, 0);
                this.drawRing(ctx, cx, cy, r, this._rotation, 1.5);
                this.drawRing(ctx, cx, cy, r, this._rotation + 1.0, 0.7);
            } else if (pMarkerShape === 'Cube') {
                this.drawCube(ctx, cx, cy, r * 0.7, this._rotation);
            } else if (pMarkerShape === 'Pyramid') {
                this.drawPyramid(ctx, cx, cy, r * 0.7, this._rotation);
            } else if (pMarkerShape === 'DoubleRing') {
                this.drawDoubleRing(ctx, cx, cy, r, this._rotation);
            }
            ctx.restore();
        }

        drawRing(ctx, cx, cy, r, angleX, angleY) {
            for (let i = 0; i < 360; i += 10) {
                const rad1 = i * (Math.PI / 180);
                const rad2 = (i + 10) * (Math.PI / 180);
                const p1 = this.project3D(cx, cy, r, rad1, angleX, angleY);
                const p2 = this.project3D(cx, cy, r, rad2, angleX, angleY);
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.globalAlpha = p1.z > 0 ? 0.3 : 1.0;
                ctx.lineWidth = p1.z > 0 ? 1 : pGlobeThickness;
                ctx.stroke();
            }
        }

        drawCube(ctx, cx, cy, size, rot) {
            const pts = [];
            [-1, 1].forEach(x => { [-1, 1].forEach(y => { [-1, 1].forEach(z => { pts.push({ x: x * size, y: y * size, z: z * size }); }); }); });
            const connections = [[0, 1], [1, 3], [3, 2], [2, 0], [4, 5], [5, 7], [7, 6], [6, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
            connections.forEach(pair => {
                const p1 = this.rotatePoint(pts[pair[0]], rot, rot * 0.5);
                const p2 = this.rotatePoint(pts[pair[1]], rot, rot * 0.5);
                ctx.beginPath();
                ctx.moveTo(cx + p1.x, cy + p1.y);
                ctx.lineTo(cx + p2.x, cy + p2.y);
                ctx.globalAlpha = 0.8;
                ctx.lineWidth = pGlobeThickness;
                ctx.stroke();
            });
        }

        drawPyramid(ctx, cx, cy, size, rot) {
            const top = { x: 0, y: -size, z: 0 };
            const base = [{ x: -size, y: size, z: -size }, { x: size, y: size, z: -size }, { x: size, y: size, z: size }, { x: -size, y: size, z: size }];
            const pTop = this.rotatePoint(top, rot, 0.5);
            const pBase = base.map(p => this.rotatePoint(p, rot, 0.5));
            for (let i = 0; i < 4; i++) {
                const p1 = pBase[i];
                const p2 = pBase[(i + 1) % 4];
                ctx.beginPath();
                ctx.moveTo(cx + p1.x, cy + p1.y);
                ctx.lineTo(cx + p2.x, cy + p2.y);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(cx + p1.x, cy + p1.y);
                ctx.lineTo(cx + pTop.x, cy + pTop.y);
                ctx.globalAlpha = 0.6;
                ctx.stroke();
            }
        }

        drawDoubleRing(ctx, cx, cy, r, rot) {
            ctx.globalAlpha = 0.5;
            ctx.lineWidth = pGlobeThickness;
            ctx.beginPath();
            ctx.ellipse(cx, cy, r * 0.5, r * 0.2, rot, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(cx, cy, r, r * 0.4, -rot, 0, Math.PI * 2);
            ctx.stroke();
        }

        rotatePoint(p, angleX, angleY) {
            let y = p.y; let z = p.z; let x = p.x;
            let ty = y * Math.cos(angleX) - z * Math.sin(angleX);
            let tz = z * Math.cos(angleX) + y * Math.sin(angleX);
            y = ty; z = tz;
            let tx = x * Math.cos(angleY) - z * Math.sin(angleY);
            let tz2 = z * Math.cos(angleY) + x * Math.sin(angleY);
            x = tx; z = tz2;
            return { x: x, y: y, z: z };
        }

        project3D(cx, cy, r, rad, angleX, angleY) {
            const x = Math.cos(rad) * r;
            const y = Math.sin(rad) * r;
            const z = 0;
            let tx = x * Math.cos(angleX) - z * Math.sin(angleX);
            let tz = z * Math.cos(angleX) + x * Math.sin(angleX);
            let ty = y;
            let ty2 = ty * Math.cos(angleY) - tz * Math.sin(angleY);
            let tz2 = tz * Math.cos(angleY) + ty * Math.sin(angleY);
            return { x: cx + tx, y: cy + ty2, z: tz2 };
        }

  drawHitbox() {
            const parts = this._enemy.enemy().vagrantParts;
            if (!parts || !parts[this._selectionIndex]) return;
            const part = parts[this._selectionIndex];

            if (!this._sprite) return;
            const sprite = this._sprite;
            const targetBitmap = (sprite._mainSprite && sprite._mainSprite.bitmap) ? sprite._mainSprite : sprite;
            if (!targetBitmap || !targetBitmap.bitmap || !targetBitmap.bitmap.isReady()) return;

            const fw = (targetBitmap.frame && targetBitmap.frame.width > 0) ? targetBitmap.frame.width : targetBitmap.bitmap.width;
            const fh = (targetBitmap.frame && targetBitmap.frame.height > 0) ? targetBitmap.frame.height : targetBitmap.bitmap.height;
            if (fw === 0 || fh === 0) return;
            
            const anchorX = targetBitmap.anchor ? targetBitmap.anchor.x : 0.5;
            const anchorY = targetBitmap.anchor ? targetBitmap.anchor.y : 1.0;
            const scaleX = Math.abs(sprite.scale.x);
            const scaleY = Math.abs(sprite.scale.y);

            const topLeftX = sprite.x - (fw * anchorX * scaleX);
            const topLeftY = sprite.y - (fh * anchorY * scaleY);

            const boxCenterX = (part.rect[0] + (part.rect[2] / 2)) * scaleX;
            const boxCenterY = (part.rect[1] + (part.rect[3] / 2)) * scaleY;

            const baseX = topLeftX + boxCenterX + pGlobalOffX + (part.offsetX || 0);
            const baseY = topLeftY + boxCenterY + pGlobalOffY + (part.offsetY || 0);

            const curZoom = $gameScreen.zoomScale();
            const zx = $gameScreen.zoomX();
            const zy = $gameScreen.zoomY();
            const shake = $gameScreen.shake();

            const screenX = (baseX - zx) * curZoom + zx + shake;
            const screenY = (baseY - zy) * curZoom + zy;

            let uiOffsetX = this.padding !== undefined ? this.padding : 12;
            let uiOffsetY = this.padding !== undefined ? this.padding : 12;
            let node = this;
            while (node) {
                uiOffsetX += (node.x || 0);
                uiOffsetY += (node.y || 0);
                node = node.parent;
            }

            const uiX = screenX - uiOffsetX;
            const uiY = screenY - uiOffsetY;

            // A escala da UI acompanha perfeitamente a câmera
            const uiW = part.rect[2] * scaleX * curZoom;
            const uiH = part.rect[3] * scaleY * curZoom;

            CALC_LOG("DRAW HITBOX UI", [
                `Part: ${part.name}`,
                `UI Offset Ignored: (${uiOffsetX}, ${uiOffsetY})`,
                `UI Pos Center: (${uiX.toFixed(2)}, ${uiY.toFixed(2)})`,
                `UI Size: ${uiW.toFixed(2)}x${uiH.toFixed(2)}`
            ]);

            const ctx = this.contents.context;
            ctx.save();
            ctx.strokeStyle = pHitboxColor;
            ctx.fillStyle = pHitboxFillColor;
            ctx.lineWidth = pLineThickness;

            if (pHitboxGlow > 0) {
                ctx.shadowBlur = pHitboxGlow;
                ctx.shadowColor = pHitboxColor;
            }

            if (pHitboxShape === 'Rect') {
                ctx.globalAlpha = 1.0;
                ctx.fillRect(uiX - (uiW / 2), uiY - (uiH / 2), uiW, uiH);
                ctx.strokeRect(uiX - (uiW / 2), uiY - (uiH / 2), uiW, uiH);
            } else if (pHitboxShape === 'Circle') {
                ctx.beginPath();
                const radius = Math.max(uiW, uiH) / 2;
                ctx.arc(uiX, uiY, radius, 0, 2 * Math.PI);
                ctx.fill();
                ctx.stroke();
            } else if (pHitboxShape === 'Bracket') {
                const hw = uiW / 2;
                const hh = uiH / 2;
                const len = Math.min(uiW, uiH) / 3;
                ctx.beginPath();
                ctx.moveTo(uiX - hw, uiY - hh + len);
                ctx.lineTo(uiX - hw, uiY - hh);
                ctx.lineTo(uiX - hw + len, uiY - hh);
                ctx.moveTo(uiX + hw - len, uiY - hh);
                ctx.lineTo(uiX + hw, uiY - hh);
                ctx.lineTo(uiX + hw, uiY - hh + len);
                ctx.moveTo(uiX - hw, uiY + hh - len);
                ctx.lineTo(uiX - hw, uiY + hh);
                ctx.lineTo(uiX - hw + len, uiY + hh);
                ctx.moveTo(uiX + hw - len, uiY + hh);
                ctx.lineTo(uiX + hw, uiY + hh);
                ctx.lineTo(uiX + hw, uiY + hh - len);
                ctx.fill();
                ctx.stroke();
                ctx.fillRect(uiX - (uiW / 2), uiY - (uiH / 2), uiW, uiH);
            } else if (pHitboxShape === 'Crosshair') {
                ctx.fillRect(uiX - (uiW / 2), uiY - (uiH / 2), uiW, uiH);
                ctx.beginPath();
                const r = Math.max(uiW, uiH) * 0.7;
                ctx.moveTo(uiX - r, uiY);
                ctx.lineTo(uiX + r, uiY);
                ctx.moveTo(uiX, uiY - r);
                ctx.lineTo(uiX, uiY + r);
                ctx.stroke();
            }

            if (pShowConnector) {
                ctx.shadowBlur = 0;
                ctx.beginPath();
                ctx.moveTo(uiX + (uiW / 2), uiY);
                ctx.lineTo(uiX + 30, uiY - 20);
                ctx.strokeStyle = pConnectorColor;
                ctx.lineWidth = pConnectorThickness;
                ctx.globalAlpha = 0.8;
                ctx.stroke();
            }
            if (pShowPartHpBar) this.drawPartHpBar(uiX, uiY, uiW, uiH, part, this._selectionIndex, curZoom);
            ctx.restore();
        }

        drawTotalHpBar(cx, cy, zoom) {
            const hpRate = this._enemy.hp / this._enemy.mhp;
            const width = 160;
            const height = 12;
            const x = cx - (width / 2);
            // Coloca a barra total um pouco abaixo do sprite do inimigo
            const y = cy + (this._sprite.height * zoom / 2) + 20; 
            
            const ctx = this.contents.context;
            ctx.fillStyle = "#000000";
            ctx.fillRect(x, y, width, height);
            
            const gradient = ctx.createLinearGradient(x, y, x + width, y);
            gradient.addColorStop(0, pHpBarColor2);
            gradient.addColorStop(1, pHpBarColor1);
            
            ctx.fillStyle = gradient;
            ctx.fillRect(x + 1, y + 1, (width - 2) * hpRate, height - 2);
            
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 14px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("HP", cx, y - 4);
        }

        drawPartHpBar(uiX, uiY, uiW, uiH, part, index, zoom) {
            if (!part.breakLimit || part.breakLimit <= 0) return; // Não desenha se não for quebrável
            
            const limitDamage = Math.floor(this._enemy.mhp * (part.breakLimit / 100));
            const currentDamage = this._enemy._vagrantPartDamage[index] || 0;
            
            let hpRate = 1.0 - (currentDamage / limitDamage);
            if (hpRate < 0) hpRate = 0;
            
            const width = Math.max(uiW, 40); // Largura mínima da barra
            const height = 6;
            const x = uiX - (width / 2);
            const y = uiY + (uiH / 2) + 5; // Fica coladinho embaixo da Hitbox
            
            const ctx = this.contents.context;
            ctx.fillStyle = "#000000";
            ctx.fillRect(x, y, width, height);
            
            // Usa vermelho/laranja para indicar a vida da parte
            const gradient = ctx.createLinearGradient(x, y, x + width, y);
            gradient.addColorStop(0, "#880000"); 
            gradient.addColorStop(1, "#ff5555");
            
            ctx.fillStyle = gradient;
            ctx.fillRect(x + 1, y + 1, (width - 2) * hpRate, height - 2);
        }
    }

    class Window_VagrantSelect extends Window_Command {
        initialize(rect) {
            super.initialize(rect);
            this._enemy = null;
            this._isVagrantWindow = true;
            this.openness = 0;
            this.visible = false;
            this.deactivate();
            this.setBackgroundType(2);
        }
        setVisualWindow(win) { this._visualWindow = win; }
        setup(enemy, sprite) {
            this._enemy = enemy;
            this.refresh();

            if (sprite) {
                const ex = enemy.screenX();
                const h = sprite.height || 64;
                const ey = enemy.screenY() - (h / 2);
                let mx = ex + pMenuOffsetX;
                let my = ey + pMenuOffsetY;
                if (mx + this.width > Graphics.boxWidth) mx = ex - pMenuOffsetX - this.width;
                if (my < 0) my = 0;
                if (my + this.height > Graphics.boxHeight) my = Graphics.boxHeight - this.height;
                this.x = mx;
                this.y = my;
            }

            this.visible = true;
            this.openness = 255;
            this.forceSelect(0);
            this.activate();
        }
        makeCommandList() {
            if (!this._enemy) return;
            const parts = this._enemy.enemy().vagrantParts;
            if (parts) {
                parts.forEach((p, i) => {
                    this.addCommand(p.name, 'part' + i, true, p);
                });
            }
        }
        item() { return this.currentExt(); }
        select(index) {
            super.select(index);
            if (index >= 0 && this._list[index]) {
                if (this._visualWindow) this._visualWindow.setSelectionIndex(index);
            }
        }
        drawItem(index) {
            const rect = this.itemLineRect(index);
            const part = this._list[index].ext;
            this.contents.paintOpacity = 160;
            this.contents.fillRect(rect.x, rect.y, rect.width, rect.height, "#000000");
            this.contents.paintOpacity = 255;
            if (index === this.index()) {
                this.changeTextColor(ColorManager.itemBackColor1());
                this.drawRect(rect.x + 1, rect.y + 1, rect.width - 2, rect.height - 2);
            }
            this.resetTextColor();
            let textX = rect.x + 5;
            if (part.iconIndex && part.iconIndex > 0) {
                this.drawIcon(part.iconIndex, textX, rect.y + 2);
                textX += ImageManager.iconWidth + 4;
            }
            this.drawText(part.name, textX, rect.y, 140, "left");
            const hitMod = part.hitMod > 0 ? "+" + part.hitMod : part.hitMod;
            const c = part.hitMod >= 0 ? ColorManager.systemColor() : ColorManager.deathColor();
            this.changeTextColor(c);
            this.drawText(`${hitMod}%`, rect.x, rect.y, rect.width - 5, "right");
        }
    }


    class Sprite_VagrantFlash extends Sprite {
        initialize() {
            super.initialize();
            this.bitmap = new Bitmap(100, 100);
            this.anchor.x = 0.5;
            this.anchor.y = 0.5;
            this.blendMode = 1;
            this.opacity = 0;
            this._scaleMod = 0.2;

            if (pFlashType === 'Radial') this.createRadialGradient();
            else if (pFlashType === 'Square') this.createSolidSquare();
            else if (pFlashType === 'Ring') this.createRing();

            this.setupFilter();
        }

        createRadialGradient() {
            const ctx = this.bitmap.context;
            const rgb = hexToRgb(pFlashColor);
            const colorStart = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)`;
            const colorEnd = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`;

            const grd = ctx.createRadialGradient(50, 50, 5, 50, 50, 45);
            grd.addColorStop(0, colorStart);
            grd.addColorStop(1, colorEnd);
            ctx.fillStyle = grd;
            ctx.fillRect(0, 0, 100, 100);
        }

        createSolidSquare() {
            this.bitmap.fillAll(pFlashColor);
        }

        createRing() {
            const ctx = this.bitmap.context;
            ctx.beginPath();
            ctx.arc(50, 50, 40, 0, 2 * Math.PI);
            ctx.strokeStyle = pFlashColor;
            ctx.lineWidth = 10;
            ctx.stroke();
        }

        setupFilter() {
            const blur = new PIXI.filters.BlurFilter();
            blur.strength = 8;
            this.filters = [blur];
        }

        setup(x, y) {
            this.x = x;
            this.y = y;
            this.scale.x = 0;
            this.scale.y = 0;
            this._targetScale = pFlashScale;

            this.opacity = pFlashOpacity;
        }

        update() {
            super.update();

            this.opacity -= 8;

            if (this.scale.x < this._targetScale + 0.5) {
                this.scale.x += this._scaleMod;
                this.scale.y += this._scaleMod;
            }

            if (this.opacity <= 0) {
                if (this.parent) this.parent.removeChild(this);
            }
        }
    }


    class Sprite_VagrantPopup extends Sprite {
        initialize(value, rate, x, y) {
            super.initialize();
            this.bitmap = new Bitmap(240, 80);
            this.x = x;
            this.y = y + pPopupOffsetY;
            this.anchor.x = 0.5;
            this.anchor.y = 0.5;
            this.z = 2000;
            this._duration = pPopupDuration;
            this._value = value;
            this._rate = rate;
            this._onComplete = null;

            this.setupBitmap();
            this.animateEntrance();
        }

        setCompletionHandler(func) {
            this._onComplete = func;
        }

        setupBitmap() {
            if (typeof this._value === 'number') {
                this.bitmap.clear();
                this.bitmap.fontSize = pPopupFontSize;
                this.bitmap.fontFace = $gameSystem.numberFontFace();
                this.bitmap.outlineColor = pPopupOutlineColor;
                this.bitmap.outlineWidth = 4;

                const stringDmg = String(Math.abs(this._value));
                const dmgWidth = this.bitmap.measureTextWidth(stringDmg);

                this.bitmap.textColor = ColorManager.damageColor(this._value > 0 ? 0 : 1);
                this.bitmap.drawText(stringDmg, 0, 0, 240, 80, "center");

                if (this._rate && this._rate !== 1.0) {
                    const rateText = "x" + Number(this._rate).toFixed(1);
                    this.bitmap.fontSize = Math.floor(pPopupFontSize * 0.6);
                    this.bitmap.textColor = this._rate > 1.0 ? pPopupCritColor : "#aaaaaa";
                    const offsetX = (240 / 2) + (dmgWidth / 2) + 5;
                    this.bitmap.drawText(rateText, offsetX, 10, 80, 40, "left");
                }
            } else {
                this.bitmap.clear();
                this.bitmap.drawText(this._value, 0, 0, 240, 80, "center");
            }
        }

        animateEntrance() {
            this.scale.x = pPopupStartScale;
            this.scale.y = pPopupStartScale;
            this.opacity = 0;

            this._dy = 0;
            if (pPopupMotion === 'Rise') this._dy = -4;
            else if (pPopupMotion === 'Fall') this._dy = 4;
        }

        update() {
            super.update();
            if (this._duration > 0) {
                this._duration--;

                if (this.scale.x < 1.0) {
                    this.scale.x += 0.1;
                    this.scale.y += 0.1;
                    this.opacity += 40;
                }

                this.y += this._dy;
                if (Math.abs(this._dy) > 0.2) this._dy *= 0.9;

                if (this._duration < 20) {
                    this.opacity -= 15;
                }
            } else {
                if (this._onComplete) {
                    this._onComplete();
                    this._onComplete = null;
                }
                if (this.parent) this.parent.removeChild(this);
            }
        }
    }

    const _Game_Battler_startDamagePopup = Game_Battler.prototype.startDamagePopup;
    Game_Battler.prototype.startDamagePopup = function () {
        if (BattleManager._vagrantTargetPart && this === BattleManager._vagrantTargetEnemy) {
            this._damagePopup = false;
            return;
        }
        _Game_Battler_startDamagePopup.call(this);
    };

    const _Window_BattleLog_displayHpDamage = Window_BattleLog.prototype.displayHpDamage;
    Window_BattleLog.prototype.displayHpDamage = function (target) {

        if (BattleManager._vagrantTargetPart && target === BattleManager._vagrantTargetEnemy) {

            const result = target.result();
            if (result.hpAffected) {
                const pos = getHitboxScreenPosition(target);

                if (pos && !isNaN(pos.x) && !isNaN(pos.y)) {
                    const rate = target._vagrantLastRate || 1.0;
                    const popup = new Sprite_VagrantPopup(result.hpDamage, rate, pos.x, pos.y);

                    if (target._vagrantJustBroken) {
                        if (!target.isDead()) {
                            popup.setCompletionHandler(() => {
                                showBreakPopup(pos.x, pos.y);
                            });
                        }
                        target._vagrantJustBroken = false;
                    }

                    SceneManager._scene.addChild(popup);
                }
            }

            const pos = getHitboxScreenPosition(target);
            if (pos && SceneManager._scene._spriteset) {
                if (pFlashType !== 'None') {
                    const flash = new Sprite_VagrantFlash();
                    flash.setup(pos.x, pos.y);
                    SceneManager._scene._spriteset._battleField.addChild(flash);
                }
                if (pImpactAnimId > 0) {
                    $gameTemp.requestAnimation([target], pImpactAnimId, false);
                }
            }

            target._vagrantLastRate = null;
        }

        _Window_BattleLog_displayHpDamage.call(this, target);
    };

    const _Sprite_Animation_updatePosition = Sprite_Animation.prototype.updatePosition;
    Sprite_Animation.prototype.updatePosition = function () {
        _Sprite_Animation_updatePosition.call(this);
        if (this._targets && this._targets[0]) {
            const t = this._targets[0];
            if (t._battler === BattleManager._vagrantTargetEnemy && BattleManager._vagrantTargetPart) {
                const pos = getHitboxScreenPosition(t._battler);
                if (pos) {
                    this.x = pos.x;
                    this.y = pos.y;
                    if (this._handle) {
                        this._handle.setLocation(this.x, this.y, 0);
                    }
                }
            }
        }
    };



    if (typeof Sprite_AnimationMV !== "undefined") {
        const _Sprite_AnimationMV_updatePosition = Sprite_AnimationMV.prototype.updatePosition;
        Sprite_AnimationMV.prototype.updatePosition = function () {
            _Sprite_AnimationMV_updatePosition.call(this);
            if (this._targets && this._targets[0]) {
                const t = this._targets[0];
                if (t._battler === BattleManager._vagrantTargetEnemy && BattleManager._vagrantTargetPart) {
                    const pos = getHitboxScreenPosition(t._battler);
                    if (pos) {
                        this.x = pos.x;
                        this.y = pos.y;
                    }
                }
            }
        };
    }

    const _Sprite_Enemy_setBattler = Sprite_Enemy.prototype.setBattler;
    Sprite_Enemy.prototype.setBattler = function (battler) {
        _Sprite_Enemy_setBattler.call(this, battler);
        this.createVagrantOverlays();
    };

    Sprite_Enemy.prototype.createVagrantOverlays = function () {
        if (this._vagrantOverlays) {
            this._vagrantOverlays.forEach(overlay => {
                if (overlay.parent) overlay.parent.removeChild(overlay);
            });
        }
        this._vagrantOverlays = [];

        if (!this._battler || !this._battler.isEnemy()) return;

        const parts = this._battler.enemy().vagrantParts;
        const targetSprite = this._mainSprite || this;

        if (parts && parts.length > 0) {
            parts.forEach((part, index) => {
                if (part.overlayImg || part.damagedImg) {
                    const overlay = new Sprite_VagrantOverlay(this._battler, part, index);
                    this._vagrantOverlays.push(overlay);
                    targetSprite.addChild(overlay); 
                }
            });
        }
    };

    const _Sprite_Enemy_updateMain = Sprite_Enemy.prototype.updateMain;
    Sprite_Enemy.prototype.updateMain = function () {
        _Sprite_Enemy_updateMain.call(this);
        if (this._vagrantOverlays) {
            this._vagrantOverlays.forEach(overlay => {
                overlay.updatePosition(this);
            });
        }
    };

    const _Window_Selectable_processCursorMove = Window_Selectable.prototype.processCursorMove;
    Window_Selectable.prototype.processCursorMove = function () {
        if (BattleManager._isVagrantOpen && !this._isVagrantWindow) return;
        _Window_Selectable_processCursorMove.call(this);
    };

    const _Window_Selectable_processHandling = Window_Selectable.prototype.processHandling;
    Window_Selectable.prototype.processHandling = function () {
        if (BattleManager._isVagrantOpen && !this._isVagrantWindow) return;
        _Window_Selectable_processHandling.call(this);
    };

    const _Window_Selectable_processTouch = Window_Selectable.prototype.processTouch;
    Window_Selectable.prototype.processTouch = function () {
        if (BattleManager._isVagrantOpen && !this._isVagrantWindow) return;
        _Window_Selectable_processTouch.call(this);
    };

   class Sprite_VagrantOverlay extends Sprite {
        initialize(enemy, partData, partIndex) {
            super.initialize();
            this._enemy = enemy;
            this._partData = partData;
            this._partIndex = partIndex;
            this._isVagrantOverlay = true;

            this._isShattering = false;
            this._shatterVy = 0;
            this._shatterVx = 0;
            this._shatterRot = 0;

            this._currentImgName = "";
            this.anchor.x = 0.5;
            this.anchor.y = 0.5;
            this.z = 5;

            this.updateImageState();
        }

        updateImageState() {
            if (this._isShattering) return;

            let targetImg = this._partData.overlayImg;
            let targetRect = this._partData.overlayRect || this._partData.rect;
            let targetRot = this._partData.overlayRotation || 0;
            let targetOpac = this._partData.overlayOpacity !== undefined ? this._partData.overlayOpacity : 255;

            // Checar dano para mudança de imagem (Versão Danificada)
            if (this._partData.damagedImg && this._partData.damageThreshold > 0 && this._partData.breakLimit > 0) {
                const limitDamage = Math.floor(this._enemy.mhp * (this._partData.breakLimit / 100));
                const currentDamage = this._enemy._vagrantPartDamage[this._partIndex] || 0;
                const damagePercent = (currentDamage / limitDamage) * 100;

                if (damagePercent >= this._partData.damageThreshold) {
                    targetImg = this._partData.damagedImg;
                    targetRect = this._partData.damagedRect || this._partData.rect;
                    targetRot = this._partData.damagedRotation || 0;
                    targetOpac = this._partData.damagedOpacity !== undefined ? this._partData.damagedOpacity : 255;
                }
            }

            this._currentRect = targetRect;
            this.rotation = targetRot * Math.PI / 180;
            this.opacity = targetOpac;

            if (targetImg && this._currentImgName !== targetImg) {
                this._currentImgName = targetImg;
                this.bitmap = ImageManager.loadPicture(targetImg);
            }
        }

        shatter() {
            if (this._isShattering) return;
            this._isShattering = true;
            this._shatterVy = -5 - Math.random() * 5; 
            this._shatterVx = (Math.random() - 0.5) * 10; 
            this._shatterRot = (Math.random() - 0.5) * 0.5; 
        }

       updatePosition(enemySprite) {
            if (this._isShattering) {
                this.y += this._shatterVy;
                this.x += this._shatterVx;
                this._shatterVy += 0.5; 
                this.rotation += this._shatterRot;
                this.opacity -= 8; 

                if (this.opacity <= 0) {
                    this.visible = false;
                }
                return;
            }

            if (!enemySprite) return;
            const targetBitmap = (enemySprite._mainSprite && enemySprite._mainSprite.bitmap) ? enemySprite._mainSprite : enemySprite;
            if (!targetBitmap || !targetBitmap.bitmap) return;

            // 1. Copia o exato ponto de âncora do sprite do inimigo
            this.anchor.x = targetBitmap.anchor ? targetBitmap.anchor.x : 0.5;
            this.anchor.y = targetBitmap.anchor ? targetBitmap.anchor.y : 1.0;

            // 2. Como o overlay é "filho" do inimigo na engine, a posição 0,0 sobrepõe as imagens perfeitamente
            this.x = 0;
            this.y = 0;

            // 3. Força a escala do overlay a ser exatamente do tamanho do frame do inimigo
            if (this.bitmap && this.bitmap.isReady()) {
                const fw = (targetBitmap.frame && targetBitmap.frame.width > 0) ? targetBitmap.frame.width : targetBitmap.bitmap.width;
                const fh = (targetBitmap.frame && targetBitmap.frame.height > 0) ? targetBitmap.frame.height : targetBitmap.bitmap.height;
                
                this.scale.x = fw / this.bitmap.width;
                this.scale.y = fh / this.bitmap.height;
            }
        }

        update() {
            super.update();
            this.updateImageState();

            if (!this._isShattering && this._enemy._vagrantBrokenParts[this._partIndex]) {
                this.shatter();
            }
        }
    }

})();