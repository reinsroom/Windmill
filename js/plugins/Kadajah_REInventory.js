/*:
 * @target MZ
 * @plugindyn Kadajah_REInventory
 * @author Kadajah (Updated)
 * @version 3.3.0
 * 
 * @help
 * ============================================================================
 * Kadajah_REInventory - RE4 Attache Case Inventory System
 * ============================================================================
 * This plugin replaces the default inventory system with a Resident Evil 4 
 * style "Attache Case" for each character. It features grid-based inventory
 * management, combining items, character specific busts, and a complete 
 * Merchant system with weapon/armor upgrades.
 * 
 * ============================================================================
 * ACTOR NOTETAGS (Database -> Actors)
 * ============================================================================
 * <RE_CaseSize: cols,rows>
 * Defines the grid size for the actor's case. 
 * Example: <RE_CaseSize: 10,6>
 * 
 * <RE_CasePos: x,y>
 * Defines the exact screen position of the case for this actor. Overrides
 * the global plugin settings. 
 * Example: <RE_CasePos: 300,100>
 * 
 * <RE_Bust: filename>
 * Defines the image shown when viewing this actor's inventory.
 * The image must be inside the img/pictures/ folder.
 * Example: <RE_Bust: Actor1_Bust>
 * 
 * <RE_BustConfig: x, y, scale>
 * Overrides the global Bust X, Y, and Scale settings for this specific actor.
 * Example: <RE_BustConfig: -50, 100, 80> (Moves left, down, and sets to 80% size)
 * 
 * ============================================================================
 * ITEM / WEAPON / ARMOR NOTETAGS
 * ============================================================================
 * 
 * <RE_Image: filename>
 * Replaces the default item icon with a custom image.
 * The image will stretch to fit the grid size and will rotate dynamically.
 * The image must be placed inside the img/pictures/ folder.
 * Example: <RE_Image: Handgun_Grid>
 * 
 * <RE_Size: w,h>
 * The item's grid size (width, height). 
 * Example: <RE_Size: 2,3> (Takes 2 columns and 3 rows)
 * 
 * <RE_MaxStack: x>
 * Maximum amount of this item that can be stacked in a single cell.
 * Default is 1. 
 * Example: <RE_MaxStack: 50>
 * 
 * <RE_Combine_Item: TargetId, ResultId, SourceQty, TargetQty>
 * Allows combining items in the inventory.
 * - TargetId = ID of the item being clicked/targeted.
 * - ResultId = ID of the generated item.
 * - SourceQty = Amount consumed from the item that initiated the combination.
 * - TargetQty = Amount consumed from the targeted item.
 * 
 * Example 1 (Herb Mixing): Item 1 (Green Herb), Item 2 (Red Herb), 3 (Mixed).
 * On Green Herb: <RE_Combine_Item: 2, 3, 1, 1>
 * On Red Herb:   <RE_Combine_Item: 1, 3, 1, 1>
 * 
 * Example 2 (Crafting Ammo): Combine 3 Gunpowder (Item 10) -> 1 Ammo (Item 11).
 * On Gunpowder: <RE_Combine_Item: 10, 11, 3, 0> 
 * 
 * ============================================================================
 * MERCHANT & UPGRADE NOTETAGS (For Items, Weapons, Armors)
 * ============================================================================
 * <RE_MerchantSell>
 * Put this on an item/weapon/armor to allow the Merchant to sell it.
 * 
 * <RE_MerchantSwitch: x>
 * The item will only appear in the Merchant's buy list if Switch X is ON.
 * Example: <RE_MerchantSwitch: 15>
 * 
 * <RE_Upgrade: Name, Stat, Amount, Cost, Description, SwitchId>
 * Adds an upgrade option for Weapons or Armors in the Merchant's "Tune-Up" menu.
 * - Name: The name of the upgrade (e.g., Firepower Lv2).
 * - Stat: ATK, DEF, or VAR:id (To increase a variable).
 * - Amount: How much the stat increases.
 * - Cost: Gold cost for the upgrade.
 * - Description: Text explaining what it does (e.g., Improves 10 ATK points).
 * - SwitchId: The game Switch ID required for this upgrade to appear (0 to always show).
 * 
 * Example:
 * <RE_Upgrade: Firepower Lv2, ATK, 10, 5000, Improves 10 ATK points, 0>
 * <RE_Upgrade: Capacity Lv2, VAR:5, 2, 2500, +2 Ammo Capacity, 12>
 * 
 * ============================================================================
 * SCRIPT CALLS & PLUGIN COMMANDS
 * ============================================================================
 * - You can use the MZ Plugin Commands menu to Open Inventory, Open Merchant,
 *   Add Item, or Remove Item.
 * 
 * - Script Call to Open Inventory: SceneManager.push(Scene_REInventory);
 * - Script Call to Open Merchant:  SceneManager.push(Scene_REMerchant);
 * 
 * ============================================================================
 * CONTROLS
 * ============================================================================
 * - Left Click (Hold & Drag): Move the item.
 * - Rotation Key (Default R) while dragging: Rotate item.
 * - Right Click (while dragging): Rotate item.
 * - Left Click (Short) / Right Click: Open item options.
 * - Map Shortcut Key (Default I): Open inventory directly from the map.
 * - PageUp / PageDown: Switch character.
 * 
 * @param --- INVENTORY SETTINGS ---
 * 
 * @param DefaultCols
 * @text Default Columns
 * @parent --- INVENTORY SETTINGS ---
 * @type number
 * @default 8
 * 
 * @param DefaultRows
 * @text Default Rows
 * @parent --- INVENTORY SETTINGS ---
 * @type number
 * @default 6
 * 
 * @param CellSize
 * @text Cell Size (Pixels)
 * @parent --- INVENTORY SETTINGS ---
 * @type number
 * @default 48
 * 
 * @param BackgroundImage
 * @text Background Image (Inventory)
 * @parent --- INVENTORY SETTINGS ---
 * @type file
 * @dir img/pictures/
 * 
 * @param StretchSceneBackground
 * @text Stretch Main Background
 * @parent --- INVENTORY SETTINGS ---
 * @type boolean
 * @default false
 * 
 * @param CenterInventory
 * @text Center Inventory on Screen
 * @parent --- INVENTORY SETTINGS ---
 * @type boolean
 * @default true
 * 
 * @param InventoryOffsetX
 * @text Case X Position
 * @parent --- INVENTORY SETTINGS ---
 * @type number
 * @default 0
 * 
 * @param InventoryOffsetY
 * @text Case Y Position
 * @parent --- INVENTORY SETTINGS ---
 * @type number
 * @default 0
 * 
 * @param GridBackgroundImage
 * @text Grid Background Image
 * @parent --- INVENTORY SETTINGS ---
 * @type file
 * @dir img/pictures/
 * 
 * @param --- VISUAL SETTINGS ---
 * 
 * @param WindowColor
 * @text Inv. Window Color (Hex)
 * @parent --- VISUAL SETTINGS ---
 * @type string
 * @default 
 * @desc Background color for inventory windows (e.g. #000000). Leave blank to use default windowskin.
 * 
 * @param WindowOpacity
 * @text Inv. Window Opacity
 * @parent --- VISUAL SETTINGS ---
 * @type number
 * @min 0
 * @max 255
 * @default 255
 * 
 * @param WindowHideBorders
 * @text Hide Inv. Borders
 * @parent --- VISUAL SETTINGS ---
 * @type boolean
 * @default false
 * @desc Set to true to completely hide the frames/borders of the Inventory windows.
 * 
 * @param WindowBorderColor
 * @text Inv. Border Color (Hex)
 * @parent --- VISUAL SETTINGS ---
 * @type string
 * @default 
 * @desc Hex color for custom window borders (e.g. #ffffff). Leave blank to use default.
 * 
 * @param WindowBorderThickness
 * @text Border Thickness (Pixels)
 * @parent --- VISUAL SETTINGS ---
 * @type number
 * @default 2
 * 
 * @param CustomFontColor
 * @text Custom Font Color (Hex)
 * @parent --- VISUAL SETTINGS ---
 * @type string
 * @default #ffffff
 * 
 * @param GridOpacity
 * @text Grid Opacity
 * @parent --- VISUAL SETTINGS ---
 * @type number
 * @min 0
 * @max 255
 * @default 255
 * 
 * @param ItemOpacity
 * @text Item Opacity
 * @parent --- VISUAL SETTINGS ---
 * @type number
 * @min 0
 * @max 255
 * @default 255
 * 
 * @param --- ACTOR BUST SETTINGS ---
 * 
 * @param BustPosX
 * @text Default Bust X Position
 * @parent --- ACTOR BUST SETTINGS ---
 * @type number
 * @min -9999
 * @default 0
 * 
 * @param BustPosY
 * @text Default Bust Y Position
 * @parent --- ACTOR BUST SETTINGS ---
 * @type number
 * @min -9999
 * @default 0
 * 
 * @param BustScale
 * @text Default Bust Scale (%)
 * @parent --- ACTOR BUST SETTINGS ---
 * @type number
 * @min 1
 * @default 100
 *
 * @param --- HP/MP BARS ---
 *
 * @param ShowBars
 * @text Show HP/MP Bars
 * @parent --- HP/MP BARS ---
 * @type boolean
 * @default true
 * 
 * @param BarPosX
 * @text Bars X Position
 * @parent --- HP/MP BARS ---
 * @type number
 * @min -9999
 * @default 20
 * 
 * @param BarPosY
 * @text Bars Y Position
 * @parent --- HP/MP BARS ---
 * @type number
 * @min -9999
 * @default 20
 * 
 * @param BarWidth
 * @text Bar Width
 * @parent --- HP/MP BARS ---
 * @type number
 * @default 200
 * 
 * @param BarHeight
 * @text Bar Height
 * @parent --- HP/MP BARS ---
 * @type number
 * @default 24
 * 
 * @param HpText
 * @text HP Label
 * @parent --- HP/MP BARS ---
 * @type string
 * @default HP:
 * 
 * @param MpText
 * @text MP Label
 * @parent --- HP/MP BARS ---
 * @type string
 * @default MP:
 * 
 * @param HpColor1
 * @text HP Color 1 (Hex)
 * @parent --- HP/MP BARS ---
 * @type string
 * @default #ff0000
 * 
 * @param HpColor2
 * @text HP Color 2 (Hex)
 * @parent --- HP/MP BARS ---
 * @type string
 * @default #cc0000
 * 
 * @param MpColor1
 * @text MP Color 1 (Hex)
 * @parent --- HP/MP BARS ---
 * @type string
 * @default #0000ff
 * 
 * @param MpColor2
 * @text MP Color 2 (Hex)
 * @parent --- HP/MP BARS ---
 * @type string
 * @default #0000cc
 * 
 * @param --- INFO HUD ---
 *
 * @param ShowGold
 * @text Show Gold
 * @parent --- INFO HUD ---
 * @type boolean
 * @default true
 * 
 * @param GoldPosX
 * @text Gold X Position
 * @parent --- INFO HUD ---
 * @type number
 * @min -9999
 * @default 20
 * 
 * @param GoldPosY
 * @text Gold Y Position
 * @parent --- INFO HUD ---
 * @type number
 * @min -9999
 * @default 80
 * 
 * @param GoldColor
 * @text Gold Color (Hex)
 * @parent --- INFO HUD ---
 * @type string
 * @default #ffff00
 * 
 * @param ShowVariable
 * @text Show Variable
 * @parent --- INFO HUD ---
 * @type boolean
 * @default false
 * 
 * @param VariableId
 * @text Variable ID
 * @parent --- INFO HUD ---
 * @type variable
 * @default 1
 * 
 * @param VariableLabel
 * @text Variable Label
 * @parent --- INFO HUD ---
 * @type string
 * @default Coins:
 * 
 * @param VariablePosX
 * @text Variable X Position
 * @parent --- INFO HUD ---
 * @type number
 * @min -9999
 * @default 20
 * 
 * @param VariablePosY
 * @text Variable Y Position
 * @parent --- INFO HUD ---
 * @type number
 * @min -9999
 * @default 110
 * 
 * @param VariableWidth
 * @text Variable Width
 * @parent --- INFO HUD ---
 * @type number
 * @default 200
 * 
 * @param VariableColor
 * @text Variable Color (Hex)
 * @parent --- INFO HUD ---
 * @type string
 * @default #ffffff
 * 
 * @param --- CONTROLS ---
 * 
 * @param MapInventoryKey
 * @text Open Inventory Key
 * @parent --- CONTROLS ---
 * @type string
 * @default I
 * 
 * @param RotateItemKey
 * @text Rotate Item Key
 * @parent --- CONTROLS ---
 * @type string
 * @default R
 * 
 * @param --- UPGRADE / MERCHANT SETTINGS ---
 * 
 * @param MerchantBackground
 * @text Merchant Background Image
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type file
 * @dir img/pictures/
 * 
 * @param MerchantStretchBg
 * @text Stretch Merchant Bg
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type boolean
 * @default true
 * 
 * @param MerchantBustImage
 * @text Merchant Bust Image
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type file
 * @dir img/pictures/
 * @desc Bust image displayed inside the Merchant Screen.
 * 
 * @param MerchantBustPosX
 * @text Merchant Bust X Position
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type number
 * @min -9999
 * @default 0
 * 
 * @param MerchantBustPosY
 * @text Merchant Bust Y Position
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type number
 * @min -9999
 * @default 0
 * 
 * @param MerchantBustScale
 * @text Merchant Bust Scale (%)
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type number
 * @min 1
 * @default 100
 * 
 * @param MerchantWindowColor
 * @text Merchant Window Color (Hex)
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type string
 * @default 
 * @desc Background color for merchant windows (e.g. #000000).
 * 
 * @param MerchantWindowOpacity
 * @text Merchant Window Opacity
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type number
 * @min 0
 * @max 255
 * @default 255
 * 
 * @param MerchantWindowHideBorders
 * @text Hide Window Borders
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type boolean
 * @default false
 * 
 * @param MerchantWindowBorderColor
 * @text Border Color (Hex)
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type string
 * @default 
 * 
 * @param MerchantBorderThickness
 * @text Border Thickness (Pixels)
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type number
 * @default 2
 * 
 * @param MerchantOffsetX
 * @text Upgrade Menu X Position
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type number
 * @min -9999
 * @default 0
 * 
 * @param MerchantOffsetY
 * @text Upgrade Menu Y Position
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type number
 * @min -9999
 * @default 0
 * 
 * @param SellPercentage
 * @text Sell Price %
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type number
 * @min 1
 * @max 100
 * @default 50
 * 
 * @param MerchantEnableBuy
 * @text Enable Buy Menu
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type boolean
 * @default true
 * 
 * @param MerchantEnableSell
 * @text Enable Sell Menu
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type boolean
 * @default true
 * 
 * @param MerchantEnableUpgrade
 * @text Enable Upgrade Menu
 * @parent --- UPGRADE / MERCHANT SETTINGS ---
 * @type boolean
 * @default true
 * 
 * @param --- VOCAB / TEXT ---
 * 
 * @param TextUse
 * @text Command: Use
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Use
 * 
 * @param TextEquip
 * @text Command: Equip
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Equip
 * 
 * @param TextUnequip
 * @text Command: Unequip
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Unequip
 * 
 * @param TextMove
 * @text Command: Move
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Move
 * 
 * @param TextCombine
 * @text Command: Combine
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Combine
 * 
 * @param TextSend
 * @text Command: Send (Transfer)
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Send
 * 
 * @param TextDiscard
 * @text Command: Discard
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Discard
 * 
 * @param TextCancel
 * @text Command: Cancel
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Cancel
 * 
 * @param TextYes
 * @text Text: Yes
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Yes
 * 
 * @param TextNo
 * @text Text: No
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default No
 * 
 * @param TextBuy
 * @text Merchant: Buy
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Buy
 * 
 * @param TextSell
 * @text Merchant: Sell
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Sell
 * 
 * @param TextUpgrade
 * @text Merchant: Tune-Up
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Tune-Up (Upgrade)
 * 
 * @param TextLeave
 * @text Merchant: Leave
 * @parent --- VOCAB / TEXT ---
 * @type string
 * @default Leave
 * 
 * @command OpenInventory
 * @text Open Inventory (Attache Case)
 * @desc Opens the RE4 Inventory Scene.
 * 
 * @command OpenMerchant
 * @text Open Upgrade Menu (Merchant)
 * @desc Opens the RE4 style upgrade screen.
 * 
 * @command AddItemActor
 * @text Add Item to Actor
 * @desc Adds an item directly to a specific actor's case.
 * 
 * @arg actorId
 * @text Actor ID
 * @type actor
 * @default 1
 * 
 * @arg type
 * @text Item Type
 * @type select
 * @option Item
 * @option Weapon
 * @option Armor
 * @default Item
 * 
 * @arg itemId
 * @text Item ID
 * @type number
 * @default 1
 * 
 * @arg amount
 * @text Amount
 * @type number
 * @default 1
 * 
 * @command RemoveItemActor
 * @text Remove Item from Actor
 * @desc Removes an item from a specific actor's case.
 * 
 * @arg actorId
 * @text Actor ID
 * @type actor
 * @default 1
 * 
 * @arg type
 * @text Item Type
 * @type select
 * @option Item
 * @option Weapon
 * @option Armor
 * @default Item
 * 
 * @arg itemId
 * @text Item ID
 * @type number
 * @default 1
 * 
 * @arg amount
 * @text Amount
 * @type number
 * @default 1
 * 
 */

