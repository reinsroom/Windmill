/*:
 * @target MZ
 * @plugindesc v2.0 - Advanced Visual Inventory Popup with Rarity, Easing and HUD modes.
 * @author Kadajah
 *
 * 
 * @help 
 * ============================================================================
 * Kadajah_InventoryPopup.js v2.0
  ============================================================================
 *
 * 1. GENERAL EXPLANATION
 * ============================================================================
 * feedback whenever items, weapons, armors, or gold are added to or removed 
 * from the inventory.
 * 
 * Instead of relying on the message window to say "Potion found!", a sleek 
 * popup appears on the map featuring the item's icon, name, and quantity.
 * It includes "Juice" features like elastic animations, sound pitch variance,
 * and distinct visual styles for gaining (positive) vs losing (negative) items.
 *
  ============================================================================
 * 2. KEY FUNCTIONALITIES
 * ============================================================================
 * 
 * A. Three Display Modes (Anchor Modes):
 *    1. Follow Player: Popups float above the character's head as they move.
 *    2. Stick to Map: Popups appear where the item was found and stay there 
 *       (like a drop in an MMORPG) while the player walks away.
 *    3. Screen Fixed (HUD): Popups appear at a static X,Y coordinate on the 
 *       screen (e.g., bottom left corner).
 *
 * B. Item Rarity & Customization (Note Tags):
 *    You can make specific items stand out (e.g., Legendary items) by changing
 *    their text color, outline, sound, or icon using Database Note Tags.
 *
 * C. Visual "Juice":
 *    - Animations: Choose between "Linear" (smooth float) or "Elastic" (bouncy).
 *    - Backgrounds: Add gradients (dimmers) or solid boxes behind text for
 *      better readability on complex maps.
 * 
 * D. Audio Engine:
 *    - Supports separate sounds for Items vs Gold.
 *    - Pitch Variance: Automatically varies the sound pitch slightly so 
 *      picking up 10 coins in a row doesn't sound repetitive/annoying.
 *
 * E. Queue System:
 *    If the player receives multiple items simultaneously, the plugin queues
 *    them and plays them one by one to prevent screen clutter.
 *
 * ============================================================================
 * 3. INSTRUCTIONS FOR USE
 * ============================================================================
 *
 * --- Step 1: Basic Setup ---
 * 1. Install the plugin in your RPG Maker MZ "plugins" folder.
 * 2. Activate it in the Plugin Manager.
 * 3. Adjust "Gain Text Color" and "Loss Text Color" to fit your UI theme.
 *
 * --- Step 2: Customizing Items (Database) ---
 * Open the Database (F9), go to the Items, Weapons, or Armors tab.
 * In the "Note" box of an item, use the following tags:
 *
 *   <PopColor: #ffcc00>
 *   -> Changes the text color of this specific item (e.g., Gold/Legendary).
 *
 *   <PopOutline: #ffffff>
 *   -> Changes the outline color of the text.
 *
 *   <PopSound: Bell3>
 *   -> Plays a specific Sound Effect (SE) just for this item.
 *
 *   <PopIcon: 64>
 *   -> Shows icon index 64 instead of the item's actual icon.
 *
 * --- Step 3: Using Plugin Commands (Events) ---
 * This plugin works automatically with "Change Items" / "Change Gold".
 * However, you can use Plugin Commands for special effects:
 *
 *   1. Force Popup:
 *      Displays a fake popup (visual only, no item given).
 *      Great for tutorials or story moments.
 *      
 *   2. Clear Queue:
 *      Instantly removes all pending popups. Useful during cutscenes
 *      to clear the screen immediately.
 * 
 * ============================================================================
 * 4. APPLICATIONS & EXAMPLES
 * ============================================================================
 *
 * Example A: The "Legendary Sword"
 *    You want a specific sword to look epic when found.
 *    1. Go to Database -> Weapons -> Excalibur.
 *    2. Add Note Tag: <PopColor: #ffdf00> (Golden Color).
 *    3. Add Note Tag: <PopSound: Chime2> (Magical Sound).
 *    Result: When found, it glows gold and chimes, unlike regular potions.
 *
 * Example B: The "Thief" Mechanic
 *    Your game involves getting robbed.
 *    1. Set "Display Mode" to "Both" or "Loss Only".
 *    2. Set "Loss Text Color" to Red (#ff0000).
 *    Result: When an event removes gold, a Red "-100 G" floats above 
 *    the player, clearly indicating damage/theft.
 *
 * Example C: Simple Loot Feed (HUD Mode)
 *    You don't want popups covering the character.
 *    1. Set "Anchor Mode" to "Screen Fixed (HUD)".
 *    2. Set "HUD X" to 20 and "HUD Y" to 600 (Bottom Left).
 *    Result: All items gained appear neatly in the corner of the screen.
 *
 * 
 * @command forcePopup
 * @text Force Popup
 * @desc Manually shows a popup.
 *
 * @arg text
 * @text Main Text
 * @desc The name or text to display.
 * @type string
 * @default Custom Item
 *
 * @arg amount
 * @text Amount
 * @desc The quantity number (can be negative).
 * @type number
 * @min -99999
 * @default 1
 *
 * @arg iconId
 * @text Icon ID
 * @desc The icon index to show.
 * @type number
 * @default 1
 *
 * @arg color
 * @text Hex Color
 * @desc Text color (e.g., #ffffff). Leave empty for default.
 * @type string
 *
 * @command clearQueue
 * @text Clear Queue
 * @desc Removes all pending popups.
 *
 * @param --- General Settings ---
 *
 * @param Display Mode
 * @desc When to show the popup?
 * @type select
 * @option Both (Gain and Loss)
 * @value 0
 * @option Gain Only
 * @value 1
 * @option Loss Only
 * @value 2
 * @default 0
 *
 * @param Anchor Mode
 * @desc How the popup behaves regarding position.
 * @type select
 * @option Follow Player (Standard)
 * @value 0
 * @option Stick to Map (Drop)
 * @value 1
 * @option Screen Fixed (HUD)
 * @value 2
 * @default 0
 *
 * @param HUD X
 * @desc X Position for Screen Fixed mode.
 * @type number
 * @default 100
 * @parent Anchor Mode
 *
 * @param HUD Y
 * @desc Y Position for Screen Fixed mode.
 * @type number
 * @default 50
 * @parent Anchor Mode
 *
 * @param --- Visuals & Juice ---
 *
 * @param Movement Type
 * @desc The animation style.
 * @type select
 * @option Linear (Float Up)
 * @value 0
 * @option Elastic (Pop & Settle)
 * @value 1
 * @default 1
 *
 * @param Background Style
 * @desc Background behind the text.
 * @type select
 * @option None
 * @value 0
 * @option Dimmer (Gradient)
 * @value 1
 * @option Solid Box
 * @value 2
 * @default 1
 *
 * @param Background Color
 * @desc Hex color for the background (if Dimmer or Solid).
 * @default #000000
 *
 * @param Background Opacity
 * @desc 0 to 255.
 * @type number
 * @default 160
 *
 * @param Popup Duration
 * @desc Total visibility time in frames.
 * @type number
 * @default 110
 *
 * @param Start Delay
 * @desc Delay before queue starts processing on map enter.
 * @type number
 * @default 20
 *
 * @param Offset Y
 * @desc Vertical offset from the target (Player).
 * @type number
 * @min -500
 * @max 500
 * @default -60
 *
 * @param Font Size
 * @desc Font size for the text.
 * @type number
 * @default 22
 *
 * @param Icon Scale
 * @desc Scale of the icon (1.0 = 100%).
 * @type number
 * @decimals 1
 * @default 1.0
 *
 * @param --- Colors ---
 *
 * @param Gain Text Color
 * @desc Hex color for gain text.
 * @default #ffffff
 *
 * @param Gain Outline Color
 * @desc Hex color for gain outline.
 * @default #00aaff
 *
 * @param Loss Text Color
 * @desc Hex color for loss text.
 * @default #ffcccc
 *
 * @param Loss Outline Color
 * @desc Hex color for loss outline.
 * @default #000000
 *
 * @param --- Audio ---
 * 
 * @param Enable Sounds
 * @desc Master switch for audio.
 * @type boolean
 * @default true
 *
 * @param Pitch Variance
 * @desc Random pitch variation (+/- this value) to prevent fatigue.
 * @type number
 * @default 10
 * 
 * @param Item Gain SE
 * @desc Default SE for Items.
 * @type file
 * @dir audio/se
 * @default Item3
 * 
 * @param Item SE Params
 * @desc Volume,Pitch,Pan
 * @default 90,100,0
 * 
 * @param Gold Gain SE
 * @desc Default SE for Gold.
 * @type file
 * @dir audio/se
 * @default Coin
 * 
 * @param Gold SE Params
 * @desc Volume,Pitch,Pan
 * @default 90,100,0
 *
 * @param --- Visibility Control ---
 * 
 * @param Show Battle Drops
 * @type boolean
 * @default true
 * 
 * @param Disable Battle Log Drops
 * @type boolean
 * @default false
 * 
 * @param Disable Battle Log Gold
 * @type boolean
 * @default false
 * 
 * @param Show Shop Activity
 * @type boolean
 * @default true
 *
 * @param Gold Icon Index
 * @type number
 * @default 313
 */