(() => {

    const pluginName = "Kadajah_REInventory";
    const parameters = PluginManager.parameters(pluginName);

    const DEF_COLS = Number(parameters['DefaultCols'] || 8);
    const DEF_ROWS = Number(parameters['DefaultRows'] || 6);
    const CELL_SIZE = Number(parameters['CellSize'] || 48);
    const BG_IMAGE = parameters['BackgroundImage'] || "";
    const CENTER_INV = parameters['CenterInventory'] === "true";
    const INV_OFFSET_X = Number(parameters['InventoryOffsetX'] || 0);
    const INV_OFFSET_Y = Number(parameters['InventoryOffsetY'] || 0);

    const GRID_OPACITY = parameters['GridOpacity'] !== undefined ? Number(parameters['GridOpacity']) : 255;
    const ITEM_OPACITY = parameters['ItemOpacity'] !== undefined ? Number(parameters['ItemOpacity']) : 255;

    const INV_WIN_COLOR = parameters['WindowColor'] || "";
    const WIN_OPACITY = parameters['WindowOpacity'] !== undefined ? Number(parameters['WindowOpacity']) : 255;
    const INV_HIDE_BORDERS = parameters['WindowHideBorders'] === "true";
    const INV_BORDER_COLOR = parameters['WindowBorderColor'] || "";
    const INV_BORDER_THICK = Number(parameters['WindowBorderThickness'] || 2);

    const BUST_X = Number(parameters['BustPosX'] || 0);
    const BUST_Y = Number(parameters['BustPosY'] || 0);
    const BUST_SCALE = Number(parameters['BustScale'] || 100) / 100;

    const SHOW_BARS = parameters['ShowBars'] !== "false";
    const BAR_X = Number(parameters['BarPosX'] || 20);
    const BAR_Y = Number(parameters['BarPosY'] || 20);
    const BAR_W = Number(parameters['BarWidth'] || 200);
    const BAR_H = Number(parameters['BarHeight'] || 24);
    const HP_TEXT = parameters['HpText'] || "HP:";
    const MP_TEXT = parameters['MpText'] || "MP:";
    const HP_C1 = parameters['HpColor1'] || "#ff0000";
    const HP_C2 = parameters['HpColor2'] || "#cc0000";
    const MP_C1 = parameters['MpColor1'] || "#0000ff";
    const MP_C2 = parameters['MpColor2'] || "#0000cc";

    const SHOW_GOLD = parameters['ShowGold'] !== "false";
    const GOLD_X = Number(parameters['GoldPosX'] || 20);
    const GOLD_Y = Number(parameters['GoldPosY'] || 80);
    const GOLD_COLOR = parameters['GoldColor'] || "#ffff00";

    const SHOW_VAR = parameters['ShowVariable'] === "true";
    const VAR_ID = Number(parameters['VariableId'] || 1);
    const VAR_LABEL = parameters['VariableLabel'] || "Coins:";
    const VAR_X = Number(parameters['VariablePosX'] || 20);
    const VAR_Y = Number(parameters['VariablePosY'] || 110);
    const VAR_W = Number(parameters['VariableWidth'] || 200);
    const VAR_COLOR = parameters['VariableColor'] || "#ffffff";

    const SELL_PERCENT = Number(parameters['SellPercentage'] || 50);

    const MERCH_BG = parameters['MerchantBackground'] || "";
    const MERCH_STRETCH = parameters['MerchantStretchBg'] === "true";

    const MERCH_BUST_IMG = parameters['MerchantBustImage'] || "";
    const MERCH_BUST_X = Number(parameters['MerchantBustPosX'] || 0);
    const MERCH_BUST_Y = Number(parameters['MerchantBustPosY'] || 0);
    const MERCH_BUST_SCALE = Number(parameters['MerchantBustScale'] || 100) / 100;

    const MERCH_WIN_COLOR = parameters['MerchantWindowColor'] || "";
    const MERCH_WIN_OPACITY = parameters['MerchantWindowOpacity'] !== undefined ? Number(parameters['MerchantWindowOpacity']) : 255;
    const MERCH_HIDE_BORDERS = parameters['MerchantWindowHideBorders'] === "true";
    const MERCH_BORDER_COLOR = parameters['MerchantWindowBorderColor'] || "";
    const MERCH_BORDER_THICK = Number(parameters['MerchantBorderThickness'] || 2);

    const MERCH_OX = Number(parameters['MerchantOffsetX'] || 0);
    const MERCH_OY = Number(parameters['MerchantOffsetY'] || 0);
    const MERCH_EN_BUY = parameters['MerchantEnableBuy'] !== "false";
    const MERCH_EN_SELL = parameters['MerchantEnableSell'] !== "false";
    const MERCH_EN_UPG = parameters['MerchantEnableUpgrade'] !== "false";

    const TEXT_USE = parameters['TextUse'] || "Use";
    const TEXT_EQUIP = parameters['TextEquip'] || "Equip";
    const TEXT_UNEQUIP = parameters['TextUnequip'] || "Unequip";
    const TEXT_MOVE = parameters['TextMove'] || "Move";
    const TEXT_COMBINE = parameters['TextCombine'] || "Combine";
    const TEXT_SEND = parameters['TextSend'] || "Send";
    const TEXT_DISCARD = parameters['TextDiscard'] || "Discard";
    const TEXT_CANCEL = parameters['TextCancel'] || "Cancel";
    const TEXT_YES = parameters['TextYes'] || "Yes";
    const TEXT_NO = parameters['TextNo'] || "No";
    const TEXT_BUY = parameters['TextBuy'] || "Buy";
    const TEXT_SELL = parameters['TextSell'] || "Sell";
    const TEXT_UPGRADE = parameters['TextUpgrade'] || "Tune-Up (Upgrade)";
    const TEXT_LEAVE = parameters['TextLeave'] || "Leave";

    const GRID_BG_IMG = parameters['GridBackgroundImage'] || "";
    const STRETCH_BG = parameters['StretchSceneBackground'] === "true";
    const FONT_COLOR = parameters['CustomFontColor'] || "#ffffff";

    const MAP_KEY_STR = String(parameters['MapInventoryKey'] || 'I').toUpperCase();
    const ROT_KEY_STR = String(parameters['RotateItemKey'] || 'R').toUpperCase();

    const mapKeyToCode = (keyString, mapName) => {
        const standardKeys = {
            'TAB': 9, 'ENTER': 13, 'SHIFT': 16, 'CTRL': 17, 'ALT': 18,
            'SPACE': 32, 'PAGEUP': 33, 'PAGEDOWN': 34
        };
        let code = standardKeys[keyString];
        if (!code && keyString.length === 1) {
            code = keyString.charCodeAt(0);
        }
        if (code) Input.keyMapper[code] = mapName;
    };
    mapKeyToCode(MAP_KEY_STR, 'reInvOpen');
    mapKeyToCode(ROT_KEY_STR, 'reInvRot');

    //=============================================================================
    // Plugin Commands
    //=============================================================================
    PluginManager.registerCommand(pluginName, "OpenInventory", args => {
        SceneManager.push(Scene_REInventory);
    });

    PluginManager.registerCommand(pluginName, "OpenMerchant", args => {
        SceneManager.push(Scene_REMerchant);
    });

    PluginManager.registerCommand(pluginName, "AddItemActor", args => {
        let actor = $gameActors.actor(Number(args.actorId));
        if (!actor) return;
        let id = Number(args.itemId);
        let amount = Number(args.amount);
        let baseItem = null;
        if (args.type === "Item") baseItem = $dataItems[id];
        if (args.type === "Weapon") baseItem = $dataWeapons[id];
        if (args.type === "Armor") baseItem = $dataArmors[id];

        if (baseItem) {
            let left = actor.addREItem(baseItem, amount);
            if (left > 0) $gameMessage.add("No space in " + actor.name() + "'s case for " + baseItem.name);
        }
    });

    PluginManager.registerCommand(pluginName, "RemoveItemActor", args => {
        let actor = $gameActors.actor(Number(args.actorId));
        if (!actor) return;
        let id = Number(args.itemId);
        let amount = Number(args.amount);

        for (let i = actor.reInventory.length - 1; i >= 0 && amount > 0; i--) {
            let item = actor.reInventory[i];
            let isTarget = false;
            if (args.type === "Item" && item.isItem && item.id === id) isTarget = true;
            if (args.type === "Weapon" && item.isWeapon && item.id === id) isTarget = true;
            if (args.type === "Armor" && item.isArmor && item.id === id) isTarget = true;

            if (isTarget) {
                let removeAmt = Math.min(item.amount, amount);
                actor.removeREItem(item, removeAmt);
                amount -= removeAmt;
            }
        }
    });

    //=============================================================================
    // Scene_Map Updates
    //=============================================================================
    const _Scene_Map_updateScene = Scene_Map.prototype.updateScene;
    Scene_Map.prototype.updateScene = function () {
        _Scene_Map_updateScene.call(this);
        if (!SceneManager.isSceneChanging() && !$gameMap.isEventRunning() && !this.isBusy()) {
            if (Input.isTriggered('reInvOpen')) {
                SoundManager.playCursor();
                SceneManager.push(Scene_REInventory);
            }
        }
    };

    //=============================================================================
    // DataManager Tags
    //=============================================================================
    const _DataManager_isDatabaseLoaded = DataManager.isDatabaseLoaded;
    DataManager.isDatabaseLoaded = function () {
        if (!_DataManager_isDatabaseLoaded.call(this)) return false;
        if (!this._reTagsLoaded) {
            this.processRETags($dataItems, true);
            this.processRETags($dataWeapons, false);
            this.processRETags($dataArmors, false);
            this._reTagsLoaded = true;
        }
        return true;
    };

    DataManager.processRETags = function (group, isItem) {
        for (let i = 1; i < group.length; i++) {
            let obj = group[i];
            if (!obj) continue;

            obj.reWidth = 1;
            obj.reHeight = 1;
            obj.reMaxStack = 1;
            obj.reCombineTarget = 0;
            obj.reCombineResult = 0;
            obj.reCombineSourceReq = 1;
            obj.reCombineTargetReq = 1;

            obj.reMerchantSell = !!obj.note.match(/<RE_MerchantSell>/i);
            let matchSwitch = obj.note.match(/<RE_MerchantSwitch:\s*(\d+)>/i);
            obj.reMerchantSwitch = matchSwitch ? Number(matchSwitch[1]) : 0;

            obj.reUpgrades = [];
            let upgradeRegex = /<RE_Upgrade:\s*(.+?),\s*(ATK|DEF|VAR:\d+),\s*(\d+),\s*(\d+),\s*(.+?),\s*(\d+)>/gi;
            let match;
            while ((match = upgradeRegex.exec(obj.note)) !== null) {
                obj.reUpgrades.push({
                    name: String(match[1]).trim(),
                    stat: String(match[2]).trim().toUpperCase(),
                    amount: Number(match[3]),
                    cost: Number(match[4]),
                    description: String(match[5]).trim(),
                    reqSwitch: Number(match[6])
                });
            }

          if (obj.meta.RE_Size) {
                let size = obj.meta.RE_Size.split(',').map(Number);
                obj.reWidth = size[0] || 1;
                obj.reHeight = size[1] || 1;
            }
            if (obj.meta.RE_MaxStack) {
                obj.reMaxStack = Number(obj.meta.RE_MaxStack);
            }
            
      
            obj.reImage = "";
            if (obj.meta.RE_Image) {
                obj.reImage = String(obj.meta.RE_Image).trim();
            }
      

            if (obj.meta.RE_Combine_Item) {
                let combo = obj.meta.RE_Combine_Item.split(',').map(Number);
                obj.reCombineTarget = combo[0];
                obj.reCombineResult = combo[1];
                if (combo.length >= 3) obj.reCombineSourceReq = combo[2];
                if (combo.length >= 4) obj.reCombineTargetReq = combo[3];
            }
        }
    };

    //=============================================================================
    // Save/Load Fix & Event Tags
    //=============================================================================
    const _DataManager_extractSaveContents = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function (contents) {
        _DataManager_extractSaveContents.call(this, contents);
        for (let actor of $gameActors._data) {
            if (actor && actor.reInventory) {
                actor.reInventory = actor.reInventory.map(obj => {
                    let instance = new RE_InstanceItem({ id: obj.id }, obj.amount);
                    Object.assign(instance, obj);
                    return instance;
                });
            }
        }
    };

    const _Game_Event_start = Game_Event.prototype.start;
    Game_Event.prototype.start = function () {
        if (this.event().note.match(/<merchant>/i)) {
            SceneManager.push(Scene_REMerchant);
            return;
        }
        _Game_Event_start.call(this);
    };

    //=============================================================================
    // RE_InstanceItem
    //=============================================================================
    class RE_InstanceItem {
        constructor(baseItem, amount) {
            this.id = baseItem.id;
            this.isItem = DataManager.isItem(baseItem);
            this.isWeapon = DataManager.isWeapon(baseItem);
            this.isArmor = DataManager.isArmor(baseItem);
            this.amount = amount || 1;
            this.x = -1;
            this.y = -1;
            this.rotated = false;
            this.equipped = false;

            this.upgradeLevel = 0;
            this.bonusParams = [0, 0, 0, 0, 0, 0, 0, 0];
            this.appliedUpgrades = [];
        }

        getBase() {
            if (this.isItem) return $dataItems[this.id];
            if (this.isWeapon) return $dataWeapons[this.id];
            if (this.isArmor) return $dataArmors[this.id];
            return null;
        }

        getWidth() { return this.rotated ? this.getBase().reHeight : this.getBase().reWidth; }
        getHeight() { return this.rotated ? this.getBase().reWidth : this.getBase().reHeight; }
        getMaxStack() { return this.getBase().reMaxStack; }
    }

    //=============================================================================
    // Game_Actor
    //=============================================================================
    const _Game_Actor_setup = Game_Actor.prototype.setup;
    Game_Actor.prototype.setup = function (actorId) {
        _Game_Actor_setup.call(this, actorId);
        this.reInventory = [];
    };

    Game_Actor.prototype.getCaseCols = function () {
        let actorData = $dataActors[this.actorId()];
        if (actorData.meta.RE_CaseSize) return Number(actorData.meta.RE_CaseSize.split(',')[0]);
        return DEF_COLS;
    };

    Game_Actor.prototype.getCaseRows = function () {
        let actorData = $dataActors[this.actorId()];
        if (actorData.meta.RE_CaseSize) return Number(actorData.meta.RE_CaseSize.split(',')[1]);
        return DEF_ROWS;
    };

    Game_Actor.prototype.canFitREItem = function (instanceItem, targetX, targetY) {
        const w = instanceItem.getWidth();
        const h = instanceItem.getHeight();
        const cols = this.getCaseCols();
        const rows = this.getCaseRows();

        if (targetX < 0 || targetY < 0 || targetX + w > cols || targetY + h > rows) return false;

        for (let item of this.reInventory) {
            if (item === instanceItem) continue;
            if (targetX < item.x + item.getWidth() &&
                targetX + w > item.x &&
                targetY < item.y + item.getHeight() &&
                targetY + h > item.y) {
                return false;
            }
        }
        return true;
    };

    Game_Actor.prototype.findFreeSpace = function (instanceItem) {
        const cols = this.getCaseCols();
        const rows = this.getCaseRows();
        for (let y = 0; y <= rows - instanceItem.getHeight(); y++) {
            for (let x = 0; x <= cols - instanceItem.getWidth(); x++) {
                if (this.canFitREItem(instanceItem, x, y)) return { x: x, y: y };
            }
        }
        return null;
    };

    Game_Actor.prototype.addREItem = function (baseItem, amount) {
        let remaining = amount;

        for (let item of this.reInventory) {
            if (item.id === baseItem.id && item.isItem === DataManager.isItem(baseItem)) {
                let space = item.getMaxStack() - item.amount;
                if (space > 0) {
                    let addAmount = Math.min(space, remaining);
                    item.amount += addAmount;
                    remaining -= addAmount;
                    if (remaining <= 0) return 0;
                }
            }
        }

        while (remaining > 0) {
            let instance = new RE_InstanceItem(baseItem, 0);
            let addAmount = Math.min(instance.getMaxStack(), remaining);
            instance.amount = addAmount;

            let pos = this.findFreeSpace(instance);
            if (!pos) {
                instance.rotated = true;
                pos = this.findFreeSpace(instance);
                if (!pos) return remaining;
            }

            instance.x = pos.x;
            instance.y = pos.y;
            this.reInventory.push(instance);
            remaining -= addAmount;
        }
        return 0;
    };

    Game_Actor.prototype.removeREItem = function (instanceItem, amount) {
        let index = this.reInventory.indexOf(instanceItem);
        if (index > -1) {
            this.reInventory[index].amount -= amount;
            if (this.reInventory[index].amount <= 0) {
                if (this.reInventory[index].equipped) {
                    let base = this.reInventory[index].getBase();
                    let slotId = this.reInventory[index].isWeapon ? 0 : base.etypeId - 1;
                    this.forceChangeEquip(slotId, null);
                }
                this.reInventory.splice(index, 1);
            }
        }
    };

    Game_Actor.prototype.equipREItem = function (instanceItem) {
        let base = instanceItem.getBase();
        let slotId = instanceItem.isWeapon ? 0 : base.etypeId - 1;

        if (!this.canEquip(base)) return false;

        for (let item of this.reInventory) {
            if (item.equipped) {
                let ibase = item.getBase();
                let islotId = item.isWeapon ? 0 : ibase.etypeId - 1;
                if (islotId === slotId) item.equipped = false;
            }
        }

        instanceItem.equipped = true;
        this.forceChangeEquip(slotId, base);
        return true;
    };

    const _Game_Actor_paramPlus = Game_Actor.prototype.paramPlus;
    Game_Actor.prototype.paramPlus = function (paramId) {
        let value = _Game_Actor_paramPlus.call(this, paramId);
        if (this.reInventory) {
            for (let item of this.reInventory) {
                if (item.equipped) {
                    value += item.bonusParams[paramId];
                }
            }
        }
        return value;
    };

    //=============================================================================
    // Game_Party
    //=============================================================================
    Game_Party.prototype.gainItem = function (item, amount, includeEquip) {
        if (!item) return;
        if (amount > 0) {
            let remaining = amount;
            for (let actor of this.members()) {
                remaining = actor.addREItem(item, remaining);
                if (remaining <= 0) break;
            }
            if (remaining > 0) {
                $gameMessage.add("No space in Attache Cases. Discarded " + remaining + "x " + item.name);
            }
        } else {
            let remaining = -amount;
            for (let actor of this.members()) {
                for (let i = actor.reInventory.length - 1; i >= 0; i--) {
                    let invItem = actor.reInventory[i];
                    if (invItem.getBase().id === item.id) {
                        let removeAmount = Math.min(invItem.amount, remaining);
                        actor.removeREItem(invItem, removeAmount);
                        remaining -= removeAmount;
                        if (remaining <= 0) return;
                    }
                }
            }
        }
    };

    Game_Party.prototype.items = function () { return []; };
    Game_Party.prototype.weapons = function () { return []; };
    Game_Party.prototype.armors = function () { return []; };
    Game_Party.prototype.equipItems = function () { return []; };
    Game_Party.prototype.hasItem = function (item, includeEquip) {
        for (let actor of this.members()) {
            if (actor.reInventory.some(i => i.getBase().id === item.id)) return true;
        }
        return false;
    };
    Game_Party.prototype.numItems = function (item) {
        let count = 0;
        for (let actor of this.members()) {
            count += actor.reInventory.filter(i => i.getBase().id === item.id).reduce((a, b) => a + b.amount, 0);
        }
        return count;
    };

    const _Scene_Menu_commandItem = Scene_Menu.prototype.commandItem;
    Scene_Menu.prototype.commandItem = function () {
        SceneManager.push(Scene_REInventory);
    };

    //=============================================================================
    // Sprite_REItem
    //=============================================================================
    class Sprite_REItem extends Sprite {
        constructor(instanceItem) {
            super();
            this._item = instanceItem;
            this.createGraphics();
        }

        createGraphics() {
            if (this.bitmap) {
                this.bitmap.destroy();
            }
            this.bitmap = new Bitmap(
                this._item.getWidth() * CELL_SIZE,
                this._item.getHeight() * CELL_SIZE
            );
            this.updateGraphics();
        }

        destroy(options) {
            if (this.bitmap) {
                this.bitmap.destroy();
                this.bitmap = null;
            }
            super.destroy(options);
        }
       updateGraphics() {
            this.bitmap.clear();
            const w = this._item.getWidth() * CELL_SIZE;
            const h = this._item.getHeight() * CELL_SIZE;

            this.bitmap.fillRect(0, 0, w, h, '#1a2230');
            this.bitmap.strokeRect(0, 0, w, h, '#ffffff');

            const base = this._item.getBase();

            if (base.reImage) {
                const customBmp = ImageManager.loadPicture(base.reImage);
                customBmp.addLoadListener(() => {
                    if (this._item.rotated) {
                        // Rotaciona a imagem visualmente em 90 graus
                        const ctx = this.bitmap.context;
                        ctx.save();
                        ctx.translate(w / 2, h / 2);
                        ctx.rotate(90 * Math.PI / 180);
                        
                        // Garante compatibilidade caso a imagem esteja no formato de Canvas ou Image do MZ
                        const imgSource = customBmp.canvas || customBmp._canvas || customBmp.image || customBmp._image;
                        ctx.drawImage(imgSource, -h / 2, -w / 2, h, w);
                        
                        ctx.restore();
                        this.bitmap._baseTexture.update(); // Atualiza a textura corretamente no MZ
                    } else {
                        // Desenha a imagem esticada para caber nos blocos sem rotacionar
                        this.bitmap.blt(customBmp, 0, 0, customBmp.width, customBmp.height, 0, 0, w, h);
                    }
                });
            } else {
                const iconIndex = base.iconIndex;
                const sysBmp = ImageManager.loadSystem('IconSet');

                sysBmp.addLoadListener(() => {
                    const pw = ImageManager.iconWidth;
                    const ph = ImageManager.iconHeight;
                    const sx = (iconIndex % 16) * pw;
                    const sy = Math.floor(iconIndex / 16) * ph;

                    const dx = (w - pw) / 2;
                    const dy = (h - ph) / 2;
                    this.bitmap.blt(sysBmp, sx, sy, pw, ph, dx, dy);
                });
            }

            this.bitmap.fontSize = 16;
            this.bitmap.outlineColor = 'black';
            this.bitmap.outlineWidth = 3;

            if (this._item.amount > 1) {
                this.bitmap.drawText(this._item.amount, 4, h - 20, w - 8, 20, 'right');
            }

            if (this._item.equipped) {
                this.bitmap.textColor = '#ffff00';
                this.bitmap.drawText("E", 4, 0, w - 8, 20, 'left');
                this.bitmap.textColor = '#ffffff';
            }

            if (this._item.upgradeLevel > 0) {
                this.bitmap.textColor = '#00ff00';
                this.bitmap.drawText("+" + this._item.upgradeLevel, 4, 0, w - 8, 20, 'right');
                this.bitmap.textColor = '#ffffff';
            }
        }

        rotate() {
            this._item.rotated = !this._item.rotated;
            this.createGraphics();
        }
    }

    //=============================================================================
    // Universal Custom Window Visuals Overrider
    //=============================================================================
    const customizeWindowVisuals = (win, isMerchant) => {
        const hideBorders = isMerchant ? MERCH_HIDE_BORDERS : INV_HIDE_BORDERS;
        const bgColor = isMerchant ? MERCH_WIN_COLOR : INV_WIN_COLOR;
        const borderColor = isMerchant ? MERCH_BORDER_COLOR : INV_BORDER_COLOR;
        const targetOpacity = isMerchant ? MERCH_WIN_OPACITY : WIN_OPACITY;
        const thick = isMerchant ? MERCH_BORDER_THICK : INV_BORDER_THICK;

        const useCustom = hideBorders || bgColor || borderColor;

        if (useCustom) {
            if (!win._reCustomSprite) {
                win._reCustomSprite = new Sprite(new Bitmap(win.width, win.height));
                win.addChildAt(win._reCustomSprite, 0);
            }

            win._reCustomSprite.bitmap.clear();
            win._reCustomSprite.opacity = targetOpacity;

            let drawBg = bgColor ? bgColor : 'rgba(0, 0, 0, 0.7)';
            win._reCustomSprite.bitmap.fillRect(0, 0, win.width, win.height, drawBg);

            if (!hideBorders && borderColor) {
                let w = win.width;
                let h = win.height;
                win._reCustomSprite.bitmap.fillRect(0, 0, w, thick, borderColor);
                win._reCustomSprite.bitmap.fillRect(0, h - thick, w, thick, borderColor);
                win._reCustomSprite.bitmap.fillRect(0, 0, thick, h, borderColor);
                win._reCustomSprite.bitmap.fillRect(w - thick, 0, thick, h, borderColor);
            }
        }

        const _update = win.update;
        win.update = function () {
            _update.call(this);
            if (useCustom) {
                this.opacity = 0;
                this.backOpacity = 0;
                this.frameOpacity = 0;
            } else {
                this.opacity = targetOpacity;
                this.backOpacity = targetOpacity;
                this.frameOpacity = targetOpacity;
            }
        };

        const _resetTextColor = win.resetTextColor;
        win.resetTextColor = function () {
            this.changeTextColor(FONT_COLOR);
        };
    };

    //=============================================================================
    // Window_RECombineConfirm
    //=============================================================================
    class Window_RECombineConfirm extends Window_Command {
        constructor(rect) {
            super(rect);
            this.hide();
            this.deactivate();
        }
        makeCommandList() {
            this.addCommand(TEXT_YES, 'yes');
            this.addCommand(TEXT_NO, 'no');
        }
    }

    class Window_RECommand extends Window_Command {
        constructor(rect) {
            super(rect);
            this.hide();
            this.deactivate();
            this._item = null;
        }
        setItem(item) {
            this._item = item;
            this.refresh();
        }
        makeCommandList() {
            if (!this._item) return;
            let base = this._item.getBase();

            if (this._item.isItem && [1, 2].includes(base.itypeId)) {
                this.addCommand(TEXT_USE, 'use');
            }
            if (this._item.isWeapon || this._item.isArmor) {
                if (this._item.equipped) {
                    this.addCommand(TEXT_UNEQUIP, 'unequip');
                } else {
                    this.addCommand(TEXT_EQUIP, 'equip');
                }
            }
            this.addCommand(TEXT_MOVE, 'move');

            if ($gameParty.members().length > 1) {
                this.addCommand(TEXT_SEND, 'send');
            }

            if (this._item.isItem && base.reCombineTarget > 0) {
                this.addCommand(TEXT_COMBINE, 'combine');
            }
            this.addCommand(TEXT_DISCARD, 'discard');
            this.addCommand(TEXT_CANCEL, 'cancel');
        }
    }

    class Window_RETransferActor extends Window_Command {
        constructor(rect) {
            super(rect);
            this.hide();
            this.deactivate();
            this._currentActorId = 0;
        }
        setActorId(id) {
            this._currentActorId = id;
            this.refresh();
        }
        makeCommandList() {
            for (let actor of $gameParty.members()) {
                if (actor.actorId() !== this._currentActorId) {
                    this.addCommand(actor.name(), 'actor_select', true, actor.actorId());
                }
            }
            this.addCommand(TEXT_CANCEL, 'cancel');
        }
    }

    //=============================================================================
    // Scene_REInventory
    //=============================================================================
    class Scene_REInventory extends Scene_MenuBase {
        create() {
            super.create();
            this._actorIndex = $gameParty.members().indexOf($gameParty.menuActor());
            if (this._actorIndex < 0) this._actorIndex = 0;
            this._combineSource = null;

            this.createUIElements();
            this.refreshActor();
        }

        createBackground() {
            super.createBackground();
            this._customBg = new Sprite();
            if (BG_IMAGE) {
                this._customBg.bitmap = ImageManager.loadPicture(BG_IMAGE);
                if (STRETCH_BG) {
                    this._customBg.bitmap.addLoadListener(() => {
                        this._customBg.scale.x = Graphics.width / this._customBg.bitmap.width;
                        this._customBg.scale.y = Graphics.height / this._customBg.bitmap.height;
                    });
                }
            } else {
                this._customBg.bitmap = new Bitmap(Graphics.width, Graphics.height);
                this._customBg.bitmap.fillAll('#000000');
            }
            this.addChild(this._customBg);
        }

        actor() {
            return $gameParty.members()[this._actorIndex];
        }

        createUIElements() {
            let windowLayerIndex = this.children.indexOf(this._windowLayer);
            if (windowLayerIndex < 0) windowLayerIndex = this.children.length;

            this._bustSprite = new Sprite();
            this.addChildAt(this._bustSprite, windowLayerIndex);

            this._gridContainer = new Sprite();
            this.addChildAt(this._gridContainer, windowLayerIndex);

            this._bgGrid = new Sprite();
            this._gridContainer.addChild(this._bgGrid);

            this._itemLayer = new Sprite();
            this._gridContainer.addChild(this._itemLayer);

            this._helpWindow = new Window_Help(new Rectangle(0, Graphics.boxHeight - 100, Graphics.boxWidth, 100));
            customizeWindowVisuals(this._helpWindow, false);
            this.addWindow(this._helpWindow);

            this._commandWindow = new Window_RECommand(new Rectangle(0, 0, 160, 240));
            customizeWindowVisuals(this._commandWindow, false);
            this._commandWindow.setHandler('use', this.onItemUse.bind(this));
            this._commandWindow.setHandler('equip', this.onItemEquip.bind(this));
            this._commandWindow.setHandler('unequip', this.onItemUnequip.bind(this));
            this._commandWindow.setHandler('send', this.onItemSendInit.bind(this));
            this._commandWindow.setHandler('combine', this.onItemCombineInit.bind(this));
            this._commandWindow.setHandler('discard', this.onItemDiscard.bind(this));
            this._commandWindow.setHandler('cancel', this.onCommandCancel.bind(this));
            this._commandWindow.setHandler('move', this.onItemMoveInit.bind(this));
            this.addWindow(this._commandWindow);

            this._transferWindow = new Window_RETransferActor(new Rectangle(0, 0, 200, 200));
            customizeWindowVisuals(this._transferWindow, false);
            this._transferWindow.setHandler('actor_select', this.onTransferOk.bind(this));
            this._transferWindow.setHandler('cancel', this.onTransferCancel.bind(this));
            this.addWindow(this._transferWindow);

            this._cursorSprite = new Sprite();
            this._cursorSprite.bitmap = new Bitmap(1000, 1000);
            this._gridContainer.addChild(this._cursorSprite);

            this._cursorX = 0;
            this._cursorY = 0;
            this._movingItem = null;
            this._movingSprite = null;

            this._confirmWindow = new Window_RECombineConfirm(new Rectangle(0, 0, 160, 120));
            customizeWindowVisuals(this._confirmWindow, false);
            this._confirmWindow.setHandler('yes', this.onCombineConfirmYes.bind(this));
            this._confirmWindow.setHandler('no', this.onCombineConfirmNo.bind(this));
            this._confirmWindow.setHandler('cancel', this.onCombineConfirmNo.bind(this));
            this.addWindow(this._confirmWindow);

            this._discardConfirmWindow = new Window_REDiscardConfirm(new Rectangle(0, 0, 160, 120));
            customizeWindowVisuals(this._discardConfirmWindow, false);
            this._discardConfirmWindow.setHandler('yes', this.onDiscardConfirmYes.bind(this));
            this._discardConfirmWindow.setHandler('no', this.onDiscardConfirmNo.bind(this));
            this._discardConfirmWindow.setHandler('cancel', this.onDiscardConfirmNo.bind(this));
            this.addWindow(this._discardConfirmWindow);

            this._dragLayer = new Sprite();
            this.addChild(this._dragLayer);

            this._hudSprite = new Sprite();
            this.addChild(this._hudSprite);

            this._draggingSprite = null;
        }

        refreshActor() {
            let a = this.actor();
            let actData = $dataActors[a.actorId()];

            if (actData.meta.RE_Bust) {
                this._bustSprite.bitmap = ImageManager.loadPicture(actData.meta.RE_Bust.trim());

                let bX = BUST_X;
                let bY = BUST_Y;
                let bS = BUST_SCALE;

                if (actData.meta.RE_BustConfig) {
                    let config = actData.meta.RE_BustConfig.split(',').map(Number);
                    if (!isNaN(config[0])) bX = config[0];
                    if (!isNaN(config[1])) bY = config[1];
                    if (!isNaN(config[2])) bS = config[2] / 100;
                }

                this._bustSprite.x = bX;
                this._bustSprite.y = bY;
                this._bustSprite.scale.x = bS;
                this._bustSprite.scale.y = bS;
            } else {
                this._bustSprite.bitmap = null;
            }

            const cols = a.getCaseCols();
            const rows = a.getCaseRows();

            let cX = INV_OFFSET_X;
            let cY = INV_OFFSET_Y;

            if (CENTER_INV) {
                cX = (Graphics.boxWidth - (cols * CELL_SIZE)) / 2;
                cY = (Graphics.boxHeight - (rows * CELL_SIZE)) / 2;
            }

            if (actData.meta.RE_CasePos) {
                let pos = actData.meta.RE_CasePos.split(',').map(Number);
                cX = pos[0]; cY = pos[1];
            }

            this._gridContainer.x = cX;
            this._gridContainer.y = cY;

            if (GRID_BG_IMG) {
                this._bgGrid.bitmap = ImageManager.loadPicture(GRID_BG_IMG);
                this._bgGrid.opacity = GRID_OPACITY;
            } else {
                this._bgGrid.bitmap = new Bitmap(cols * CELL_SIZE, rows * CELL_SIZE);
                this._bgGrid.opacity = GRID_OPACITY;
                this._bgGrid.bitmap.fillRect(0, 0, this._bgGrid.bitmap.width, this._bgGrid.bitmap.height, '#0a0a0a');
                for (let y = 0; y < rows; y++) {
                    for (let x = 0; x < cols; x++) {
                        this._bgGrid.bitmap.strokeRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE, '#444444');
                    }
                }
            }

            this.drawItems();
            this.drawHUD();
            this._helpWindow.setText("");
            this._helpWindow.hide();

            this._cursorX = 0;
            this._cursorY = 0;
            this.updateCursorPosition();
        }

        drawHUD() {
            if (!this._hudSprite.bitmap) {
                this._hudSprite.bitmap = new Bitmap(Graphics.width, Graphics.height);
            }
            this._hudSprite.bitmap.clear();
            let a = this.actor();

            if (SHOW_BARS) {
                let bw = BAR_W;
                let bh = BAR_H;

                let hpRate = a.mhp > 0 ? a.hp / a.mhp : 0;
                this._hudSprite.bitmap.fillRect(BAR_X, BAR_Y, bw, bh, '#000000');
                this._hudSprite.bitmap.gradientFillRect(BAR_X + 1, BAR_Y + 1, (bw - 2) * hpRate, bh - 2, HP_C1, HP_C2);
                this._hudSprite.bitmap.textColor = '#ffffff';
                this._hudSprite.bitmap.fontSize = bh - 4;
                this._hudSprite.bitmap.drawText(`${HP_TEXT} ${a.hp} / ${a.mhp}`, BAR_X + 5, BAR_Y, bw - 10, bh, 'right');

                let mpRate = a.mmp > 0 ? a.mp / a.mmp : 0;
                let my = BAR_Y + bh + 4;
                this._hudSprite.bitmap.fillRect(BAR_X, my, bw, bh, '#000000');
                this._hudSprite.bitmap.gradientFillRect(BAR_X + 1, my + 1, (bw - 2) * mpRate, bh - 2, MP_C1, MP_C2);
                this._hudSprite.bitmap.drawText(`${MP_TEXT} ${a.mp} / ${a.mmp}`, BAR_X + 5, my, bw - 10, bh, 'right');
            }

            if (SHOW_GOLD) {
                let text = $gameParty.gold() + " " + TextManager.currencyUnit;
                this._hudSprite.bitmap.fontSize = 24;
                this._hudSprite.bitmap.textColor = GOLD_COLOR;
                this._hudSprite.bitmap.drawText(text, GOLD_X, GOLD_Y, 300, 32, 'left');
                this._hudSprite.bitmap.textColor = '#ffffff';
            }

            if (SHOW_VAR) {
                let text = VAR_LABEL + " " + $gameVariables.value(VAR_ID);
                this._hudSprite.bitmap.fontSize = 24;
                this._hudSprite.bitmap.textColor = VAR_COLOR;
                this._hudSprite.bitmap.drawText(text, VAR_X, VAR_Y, VAR_W, 32, 'left');
                this._hudSprite.bitmap.textColor = '#ffffff';
            }
        }

       drawItems() {
            if (this._sprites) {
                const oldSprites = this._sprites;
                this._sprites = []; 
                for (let spr of oldSprites) {
                    if (spr.parent) {
                        spr.parent.removeChild(spr);
                    }
                    if (spr.bitmap) {
                        spr.bitmap.destroy();
                    }
                    try { 
                        spr.destroy(); 
                    } catch (e) { } 
                }
            } else {
                this._sprites = [];
            }

            if (this._itemLayer) {
                this._itemLayer.removeChildren();
            }

            for (let item of this.actor().reInventory) {
                let spr = new Sprite_REItem(item);
                spr.x = item.x * CELL_SIZE;
                spr.y = item.y * CELL_SIZE;
                spr.opacity = ITEM_OPACITY;
                this._itemLayer.addChild(spr);
                this._sprites.push(spr);
            }
        }

        update() {
            super.update();
            if (this._commandWindow.active || this._confirmWindow.active || this._discardConfirmWindow.active) return;

            this.handleCursorInput();
            this.handleInput();
            this.handleKeyboardAction();
            this.handleDragAndDrop();
            this.updateHelpText();
        }

        handleInput() {
            if (Input.isTriggered('cancel') && !this._draggingSprite && !this._movingItem) {
                SoundManager.playCancel();
                SceneManager.pop();
            }
            if (Input.isTriggered('pageup') && !this._draggingSprite && !this._movingItem) {
                SoundManager.playCursor();
                this._actorIndex = (this._actorIndex - 1 + $gameParty.members().length) % $gameParty.members().length;
                this.refreshActor();
            }
            if (Input.isTriggered('pagedown') && !this._draggingSprite && !this._movingItem) {
                SoundManager.playCursor();
                this._actorIndex = (this._actorIndex + 1) % $gameParty.members().length;
                this.refreshActor();
            }
        }

        handleDragAndDrop() {
            if (this._movingItem) return;

            const mx = TouchInput.x - this._gridContainer.x;
            const my = TouchInput.y - this._gridContainer.y;

            let hoveredItem = null;
            for (let spr of this._sprites) {
                if (!spr || !spr.transform) continue; 
                if (mx >= spr.x && mx <= spr.x + spr.width && my >= spr.y && my <= spr.y + spr.height) {
                    hoveredItem = spr._item;
                    break;
                }
            }

            if (TouchInput.isCancelled() && !this._draggingSprite && hoveredItem) {
                let spr = this._sprites.find(s => s._item === hoveredItem);
                if (spr) this.openCommandMenu(spr);
                SoundManager.playOk();
                return;
            }

            if (TouchInput.isTriggered() && !this._draggingSprite && hoveredItem) {
                let spr = this._sprites.find(s => s._item === hoveredItem);
                if (spr && spr.transform) {
                    this._draggingSprite = spr;

                    this._dragOffsetX = TouchInput.x - (this._gridContainer.x + spr.x);
                    this._dragOffsetY = TouchInput.y - (this._gridContainer.y + spr.y);

                    this._originalX = spr._item.x;
                    this._originalY = spr._item.y;
                    this._originalRotated = spr._item.rotated;

                    this._itemLayer.removeChild(spr);
                    this._dragLayer.addChild(spr);
                    SoundManager.playCursor();
                }
            }

            if (this._draggingSprite && this._draggingSprite.transform) {
                if (TouchInput.isPressed()) {
                    this._draggingSprite.x = TouchInput.x - this._dragOffsetX;
                    this._draggingSprite.y = TouchInput.y - this._dragOffsetY;

                    if (TouchInput.isCancelled() || Input.isTriggered('reInvRot')) {
                        this._draggingSprite.rotate();
                        SoundManager.playEquip();
                    }
                } else {
                    let relX = this._draggingSprite.x - this._gridContainer.x;
                    let relY = this._draggingSprite.y - this._gridContainer.y;

                    let dropCellX = Math.round(relX / CELL_SIZE);
                    let dropCellY = Math.round(relY / CELL_SIZE);
                    let instance = this._draggingSprite._item;

                    this._dragLayer.removeChild(this._draggingSprite);
                    this._itemLayer.addChild(this._draggingSprite);

                    if (dropCellX === this._originalX && dropCellY === this._originalY) {
                        this._draggingSprite.x = this._originalX * CELL_SIZE;
                        this._draggingSprite.y = this._originalY * CELL_SIZE;
                        this._draggingSprite = null;
                        return;
                    }

                    instance.x = -1; instance.y = -1;
                    if (this.actor().canFitREItem(instance, dropCellX, dropCellY)) {
                        instance.x = dropCellX;
                        instance.y = dropCellY;
                        SoundManager.playOk();
                    } else {
                        instance.x = this._originalX;
                        instance.y = this._originalY;
                        instance.rotated = this._originalRotated;
                        this._draggingSprite.createGraphics();
                        SoundManager.playBuzzer();
                    }

                    this._draggingSprite.x = instance.x * CELL_SIZE;
                    this._draggingSprite.y = instance.y * CELL_SIZE;
                    this._draggingSprite = null;
                }
            } else if (this._draggingSprite && !this._draggingSprite.transform) {
                this._draggingSprite = null;
            }
        }

        handleCursorInput() {
            if (this._draggingSprite) return;

            let moved = false;
            let cols = this.actor().getCaseCols();
            let rows = this.actor().getCaseRows();

            if (Input.isRepeated('right')) { this._cursorX++; moved = true; }
            if (Input.isRepeated('left')) { this._cursorX--; moved = true; }
            if (Input.isRepeated('down')) { this._cursorY++; moved = true; }
            if (Input.isRepeated('up')) { this._cursorY--; moved = true; }

            if (this._cursorX < 0) this._cursorX = 0;
            if (this._cursorX >= cols) this._cursorX = cols - 1;
            if (this._cursorY < 0) this._cursorY = 0;
            if (this._cursorY >= rows) this._cursorY = rows - 1;

            if (moved) {
                SoundManager.playCursor();
                this.updateCursorPosition();
            }
        }

        updateCursorPosition() {
            this._cursorSprite.bitmap.clear();
            let w = CELL_SIZE;
            let h = CELL_SIZE;

            if (this._movingItem) {
                w = this._movingItem.getWidth() * CELL_SIZE;
                h = this._movingItem.getHeight() * CELL_SIZE;

                this._movingSprite.x = this._cursorX * CELL_SIZE;
                this._movingSprite.y = this._cursorY * CELL_SIZE;
            }

            this._cursorSprite.bitmap.fillRect(0, 0, w, h, 'rgba(255, 255, 255, 0.4)');
            this._cursorSprite.x = this._cursorX * CELL_SIZE;
            this._cursorSprite.y = this._cursorY * CELL_SIZE;
        }

        updateHelpText() {
            let hoveredItem = null;
            let mx = TouchInput.x - this._gridContainer.x;
            let my = TouchInput.y - this._gridContainer.y;

            for (let spr of this._sprites) {
                if (!spr || !spr.transform) continue; 
                if (mx >= spr.x && mx <= spr.x + spr.width && my >= spr.y && my <= spr.y + spr.height) {
                    hoveredItem = spr._item;
                    break;
                }
            }

            if (!hoveredItem) {
                for (let spr of this._sprites) {
                    if (!spr || !spr.transform) continue; 
                    let itm = spr._item;
                    if (this._cursorX >= itm.x && this._cursorX < itm.x + itm.getWidth() &&
                        this._cursorY >= itm.y && this._cursorY < itm.y + itm.getHeight()) {
                        hoveredItem = itm;
                        break;
                    }
                }
            }

            if (hoveredItem && !this._draggingSprite && !this._movingItem) {
                this._helpWindow.show();
                this._helpWindow.setText(hoveredItem.getBase().name + "\n" + hoveredItem.getBase().description);
            } else if (!this._draggingSprite && !this._movingItem) {
                this._helpWindow.setText("");
                this._helpWindow.hide();
            }
        }

        handleKeyboardAction() {
            if (this._draggingSprite) return;

            if (this._movingItem) {
                if (Input.isTriggered('reInvRot')) {
                    this._movingSprite.rotate();
                    SoundManager.playEquip();
                    this.updateCursorPosition();
                }

                if (Input.isTriggered('ok')) {
                    let instance = this._movingItem;

                    instance.x = -1; instance.y = -1;
                    if (this.actor().canFitREItem(instance, this._cursorX, this._cursorY)) {
                        instance.x = this._cursorX;
                        instance.y = this._cursorY;

                        this._movingSprite.x = instance.x * CELL_SIZE;
                        this._movingSprite.y = instance.y * CELL_SIZE;

                        SoundManager.playOk();
                        this._movingItem = null;
                        this._movingSprite = null;
                        this.updateCursorPosition();
                    } else {
                        instance.x = this._originalX;
                        instance.y = this._originalY;
                        SoundManager.playBuzzer();
                    }
                } else if (Input.isTriggered('cancel')) {
                    let instance = this._movingItem;
                    instance.x = this._originalX;
                    instance.y = this._originalY;
                    instance.rotated = this._originalRotated;

                    this._movingSprite.createGraphics();
                    this._movingSprite.x = instance.x * CELL_SIZE;
                    this._movingSprite.y = instance.y * CELL_SIZE;

                    SoundManager.playCancel();
                    this._movingItem = null;
                    this._movingSprite = null;
                    this.updateCursorPosition();
                }
            } else {
                if (Input.isTriggered('ok')) {
                    let targetSpr = null;
                    for (let spr of this._sprites) {
                        let itm = spr._item;
                        if (this._cursorX >= itm.x && this._cursorX < itm.x + itm.getWidth() &&
                            this._cursorY >= itm.y && this._cursorY < itm.y + itm.getHeight()) {
                            targetSpr = spr;
                            break;
                        }
                    }
                    if (targetSpr) {
                        SoundManager.playOk();
                        this.openCommandMenu(targetSpr);
                    }
                }
            }
        }

        onItemMoveInit() {
            this.onCommandCancel();
            let spr = this._sprites.find(s => s._item === this._commandWindow._item);
            if (spr) {
                this._movingItem = spr._item;
                this._movingSprite = spr;
                this._originalX = spr._item.x;
                this._originalY = spr._item.y;
                this._originalRotated = spr._item.rotated;

                this._itemLayer.removeChild(spr);
                this._itemLayer.addChild(spr);

                this._cursorX = spr._item.x;
                this._cursorY = spr._item.y;
                this.updateCursorPosition();
                SoundManager.playCursor();
            }
        }

        openCommandMenu(sprite) {
            this._commandWindow.setItem(sprite._item);
            let cx = this._gridContainer.x + sprite.x + (sprite.width / 2);
            let cy = this._gridContainer.y + sprite.y + (sprite.height / 2);
            if (cx + this._commandWindow.width > Graphics.boxWidth) cx = Graphics.boxWidth - this._commandWindow.width;
            if (cy + this._commandWindow.height > Graphics.boxHeight) cy = Graphics.boxHeight - this._commandWindow.height;
            this._commandWindow.x = cx;
            this._commandWindow.y = cy;
            this._commandWindow.show();
            this._commandWindow.activate();
            this._commandWindow.select(0);
        }

        onItemUse() {
            let item = this._commandWindow._item.getBase();
            let action = new Game_Action(this.actor());
            action.setItemObject(item);

            if (action.testApply(this.actor())) {
                action.apply(this.actor());
                if (item.consumable) {
                    this.actor().removeREItem(this._commandWindow._item, 1);
                }
                SoundManager.playUseItem();
                this.refreshActor();

                if ($gameTemp.isCommonEventReserved()) {
                    SceneManager.goto(Scene_Map);
                }
            } else {
                SoundManager.playBuzzer();
            }
            this.onCommandCancel();
        }

        onItemEquip() {
            if (this.actor().equipREItem(this._commandWindow._item)) {
                SoundManager.playEquip();
                this.refreshActor();
            } else {
                SoundManager.playBuzzer();
            }
            this.onCommandCancel();
        }

        onItemUnequip() {
            let item = this._commandWindow._item;
            let base = item.getBase();
            let slotId = item.isWeapon ? 0 : base.etypeId - 1;
            this.actor().forceChangeEquip(slotId, null);
            item.equipped = false;
            SoundManager.playEquip();
            this.refreshActor();
            this.onCommandCancel();
        }

        onItemCombineInit() {
            this._combineSource = this._commandWindow._item;
            let sourceId = this._combineSource.id;
            let reqId = this._combineSource.getBase().reCombineTarget;
            let sourceReq = this._combineSource.getBase().reCombineSourceReq;
            let targetReq = this._combineSource.getBase().reCombineTargetReq;

            let sourceTotal = this.actor().reInventory.filter(i => i.id === sourceId && i.isItem).reduce((a, b) => a + b.amount, 0);
            let targetTotal = this.actor().reInventory.filter(i => i.id === reqId && i.isItem).reduce((a, b) => a + b.amount, 0);

            let canCombine = false;
            let requiredTotal = sourceReq;

            if (sourceId === reqId) {
                requiredTotal = (sourceReq > 1) ? sourceReq : sourceReq + targetReq;
            }

            if (sourceId === reqId) {
                if (sourceTotal >= requiredTotal) canCombine = true;
            } else {
                if (sourceTotal >= sourceReq && targetTotal >= targetReq) canCombine = true;
            }

            if (canCombine) {
                this.onCommandCancel();

                let resultId = this._combineSource.getBase().reCombineResult;
                let resultName = $dataItems[resultId].name;

                this._helpWindow.show();
                this._helpWindow.setText(`Combine into ${resultName}?`);

                this._confirmWindow.x = (Graphics.boxWidth - this._confirmWindow.width) / 2;
                this._confirmWindow.y = (Graphics.boxHeight - this._confirmWindow.height) / 2;
                this._confirmWindow.show();
                this._confirmWindow.activate();
                this._confirmWindow.select(0);
            } else {
                SoundManager.playBuzzer();
                this._helpWindow.setText("Not enough required items to combine.");
                this._commandWindow.activate();
            }
        }

        onCombineConfirmYes() {
            let sourceId = this._combineSource.id;
            let reqId = this._combineSource.getBase().reCombineTarget;
            let resId = this._combineSource.getBase().reCombineResult;
            let sourceReq = this._combineSource.getBase().reCombineSourceReq;
            let targetReq = this._combineSource.getBase().reCombineTargetReq;

            SoundManager.playUseItem();

            const removeById = (id, amount) => {
                let remaining = amount;
                for (let i = this.actor().reInventory.length - 1; i >= 0 && remaining > 0; i--) {
                    let item = this.actor().reInventory[i];
                    if (item.id === id && item.isItem) {
                        let removeAmt = Math.min(item.amount, remaining);
                        this.actor().removeREItem(item, removeAmt);
                        remaining -= removeAmt;
                    }
                }
            };

            let requiredTotal = sourceReq;
            if (sourceId === reqId) {
                requiredTotal = (sourceReq > 1) ? sourceReq : sourceReq + targetReq;
            }

            if (sourceId === reqId) {
                removeById(sourceId, requiredTotal);
            } else {
                removeById(sourceId, sourceReq);
                removeById(reqId, targetReq);
            }

            let left = this.actor().addREItem($dataItems[resId], 1);
            if (left > 0) $gameParty.gainItem($dataItems[resId], 1);

            this.refreshActor();
            this._helpWindow.show();
            this._helpWindow.setText("Items combined successfully!");
            this._confirmWindow.hide();
            this._confirmWindow.deactivate();
        }

        onCombineConfirmNo() {
            SoundManager.playCancel();
            this._confirmWindow.hide();
            this._confirmWindow.deactivate();
            this._helpWindow.setText("");
            this._helpWindow.hide();
        }

        onItemDiscard() {
            this.onCommandCancel();

            let itemName = this._commandWindow._item.getBase().name;
            this._helpWindow.show();
            this._helpWindow.setText(`Discard ${itemName}?`);

            this._discardConfirmWindow.x = (Graphics.boxWidth - this._discardConfirmWindow.width) / 2;
            this._discardConfirmWindow.y = (Graphics.boxHeight - this._discardConfirmWindow.height) / 2;
            this._discardConfirmWindow.show();
            this._discardConfirmWindow.activate();
            this._discardConfirmWindow.select(0);
        }

        onDiscardConfirmYes() {
            SoundManager.playCancel();
            this.actor().removeREItem(this._commandWindow._item, this._commandWindow._item.amount);

            this.refreshActor();
            this._helpWindow.show();
            this._helpWindow.setText("Item discarded.");
            this._discardConfirmWindow.hide();
            this._discardConfirmWindow.deactivate();
        }

        onDiscardConfirmNo() {
            SoundManager.playCancel();
            this._discardConfirmWindow.hide();
            this._discardConfirmWindow.deactivate();
            this._helpWindow.setText("");
            this._helpWindow.hide();
        }

        onCommandCancel() {
            this._commandWindow.hide();
            this._commandWindow.deactivate();
            this._helpWindow.setText("");
            this._helpWindow.hide();
        }

        onItemSendInit() {
            this._commandWindow.hide();
            this._commandWindow.deactivate();

            this._transferWindow.setActorId(this.actor().actorId());

            let ww = 240;
            let wh = this._transferWindow.fittingHeight(this._transferWindow.maxItems());
            let wx = (Graphics.boxWidth - ww) / 2;
            let wy = (Graphics.boxHeight - wh) / 2;

            this._transferWindow.move(wx, wy, ww, wh);

            this._helpWindow.show();
            this._helpWindow.setText("Send to whom?");
            this._transferWindow.show();
            this._transferWindow.activate();
            this._transferWindow.select(0);
        }

        onTransferOk() {
            let targetActorId = this._transferWindow.currentExt();
            let targetActor = $gameActors.actor(targetActorId);
            let itemInst = this._commandWindow._item;
            let baseItem = itemInst.getBase();

            let dummy = new RE_InstanceItem(baseItem, 1);
            let hasSpace = false;

            if (targetActor.findFreeSpace(dummy)) {
                hasSpace = true;
            } else {
                for (let i of targetActor.reInventory) {
                    if (i.id === baseItem.id && i.isItem === DataManager.isItem(baseItem) && i.amount < i.getMaxStack()) {
                        hasSpace = true; break;
                    }
                }
            }

            this._transferWindow.hide();
            this._transferWindow.deactivate();

            if (hasSpace) {
                targetActor.addREItem(baseItem, 1);
                this.actor().removeREItem(itemInst, 1);
                SoundManager.playEquip();
                this.refreshActor();
                this._helpWindow.show();
                this._helpWindow.setText("Item sent to " + targetActor.name() + ".");
            } else {
                SoundManager.playBuzzer();
                this._helpWindow.show();
                this._helpWindow.setText("No space in " + targetActor.name() + "'s case.");

                this._commandWindow.show();
                this._commandWindow.activate();
            }
        }

        onTransferCancel() {
            this._transferWindow.hide();
            this._transferWindow.deactivate();

            this._commandWindow.show();
            this._commandWindow.activate();

            this._helpWindow.setText("");
            this._helpWindow.hide();
        }
    }

    //=============================================================================
    // Merchant Overhaul & Windows Visual Customizer
    //=============================================================================
    const applyMerchantVisuals = (win) => {
        if (MERCH_HIDE_BORDERS) {
            win.frameOpacity = 0;
        } else {
            win.frameOpacity = MERCH_WIN_OPACITY;
        }

        if (MERCH_WIN_COLOR || (MERCH_BORDER_COLOR && !MERCH_HIDE_BORDERS)) {
            win.backOpacity = 0;

            if (MERCH_BORDER_COLOR && !MERCH_HIDE_BORDERS) {
                win.frameOpacity = 0;
            }

            if (!win._customBgSprite) {
                win._customBgSprite = new Sprite(new Bitmap(win.width, win.height));

                if (MERCH_WIN_COLOR) {
                    win._customBgSprite.bitmap.fillRect(0, 0, win.width, win.height, MERCH_WIN_COLOR);
                }

                if (MERCH_BORDER_COLOR && !MERCH_HIDE_BORDERS) {
                    let borderThick = 2;
                    let w = win.width;
                    let h = win.height;
                    let c = MERCH_BORDER_COLOR;

                    win._customBgSprite.bitmap.fillRect(0, 0, w, borderThick, c); // Top
                    win._customBgSprite.bitmap.fillRect(0, h - borderThick, w, borderThick, c); // Bottom
                    win._customBgSprite.bitmap.fillRect(0, 0, borderThick, h, c); // Left
                    win._customBgSprite.bitmap.fillRect(w - borderThick, 0, borderThick, h, c); // Right
                }

                win._customBgSprite.opacity = MERCH_WIN_OPACITY;
                win.addChildAt(win._customBgSprite, 0);
            }
        } else {
            win.backOpacity = MERCH_WIN_OPACITY;
        }

        const _resetTextColor = win.resetTextColor;
        win.resetTextColor = function () {
            this.changeTextColor(FONT_COLOR);
        };
    };

    class Window_MerchantCommand extends Window_Command {
        constructor(rect) { super(rect); }
        makeCommandList() {
            if (MERCH_EN_BUY) this.addCommand(TEXT_BUY, 'buy');
            if (MERCH_EN_SELL) this.addCommand(TEXT_SELL, 'sell');
            if (MERCH_EN_UPG) this.addCommand(TEXT_UPGRADE, 'upgrade');
            this.addCommand(TEXT_LEAVE, 'cancel');
        }
    }

    class Window_MerchantBuy extends Window_Selectable {
        constructor(rect) {
            super(rect);
            this._data = [];
            this.refresh();
            this.hide();
        }
        maxItems() { return this._data ? this._data.length : 0; }
        item() { return this._data && this.index() >= 0 ? this._data[this.index()] : null; }
        makeItemList() {
            this._data = [];
            const checkItem = (item) => {
                if (!item || !item.reMerchantSell) return;
                if (item.reMerchantSwitch > 0 && !$gameSwitches.value(item.reMerchantSwitch)) return;
                this._data.push(item);
            };
            $dataItems.forEach(checkItem);
            $dataWeapons.forEach(checkItem);
            $dataArmors.forEach(checkItem);
        }
        refresh() {
            this.makeItemList();
            super.refresh();
        }
        drawItem(index) {
            let item = this._data[index];
            let rect = this.itemLineRect(index);
            this.drawIcon(item.iconIndex, rect.x, rect.y);
            this.drawText(item.name, rect.x + 36, rect.y, rect.width - 100);
            this.drawText(item.price + "G", rect.x, rect.y, rect.width, 'right');
        }
    }

    class Window_MerchantSell extends Window_Selectable {
        constructor(rect) {
            super(rect);
            this._data = [];
            this.refresh();
            this.hide();
        }
        maxItems() { return this._data ? this._data.length : 0; }
        item() { return this._data && this.index() >= 0 ? this._data[this.index()] : null; }
        makeItemList() {
            this._data = [];
            for (let actor of $gameParty.members()) {
                for (let item of actor.reInventory) {
                    this._data.push({ actor: actor, item: item });
                }
            }
        }
        refresh() {
            this.makeItemList();
            super.refresh();
        }
        drawItem(index) {
            let obj = this._data[index];
            let item = obj.item.getBase();
            let rect = this.itemLineRect(index);
            let price = Math.floor(item.price * (SELL_PERCENT / 100));

            this.drawIcon(item.iconIndex, rect.x, rect.y);

            let itemName = item.name + (obj.item.amount > 1 ? ` x${obj.item.amount}` : "");
            this.drawText(itemName, rect.x + 36, rect.y, rect.width - 320);

            this.drawText(`(${obj.actor.name()})`, rect.x + rect.width - 280, rect.y, 160, 'right');

            this.drawText(price + "G", rect.x, rect.y, rect.width, 'right');
        }
    }

    class Window_MerchantUpgradeGear extends Window_Selectable {
        constructor(rect) {
            super(rect);
            this._data = [];
            this.refresh();
            this.hide();
        }
        maxItems() { return this._data ? this._data.length : 0; }
        item() { return this._data && this.index() >= 0 ? this._data[this.index()] : null; }
        makeItemList() {
            this._data = [];
            for (let actor of $gameParty.members()) {
                for (let item of actor.reInventory) {
                    if (item.isWeapon || item.isArmor) {
                        this._data.push({ actor: actor, item: item });
                    }
                }
            }
        }
        refresh() {
            this.makeItemList();
            super.refresh();
        }
        drawItem(index) {
            let obj = this._data[index];
            let item = obj.item.getBase();
            let rect = this.itemLineRect(index);
            this.drawIcon(item.iconIndex, rect.x, rect.y);
            this.drawText(item.name, rect.x + 36, rect.y, rect.width - 150);
            this.drawText(`(${obj.actor.name()})`, rect.x, rect.y, rect.width, 'right');
        }
    }

    class Window_MerchantConfirm extends Window_Command {
        constructor(rect) {
            super(rect);
            this.hide();
            this.deactivate();
        }
        makeCommandList() {
            this.addCommand(TEXT_YES, 'yes');
            this.addCommand(TEXT_NO, 'no');
        }
    }



    class Window_MerchantUpgradeAction extends Window_Command {
        constructor(rect) {
            super(rect);
            this._gear = null;
            this.hide();
        }
        setGear(gearObj) {
            this._gear = gearObj ? gearObj.item : null;
            this.refresh();
        }
        updateHelp() {
            if (!this._helpWindow || !this.currentExt()) return;
            let upgData = this.currentExt().data;
            if (upgData && upgData.description) {
                this._helpWindow.setText(upgData.description);
            } else {
                this._helpWindow.setText("");
            }
        }
        makeCommandList() {
            if (!this._gear) return;
            let base = this._gear.getBase();
            let hasValidUpgrades = false;

            if (base.reUpgrades && base.reUpgrades.length > 0) {
                base.reUpgrades.forEach((upg, i) => {
                    if (upg.reqSwitch > 0 && !$gameSwitches.value(upg.reqSwitch)) return;

                    hasValidUpgrades = true;
                    if (!this._gear.appliedUpgrades) this._gear.appliedUpgrades = [];
                    let isBought = this._gear.appliedUpgrades.includes(i);

                    let statName = upg.stat;
                    if (upg.stat.startsWith('VAR:')) {
                        let varId = Number(upg.stat.split(':')[1]);
                        statName = $dataSystem.variables[varId] || `Variable ${varId}`;
                    } else if (upg.stat === 'ATK') {
                        statName = TextManager.param(2) || "ATK";
                    } else if (upg.stat === 'DEF') {
                        statName = TextManager.param(3) || "DEF";
                    }

                    let text = `${upg.name} (+${upg.amount} ${statName})` + (isBought ? " [SOLD OUT]" : ` (${upg.cost}G)`);
                    this.addCommand(text, 'do_upgrade', !isBought, { index: i, data: upg });
                });
            }

            if (!hasValidUpgrades) {
                this.addCommand("No Upgrades Available", 'none', false);
            }
            this.addCommand("Cancel", 'cancel');
        }
    }

    class Scene_REMerchant extends Scene_MenuBase {
        create() {
            super.create();
            this.createWindows();
        }

        createBackground() {
            super.createBackground();
            this._backgroundSprite = new Sprite();
            if (MERCH_BG) {
                this._backgroundSprite.bitmap = ImageManager.loadPicture(MERCH_BG);
                if (MERCH_STRETCH) {
                    this._backgroundSprite.bitmap.addLoadListener(() => {
                        this._backgroundSprite.scale.x = Graphics.width / this._backgroundSprite.bitmap.width;
                        this._backgroundSprite.scale.y = Graphics.height / this._backgroundSprite.bitmap.height;
                    });
                }
            } else {
                this._backgroundSprite.bitmap = SceneManager.backgroundBitmap();
            }
            this.addChild(this._backgroundSprite);

            this._merchantBustSprite = new Sprite();
            if (MERCH_BUST_IMG) {
                this._merchantBustSprite.bitmap = ImageManager.loadPicture(MERCH_BUST_IMG);
                this._merchantBustSprite.x = MERCH_BUST_X;
                this._merchantBustSprite.y = MERCH_BUST_Y;
                this._merchantBustSprite.scale.x = MERCH_BUST_SCALE;
                this._merchantBustSprite.scale.y = MERCH_BUST_SCALE;
            }
            this.addChild(this._merchantBustSprite);
        }

       createWindows() {
            let bx = MERCH_OX;
            let by = MERCH_OY;

            this._goldWindow = new Window_Help(new Rectangle(bx, by, Graphics.boxWidth, 60));
            customizeWindowVisuals(this._goldWindow, true);
            this.addWindow(this._goldWindow);
            this.updateGold();

            this._commandWindow = new Window_MerchantCommand(new Rectangle(bx, by + 60, 240, Graphics.boxHeight - 120));
            customizeWindowVisuals(this._commandWindow, true);
            this._commandWindow.setHandler('buy', this.commandBuy.bind(this));
            this._commandWindow.setHandler('sell', this.commandSell.bind(this));
            this._commandWindow.setHandler('upgrade', this.commandUpgrade.bind(this));
            this._commandWindow.setHandler('cancel', this.popScene.bind(this));
            this.addWindow(this._commandWindow);

            let listRect = new Rectangle(bx + 240, by + 60, Graphics.boxWidth - 240, Graphics.boxHeight - 120);

            this._buyWindow = new Window_MerchantBuy(listRect);
            customizeWindowVisuals(this._buyWindow, true);
            this._buyWindow.setHandler('ok', this.onBuyOk.bind(this));
            this._buyWindow.setHandler('cancel', this.onListCancel.bind(this));
            this.addWindow(this._buyWindow);

            this._sellWindow = new Window_MerchantSell(listRect);
            customizeWindowVisuals(this._sellWindow, true);
            this._sellWindow.setHandler('ok', this.onSellOk.bind(this));
            this._sellWindow.setHandler('cancel', this.onListCancel.bind(this));
            this.addWindow(this._sellWindow);

            this._upgradeGearWindow = new Window_MerchantUpgradeGear(new Rectangle(bx + 240, by + 60, 400, Graphics.boxHeight - 120));
            customizeWindowVisuals(this._upgradeGearWindow, true);
            this._upgradeGearWindow.setHandler('ok', this.onUpgradeGearOk.bind(this));
            this._upgradeGearWindow.setHandler('cancel', this.onListCancel.bind(this));
            this.addWindow(this._upgradeGearWindow);

            this._upgradeActionWindow = new Window_MerchantUpgradeAction(new Rectangle(bx + 640, by + 60, Graphics.boxWidth - 640, Graphics.boxHeight - 120));
            customizeWindowVisuals(this._upgradeActionWindow, true);
            this._upgradeActionWindow.setHandler('do_upgrade', this.onDoUpgrade.bind(this));
            this._upgradeActionWindow.setHandler('cancel', this.onUpgradeActionCancel.bind(this));
            this.addWindow(this._upgradeActionWindow);

            this._merchantHelpWindow = new Window_Help(new Rectangle(bx, Graphics.boxHeight - 60, Graphics.boxWidth, 60));
            customizeWindowVisuals(this._merchantHelpWindow, true);
            this._merchantHelpWindow.setText("");
            this.addWindow(this._merchantHelpWindow);

            this._upgradeActionWindow.setHelpWindow(this._merchantHelpWindow);

            // NEW CONFIRMATION WINDOW
            this._merchantConfirmWindow = new Window_MerchantConfirm(new Rectangle(0, 0, 160, 120));
            customizeWindowVisuals(this._merchantConfirmWindow, true);
            this._merchantConfirmWindow.x = (Graphics.boxWidth - this._merchantConfirmWindow.width) / 2;
            this._merchantConfirmWindow.y = (Graphics.boxHeight - this._merchantConfirmWindow.height) / 2;
            this._merchantConfirmWindow.setHandler('yes', this.onConfirmYes.bind(this));
            this._merchantConfirmWindow.setHandler('no', this.onConfirmNo.bind(this));
            this._merchantConfirmWindow.setHandler('cancel', this.onConfirmNo.bind(this));
            this.addWindow(this._merchantConfirmWindow);

            this._confirmState = '';
            this._previousMerchantWindow = null;
        }
        updateGold() {
            this._goldWindow.setText("Party Gold: " + $gameParty.gold());
        }

        commandBuy() {
            this._merchantHelpWindow.setText("");
            this._buyWindow.refresh();
            this._buyWindow.show();
            this._buyWindow.activate();
            this._buyWindow.select(0);
        }

        commandSell() {
            this._merchantHelpWindow.setText("");
            this._sellWindow.refresh();
            this._sellWindow.show();
            this._sellWindow.activate();
            this._sellWindow.select(0);
        }

        commandUpgrade() {
            this._merchantHelpWindow.setText("");
            this._upgradeGearWindow.refresh();
            this._upgradeGearWindow.show();
            this._upgradeGearWindow.activate();
            this._upgradeGearWindow.select(0);
        }

        onListCancel() {
            this._buyWindow.hide();
            this._sellWindow.hide();
            this._upgradeGearWindow.hide();
            this._commandWindow.activate();
        }

        //========================================================
        // CONFIRMATION LOGIC
        //========================================================
        openConfirmWindow(state, text, previousWindow) {
            this._confirmState = state;
            this._previousMerchantWindow = previousWindow;
            this._merchantHelpWindow.setText(text);
            
            previousWindow.deactivate();
            this._merchantConfirmWindow.show();
            this._merchantConfirmWindow.activate();
            this._merchantConfirmWindow.select(0);
        }

        onConfirmNo() {
            SoundManager.playCancel();
            this._merchantConfirmWindow.hide();
            this._merchantConfirmWindow.deactivate();
            this._previousMerchantWindow.activate();
            
            if (this._previousMerchantWindow === this._upgradeActionWindow) {
                this._upgradeActionWindow.updateHelp();
            } else {
                this._merchantHelpWindow.setText("");
            }
        }

        onConfirmYes() {
            this._merchantConfirmWindow.hide();
            this._merchantConfirmWindow.deactivate();

            if (this._confirmState === 'buy') this.executeBuy();
            if (this._confirmState === 'sell') this.executeSell();
            if (this._confirmState === 'upgrade') this.executeUpgrade();
        }

        //========================================================
        // BUY LOGIC
        //========================================================
        onBuyOk() {
            let item = this._buyWindow.item();
            if (item && $gameParty.gold() >= item.price) {
                let canFit = false;
                let dummy = new RE_InstanceItem(item, 1);
                for (let a of $gameParty.members()) {
                    if (a.findFreeSpace(dummy) || a.reInventory.some(i => i.id === item.id && i.amount < i.getMaxStack())) {
                        canFit = true; break;
                    }
                }

                if (canFit) {
                    SoundManager.playOk();
                    let text = `Buy ${item.name} for ${item.price}G?`;
                    this.openConfirmWindow('buy', text, this._buyWindow);
                } else {
                    SoundManager.playBuzzer();
                    $gameMessage.add("Not enough space in inventory.");
                    this._buyWindow.activate();
                }
            } else {
                SoundManager.playBuzzer();
                this._buyWindow.activate();
            }
        }

        executeBuy() {
            let item = this._buyWindow.item();
            $gameParty.loseGold(item.price);
            $gameParty.gainItem(item, 1);
            SoundManager.playShop();
            this.updateGold();
            this._sellWindow.refresh();
            this._upgradeGearWindow.refresh();
            this._merchantHelpWindow.setText("Purchase successful!");
            this._buyWindow.activate();
        }

        //========================================================
        // SELL LOGIC
        //========================================================
        onSellOk() {
            let obj = this._sellWindow.item();
            if (obj) {
                SoundManager.playOk();
                let itemBase = obj.item.getBase();
                let price = Math.floor(itemBase.price * (SELL_PERCENT / 100));
                let text = `Sell ${itemBase.name} for ${price}G?`;
                this.openConfirmWindow('sell', text, this._sellWindow);
            } else {
                SoundManager.playBuzzer();
                this._sellWindow.activate();
            }
        }

        executeSell() {
            let obj = this._sellWindow.item();
            let itemBase = obj.item.getBase();
            let price = Math.floor(itemBase.price * (SELL_PERCENT / 100));

            $gameParty.gainGold(price);
            SoundManager.playShop();
            obj.actor.removeREItem(obj.item, 1);

            this.updateGold();
            this._sellWindow.refresh();
            this._upgradeGearWindow.refresh();
            this._merchantHelpWindow.setText("Sold successfully!");
            this._sellWindow.activate();
            
            // Fix cursor position if the last item is sold
            if (this._sellWindow.index() >= this._sellWindow.maxItems()) {
                this._sellWindow.select(this._sellWindow.maxItems() - 1);
            }
        }

        //========================================================
        // UPGRADE LOGIC
        //========================================================
        onUpgradeGearOk() {
            let obj = this._upgradeGearWindow.item();
            if (obj) {
                this._upgradeActionWindow.setGear(obj);
                this._upgradeActionWindow.show();
                this._upgradeActionWindow.activate();
                this._upgradeActionWindow.select(0);
            } else {
                this._upgradeGearWindow.activate();
            }
        }

        onUpgradeActionCancel() {
            this._merchantHelpWindow.setText("");
            this._upgradeActionWindow.hide();
            this._upgradeGearWindow.activate();
        }

        onDoUpgrade() {
            let ext = this._upgradeActionWindow.currentExt();
            let upg = ext.data;

            if ($gameParty.gold() >= upg.cost) {
                SoundManager.playOk();
                let text = `Upgrade ${upg.name} for ${upg.cost}G?`;
                this.openConfirmWindow('upgrade', text, this._upgradeActionWindow);
            } else {
                SoundManager.playBuzzer();
                this._upgradeActionWindow.activate();
            }
        }

        executeUpgrade() {
            let ext = this._upgradeActionWindow.currentExt();
            let upg = ext.data;
            let gearObj = this._upgradeGearWindow.item();
            let inst = gearObj.item;

            $gameParty.loseGold(upg.cost);
            inst.appliedUpgrades.push(ext.index);

            if (upg.stat === 'ATK') inst.bonusParams[2] += upg.amount;
            else if (upg.stat === 'DEF') inst.bonusParams[3] += upg.amount;
            else if (upg.stat.startsWith('VAR:')) {
                let varId = Number(upg.stat.split(':')[1]);
                $gameVariables.setValue(varId, $gameVariables.value(varId) + upg.amount);
            }

            inst.upgradeLevel++;
            SoundManager.playShop();
            this.updateGold();

            if (inst.equipped) {
                gearObj.actor._hp = gearObj.actor.mhp; 
            }

            this._upgradeGearWindow.refresh();
            this._upgradeActionWindow.setGear(gearObj);
            
            this._merchantHelpWindow.setText("Equipment upgraded successfully!");
            this._upgradeActionWindow.activate();
        }
    }

    class Window_REDiscardConfirm extends Window_Command {
        constructor(rect) {
            super(rect);
            this.hide();
            this.deactivate();
        }

        makeCommandList() {
            this.addCommand("Yes", 'yes');
            this.addCommand("No", 'no');
        }
    }

    window.RE_InstanceItem = RE_InstanceItem;
    window.Sprite_REItem = Sprite_REItem;
    window.Scene_REInventory = Scene_REInventory;
    window.Scene_REMerchant = Scene_REMerchant;

})();