(() => {
    const pluginName = "Kadajah_InventoryPopup";
    const parameters = PluginManager.parameters(pluginName);

    const displayMode = parseInt(parameters['Display Mode'] || 0);
    const anchorMode = parseInt(parameters['Anchor Mode'] || 0);
    const hudX = parseInt(parameters['HUD X'] || 100);
    const hudY = parseInt(parameters['HUD Y'] || 50);

    const movementType = parseInt(parameters['Movement Type'] || 1);
    const bgStyle = parseInt(parameters['Background Style'] || 0);
    const bgColor = parameters['Background Color'] || '#000000';
    const bgOpacity = parseInt(parameters['Background Opacity'] || 160);

    const popupDuration = parseInt(parameters['Popup Duration'] || 110);
    const startDelayParam = parseInt(parameters['Start Delay'] || 20);
    const offsetY = parseInt(parameters['Offset Y'] || -60);
    const fontSize = parseInt(parameters['Font Size'] || 22);
    const iconScale = parseFloat(parameters['Icon Scale'] || 1.0);

    const gainTextColor = parameters['Gain Text Color'] || '#ffffff';
    const gainOutlineColor = parameters['Gain Outline Color'] || '#00aaff';
    const lossTextColor = parameters['Loss Text Color'] || '#ffcccc';
    const lossOutlineColor = parameters['Loss Outline Color'] || '#000000';

    const enableSounds = (parameters['Enable Sounds'] === 'true');
    const pitchVariance = parseInt(parameters['Pitch Variance'] || 0);

    const itemSeName = parameters['Item Gain SE'] || '';
    const itemSeParams = (parameters['Item SE Params'] || '90,100,0').split(',').map(Number);

    const goldSeName = parameters['Gold Gain SE'] || '';
    const goldSeParams = (parameters['Gold SE Params'] || '90,100,0').split(',').map(Number);

    const showBattleDrops = (parameters['Show Battle Drops'] === 'true');
    const disableBattleLogDrops = (parameters['Disable Battle Log Drops'] === 'true');
    const disableBattleLogGold = (parameters['Disable Battle Log Gold'] === 'true');
    const showShopActivity = (parameters['Show Shop Activity'] === 'true');
    const goldIconIndex = parseInt(parameters['Gold Icon Index'] || 313);

    PluginManager.registerCommand(pluginName, "forcePopup", args => {
        const item = {
            name: args.text,
            iconIndex: parseInt(args.iconId),
            meta: {
                PopColor: args.color || null
            },
            isFake: true
        };
        $gameTemp.addInventoryPopup(item, parseInt(args.amount), 'force');
    });

    PluginManager.registerCommand(pluginName, "clearQueue", () => {
        $gameTemp.clearInventoryPopupQueue();
    });

    const _Game_Temp_initialize = Game_Temp.prototype.initialize;
    Game_Temp.prototype.initialize = function () {
        _Game_Temp_initialize.call(this);
        this._inventoryPopupQueue = [];
        this._suppressPopup = false;
    };

    Game_Temp.prototype.addInventoryPopup = function (item, amount, type) {
        if (this._suppressPopup) return;
        if (!item) return;

        if (amount > 0 && displayMode === 2) return;
        if (amount < 0 && displayMode === 1) return;
        if (amount === 0) return;

        const existingEntry = this._inventoryPopupQueue.find(entry => {
            if (type === 'gold' && entry.type === 'gold') return true;
            if (type === 'item' && entry.item === item) return true;
            return false;
        });

        if (existingEntry) {
            existingEntry.amount += amount;
        } else {
            this._inventoryPopupQueue.push({
                item: item,
                amount: amount,
                type: type
            });
        }
    };

    Game_Temp.prototype.popInventoryPopup = function () {
        return this._inventoryPopupQueue.length > 0 ? this._inventoryPopupQueue.shift() : null;
    };

    Game_Temp.prototype.hasInventoryPopup = function () {
        return this._inventoryPopupQueue && this._inventoryPopupQueue.length > 0;
    };

    Game_Temp.prototype.clearInventoryPopupQueue = function () {
        this._inventoryPopupQueue = [];
    };

    const _Game_Actor_changeEquip = Game_Actor.prototype.changeEquip;
    Game_Actor.prototype.changeEquip = function (slotId, item) {
        $gameTemp._suppressPopup = true;
        _Game_Actor_changeEquip.call(this, slotId, item);
        $gameTemp._suppressPopup = false;
    };

    const _Game_Party_gainItem = Game_Party.prototype.gainItem;
    Game_Party.prototype.gainItem = function (item, amount, includeEquip) {
        _Game_Party_gainItem.call(this, item, amount, includeEquip);
        if (item) $gameTemp.addInventoryPopup(item, amount, 'item');
    };

    const _Game_Party_gainGold = Game_Party.prototype.gainGold;
    Game_Party.prototype.gainGold = function (amount) {
        _Game_Party_gainGold.call(this, amount);
        $gameTemp.addInventoryPopup({ iconIndex: goldIconIndex, name: TextManager.currencyUnit }, amount, 'gold');
    };

    const _Scene_Map_start = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function () {
        _Scene_Map_start.call(this);
        if (!showBattleDrops && SceneManager.isPreviousScene(Scene_Battle)) $gameTemp.clearInventoryPopupQueue();
        if (!showShopActivity && SceneManager.isPreviousScene(Scene_Shop)) $gameTemp.clearInventoryPopupQueue();
    };

    const _BattleManager_displayDropItems = BattleManager.displayDropItems;
    BattleManager.displayDropItems = function () {
        if (!disableBattleLogDrops) _BattleManager_displayDropItems.call(this);
    };

    const _BattleManager_displayGold = BattleManager.displayGold;
    BattleManager.displayGold = function () {
        if (!disableBattleLogGold) _BattleManager_displayGold.call(this);
    };

    class Sprite_InventoryPopup extends Sprite {
        initialize() {
            super.initialize();
            this._duration = 0;
            this._maxDuration = popupDuration;
            this._delay = startDelayParam;
            this._fixedX = 0;
            this._fixedY = 0;
            this.anchor.x = 0.5;
            this.anchor.y = 0.5;
            this.visible = false;
            this.createBitmap();
        }

        createBitmap() {
            this.bitmap = new Bitmap(400, 64);
        }

        update() {
            super.update();
            if (this._delay > 0) {
                this._delay--;
                return;
            }
            if (this.isPlaying()) {
                this.updateAnimation();
                this.updatePosition();
            } else {
                this.updateCheckQueue();
            }
        }

        isPlaying() {
            return this._duration > 0;
        }

        updatePosition() {
            if (anchorMode === 2) {
                this.x = hudX;
                this.y = hudY;
                return;
            }

            let targetX, targetY;

            if (anchorMode === 1) {
                targetX = $gameMap.adjustX(this._fixedX);
                targetY = $gameMap.adjustY(this._fixedY);
                this.x = targetX * $gameMap.tileWidth() + ($gameMap.tileWidth() / 2);
                this.y = targetY * $gameMap.tileHeight() + offsetY;
            } else {
                if ($gamePlayer) {
                    this.x = $gamePlayer.screenX();
                    this.y = $gamePlayer.screenY() + offsetY;
                }
            }

            this.y -= this._visualOffset || 0;
        }

        updateCheckQueue() {
            if (SceneManager._scene instanceof Scene_Map && $gameTemp.hasInventoryPopup()) {
                const data = $gameTemp.popInventoryPopup();
                if (data) this.setup(data);
            }
        }

        setup(data) {
            this._duration = this._maxDuration;
            this.visible = true;
            this.opacity = 0;
            this._visualOffset = 0;

            if (anchorMode === 1) {
                this._fixedX = $gamePlayer.x;
                this._fixedY = $gamePlayer.y;
            }

            this.playSound(data);
            this.refresh(data);
            this.updatePosition();
        }

        playSound(data) {
            if (!enableSounds) return;
            if (data.amount <= 0) return;

            let se = { name: '', volume: 90, pitch: 100, pan: 0 };

            if (data.item && data.item.meta && data.item.meta.PopSound) {
                se.name = data.item.meta.PopSound.trim();
            } else if (data.type === 'gold') {
                se.name = goldSeName;
                se.volume = goldSeParams[0];
                se.pitch = goldSeParams[1];
                se.pan = goldSeParams[2];
            } else {
                se.name = itemSeName;
                se.volume = itemSeParams[0];
                se.pitch = itemSeParams[1];
                se.pan = itemSeParams[2];
            }

            if (se.name) {
                if (pitchVariance > 0) {
                    se.pitch = se.pitch + (Math.randomInt(pitchVariance * 2) - pitchVariance);
                }
                AudioManager.playSe(se);
            }
        }

        refresh(data) {
            if (!data) return;
            this.bitmap.clear();

            const item = data.item;
            const amount = data.amount;
            const isGain = amount > 0;

            let customColor = null;
            let customOutline = null;
            let overrideIcon = null;

            if (item && item.meta) {
                if (item.meta.PopColor) customColor = item.meta.PopColor.trim();
                if (item.meta.PopOutline) customOutline = item.meta.PopOutline.trim();
                if (item.meta.PopIcon) overrideIcon = parseInt(item.meta.PopIcon);
            }

            this.bitmap.fontSize = fontSize;
            this.bitmap.textColor = customColor || (isGain ? gainTextColor : lossTextColor);
            this.bitmap.outlineColor = customOutline || (isGain ? gainOutlineColor : lossOutlineColor);
            this.bitmap.outlineWidth = isGain ? 4 : 3;

            const sign = isGain ? "+" : "";
            const amountStr = sign + amount;
            const nameStr = item.name;
            const iconIdx = overrideIcon || item.iconIndex;
            const iconSize = ImageManager.iconWidth * iconScale;
            const spacing = 8;

            const amountWidth = this.bitmap.measureTextWidth(amountStr);
            const nameWidth = this.bitmap.measureTextWidth(nameStr);
            const totalWidth = amountWidth + spacing + iconSize + spacing + nameWidth;
            const contentHeight = Math.max(fontSize, iconSize);

            const paddingX = 10;
            const paddingY = 4;
            const bgW = totalWidth + paddingX * 2;
            const bgH = contentHeight + paddingY * 2;
            const bgX = (this.bitmap.width - bgW) / 2;
            const bgY = (this.bitmap.height - bgH) / 2;

            this.drawBackground(bgX, bgY, bgW, bgH);

            let currentX = (this.bitmap.width - totalWidth) / 2;
            const yCenter = this.bitmap.height / 2;
            const yText = yCenter - (fontSize / 2);
            const yIcon = yCenter - (iconSize / 2);

            this.bitmap.drawText(amountStr, currentX, yText - 2, amountWidth + 10, fontSize, 'left');
            currentX += amountWidth + spacing;

            this.drawIcon(iconIdx, currentX, yIcon);
            currentX += iconSize + spacing;

            this.bitmap.drawText(nameStr, currentX, yText - 2, nameWidth + 20, fontSize, 'left');
        }

        drawBackground(x, y, width, height) {
            if (bgStyle === 0) return;

            const ctx = this.bitmap.context;
            ctx.save();

            if (bgStyle === 1) {
                const grad = ctx.createLinearGradient(x, y, x + width, y);
                grad.addColorStop(0, 'rgba(0,0,0,0)');
                grad.addColorStop(0.2, this.hexToRgba(bgColor, bgOpacity));
                grad.addColorStop(0.8, this.hexToRgba(bgColor, bgOpacity));
                grad.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = grad;
                ctx.fillRect(x, y, width, height);
            } else if (bgStyle === 2) {
                ctx.fillStyle = this.hexToRgba(bgColor, bgOpacity);
                ctx.fillRect(x, y, width, height);
                ctx.strokeStyle = "rgba(255,255,255,0.5)";
                ctx.lineWidth = 1;
                ctx.strokeRect(x, y, width, height);
            }

            ctx.restore();
            this.bitmap._baseTexture.update();
        }

        hexToRgba(hex, alpha) {
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            return `rgba(${r},${g},${b},${alpha / 255})`;
        }

        drawIcon(iconIndex, x, y) {
            const bitmap = ImageManager.loadSystem("IconSet");
            const pw = ImageManager.iconWidth;
            const ph = ImageManager.iconHeight;
            const sx = (iconIndex % 16) * pw;
            const sy = Math.floor(iconIndex / 16) * ph;
            const targetSize = pw * iconScale;
            this.bitmap.blt(bitmap, sx, sy, pw, ph, x, y, targetSize, targetSize);
        }

        updateAnimation() {
            this._duration--;

            const max = this._maxDuration;
            const progress = (max - this._duration) / max;

            if (progress < 0.2) {
                this.opacity = (progress / 0.2) * 255;
            } else if (progress > 0.8) {
                this.opacity = ((1 - progress) / 0.2) * 255;
            } else {
                this.opacity = 255;
            }

            if (movementType === 0) {
                this._visualOffset = progress * 40;
            } else {
                const t = progress;
                const popHeight = 20;
                if (t < 0.2) {
                    this._visualOffset = (Math.sin(t * 5 * Math.PI / 2)) * popHeight + (t * 10);
                } else {
                    this._visualOffset = popHeight + ((t - 0.2) * 15);
                }
            }

            if (this._duration <= 0) this.visible = false;
        }
    }

    const _Scene_Map_createAllWindows = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function () {
        _Scene_Map_createAllWindows.call(this);
        this.createInventoryPopup();
    };

    Scene_Map.prototype.createInventoryPopup = function () {
        this._inventoryPopupSprite = new Sprite_InventoryPopup();
        this.addChild(this._inventoryPopupSprite);
    };

})();