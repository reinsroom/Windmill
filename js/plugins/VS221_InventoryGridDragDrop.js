/*:
 * @target MZ
 * @plugindesc Inventory Slot Grid with drag & drop.
 * @author Vishi221
 * @url https://vishi221.itch.io/
 * @help
 * Works on both MV and MZ. 
 * ---------------------------------------------------------------------------
 * Version: 1.3.1
 * ---------------------------------------------------------------------------
 * FEATURES:
 * - Grid inventory overlay on the map (toggle by key).
 * - Drag & drop to move, merge, or split stacks (Shift = split half, Ctrl = take 1).
 * - Drag weapons/armors between grid and leader’s equip slots to equip/unequip.
 * - Scroll when items exceed Visible Rows (mouse wheel or drag scrollbar).
 * - RMB context menu: Use / Equip / Unequip / Combine / Cancel.
 * - Tooltip with left-side category panel and description.
 * - Hotbar (number keys) with held icon above player.
 * - Outline/square frame is shown only when event tags match ( hotbar filter ).
 * - Weight System: per-item weight, per-actor capacity, overweight speed penalty.
 * - Grid Lock System (Inventory): A new progression system to lock inventory slots from the start.
 * - Loot Rarity: Make items pop!
 * - Custom Images: Customize your UI with new plugin parameters to set custom images.
 * - Sorting System: Allows for quick item sorting with just one click on an icon.
 * - In-Game Hotbar Editor: A new developer tool to edit the hotbar's position.
 * 
 * QUICK START:
 * - Press Toggle Key (i) to open/close inventory on the map.
 * - Drag inside grid to arrange, drag to equip area to equip/unequip.
 * - Use number keys 1..= to toggle hotbar slots, some items can show a held icon
 *   above the player and trigger Common Event or pulse a Switch.
 * - Weight: add <weight:x.x> to items and <startweight:x.x> to the actor to
 *   set capacity. If plugin param “Weight Capacity” is 0 → no limit (∞).
 * 
 * NOTETAGS (Database: Items / Weapons / Armors)
 * 1) Per-slot stack limit
 *      <ItemLimit:x>
 *    Example: <ItemLimit:5>  // stacks up to 5 per slot
 *
 * 2) Two-ingredient COMBINE  (put this on the RESULT item)
 *      <Combine: item[ID1], N1, item[ID2], N2>
 *      <Combine: weapon[ID], N,  item[ID],  N>   // mix item/weapon/armor freely
 *    Example:
 *      <Combine: item[5], 2, item[6], 1>
 *    In inventory: start Combine from RMB menu, then pick the two ingredients on grid.
 *    If enough counts exist in layout, result is granted and ingredients consumed.
 *
 * 3) HOTBAR — held icon (toggle by number keys)
 *    Show a held icon & run a CE on toggle:
 *      <hotbarCEIcon:a,b,c>   // c = Common Event ID to run on each toggle
 *    Show a held icon & pulse a Switch on toggle:
 *      <hotbarSwitchIcon:a,b,c> // c = Switch ID to briefly set ON on each toggle
 *    Optional visual tweaks (on the same note):
 *      <hotbarIconScale: PERCENT>    // e.g. 70
 *      <hotbarIconY: OFFSET_PIXELS>  // vertical offset for the held icon
 *
 * 4) HOTBAR — instant actions (no held icon; fires immediately on press)
 *      <hotbarCENow:x>        // run Common Event x instantly
 *      <hotbarSwitchNow:x>    // pulse Switch x instantly
 * 
 * 5) Rarity Color (Slot Background)
 * <LootRarity: #RRGGBB | n>
 *    Example: <LootRarity: #FFD700>  // Sets a gold background
 *    Example: <LootRarity: 17>        // Uses textColor(17) from Window skin
 * 
 * EVENT COMMENTS (Map Event → this page)
 *   Highlight (filter) this event while a compatible hotbar item is active:
 *     <hotbartag: tag1, tag2, ...>
 *   Choose overlay look:
 *     <hotbarfilter"tag,tag2,...":outline>   // glow 
 *     <hotbarfilter"tag,tag2,...":square>    // green square with corner ticks
 *
 * TOOLTIP OVERRIDES (left category label & color)
 *   Put on item/weapon/armor notes:
 *     <ShopTypeName: Any Text>
 *     <ShopTypeColor: #RRGGBB | n>   // hex color or textColor(n) index
 *
 * WEIGHT SYSTEM (Details)
 * - Per-item weight:     <weight:x.x> e.g <weight:0.4> on items/weapons/armors (decimals OK).
 * - Capacity (Max):      Actor <startweight:x.x> e.g <startweight:30.0> (if absent → plugin param).
 * - Equip weight (equipped only): <equipweight:x.x> e.g. <equipweight:0.5> → 50% lighter when equipped.
 * - No-limit mode:       If capacity is 0, Weight is unlimited (CAP = ∞, no red).
 * - Speed Penalty:       Applies only when USED > CAP. Otherwise 0 (no slowdown).
 *                        Speed returns to normal immediately when USED ≤ CAP or when disabled.
 *
 * GRID LOCK SYSTEM (Details)
 * - Setup: Use the plugin parameters 'Grid Lock Count' to set how many
 * slots (starting from the end) are locked at the start of the game.
 * - Icon: 'Grid Lock Icon' parameter controls the icon shown on locked slots.
 * - Unlocking: Use the Plugin Command 'Grid Lock: Unlock Slots' (MZ)
 * or 'sgi_unlock_gridlock N' (MV) to permanently unlock N slots.
 * 
 * PLUGIN COMMANDS
 *   MV (Plugin Command):
 *     SGI_Toggle       // Toggle open/close
 *     Sgi_Close        // Close when open inventory
 *     SGI_Lock         // Close if open and block opening (useful for cutscenes)
 *     SGI_Unlock       // Re-enable opening
 *     SGI_HB_Show      // Show hotbar and unblock inputs
 *     SGI_HB_Hide      // Hide hotbar and block inputs
 *     SGI_HB_Cancel    // Cancel the current “hand”: stop drag, run CE/Switch once,
 *                      // clear held state, hide head icon, and redraw hotbar
 *     sgi_weight <actorId> <delta>
 *       - Adjusts the actor’s maximum Weight Capacity by ±delta (decimals OK).
 *         Example:  sgi_weight 1 +3.3    // CAP: 30 → 33.3
 *     sgi_weight_penalty <on|off>
 *       - Enable/Disable the overweight speed penalty (useful for cutscenes).     
 *     
 *     sgi_unlock_gridlock <N> // Unlocks N locked grid slots.
 *         Example: sgi_unlock_gridlock 1
 * 
 *   MZ (Command list):
 *     Open Inventory     // Toggle open/close
 *     Close Inventory    // Close when open inventory
 *     LockInventory      // Close if open and block opening
 *     UnlockInventory    // Re-enable opening
 *     ShowHotbar         // Show hotbar and unblock inputs
 *     HideHotbar         // Hide hotbar and block inputs
 *     CancelHotbarHand   // Cancel the current “hand”: stop drag, run CE/Switch once,
 *                        // clear held state, hide head icon, and redraw hotbar
 *     Weight: Adjust     // Adjust the actor’s maximum Weight Capacity by ±delta (decimals OK).
 *     Speed Penalty      // Temporarily enable/disable the overweight speed penalty.
 *     Unlock Slots       // Unlock N locked grid slots.
 * 
 * SCRIPT CALLS (Map scene):
 *   // Inventory
 *   SceneManager._scene.openSGI();      // open (safe; respects locks/partners)
 *   SceneManager._scene.closeSGI();     // close (guards against unsafe hold/combine)
 *   SceneManager._scene.toggleSGI();    // toggle open/close
 *
 *   // Hotbar — force-cancel:
 *   SGI_HB_ForceCancel();               // same effect as Cancel
 * 
 *   // Hotbar — open editor (for binding items)
 *   window.VS221_HB_OpenEditor();     // Opens the hotbar binding UI
 * 
 *   // Hotbar — event logic // Call inside Conditional Branch scripts, etc.
 *   script (e.g): HB.tag(this._eventId, "apple", 1)
 *
 *   // Eat animation (icon flies from A to player mouth B)
 *   HB.Eat($dataItems[ID], qty, {
 *     from:[ax, ay], to:[bx, by],
 *     height:36, frames:24, upScale:1.0, downScale:1.0, gap:6, consume:false});
 *   // Set consume:true to also remove qty from inventory.
 *
 * SUPPORT:
 *   Author: Vishi221  |  URL: https://vishi221.itch.io/
 *   Bug reports / feedback: via the itch.io page above
 *   Discord: https://discord.gg/C5EaJwgHwd
 * 
 * @command ToggleWindow
 * @text Open Inventory 
 * 
 * @command CloseInventory
 * @text Close Inventory 
 * 
 * @command LockInventory
 * @text Lock Inventory 
 * @desc Close the inventory if open and block opening it until unlocked.

 * @command UnlockInventory
 * @text Unlock Inventory 
 * @desc Re-enable opening the inventory normally.
 * 
 * @command ShowHotbar
 * @text Hotbar: Show 
 * @desc Show the hotbar and re-enable all hotbar inputs.

 * @command HideHotbar
 * @text Hotbar: Hide/Block
 * @desc Hide the hotbar and block all hotbar inputs.
 * 
 * @command CancelHotbarHand
 * @text Hotbar: Cancel Hand
 * @desc Cancel dragging (if any), run CE cancel for the active hotbar icon, hide the hand icon, and redraw the hotbar.
 * 
 * @command AdjustActorWeight
 * @text Weight: Adjust (Actor)
 * @desc Increase/decrease a per-actor weight adjustment (supports decimals).
 * @arg actorId
 * @text Actor
 * @type actor
 * @default 1
 * @arg delta
 * @text Delta (±)
 * @type number
 * @decimals 1
 * @default 0.1
 * @desc Examples: +0.5 or -0.5
 * 
 * @command SetSpeedPenalty
 * @text Speed Penalty: Enable/Disable
 * @desc Temporarily enable/disable the overweight movement speed penalty (useful for cutscenes).
 * @arg enabled
 * @text Enabled
 * @type boolean
 * @default true
 * 
 * @command UnlockGridLock
 * @text Grid Lock: Unlock Slots
 * @desc Unlock N locked grid slots.
 * @arg unlockCount
 * @text Slots to Unlock
 * @type number
 * @min 0
 * @default 1
 * 
 * @param --- SETTING ---
 * @default
 * 
 * @param positionXY
 * @text Position (x,y)
 * @parent --- SETTING ---
 * @type string
 * @default 172, 302
 *
 * @param cols
 * @text Grid Columns
 * @parent --- SETTING ---
 * @type number
 * @min 3
 * @default 8
 *
 * @param rows
 * @text Grid Rows
 * @parent --- SETTING ---
 * @type number
 * @min 1
 * @default 4
 *
 * @param visibleRows
 * @text Visible Rows (scroll)
 * @parent --- SETTING ---
 * @type number
 * @min 1
 * @default 2
 * 
 * @param gridLockCount
 * @text Grid Lock Count
 * @parent --- SETTING ---
 * @desc Best combined with Map Loot plugin, otherwise set to 0 for unlimited slots.
 * @type number
 * @min 0
 * @default 0
 * 
 * @param gridLockIconIndex
 * @text Grid Lock Icon
 * @parent --- SETTING ---
 * @desc Icon displayed on locked grid slots.
 * @type number
 * @min 0
 * @default 195
 * 
 * @param cellSize
 * @text Cell Size
 * @parent --- SETTING ---
 * @type number
 * @min 32
 * @default 48
 *
 * @param padding
 * @text Cell Padding
 * @parent --- SETTING ---
 * @type number
 * @min 2
 * @default 10
 *
 * @param dragBarH
 * @text Drag Bar Height (px)
 * @parent --- SETTING ---
 * @type number
 * @default 24
 *
 * @param footerH
 * @text Footer Height (Gold)
 * @parent --- SETTING ---
 * @type number
 * @default 24
 *
 * @param goldIconIndex
 * @text Gold Icon (IconSet index)
 * @parent --- SETTING ---
 * @type number
 * @default 314
 * 
 * @param bgOpacity
 * @text Background Opacity
 * @parent --- SETTING ---
 * @type number
 * @min 0
 * @max 255
 * @default 255
 *
 * @param windowSkin
 * @text Window Skin (optional)
 * @parent --- SETTING ---
 * @type file
 * @dir img/system
 * @default
 *
 * @param gridSlotImage
 * @text Grid Slot Image (optional)
 * @parent --- SETTING ---
 * @desc Custom image for the grid slot background. (Place in img/system/)
 * @type file
 * @dir img/system
 * @default
 * 
 * @param closeButtonImage
 * @text Close Button Image (optional)
 * @parent --- SETTING ---
 * @desc Custom image for the 'X' close button. (Place in img/system/)
 * @type file
 * @dir img/system
 * @default
 * 
 * @param sortButtonImage
 * @text Sort Button Image (optional)
 * @parent --- SETTING ---
 * @desc Custom image for the '⟳' sort button. (Place in img/system/)
 * @type file
 * @dir img/system
 * @default
 * 
 * @param toggleKey
 * @text Toggle Key
 * @parent --- SETTING ---
 * @type string
 * @default i
 * 
 * @param --- EQUIPMENT SETTING ---
 * @default
 * 
 * @param showEquipSection
 * @text Show Equipment Section
 * @parent --- EQUIPMENT SETTING ---
 * @desc If OFF, hides the entire equipment area (slots, sprite, etc) and reduces window height.
 * @type boolean
 * @default true
 *
 * @param showEquipSprite
 * @text Show Actor Sprite
 * @parent --- EQUIPMENT SETTING ---
 * @desc If ON, shows the character sprite in the equipment section. Ignored if Section is hidden.
 * @type boolean
 * @default true
 * 
 * @param hiddenEquipTypes
 * @text Hidden Equip Types
 * @parent --- EQUIPMENT SETTING ---
 * @desc List of Equip Type IDs to hide (e.g. 1,6,7).
 * @type string
 * @default
 * 
 * @param equipH
 * @text Equip Section Height
 * @parent --- EQUIPMENT SETTING ---
 * @type number
 * @default 80
 *
 * @param eqCharWH
 * @text Character Sprite (w,h)
 * @parent --- EQUIPMENT SETTING ---
 * @type string
 * @default 72,72
 *
 * @param eqLabelFont
 * @text Equip Label Font Size
 * @parent --- EQUIPMENT SETTING ---
 * @type number
 * @min 10
 * @default 14
 *
 * @param eqLabelGap
 * @text Cell→Label Gap (px)
 * @parent --- EQUIPMENT SETTING ---
 * @type number
 * @min 0
 * @default 2
 * 
 * @param --- HOTBAR SETTING ---
 * @default
 * 
 * @param Slots
 * @text Slot Hotbar
 * @parent --- HOTBAR SETTING ---
 * @type number
 * @min 1
 * @max 12
 * @default 8
 * 
 * @param hotbarStartVisible
 * @text Hotbar Start
 * @parent --- HOTBAR SETTING ---
 * @type boolean
 * @on Visible
 * @off Hidden (Blocked)
 * @default true
 * @desc Applied only on NEW GAME.
 * 
 * @param hotbarSlotImage
 * @text Hotbar Slot Image (optional)
 * @parent --- HOTBAR SETTING ---
 * @desc Custom image for the hotbar slot background. (Place in img/system/)
 * @type file
 * @dir img/system
 * 
 * @param hotbarBgColor
 * @text Hotbar BG Color (Inner)
 * @parent --- HOTBAR SETTING ---
 * @desc The background fill color of the hotbar slots (e.g., #0F1A24).
 * @type string
 * @default #0F1A24
 *
 * @param hotbarBgAlpha
 * @text Hotbar BG Alpha (Inner)
 * @parent --- HOTBAR SETTING ---
 * @desc The background fill opacity (0.0 to 1.0).
 * @type number
 * @decimals 2
 * @min 0
 * @max 1
 * @default 0.50
 *
 * @param hotbarBorderColor
 * @text Hotbar Border Color (Outer)
 * @parent --- HOTBAR SETTING ---
 * @desc The outer border color of the hotbar slots (e.g., #FFFFFF).
 * @type string
 * @default #FFFFFF
 *
 * @param hotbarBorderAlpha
 * @text Hotbar Border Alpha (Outer)
 * @parent --- HOTBAR SETTING ---
 * @desc The outer border opacity (0.0 to 1.0).
 * @type number
 * @decimals 2
 * @min 0
 * @max 1
 * @default 0.95
 *
 * @param hotbarBorderThick
 * @text Hotbar Border Thickness (Outer)
 * @parent --- HOTBAR SETTING ---
 * @desc The thickness of the outer border in pixels.
 * @type number
 * @min 0
 * @default 2
 *
 * @param hotbarGlowColor
 * @text Hotbar Glow Color (Hover)
 * @parent --- HOTBAR SETTING ---
 * @desc The border color when hovering (e.g., #66CCFF).
 * @type string
 * @default #66CCFF
 *
 * @param hotbarActiveThick
 * @text Hotbar Active Border Extra
 * @parent --- HOTBAR SETTING ---
 * @desc Extra thickness added to the border when a slot is active.
 * @type number
 * @min 0
 * @default 1
 * 
 * @param cdTextOffset
 * @text Cooldown Text Offset (x,y)
 * @parent --- HOTBAR SETTING ---
 * @desc Offset for the Cooldown text.
 * @type string
 * @default 5, 8
 * 
 * @param useActiveButton
 * @text Use Item Button
 * @parent --- HOTBAR SETTING ---
 * @desc Input key to use item on map (e.g. f, c, space, ok, shift). Leave empty for Left Click.
 * @type string
 * @default
 * 
 * @param --- WEIGHT SETTING ---
 * @default
 * 
 * @param weightCapacity
 * @text Weight Capacity (0 = no limit)
 * @parent --- WEIGHT SETTING ---
 * @type number
 * @decimals 1
 * @min 0
 * @default 30.0
 * @desc Total weight capacity. 0 = no limit.
 * 
 * @param weightIconIndex
 * @text Weight Icon 
 * @parent --- WEIGHT SETTING ---
 * @type number
 * @default 209
 * @desc Icon used for the Weight.
 * 
 * @param maxSpeedPenalty
 * @text Speed Penalty
 * @parent --- WEIGHT SETTING ---
 * @type number
 * @min 0
 * @max 6
 * @default 2
 * @desc Maximum movement speed penalty (0..6). Applies only when used > capacity.
 * 
 * @param --- SOUND SETTING ---
 * @default
 * 
 * @param seDrag
 * @text SE: Start Drag
 * @parent --- SOUND SETTING ---
 * @type file
 * @dir audio/se
 * @default Cursor1
 *
 * @param sePlace
 * @text SE: Place into Grid
 * @parent --- SOUND SETTING ---
 * @type file
 * @dir audio/se
 * @default Cursor2
 *
 * @param seEquip
 * @text SE: Equip
 * @parent --- SOUND SETTING ---
 * @type file
 * @dir audio/se
 * @default Equip1
 *
 * @param seToggle
 * @text SE: Toggle Inventory
 * @parent --- SOUND SETTING ---
 * @type file
 * @dir audio/se
 * @default Book1
 *
 * @param seClose
 * @text SE: Close Inventory
 * @parent --- SOUND SETTING ---
 * @type file
 * @dir audio/se
 * @default Book2
 * 
 * @param seCombineStart
 * @text SE: Combine Start
 * @parent --- SOUND SETTING ---
 * @type file
 * @dir audio/se
 * @default Decision1
 *
 * @param seCombineDone
 * @text SE: Combine Done
 * @parent --- SOUND SETTING ---
 * @type file
 * @dir audio/se
 * @default Item3
 * 
 * @param seVolume
 * @text SE Volume
 * @parent --- SOUND SETTING ---
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param sePitch
 * @text SE Pitch
 * @parent --- SOUND SETTING ---
 * @type number
 * @min 50
 * @max 150
 * @default 100
 *
 * @param sePan
 * @text SE Pan
 * @parent --- SOUND SETTING ---
 * @type number
 * @min -100
 * @max 100
 * @default 0
 * 
 * @param --- TOOLTIP SETTING ---
 * @default
 * 
 * @param tipNameSize
 * @text Tooltip Name Size
 * @parent --- TOOLTIP SETTING ---
 * @type number
 * @min 12
 * @default 24
 * 
 * @param tipDescSize
 * @text Tooltip Desc Size
 * @parent --- TOOLTIP SETTING ---
 * @type number
 * @min 10
 * @default 18
 * 
 * @param tipStatSize
 * @text Tooltip Stat Size
 * @parent --- TOOLTIP SETTING ---
 * @type number
 * @min 10
 * @default 18
 * 
 * @param tipSellSize
 * @text Tooltip Sell Size
 * @parent --- TOOLTIP SETTING ---
 * @type number
 * @min 10
 * @default 18
 * 
 * @param tipWeightSize
 * @text Tooltip Weight Size
 * @parent --- TOOLTIP SETTING ---
 * @type number
 * @min 10
 * @default 18
 * 
 * @param tipPadding
 * @text Tooltip Padding
 * @parent --- TOOLTIP SETTING ---
 * @desc Padding inside the tooltip boxes.
 * @type number
 * @min 4
 * @default 14
 * 
 * @param tipTopWH
 * @text Top Box Size (W,H)
 * @parent --- TOOLTIP SETTING ---
 * @desc Fixed Width and Height for the Name/Category box.
 * @type string
 * @default 360, 72
 * 
 * @param tipDescWH
 * @text Desc Box Size (W,H)
 * @parent --- TOOLTIP SETTING ---
 * @desc Fixed Width and Height for the Description box.
 * @type string
 * @default 360, 132
 * 
 * @param tipStatWH
 * @text Stat Box Size (W,H)
 * @parent --- TOOLTIP SETTING ---
 * @desc Fixed Width and Height for the Stat (Left) box.
 * @type string
 * @default 152, 200
 * 
 * @param tipSellWH
 * @text Sell Box Size (W,H)
 * @parent --- TOOLTIP SETTING ---
 * @desc Fixed Width and Height for the Sell (Mini) box.
 * @type string
 * @default 160, 80
 * 
 * @param tipWeightWH
 * @text Weight Box Size (W,H)
 * @parent --- TOOLTIP SETTING ---
 * @desc Fixed Width and Height for the Weight (Mini) box.
 * @type string
 * @default 144, 44
 * 
 * @param tipPosItem
 * @text Tooltip Item Pos (x,y)
 * @parent --- TOOLTIP SETTING ---
 * @desc Offset for the main Item Name box relative to mouse.
 * @type string
 * @default 0, 0
 * 
 * @param tipPosDesc
 * @text Tooltip Desc Offset (x,y)
 * @parent --- TOOLTIP SETTING ---
 * @desc Offset for the Description box relative to Item box.
 * @type string
 * @default 0, 0
 * 
 * @param tipPosWeight
 * @text Tooltip Weight Offset (x,y)
 * @parent --- TOOLTIP SETTING ---
 * @desc Offset for the Weight box.
 * @type string
 * @default -60, 9
 * 
 * @param tipPosSell
 * @text Tooltip Sell Offset (x,y)
 * @parent --- TOOLTIP SETTING ---
 * @desc Offset for the Sell (Single/Stack) box.
 * @type string
 * @default 0, -12
 * 
 * @param tipPosStat
 * @text Tooltip Stat Offset (x,y)
 * @parent --- TOOLTIP SETTING ---
 * @desc Offset for the Stat comparison box (Left side).
 * @type string
 * @default -80, 0
 * 
 * @param --- TEXT SETTING ---
 * @default
 * 
 * @param txtGold
 * @text Text: Gold
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Gold:
 * 
 * @param txtWeight
 * @text Text: Weight
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Weight:
 * 
 * @param txtSingle
 * @text Text: Single
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Single:
 * 
 * @param txtStack
 * @text Text: Stack
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Stack:
 * 
 * @param txtUnit
 * @text Text: Unit (Kg)
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Kg
 * 
 * @param txtUse
 * @text Text: Use
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Use
 * 
 * @param txtCombine
 * @text Text: Combine
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Combine
 * 
 * @param txtEquip
 * @text Text: Equip
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Equip
 * 
 * @param txtUnequip
 * @text Text: Unequip
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Unequip
 * 
 * @param txtCancel
 * @text Text: Cancel
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Cancel
 * 
 * @param txtSell
 * @text Text: Sell
 * @parent --- TEXT SETTING ---
 * @type string
 * @default Sell
 */

(function(){
"use strict";

// ---------- Runtime----------
const IS_MZ = (typeof Utils!=="undefined" && Utils.RPGMAKER_NAME==="MZ");
const PN=(function(){try{
  const s=(document.currentScript&&document.currentScript.src)||"";
  const m=s.match(/([^\/]+)\.js$/i);
  return m?m[1]:"VS221_InventoryGridDragDrop";
}catch(_){return "VS221_InventoryGridDragDrop";}})();

// ---------- Param helpers ----------
function param(){ return PluginManager.parameters(PN); }
function evalExpr(e,fb){ try{ return eval(String(e)); }catch(_){ return fb; } }
function S(){
  const p = param();
  function parsePair(str, defA, defB){
    try{
      const arr = String(str || "").split(",");
      const a = evalExpr((arr[0] ?? defA), defA);
      const b = evalExpr((arr[1] ?? defB), defB);
      return [Number(a), Number(b)];
    }catch(_){
      return [defA, defB];
    }
  }
  function parseXY(str){
    const [x,y] = parsePair(str, 0, 0);
    return {x,y};
  }
  let px, py;
  if (p.positionXY != null){
    [px, py] = parsePair(p.positionXY, Graphics.width - 720, 72);
  }else{
    px = evalExpr(p.positionX || "Graphics.width-720", Graphics.width - 720);
    py = evalExpr(p.positionY || "72", 72);
  }
  let eqW, eqH;
  if (p.eqCharWH != null){
    [eqW, eqH] = parsePair(p.eqCharWH, 96, 96);
  }else{
    eqW = Number(p.eqCharW || 96);
    eqH = Number(p.eqCharH || 96);
  }
  return {
    x: px,
    y: py,
    seCombStart: String(p.seCombineStart || ""),
    seCombDone:  String(p.seCombineDone  || ""),
    cols:  Number(p.cols  || 12),
    rows:  Number(p.rows  || 3),
    vrows: Number(p.visibleRows || 3),
    size:  Number(p.cellSize || 48),
    pad:   Number(p.padding  || 10),
    dragH: Number(p.dragBarH || 24),
    equipH:Number(p.equipH   || 128),
    showEquip: String(p.showEquipSection || "true") === "true",
    showSprite: String(p.showEquipSprite || "true") === "true",
    eqCharW: Number(eqW || 96),
    eqCharH: Number(eqH || 96),
    eqCols: 0,
    eqLabelBelow: true,
    eqLabelFont: Number(p.eqLabelFont || 14),
    eqLabelGap:  Number(p.eqLabelGap  || 2),
    hiddenEquips: (String(p.hiddenEquipTypes||"").split(',').map(Number).filter(n=>n>0)),
    seVol:   Number(p.seVolume || 90),
    sePitch: Number(p.sePitch  || 100),
    sePan:   Number(p.sePan    || 0),
    seDrag:  String(p.seDrag   || ""),
    sePlace: String(p.sePlace  || ""),
    seEquip: String(p.seEquip  || ""),
    goldIcon:Number(p.goldIconIndex || 314),
    seToggle:String(p.seToggle || ""),
    seClose: String(p.seClose  || ""), 
    footerH: Number(p.footerH  || 24),
    bg:      Number(p.bgOpacity|| 210),
    skin:    String(p.windowSkin || ""),
    gridSlotImg: String(p.gridSlotImage || ""),
    closeButtonImage: String(p.closeButtonImage || ""),
    sortButtonImage: String(p.sortButtonImage || ""), 
    key: String(p.toggleKey || "i").toLowerCase(),
    draggable: true,
    block: 'over_ui',
    weightCap: Number(p.weightCapacity || 30.0), 
    weightIcon: Number(p.weightIconIndex || 314),
    gridLock: Math.max(0, Number(p.gridLockCount || 0)),
    gridLockIcon: Math.max(0, Number(p.gridLockIconIndex || 195)),
    maxSpeedPenalty: Math.max(0, Math.min(6, Number(p.maxSpeedPenalty || 6))),
    tipNameSz: Number(p.tipNameSize || 24),
    tipDescSz: Number(p.tipDescSize || 18),
    tipStatSz: Number(p.tipStatSize || 18),
    tipSellSz: Number(p.tipSellSize || 18),
    tipWeightSz: Number(p.tipWeightSize || 18),
    tipPad: Number(p.tipPadding || 14),
    tipTopWH: parsePair(p.tipTopWH, 360, 72),
    tipDescWH: parsePair(p.tipDescWH, 360, 160),
    tipStatWH: parsePair(p.tipStatWH, 182, 200),
    tipSellWH: parsePair(p.tipSellWH, 160, 80),
    tipWeightWH: parsePair(p.tipWeightWH, 144, 44),
    posItem:   parseXY(p.tipPosItem),
    posDesc:   parseXY(p.tipPosDesc),
    posWeight: parseXY(p.tipPosWeight),
    posSell:   parseXY(p.tipPosSell),
    posStat:   parseXY(p.tipPosStat),
    cdTextOffset: parseXY(p.cdTextOffset),
    txtGold:   String(p.txtGold || "Gold:"),
    txtWeight: String(p.txtWeight || "Weight:"),
    txtUnit:   String(p.txtUnit || "Kg"),
    txtSingle: String(p.txtSingle || "Single:"),
    txtStack:  String(p.txtStack || "Stack:"),
    txtUse:    String(p.txtUse || "Use"),
    txtCombine:String(p.txtCombine || "Combine"),
    txtEquip:  String(p.txtEquip || "Equip"),
    txtUnequip:String(p.txtUnequip || "Unequip"),
    txtCancel: String(p.txtCancel || "Cancel"),
    txtSell:   String(p.txtSell || "Sell")
  };
}

// ========== GRID LOCK SYSTEM ==========
function isGridSlotLocked(slotIndex) {
  try {
    const cfg = S();
    const lockCount = Math.max(0, cfg.gridLock || 0);
    if (lockCount <= 0) return false;
    const unlockCount = Math.max(0, ($gameSystem && $gameSystem._vsSGI_gridLockUnlocked) || 0);
    const effectiveLockCount = Math.max(0, lockCount - unlockCount);
    if (effectiveLockCount <= 0) return false;
    const totalSlots = cfg.cols * cfg.rows;
    const lockedStart = Math.max(0, totalSlots - effectiveLockCount);
    return slotIndex >= lockedStart;
  } catch(e) {
    return false;
  }
}
// === EXPORT -> Chest ===
window.SGI_isGridSlotLocked = isGridSlotLocked;
function getLockedSlotsCount() {
  try {
    return Math.max(0, S().gridLock || 0);
  } catch(e) {
    return 0;
  }
}

function getTotalLockedSlots(totalSlots) {
  try {
    const lockCount = getLockedSlotsCount();
    if (lockCount <= 0) return 0;
    return Math.min(lockCount, totalSlots);
  } catch(e) {
    return 0;
  }
}
// ---------- MZ/MV window helpers ----------
function newWinBase(rect){
  if (IS_MZ) return new Window_Base(rect);
  const w = new Window_Base(0,0,rect.width,rect.height);
  w.x = rect.x||0; w.y = rect.y||0;
  return w;
}
function setWinRect(win, rect){
  if (IS_MZ) win.move(rect.x||0,rect.y||0,rect.width,rect.height);
  else{
    win.x = rect.x||0; win.y = rect.y||0;
    win.width = rect.width; win.height = rect.height; win.createContents();
  }
}
function newWinCommand(rect){
  if (IS_MZ) return new Window_Command(rect);
  function Win(rect0){ this._rect=rect0; Window_Command.prototype.initialize.call(this, rect0.x||0, rect0.y||0); }
  Win.prototype = Object.create(Window_Command.prototype);
  Win.prototype.constructor = Win;
  Win.prototype.windowWidth  = function(){ return this._rect.width; };
  Win.prototype.windowHeight = function(){ return this.fittingHeight((this._cmds||[]).length||1); };
  Win.prototype.move = function(x,y,w,h){ this._rect={x:x,y:y,width:w,height:h}; this.x=x; this.y=y; this.width=w; this.height=h; this.createContents(); };
  Win.prototype.updatePlacement = function(){};
  return new Win(rect);
}

// ---------- SE helpers ----------
function _vsPlaySE(name){
  if(!name) return;
  AudioManager.playSe({name:String(name), volume:S().seVol, pitch:S().sePitch, pan:S().sePan});}
function _vsSE_drag(){ var n=S().seDrag; if(n){_vsPlaySE(n);} else if(SoundManager.playCursor) SoundManager.playCursor(); else SoundManager.playOk(); }
function _vsSE_place(){ var n=S().sePlace; if(n){_vsPlaySE(n);} else SoundManager.playOk(); }
function _vsSE_equip(){ var n=S().seEquip; if(n){_vsPlaySE(n);} else if(SoundManager.playEquip) SoundManager.playEquip(); else SoundManager.playOk(); }
function _vsSE_toggle(){ var n=S().seToggle; if(n){_vsPlaySE(n);} else if(SoundManager.playCursor) SoundManager.playCursor(); else SoundManager.playOk(); }
function _vsSE_close(){try{if (window.$gameTemp && $gameTemp._vsSGI_closeSilent){$gameTemp._vsSGI_closeSilent = false; return;}}catch(_){}var n = S().seClose || S().seToggle;if (n){ _vsPlaySE(n); }else if (window.SoundManager && SoundManager.playOk){ SoundManager.playOk(); }}
function _vsSE_combStart(){ var n=S().seCombStart; if(n){_vsPlaySE(n);} else if(SoundManager.playCursor) SoundManager.playCursor(); else SoundManager.playOk(); }
function _vsSE_combDone(){  var n=S().seCombineDone;  if(n){_vsPlaySE(n);} else if(SoundManager.playUseItem) SoundManager.playUseItem(); else SoundManager.playOk(); }

// ---------- <ItemLimit:x> ----------
function limitOf(it){ return it && it._vsSGI_Limit!=null ? it._vsSGI_Limit : 99; }
function parseNotes(){
  const lim   = /<ItemLimit\s*:\s*(\d+)\s*>/i;
  const comb2 = /<\s*Combine\s*:\s*([^>]+)>/i;
  const wRX   = /<\s*weight\s*:\s*([0-9]+(?:\.[0-9]+)?)\s*>/i;       
  const ewRX  = /<\s*equipweight\s*:\s*([0-9]+(?:\.[0-9]+)?)\s*>/i;
  const aCap  = /<\s*startweight\s*:\s*([0-9]+(?:\.[0-9]+)?)\s*>/i;
  const addCap= /<\s*AddCapacity\s*:\s*([0-9]+(?:\.[0-9]+)?)\s*>/i;
  const cdRX  = /<\s*cooldown\s*:\s*(\d+)\s*>/i;
  window.VS221_SGI_Comb2 = new Map();
  const sets=[$dataItems,$dataWeapons,$dataArmors];
  for (let si=0; si<sets.length; si++){
    const arr=sets[si]; if(!arr) continue;
    for (let i=0;i<arr.length;i++){
      const it=arr[i]; if(!it||typeof it.note!=="string") continue;
      const m=it.note.match(lim); it._vsSGI_Limit = m? Math.max(1,Number(m[1])) : 99;
      const mw = it.note.match(wRX);
      it._vsSGI_Weight = mw ? Math.max(0, parseFloat(mw[1])) : 0;
      const mew = it.note.match(ewRX);
      it._vsSGI_EquipWeight = mew ? Math.max(0, parseFloat(mew[1])) : null;
      const mac = it.note.match(addCap);
      it._vsSGI_AddCap = mac ? parseFloat(mac[1]) : 0;
      const mcd = it.note.match(cdRX);
      it._vsSGI_Cooldown = mcd ? Math.max(1, parseInt(mcd[1])) : 0;
      const mc=it.note.match(comb2);
      if(mc){
        const RX=/(item|i|weapon|w|armor|a)\s*\[\s*(\d+)\s*\]\s*,\s*(\d+)/ig;
        const parts=[]; let m2;
        while((m2=RX.exec(mc[1]))){
          const t=m2[1].toLowerCase()[0], id=+m2[2], n=Math.max(1,+m2[3]);
          const src = t==='w'?$dataWeapons[id]:t==='a'?$dataArmors[id]:$dataItems[id];
          const k = itemKey(src); if(src&&k) parts.push({k,n});
          if(parts.length>=2) break;
        }
        if(parts.length===2){
          parts.sort((a,b)=>a.k<b.k?-1:1);
          const key = parts[0].k+"|"+parts[1].k;
          VS221_SGI_Comb2.set(key,{resK:itemKey(it), req:{[parts[0].k]:parts[0].n,[parts[1].k]:parts[1].n}});
        }
      }
    }
  }
  const A=$dataActors;
  if (A){
    for (let i=1;i<A.length;i++){
      const ac=A[i]; if(!ac||typeof ac.note!=="string") continue;
      const ma = ac.note.match(aCap);
      ac._vsSGI_StartWeightCap = ma ? Math.max(0, parseFloat(ma[1])) : null;
    }
  }
}

const _DB=DataManager.isDatabaseLoaded;
DataManager.isDatabaseLoaded=function(){
  if(!_DB.call(this)) return false;
  if(!DataManager._vsSGI_Parsed){ parseNotes(); DataManager._vsSGI_Parsed=true; }
  return true;
};

(function(){
  const _GM_update = Game_Map.prototype.update;
  Game_Map.prototype.update = function(sceneActive) {
    _GM_update.apply(this, arguments);
    if (sceneActive && $gameSystem) {
      if ($gameSystem._vsSGI_frames === undefined) $gameSystem._vsSGI_frames = 0;
      $gameSystem._vsSGI_frames++;
    }
  };
})();

window.SGI_setCooldown = function(it) {
  if (!it || !it._vsSGI_Cooldown) return;
  if (!$gameSystem) return;
  $gameSystem._vsSGI_CD = $gameSystem._vsSGI_CD || {};
  if ($gameSystem._vsSGI_frames === undefined) $gameSystem._vsSGI_frames = 0;
  
  $gameSystem._vsSGI_CD[itemKey(it)] = {
      max: it._vsSGI_Cooldown,
      end: $gameSystem._vsSGI_frames + it._vsSGI_Cooldown
  };
};

window.SGI_getCooldown = function(it) {
  if (!it || !$gameSystem || !$gameSystem._vsSGI_CD) return null;
  const cd = $gameSystem._vsSGI_CD[itemKey(it)];
  if (!cd) return null;
  if ($gameSystem._vsSGI_frames === undefined) $gameSystem._vsSGI_frames = 0;
  
  const remain = cd.end - $gameSystem._vsSGI_frames;
  if (remain <= 0) {
      delete $gameSystem._vsSGI_CD[itemKey(it)];
      return null;
  }
  return { remain: remain, max: cd.max };
};

// ---------- Key helper ----------
function itemKey(it){
  if (DataManager.isWeapon(it)) return "w:"+it.id;
  if (DataManager.isArmor(it))  return "a:"+it.id;
  if (DataManager.isItem(it))   return "i:"+it.id;
  return null;
}
function keyToItem(k){
  if(!k) return null; const p=k.split(":"); const t=p[0], id=Number(p[1]);
  return t==="w"?$dataWeapons[id]:t==="a"?$dataArmors[id]:$dataItems[id];
}
function _sgiFindRecipe(it1,it2){
  if(!it1||!it2||!window.VS221_SGI_Comb2) return null;
  const k1=itemKey(it1), k2=itemKey(it2); if(!k1||!k2) return null;
  const e=VS221_SGI_Comb2.get([k1,k2].sort().join("|")); if(!e) return null;
  return {result:keyToItem(e.resK), need1:e.req[k1]||e.req[k2]||0, need2:e.req[k2]||e.req[k1]||0};
}
function _sgiCountInLayout(it){
  const ref=_sgiSlotsRef(); let sum=0;
  for(let i=0;i<ref.total;i++){
    const s=ref.slots[i];
    const same=ref.isUI?(s&&s.it===it):(s&&s.k===itemKey(it));
    if(same) sum += (s.n|0);
  }
  return sum;
}

// ---------- System save----------
const _GS = Game_System.prototype.initialize;
Game_System.prototype.initialize = function(){
  _GS.call(this);
  this._vsSGI = this._vsSGI || { layout: null, pos: { x: S().x, y: S().y } };
  if (this._vsSGI_locked === undefined) this._vsSGI_locked = false;
  if (this._vsHBVisible === undefined) this._vsHBVisible = true;
  if (this._vsHBBlocked === undefined) this._vsHBBlocked = false;
  if (this._vsSGI_gridLockUnlocked === undefined) this._vsSGI_gridLockUnlocked = 0;
};

const _VS_DM_setupNewGame = DataManager.setupNewGame;
DataManager.setupNewGame = function(){
  _VS_DM_setupNewGame.call(this);
  try{
    const pn  = (typeof PN !== "undefined") ? PN : "VS221_InventoryGridDragDrop";
    const prm = PluginManager.parameters ? (PluginManager.parameters(pn) || {}) : {};
    const startVisible = String(prm.hotbarStartVisible ?? "true") === "true";
    if ($gameSystem){
      $gameSystem._vsHBVisible = !!startVisible;
      $gameSystem._vsHBBlocked = !startVisible;
    }
  }catch(_){
    if ($gameSystem){ $gameSystem._vsHBVisible = true; $gameSystem._vsHBBlocked = false; }
  }
};

// ---------- Count party items ----------
function partyCountMap(){
  const m=new Map();
  function add(it,n){ if(!it||n<=0) return; const k=itemKey(it); m.set(k,(m.get(k)||0)+n); }
  let a,i;
  a=$gameParty.items();   for(i=0;i<a.length;i++) add(a[i],$gameParty.numItems(a[i]));
  a=$gameParty.weapons(); for(i=0;i<a.length;i++) add(a[i],$gameParty.numItems(a[i]));
  a=$gameParty.armors();  for(i=0;i<a.length;i++) add(a[i],$gameParty.numItems(a[i]));
  return m;
}
// === WEIGHT — Helpers ==========
function SGI_weightOf(it){
  if (!it) return 0;
  const w = (it._vsSGI_Weight != null) ? it._vsSGI_Weight : 0;
  return Math.max(0, Number(w) || 0);
}
function SGI_capacityForActor(A){
  let base = 0;
  try{
    if (A && A.actor && A.actor() && A.actor()._vsSGI_StartWeightCap != null){
      base = Number(A.actor()._vsSGI_StartWeightCap) || 0;
    }else{
      base = Number(S().weightCap || 0);
    }
  }catch(_){ base = Number(S().weightCap || 0); }
  const adj = (A && A._vsSGI_capAdj != null) ? Number(A._vsSGI_capAdj) : 0;
  let equipBonus = 0;
  try{
    if (A && A.equips){
      const eqs = A.equips();
      for (let i=0;i<eqs.length;i++){
        if (eqs[i] && eqs[i]._vsSGI_AddCap) equipBonus += Number(eqs[i]._vsSGI_AddCap);
      }
    }
  }catch(_){}
  const total = base + adj + equipBonus;
  const cap = (base <= 0 && adj <= 0 && equipBonus <= 0) ? 0 : Math.max(0, total);
  return cap;
}

function SGI_equipWeightOf(it){
  const base = SGI_weightOf(it);
  let mul = 1.0;
  try{
    if (it && it._vsSGI_EquipWeight != null) {
      mul = Math.max(0, Number(it._vsSGI_EquipWeight) || 0);
    }
  }catch(_){}
  return Math.max(0, base * mul);
}

function SGI_usedWeightForActor(A){
  let sum = 0.0;
  try{
    if ($gameSystem && $gameSystem._vsSGI && Array.isArray($gameSystem._vsSGI.layout)) {
      const layout = $gameSystem._vsSGI.layout;
      for (let i = 0; i < layout.length; i++) {
        const s = layout[i];
        if (s && s.n > 0) {
          let it = s.it;
          if (!it && s.k) it = keyToItem(s.k);
          
          if (it) sum += SGI_weightOf(it) * s.n;
        }
      }
    } else {
      const m = partyCountMap();
      m.forEach((n,k)=>{ const it = keyToItem(k); sum += SGI_weightOf(it) * Math.max(0, n|0); });
    }
    if (A && A.equips){
      const eqs = A.equips();
      for (let i=0;i<eqs.length;i++){
        const it = eqs[i];
        if (it) sum += (typeof SGI_equipWeightOf === 'function') ? SGI_equipWeightOf(it) : SGI_weightOf(it);
      }
    }
    const adj = (A && A._vsSGI_wAdj) ? Number(A._vsSGI_wAdj) : 0;
    sum += Number(adj||0);
  }catch(_){}
  return Math.max(0, +sum);
}

function SGI_weightPenaltyForActor(A){
  try{
    if ($gameSystem && $gameSystem._vsSGI_weightPenaltyEnabled === false) return 0;
  }catch(_){}
  const cap  = SGI_capacityForActor(A);
  const maxP = Math.max(0, Math.min(6, S().maxSpeedPenalty|0));
  if (maxP <= 0 || cap <= 0) return 0;
  const used = SGI_usedWeightForActor(A);
  if (used <= cap) return 0;
  const ratioOver = used / cap;
  return Math.max(1, Math.min(maxP, Math.floor(ratioOver * maxP)));
}

function _sgiUI_redrawFooter(){
  try{
    const sc = SceneManager._scene;
    if (sc && sc._vsSGI && sc._vsSGI._redrawFooter) sc._vsSGI._redrawFooter();
  }catch(_){}
}

// baseSpeed - penalty 
(function(){
  const _real = Game_Player.prototype.realMoveSpeed;
  Game_Player.prototype.realMoveSpeed = function(){
    let sp = _real.call(this);
    try{
      const A = $gameParty && $gameParty.leader ? $gameParty.leader() : null;
      sp = Math.max(1, sp - SGI_weightPenaltyForActor(A));
    }catch(_){}
    return sp;
  };
})();

// ---------- UI Sprite ----------
function Sprite_SGI(){ this.initialize.apply(this, arguments); }
window.Sprite_SGI = Sprite_SGI; // Support Add on Choice
Sprite_SGI.prototype=Object.create(Sprite.prototype);
Sprite_SGI.prototype.constructor=Sprite_SGI;
Sprite_SGI.prototype.initialize=function(){
  Sprite.prototype.initialize.call(this);
  this.cfg=S(); this.cols=this.cfg.cols; this.rows=this.cfg.rows; this.size=this.cfg.size; this.pad=this.cfg.pad;
  this._vrows = Math.min((this.cfg.vrows||3), this.rows);
  this._scrollRow = 0;                     
  this._scrollW = 12;                     
  const gridH = this._vrows*(this.size+this.pad) - this.pad;
  const w=this.pad + this.cols*(this.size+this.pad);
  const realEqH = this.cfg.showEquip ? this.cfg.equipH : 0;
  const h=this.cfg.dragH + this.pad + gridH + this.pad + realEqH + this.cfg.footerH + this.pad;
  const rect=new Rectangle(0,0,w,h);
  try{
    var __vs_bgPanel = new PIXI.Graphics();
    __vs_bgPanel.beginFill(0x000000, 0.60);
    __vs_bgPanel.drawRect(0,0,w,h);
    __vs_bgPanel.endFill();
    this.addChild(__vs_bgPanel);
  }catch(_){}
  const win=newWinBase(rect); win.opacity=this.cfg.bg; if(this.cfg.skin) win.windowskin=ImageManager.loadSystem(this.cfg.skin);
  this.addChild(win); this._bg=win;
  this.cfg.dragH = Math.max(16, this.cfg.dragH||18);
  this._title = new Sprite(new Bitmap(w, this.cfg.dragH));
  this.addChild(this._title);
  this._close = new Sprite(new Bitmap(22,22));
  this._close.x = w - 26; this._close.y = Math.floor((this.cfg.dragH - 22)/2);
  this._close.bitmap.fontSize = 18; this._close.bitmap.outlineWidth = 4;
  // --- Close Button ---
  const closeImgName = this.cfg.closeButtonImage || "";
  this._close = new Sprite(new Bitmap(22, 22));
  this._close.x = w - 26;
  this._close.y = Math.floor((this.cfg.dragH - 22) / 2);
  if (closeImgName) {
    const img = ImageManager.loadSystem(closeImgName);
    img.addLoadListener(() => {
      if (this._close && this._close.bitmap && !this._close.bitmap._destroyed) {
        this._close.bitmap.clear();
        this._close.bitmap.blt(img, 0, 0, img.width, img.height, 0, 0, 22, 22);
      }
    });
  } else {
    this._close.bitmap.fontSize = 18;
    this._close.bitmap.outlineWidth = 4;
    this._close.bitmap.drawText("×", 0, -2, 22, 22, "center");
  }
  this.addChild(this._close);
  // --- Sort Button ---
  const sortImgName = this.cfg.sortButtonImage || "";
  this._sortBtn = new Sprite(new Bitmap(22, 22));
  this._sortBtn.x = w - 26 - 24;
  this._sortBtn.y = Math.floor((this.cfg.dragH - 22) / 2);
  if (sortImgName) {
    const img = ImageManager.loadSystem(sortImgName);
    img.addLoadListener(() => {
      if (this._sortBtn && this._sortBtn.bitmap && !this._sortBtn.bitmap._destroyed) {
        this._sortBtn.bitmap.clear();
        this._sortBtn.bitmap.blt(img, 0, 0, img.width, img.height, 0, 0, 22, 22);
      }
    });
  } else {
    this._sortBtn.bitmap.fontSize = 18;
    this._sortBtn.bitmap.outlineWidth = 4;
    this._sortBtn.bitmap.drawText("⟳", 0, -2, 22, 22, "center");
  }
  this.addChild(this._sortBtn);
  this._cells=[]; this._slots=null; this.drag=null; this._dragW=null;
  const y0=this.cfg.dragH + this.pad;
  for (let r=0;r<this._vrows;r++){
    for (let c=0;c<this.cols;c++){
      const s=new Sprite(new Bitmap(this.size,this.size));
      s.x=this.pad + c*(this.size+this.pad);
      s.y=y0 + r*(this.size+this.pad);
      s._lidx=r*this.cols+c; 
      const ih=new Sprite(); s.addChild(ih); s._icon=ih;
      const nb=new Sprite(new Bitmap(this.size,18)); nb.y=this.size-18; s.addChild(nb); s._num=nb;
      this._cells.push(s); this.addChild(s);
    }
  }

  const sb = new Sprite(new Bitmap(this._scrollW, gridH));
  sb.x = this.w() + 2;
  sb.y = y0;
  this.addChild(sb); this._scrollbar = sb;
  this._equip=new Sprite(new Bitmap(w, this.cfg.showEquip ? this.cfg.equipH : 1));
  this._equip.y = y0 + gridH + this.pad;
  this._equip.visible = this.cfg.showEquip;
  this.addChild(this._equip);
  this._eqSlots=[]; this._eqRects=[];
  this._footer=new Sprite(new Bitmap(w, this.cfg.footerH));
  this._footer.y = this._equip.y + (this.cfg.showEquip ? this.cfg.equipH : 0);
  this.addChild(this._footer);
  this._goldShown  = $gameParty.gold();
  this._goldTarget = this._goldShown;
  this._makeTooltip();
  this._makeContextMenu();
  const sd=$gameSystem._vsSGI||{}; this.x=sd.pos?sd.pos.x:S().x; this.y=sd.pos?sd.pos.y:S().y;
  this._buildFromParty(); this.redrawAll();
  this._actorKey = this._actorCharKey();
};

Sprite_SGI.prototype.w=function(){return this._bg.width;};
Sprite_SGI.prototype.h=function(){return this._bg.height;};
Sprite_SGI.prototype.inUI=function(){
  var mx=TouchInput.x, my=TouchInput.y;
  try{
    var it=(Graphics&&Graphics._renderer&&Graphics._renderer.plugins&&Graphics._renderer.plugins.interaction)
        ||(Graphics&&Graphics.app&&Graphics.app.renderer&&Graphics.app.renderer.plugins&&Graphics.app.renderer.plugins.interaction);
    if(it&&it.mouse&&it.mouse.global){ mx=it.mouse.global.x; my=it.mouse.global.y; }
  }catch(_){}
  var pt;
  try{
    pt=new PIXI.Point();
    var wt=this.worldTransform;
    if(wt&&wt.applyInverse){ wt.applyInverse({x:mx,y:my}, pt); }
    else if(this.toLocal){ pt=this.toLocal(new PIXI.Point(mx,my)); }
    else { pt=new PIXI.Point(mx,my); }
  }catch(_){ pt=new PIXI.Point(mx,my); }
  return pt.x>=0 && pt.y>=0 && pt.x<=this.w() && pt.y<=this.h();
};

Sprite_SGI.prototype.inTitle=function(){
  var mx=TouchInput.x, my=TouchInput.y;
  try{
    var it=(Graphics&&Graphics._renderer&&Graphics._renderer.plugins&&Graphics._renderer.plugins.interaction)
        ||(Graphics&&Graphics.app&&Graphics.app.renderer&&Graphics.app.renderer.plugins&&Graphics.app.renderer.plugins.interaction);
    if(it&&it.mouse&&it.mouse.global){ mx=it.mouse.global.x; my=it.mouse.global.y; }
  }catch(_){}
  var pt;
  try{
    pt=new PIXI.Point();
    var wt=this.worldTransform;
    if(wt&&wt.applyInverse){ wt.applyInverse({x:mx,y:my}, pt); }
    else if(this.toLocal){ pt=this.toLocal(new PIXI.Point(mx,my)); }
    else { pt=new PIXI.Point(mx,my); }
  }catch(_){ pt=new PIXI.Point(mx,my); }

  return !!this.cfg.draggable &&
         pt.x>=0 && pt.x<=this.w() &&
         pt.y>=0 && pt.y<=this.cfg.dragH &&
         !this._hitClose(pt.x,pt.y);
};

Sprite_SGI.prototype._hitClose=function(px,py){
  if(!this._close) return false;
  return (px>=this._close.x && px<=this._close.x+this._close.width &&
          py>=this._close.y && py<=this._close.y+this._close.height);
};

Sprite_SGI.prototype._hitSort=function(px,py){
  if(!this._sortBtn) return false;
  return (px>=this._sortBtn.x && px<=this._sortBtn.x+this._sortBtn.width &&
          py>=this._sortBtn.y && py<=this._sortBtn.y+this._sortBtn.height);
};

Sprite_SGI.prototype._indexLocalFromMouse=function(){
  var mx=TouchInput.x, my=TouchInput.y;
  try{
    var it=(Graphics&&Graphics._renderer&&Graphics._renderer.plugins&&Graphics._renderer.plugins.interaction)
        ||(Graphics&&Graphics.app&&Graphics.app.renderer&&Graphics.app.renderer.plugins&&Graphics.app.renderer.plugins.interaction);
    if(it&&it.mouse&&it.mouse.global){ mx=it.mouse.global.x; my=it.mouse.global.y; }
  }catch(_){}
  var p;
  try{
    p=new PIXI.Point();
    var wt=this.worldTransform;
    if(wt&&wt.applyInverse){ wt.applyInverse({x:mx,y:my}, p); }
    else if(this.toLocal){ p=this.toLocal(new PIXI.Point(mx,my)); }
    else { p=new PIXI.Point(mx,my); }
  }catch(_){ p=new PIXI.Point(mx,my); }

  const s=this.size, pad=this.pad, y0=this.cfg.dragH+this.pad;
  for (let r=0;r<this._vrows;r++){
    for (let c=0;c<this.cols;c++){
      const x=this.pad+c*(s+pad), y=y0+r*(s+pad);
      if (p.x>=x && p.x<=x+s && p.y>=y && p.y<=y+s) return r*this.cols+c;
    }
  }
  return -1;
};

Sprite_SGI.prototype.gridIndexFromMouse=function(){
  const li=this._indexLocalFromMouse();
  if (li<0) return -1;
  return this._scrollRow*this.cols + li;
};


// ===== Data build / persist =====
Sprite_SGI.prototype._buildFromParty=function(){
  const total=this.cols*this.rows;
  const saved=$gameSystem._vsSGI && $gameSystem._vsSGI.layout;
  if(saved && saved.length===total){
    this._slots = saved.map(o=>o?{it:keyToItem(o.k), n:o.n|0}:null);
  }else{
    this._slots=new Array(total).fill(null);
    const need=partyCountMap(); const arr=[];
    need.forEach((n,k)=>arr.push({it:keyToItem(k), qty:n}));
    arr.sort(function(a,b){
      function ord(it){ return DataManager.isItem(it)?0:DataManager.isWeapon(it)?1:2; }
      const d=ord(a.it)-ord(b.it); if(d) return d; return a.it.id-b.it.id;
    });
    let idx=0;
    for (let i=0;i<arr.length&&idx<total;i++){
      const e=arr[i], left0=e.qty, lim=limitOf(e.it);
      let left=left0;
      while(left>0 && idx<total){
        while(idx<total && this._slots[idx]) idx++;
        if(idx>=total) break;
        const put=Math.min(left,lim); this._slots[idx]={it:e.it,n:put}; left-=put; idx++;
      }
    }
  }
};
Sprite_SGI.prototype._persist=function(){
  const pack=s=>s?{k:itemKey(s.it), n:s.n|0}:null;
  $gameSystem._vsSGI = $gameSystem._vsSGI || {};
  $gameSystem._vsSGI.layout = this._slots.map(pack);
  $gameSystem._vsSGI.pos = {x:this.x,y:this.y};
};

// ===== Draw helpers =====
Sprite_SGI.prototype._drawCellBG=function(bm){
  const imgName = this.cfg.gridSlotImg;
  if (imgName) {
    const img = ImageManager.loadSystem(imgName);
    if (img.isReady()) {
      bm.blt(img, 0, 0, img.width, img.height, 0, 0, this.size, this.size);
    } else {
      bm.paintOpacity=160; bm.fillRect(0,0,this.size,this.size,"#111111");
    }
  } else {
    bm.paintOpacity=160; bm.fillRect(0,0,this.size,this.size,"#2a2a2a");
    bm.paintOpacity=255; bm.clearRect(1,1,this.size-2,this.size-2);
    bm.fillRect(1,1,this.size-2,this.size-2,"rgba(255,255,255,0.08)");
  }
};

Sprite_SGI.prototype._drawLockIcon = function(bm) {
  try {
    const x = this.size - 14;
    const y = 2;
    const size = 12;
    if (bm) {
      bm.fillRect(x + 2, y + 4, size - 4, size - 6, "#FF6B6B");
      bm.fillRect(x + 4, y, size - 8, 4, "#FF6B6B");
      bm.fillRect(x + 5, y + 1, size - 10, 2, "#FF8C8C");
    }
  } catch(e) {
  }
};

Sprite_SGI.prototype._drawLockGridCenterIcon = function(holder) {
  try {
    const iconIdx = this.cfg.gridLockIcon || 195;
    if (iconIdx <= 0) return;
    const bit = ImageManager.loadSystem("IconSet");
    const iw = 32, ih = 32;
    const ii = iconIdx;
    const sx = (ii % 16) * iw;
    const sy = Math.floor(ii / 16) * ih;
    const sp = new Sprite(bit);
    sp.setFrame(sx, sy, iw, ih);
    const sc = (this.size - 8) / iw;
    sp.scale.set(sc, sc);
    sp.x = (this.size - (iw * sc)) / 2;
    sp.y = (this.size - (ih * sc)) / 2;
    sp.alpha = 0.8;
    holder.addChild(sp);
  } catch(e) {
  }
};

Sprite_SGI.prototype._drawIconTo=function(holder,it){
  const bit=ImageManager.loadSystem("IconSet"), iw=32, ih=32, ii=it.iconIndex;
  const sp=new Sprite(bit); sp.setFrame((ii%16)*iw, Math.floor(ii/16)*ih, iw, ih);
  const sc=(this.size-8)/iw; sp.scale.set(sc,sc); sp.x=4; sp.y=4; holder.addChild(sp);
};

Sprite_SGI.prototype._redrawGrid=function(){
  if (this.cfg.gridSlotImg){
    const img = ImageManager.loadSystem(this.cfg.gridSlotImg);
    if (!img.isReady() && !this._bgListenerAdded){
      this._bgListenerAdded = true;
      img.addLoadListener(() => this.redrawAll());
    }
  }
  const first = (this._scrollRow ? this._scrollRow : 0) * this.cols;
  const total = this.cols * this.rows;

  const _lootColorFromItem = function(it){
    try{
      if(!it) return null;
      if(it.meta && it.meta.LootRarity){
        const m = String(it.meta.LootRarity).trim();
        if(/^#?[0-9A-Fa-f]{6}$/.test(m)) return (m.startsWith('#')?m:'#'+m);
      }
      const note = String(it.note||'');
      const m = note.match(/<LootRarity:\s*#?([0-9A-Fa-f]{6})\s*>/);
      if(m) return '#'+m[1];
      const m2 = note.match(/<LootRarity:\s*(\d+)\s*>/);
      if(m2){
         if (window.ColorManager && ColorManager.textColor) return ColorManager.textColor(Number(m2[1]));
         if (Window_Base && Window_Base.prototype.textColor) {
             if (!window.__tmpWB) window.__tmpWB = new Window_Base(0,0,0,0);
             return window.__tmpWB.textColor(Number(m2[1]));
         }
      }
    }catch(_){}
    return null;
  };

  for (let i=0;i<this._cells.length;i++){
    const c=this._cells[i]; const b=c.bitmap;
    c._icon.alpha = 1.0; c._num.alpha = 1.0;
    b.clear(); 
    b.paintOpacity = 255;
    this._drawCellBG(b);
    c._icon.removeChildren(); c._num.bitmap.clear();
    const gi = first + i;
    if (gi<0 || gi>=total) continue;
    let isLocked = false;
    try { isLocked = isGridSlotLocked(gi); } catch(lockE) { isLocked = false; }
    if (isLocked) {
      try {
        b.paintOpacity = 255;
        b.fillRect(0, 0, this.size, this.size, "rgba(0, 0, 0, 0.5)");
        this._drawLockIcon(b);
        c._icon.alpha = 0.3;
        c._num.alpha = 0.3;
        c._locked = true;
        this._drawLockGridCenterIcon(c._icon);
      } catch(drawE){}
      continue;
    } else {
      c._locked = false;
    }
    const s=this._slots && this._slots[gi];
    if(s && s.it){
      try{
        const lc = _lootColorFromItem(s.it);
        if (lc){
            b.paintOpacity = 255;
            b.fillRect(1,1,this.size-2,this.size-2, lc);
            b.fillRect(1,1,this.size-2,this.size-2,"rgba(255,255,255,0.04)");
        }
      }catch(_){}
      try{ this._drawIconTo(c._icon,s.it); }catch(_){}
      try{
        const nb=c._num.bitmap; nb.fontSize=16; nb.outlineWidth=3;
        nb.drawText(String(s.n),0,0,this.size-4,18,"right");
      }catch(_){}
    }
  }
  if (this.drag && this.drag.kind==="grid"){
    const li = (this.drag.gidx|0) - first;
    if (li>=0 && li<this._cells.length){
      const cell=this._cells[li];
      if (cell){ cell._icon.alpha=0.35; cell._num.alpha=0.35; this.drag.li = (li|0); }
    }
  }
  this._redrawScrollbar && this._redrawScrollbar();
};

//===== Scroll helpers ===== 
Sprite_SGI.prototype._maxScrollRows = function(){
  return Math.max(0, (this.rows|0) - (this._vrows|0));
};
Sprite_SGI.prototype._gridRect = function(){
  const x=this.pad;
  const y=this.cfg.dragH + this.pad;
  const w=this.cols*(this.size+this.pad) - this.pad;
  const h=this._vrows*(this.size+this.pad) - this.pad;
  return new Rectangle(x,y,w,h);
};
Sprite_SGI.prototype._setScrollRow = function(row){
  const m=this._maxScrollRows();
  const nv=Math.max(0, Math.min(m, row|0));
  if (nv!==this._scrollRow){
    this._scrollRow = nv;
    this._redrawGrid();
  }
};
Sprite_SGI.prototype._scrollBy = function(d){
  this._setScrollRow((this._scrollRow|0) + (d|0));
};
Sprite_SGI.prototype._redrawScrollbar = function(){
  if (!this._scrollbar) return;
  const gr=this._gridRect();
  const bm=this._scrollbar.bitmap;
  this._scrollbar.x = this.w() + 2;
  this._scrollbar.y = gr.y;
  bm.resize(this._scrollW, gr.height);
  bm.clear();
  bm.fillRect(0,0,bm.width,bm.height,'rgba(255,255,255,0.12)');
  const maxR=this._maxScrollRows();
  if (maxR<=0) return;
  const knobH=Math.max(18, Math.floor(bm.height*(this._vrows/this.rows)));
  const maxY=bm.height - knobH;
  const yy=Math.floor((this._scrollRow/Math.max(1,maxR))*maxY);
  bm.clearRect(1,1,bm.width-2,bm.height-2);
  bm.fillRect(1,1+yy,bm.width-2,knobH-2,'rgba(255,255,255,0.45)');
};
Sprite_SGI.prototype._scrollTrackRectLocal = function(){
  const bm = this._scrollbar && this._scrollbar.bitmap;
  return new Rectangle(
    this._scrollbar.x,
    this._scrollbar.y,
    (bm ? bm.width  : this._scrollW),
    (bm ? bm.height : this._gridRect().height)
  );
};

Sprite_SGI.prototype._processSGIScrollDrag = function(){
  const maxR=this._maxScrollRows(); if (maxR<=0) return;
  const p=this.toLocal(new PIXI.Point(TouchInput.x,TouchInput.y));
  const tr=this._scrollTrackRectLocal();
  const knobH=Math.max(18, Math.floor(tr.height*(this._vrows/this.rows)));
  const maxY=tr.height - knobH;
  const yy=Math.floor((this._scrollRow/Math.max(1,maxR))*maxY);
  const kr=new Rectangle(tr.x+1, tr.y+1+yy, tr.width-2, knobH-2);
  if (TouchInput.isTriggered()){
    const onKnob = (p.x>=kr.x && p.x<=kr.x+kr.width && p.y>=kr.y && p.y<=kr.y+kr.height);
    const onTrack= (p.x>=tr.x && p.x<=tr.x+tr.width && p.y>=tr.y && p.y<=tr.y+tr.height);
    if (onKnob){
      this._dragScroll=true;
      this._dragOffsetY = p.y - kr.y;
      $gameTemp._vsSGI_swallow = true;
      return;
    }
    if (onTrack){
      const top = p.y - tr.y - knobH/2;
      const t = Math.max(0, Math.min(maxY, top)) / Math.max(1,maxY);
      this._setScrollRow(Math.round(t * maxR));
      $gameTemp._vsSGI_swallow = true;
      return;
    }
  }
  if (this._dragScroll && TouchInput.isPressed()){
    const top = (p.y - tr.y) - (this._dragOffsetY||0);
    const t = Math.max(0, Math.min(maxY, top)) / Math.max(1,maxY);
    this._setScrollRow(Math.round(t * maxR));
    $gameTemp._vsSGI_swallow = true;
    return;
  }
  if (this._dragScroll && !TouchInput.isPressed()){
    this._dragScroll = false;
  }
};

// ---- Equip visuals ----
Sprite_SGI.prototype._bltActorChar = function(targetBitmap, actor, box){
  if(!actor) return;
  const name = actor.characterName();
  const index = actor.characterIndex();
  const bmp = ImageManager.loadCharacter(name);
  const isBig = ImageManager.isBigCharacter(name);
  bmp.addLoadListener(()=> {
    const pw = bmp.width  / (isBig ? 3 : 12);
    const ph = bmp.height / (isBig ? 4 : 8);
    const n  = index;
    const sx = ((n % 4) * 3 + 1) * pw;   
    const sy = (Math.floor(n / 4) * 4 + 0) * ph; 
    const sc = Math.min(box.w / pw, box.h / ph);
    const dw = Math.floor(pw * sc);
    const dh = Math.floor(ph * sc);
    const dx = box.x + Math.floor((box.w - dw) / 2);
    const dy = box.y + (box.h - dh) - 4;
    targetBitmap.blt(bmp, sx, sy, pw, ph, dx, dy, dw, dh);
  });
};
Sprite_SGI.prototype._actorCharKey = function(){
  const a = $gameParty.leader();
  if(!a) return "none";
  return a.actorId()+":c:"+a.characterName()+":"+a.characterIndex();
};
Sprite_SGI.prototype._eqBuildRects=function(){
  if (!this.cfg.showEquip) { this._eqRects=[]; this._eqSlots=[]; return; }
  const bm=this._equip.bitmap; bm.clear();
  const w=this.w(), h=this.cfg.equipH, pad=this.pad;
  bm.fillRect(0,0,w,h,"rgba(0,0,0,0.18)");
  const actor=$gameParty.leader();
  const charW=S().eqCharW, charH=S().eqCharH, charX=pad, charY=8;
  this._eqCharBox={x:charX,y:charY,w:charW,h:charH};
  if(actor && this.cfg.showSprite){ this._bltActorChar(this._equip.bitmap, actor, this._eqCharBox); }
  this._eqRects=[]; this._eqSlots=[];
  const slots = actor ? actor.equipSlots() : [];
  const labels = $dataSystem ? $dataSystem.equipTypes : [];
  const sSize=this.size, sPad=pad, x0=charX+charW+pad, y0=pad;
  const eqCols = (S().eqCols>0) ? S().eqCols : Math.max(3, Math.floor((w - x0 - pad) / (sSize + sPad)));
  const labelBelow = !!S().eqLabelBelow;
  const labelFont  = S().eqLabelFont;
  const labelGap   = S().eqLabelGap;
  const labelH     = labelBelow ? (labelGap + labelFont) : 0;
  const hidden = S().hiddenEquips || [];
  bm.fontSize = labelFont;
  bm.outlineWidth = 3;
  let visIdx = 0;
  for (let i = 0; i < slots.length; i++){
    if (hidden.indexOf(slots[i]) >= 0) continue;
    const col = visIdx % eqCols;
    const row = Math.floor(visIdx / eqCols);
    const ex = x0 + col * (sSize + sPad);
    const ey = y0 + row * (sSize + labelH + sPad);
    bm.fillRect(ex, ey, sSize, sSize, "rgba(255,255,255,0.06)");
    bm.clearRect(ex+1, ey+1, sSize-2, sSize-2);
    const label = labels[slots[i]] || "";
    const ty = labelBelow ? (ey + sSize + labelGap) : (ey + sSize - Math.min(18, labelFont+4));
    bm.drawText(label, ex, ty, sSize, labelFont+6, "center");
    this._eqRects.push({x:ex, y:ey, w:sSize, h:sSize, slotIndex:i, etype:slots[i]});
    visIdx++;
  }
};
Sprite_SGI.prototype._redrawEquipIcons=function(){
  const actor=$gameParty.leader(); if(!actor) return;
  for (let i=this._equip.children.length-1;i>=0;i--){
    const ch=this._equip.children[i];
    if (ch!==this._equip.bitmap && ch!==this._equip) {/*keep*/ }
  }
  const eqs=actor.equips();
  for (let i=0;i<this._eqRects.length;i++){
    const r=this._eqRects[i], it=eqs[r.slotIndex];
    if (!it) continue;
    const bit=ImageManager.loadSystem("IconSet"), iw=32, ih=32, ii=it.iconIndex;
    const sp=new Sprite(bit); sp.setFrame((ii%16)*iw, Math.floor(ii/16)*ih, iw, ih);
    const sc=(this.size-8)/iw; sp.scale.set(sc,sc); sp.x=r.x+4; sp.y=r.y+4;
    this._equip.addChild(sp);
  }
};
Sprite_SGI.prototype._redrawFooter=function(){
  const bm=this._footer.bitmap; bm.clear();
  const white = (window.ColorManager && ColorManager.textColor) ? ColorManager.textColor(0) : "#ffffff";
  const iconIndex = S().goldIcon, iw=32, ih=32;
  const h=this.cfg.footerH;
  const sc=Math.max(0.5,(h-4)/ih);
  const bit=ImageManager.loadSystem("IconSet");
  const sx=(iconIndex%16)*iw, sy=Math.floor(iconIndex/16)*ih;
  const dw=Math.floor(iw*sc), dh=Math.floor(ih*sc);
  const dx=this.pad, dy=Math.floor((h-dh)/2);
  bm.blt(bit, sx, sy, iw, ih, dx, dy, dw, dh);

  // GOLD text
  bm.fontSize=16; bm.outlineWidth=3; bm.textColor=white;
  const shown=Math.max(0, Math.floor(this._goldShown||0));
  const tx=dx+dw+6;
  const goldStr = S().txtGold + " " + shown;
  bm.drawText(goldStr, tx, 0, this.w()-tx-this.pad, h, "left");

  // === NEW: Weight
  try{
    const A = ($gameParty && $gameParty.leader) ? $gameParty.leader() : null;
    const cap = SGI_capacityForActor(A); 
    const used = SGI_usedWeightForActor(A);
    const wi = Number(S().weightIcon || 314);
    const goldWidth = (bm.measureTextWidth ? bm.measureTextWidth(goldStr) : 96);
    const dx2 = tx + goldWidth + 24; 
    const dw2=Math.floor(iw*sc), dh2=Math.floor(ih*sc);
    const dy2=Math.floor((h-dh2)/2);
    const sx2=(wi%16)*iw, sy2=Math.floor(wi/16)*ih;
    bm.blt(bit, sx2, sy2, iw, ih, dx2, dy2, dw2, dh2);
    const tx2 = dx2 + dw2 + 6;
    const usedStr = used.toFixed(1);
    const capStr  = (cap>0 ? cap.toFixed(1) : "∞");
    const s = S().txtWeight + " " + usedStr+" / "+capStr + " " + S().txtUnit;
    bm.textColor = (cap>0 && used>cap) ? "#ff4444" : white;
    bm.drawText(s, tx2, 0, this.w()-tx2-this.pad, h, "left");
  }catch(_){}
};

Sprite_SGI.prototype._goldCenterL = function(){
  const h=this.cfg.footerH||24, iw=32, ih=32, sc=Math.max(0.5,(h-4)/ih);
  const dw=Math.floor(iw*sc), dh=Math.floor(ih*sc);
  const dx=this.pad||0, dy=Math.floor((h-dh)/2);
  const offY = (this._footer && this._footer.y)|0;
  return new PIXI.Point(dx+(dw>>1), offY + dy + (dh>>1));
};

Sprite_SGI.prototype.redrawAll=function(){
  this._equip.removeChildren();
  this._persist();
  this._redrawGrid();
  this._eqBuildRects();
  this._redrawEquipIcons();
  this._redrawFooter();
};

Sprite_SGI.prototype._setGoldTarget = function(target){
  this._goldTarget = Math.max(0, target|0);
};

// === STAT helpers (inventory tooltip stat) ===
const SGI_STAT_LABELS = {0:'MaxHP',1:'MaxMP',2:'ATK',3:'DEF',4:'MAT',5:'MDF',6:'AGI',7:'LUK'};
const SGI_STAT_ICONS  = {0:84,1:85,2:76,3:52,4:64,5:65,6:72,7:73};
function SGI_findCurrentEquipFor(it, A){
  try{
    if (!A || !it) return null;
    const slots  = (A.equipSlots && A.equipSlots()) || [];
    const equips = (A.equips && A.equips()) || [];
    if (DataManager.isWeapon && DataManager.isWeapon(it)){
      let idx=-1; for (let i=0;i<slots.length;i++){ if (slots[i]===1){ idx=i; break; } }
      return idx>=0 ? (equips[idx]||null) : null;
    }
    if (DataManager.isArmor && DataManager.isArmor(it)){
      const et=it.etypeId|0; let idx=-1;
      for (let i=0;i<slots.length;i++){ if (slots[i]===et){ idx=i; break; } }
      return idx>=0 ? (equips[idx]||null) : null;
    }
  }catch(_){}
  return null;
}

function SGI_buildStatRows(it, A){
  try{
    if (!it) return [];
    const cur = SGI_findCurrentEquipFor(it, A);
    const rows = [];
    for (let pid=0; pid<=7; pid++){
      const np = (it.params && (it.params[pid]|0)) || 0;
      const op = (cur && cur.params ? (cur.params[pid]|0) : 0);
      const d = np - op;
      if (d!==0) rows.push({ pid, label:(SGI_STAT_LABELS[pid]||('P'+pid)), delta:d });
    }
    return rows;
  }catch(_){ return []; }
}

function __vs_metaOf(obj){
  if (obj && obj.meta) return obj.meta;
  var m={}, s=(obj && obj.note)||""; var re=/<([^<>:]+)\s*:\s*([^<>]+)>/g, a;
  while ((a=re.exec(s))) m[a[1].trim()] = a[2].trim();
  if (obj) obj.meta = m; return m;
}
function __vs_colorFromIndex(n){
  if (window.ColorManager && ColorManager.textColor) return ColorManager.textColor(n);
  if (Window_Base && Window_Base.prototype.textColor){
    if (!window.__tmpWB) window.__tmpWB = new Window_Base(0,0,0,0);
    return window.__tmpWB.textColor(n);
  }
  return '#5dd36c';
}
function __vs_colorFromSpec(spec){
  spec = String(spec||'').trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(spec)) return spec;
  var n = +spec; if (!isNaN(n)) return __vs_colorFromIndex(n);
  return '#5dd36c';
}

Sprite_SGI.prototype._tooltipTypeDisplay = function(it){
  const m = __vs_metaOf(it);
  const name  = m.ShopTypeName ? String(m.ShopTypeName) : this._tooltipCategoryOf(it);
  const color = m.ShopTypeColor ? __vs_colorFromSpec(m.ShopTypeColor) : '#ffffff';
  return { name, color };
};

Sprite_SGI.prototype._tipDrawPanel = function(bm){
  bm.clear();
  bm.fillRect(0,0,bm.width,bm.height,'rgba(0,0,0,0.72)');
  bm.fillRect(0,0,bm.width,2,'rgba(255,255,255,0.18)');
  bm.fillRect(0,bm.height-2,bm.width,2,'rgba(255,255,255,0.18)');
  bm.fillRect(0,0,2,bm.height,'rgba(255,255,255,0.18)');
  bm.fillRect(bm.width-2,0,2,bm.height,'rgba(255,255,255,0.18)');
};

// ===== Tooltip (hover) =====
Sprite_SGI.prototype._makeTooltip = function(){
  function __TipLayer(){
    const sc = SceneManager._scene;
    if (!sc) return null;
    try{ sc.sortableChildren = true; }catch(_){}
    if (!sc._vsTipLayer){
      sc._vsTipLayer = new Sprite();
      sc._vsTipLayer.sortableChildren = true;
      sc._vsTipLayer.zIndex = 2000000; 
      sc.addChild(sc._vsTipLayer);
    }
    return sc._vsTipLayer;
  }
  const L = __TipLayer();
  const t1 = new Sprite(new Bitmap(360, 64));
  const t2 = new Sprite(new Bitmap(360, 96));
  t1.visible = false; t2.visible = false;
  (L||this).addChild(t1);
  (L||this).addChild(t2);
  this._tipTop = t1; this._tipBottom = t2;
  if (!this._tipLeft){
    const left = new Sprite(new Bitmap(142, 168));
    left.visible = false;
    (L||this).addChild(left);
    this._tipLeft = left;
  }

  // === NEW: mini sell tooltip sprite ===
  if (!this._tipSell){
    const mini = new Sprite(new Bitmap(160, 44));
    mini.visible = false;
    (L||this).addChild(mini);
    this._tipSell = mini;
  }
}

Sprite_SGI.prototype._hideTooltip = function(){
  if (this._tipTop) this._tipTop.visible = false;
  if (this._tipBottom) this._tipBottom.visible = false;
  if (this._tipLeft) this._tipLeft.visible = false; 
  if (this._tipSell) this._tipSell.visible = false;
  if (this._tipItemW) this._tipItemW.visible = false;
}

Sprite_SGI.prototype._tooltipCategoryOf = function(it){
  if (!it) return "";
  if (DataManager.isWeapon(it)) return ($dataSystem.weaponTypes[it.wtypeId] || "Weapon");
  if (DataManager.isArmor(it))  return ($dataSystem.armorTypes[it.atypeId] || "Armor");
  if (DataManager.isItem(it)){
    const arr = $dataSystem.itemTypes || [];
    return arr[it.itypeId] || "Item";
  }
  return "Item";
};
Sprite_SGI.prototype._wrapText = function(text, width, fontSize){
  const bm = (this._tipBottom && this._tipBottom.bitmap)
      ? this._tipBottom.bitmap
      : (this._tipTop && this._tipTop.bitmap)
        ? this._tipTop.bitmap
        : this._bg.contents;
  const oldSize = bm.fontSize;
  bm.fontSize = fontSize || 18;
  const raw = String(text || "");
  const paragraphs = raw.split('\n');
  const lines = [];
  for (let p = 0; p < paragraphs.length; p++){
    const para = paragraphs[p];
    if (para === "") { lines.push(""); continue; }
    const words = para.split(/\s+/);
    let line = "";
    for (let i = 0; i < words.length; i++){
      const next = line ? (line + " " + words[i]) : words[i];
      const testMeasure = next.replace(/\\[Cc]\[\d+\]/g, '').replace(/\\[Ii]\[\d+\]/g, '  ');
      if (bm.measureTextWidth(testMeasure) > width && line){
        lines.push(line);
        line = words[i];
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
  }
  bm.fontSize = oldSize;
  return lines;
};

Sprite_SGI.prototype._refreshTooltip = function(it){
  const conf = S();
  const pad  = conf.tipPad || 14;
  const szN  = conf.tipNameSz || 24;
  const szD  = conf.tipDescSz || 18;
  const [wTop, hTop] = conf.tipTopWH || [360, 72];
  const [wDesc, hDesc] = conf.tipDescWH || [360, 160];
  if (this._tipTop.bitmap.width !== wTop || this._tipTop.bitmap.height !== hTop) {
    this._tipTop.bitmap = new Bitmap(wTop, hTop);
  }
  if (this._tipBottom.bitmap.width !== wDesc || this._tipBottom.bitmap.height !== hDesc) {
    this._tipBottom.bitmap = new Bitmap(wDesc, hDesc);
  }
  this._tipTop.scale.set(1, 1);
  this._tipBottom.scale.set(1, 1);
  const name = String(it.name || "");
  const tp   = this._tooltipTypeDisplay(it);
  const desc = String(it.description || "").replace(/\\n/g, "\n");
  const bmM   = this._tipTop.bitmap;
  const face  = ($gameSystem && $gameSystem.mainFontFace) ? $gameSystem.mainFontFace()
               : (Window_Base.prototype.standardFontFace ? Window_Base.prototype.standardFontFace() : "GameFont");
  bmM.fontFace = face;
  this._tipBottom.bitmap.fontFace = face;
  const lines = this._wrapText(desc, wDesc - pad*2, szD);
  const gapNameCat = 6;
  const hName = szN + 6;
  const hCat  = szD + 6;
  this._tipDrawPanel(this._tipTop.bitmap);
  this._tipDrawPanel(this._tipBottom.bitmap);
  const bt = this._tipTop.bitmap;
  bt.outlineWidth = 3;
  bt.fontSize = szN; bt.textColor = "#ffffff";
  const nameY = pad - 2 + ((this._tipOff && this._tipOff.nameY) || 0);
  bt.drawText(name, pad, nameY, wTop - pad*2, hName, "left");
  bt.fontSize = szD; bt.textColor = tp.color;
  const catY  = pad + hName + gapNameCat - 2 + ((this._tipOff && this._tipOff.catY)  || 0);
  bt.drawText(tp.name, pad, catY, wTop - pad*2, hCat, "left");
  const bb = this._tipBottom.bitmap;
  bb.outlineWidth = 2;
  bb.fontSize = szD;
  const lineH = Math.floor(szD * 1.6);
  const ICON_W = Math.floor(szD * 1.33), ICON_H = Math.floor(szD * 1.33), ICON_GAP = 4;
  const iconSet = ImageManager.loadSystem("IconSet");
  function drawWithCodes(bm, text, x, y, lineH){
    function sgiTextColor(idx){
      if (window.ColorManager && ColorManager.textColor) {
        try { return ColorManager.textColor(idx); } catch(_){}
      }
      try{
        if (!Sprite_SGI._mvColorWin){
          Sprite_SGI._mvColorWin = new Window_Base(0,0,0,0);
          Sprite_SGI._mvColorWin.visible = false;
        }
        const w = Sprite_SGI._mvColorWin;
        if (w && w.textColor) return w.textColor(idx);
      }catch(_){}
      return bm.textColor || "#ffffff";
    }
    let cx = x;
    let color = "#ffffff";
    const parts = String(text||"").split(/(\\[Ii]\[\d+\]|\\[Cc]\[\d+\])/g).filter(Boolean);
    for (const t of parts){
      let m;
      if ((m = /^\\C\[(\d+)\]$/i.exec(t))){
        color = sgiTextColor(Number(m[1])|0);
        continue;
      }
      if ((m = /^\\I\[(\d+)\]$/i.exec(t))){
        const iId = Number(m[1])|0;
        const sx = (iId % 16) * 32;
        const sy = Math.floor(iId / 16) * 32;
        iconSet.addLoadListener(() => {
          try{
            bm.blt(iconSet, sx, sy, 32, 32, cx, y + Math.floor((lineH-ICON_H)/2), ICON_W, ICON_H);
          }catch(_){}
        });
        cx += ICON_W + ICON_GAP;
        continue;
      }
      bm.textColor = color;
      const tw = bm.measureTextWidth(t);
      bm.drawText(t, cx, y, Math.max(1, tw+4), lineH, "left");
      cx += tw;
    }
  }
  let y = pad + ((this._tipOff && this._tipOff.descY) || 0);
  for (let i=0;i<lines.length;i++){
    if (y + lineH > hDesc - pad) break; 
    drawWithCodes(bb, lines[i], pad, y, lineH);
    y += lineH;
  }
  if (this._tipLeft){
    try{
      const A = ($gameParty.menuActor && $gameParty.menuActor()) || ($gameParty.leader && $gameParty.leader()) || null;
      const rowsStat = SGI_buildStatRows(it, A) || [];
      const [wStat, hStat] = conf.tipStatWH || [182, 200];
      const left = this._tipLeft;
      const lb   = left.bitmap;
      if (lb.width !== wStat || lb.height !== hStat) {
        left.bitmap = new Bitmap(wStat, hStat);
      }
      try{ left.scale.set(1, 1); }catch(_){}
      const lbNew = left.bitmap; 
      const lp = 8, lIcon = 18, lgap = 6;
      const szStat = conf.tipStatSz || 18;
      const lineHStat = Math.floor(szStat * 1.33);
      this._tipDrawPanel(lbNew);
      lbNew.outlineWidth = 4;
      lbNew.fontSize = szStat;
      lbNew.fontFace = face;
      let y2 = lp;
      const set2 = ImageManager.loadSystem('IconSet');
      for (let r = 0; r < rowsStat.length; r++){
        if (y2 + lineHStat > hStat - lp) break;
        const row = rowsStat[r];
        const ii  = (SGI_STAT_ICONS[row.pid]|0) || 0;
        ((ix, yy, bm)=>{
          set2.addLoadListener(function(){ try{
            const sx=(ix%16)*32, sy=Math.floor(ix/16)*32;
            bm.blt(set2, sx,sy, 32,32, lp, yy + Math.floor((lineHStat-18)/2), 18,18);
          }catch(_){ }});
        })(ii, y2, lbNew);
        lbNew.textColor = row.delta>0 ? '#5dd36c' : (row.delta<0 ? '#ff5a5a' : '#ffffff'); 
        const sign   = row.delta>0 ? '+' : '';
        const txt    = row.label + ': ' + sign + (row.delta|0);
        lbNew.drawText(txt, lp + lIcon + lgap, y2, wStat - (lp*2 + lIcon + lgap), lineHStat, 'left');
        y2 += lineHStat;
      }
      left.visible = rowsStat.length > 0;
    }catch(_){
      this._tipLeft.visible = false;
    }
  }
  this._tipTop.visible = true;
  this._tipBottom.visible = true;
}

// === PLACE TOOLTIP ===
Sprite_SGI.prototype._placeTooltip = function(){
  if (!this._tipTop || !this._tipBottom) return;
  const conf = S();
  // fix MV Tooltip
  const sc = SceneManager._scene;
  let L = null;
  if (sc){
    try{
      if (!sc._vsTipLayer){
        sc._vsTipLayer = new Sprite();
        sc._vsTipLayer.sortableChildren = true;
        sc._vsTipLayer.zIndex = 2000000;
        sc.addChild(sc._vsTipLayer);
      }
      L = sc._vsTipLayer;
      if (L.parent === sc){ sc.removeChild(L); sc.addChild(L); }
    }catch(_){}
  }
  // End MV Tooltip
  var GW = Graphics.width  || Graphics.boxWidth  || 816;
  var GH = Graphics.height || Graphics.boxHeight || 624;
  var pad = 6;
  var top = this._tipTop, bot = this._tipBottom;
  var mg = (this._mouseGlobal && this._mouseGlobal()) || {x: TouchInput.x||0, y: TouchInput.y||0};
  var mx = (isFinite(mg.x) ? mg.x : (isFinite(TouchInput.x) ? TouchInput.x : 0));
  var my = (isFinite(mg.y) ? mg.y : (isFinite(TouchInput.y) ? TouchInput.y : 0));
  if (this.__mx == null || this.__my == null){ this.__mx = mx; this.__my = my; }
  if ((!mx && !my) || !isFinite(mx) || !isFinite(my)) { mx = this.__mx; my = this.__my; } 
  else { this.__mx = mx; this.__my = my; }
  var nx = mx + 18 + (conf.posItem.x || 0);
  var ny = my + 18 + (conf.posItem.y || 0);
  var totH = top.bitmap.height + bot.bitmap.height - 2;
  if (nx + top.bitmap.width  > GW) nx = GW - top.bitmap.width  - pad;
  if (ny + totH              > GH) ny = GH - totH             - pad;
  nx = Math.round(nx);
  ny = Math.round(ny);
  top.x = nx; top.y = ny;
  bot.x = nx + (conf.posDesc.x || 0);
  bot.y = ny + top.bitmap.height - 2 + (conf.posDesc.y || 0);
  var GAP = 282; 
  var rightEdge = Math.min(top.x + top.bitmap.width, GW - pad);
  var leftX = rightEdge - GAP;
  var yCursor = top.y;
  function placeLeft(sp){
    if (!sp || !sp.visible) return;
    sp.x = leftX - sp.bitmap.width + (conf.posStat.x || 0);
    sp.y = yCursor + (conf.posStat.y || 0);
    yCursor += sp.bitmap.height + 6;
    if (sp.x < 2) sp.x = 2;
    try{ var p = sp.parent; p.removeChild(sp); p.addChild(sp); }catch(_){}
  }
  placeLeft(this._tipLeft);
  if (top.parent) { var p = top.parent; p.removeChild(top); p.addChild(top); }
  if (bot.parent) { var p2 = bot.parent; p2.removeChild(bot); p2.addChild(bot); }

  if (this._tipSell && this._tipSell.visible){
    const sbm = this._tipSell.bitmap;
    this._tipSell.x = this._tipTop.x + 144 + (conf.posSell.x || 0);
    this._tipSell.y = this._tipTop.y - sbm.height + 14 + (conf.posSell.y || 0);
    
    if (this._tipSell.y < 0) this._tipSell.y = this._tipBottom.y + this._tipBottom.bitmap.height + 2;
    try{ var p3 = this._tipSell.parent; p3.removeChild(this._tipSell); p3.addChild(this._tipSell); }catch(_){}
  }

  if (this._tipItemW && this._tipItemW.visible){
    const wbm = this._tipItemW.bitmap;
    this._tipItemW.x = this._tipTop.x + this._tipTop.bitmap.width - wbm.width - 154 + (conf.posWeight.x || 0);
    this._tipItemW.y = this._tipTop.y - wbm.height - 8 + (conf.posWeight.y || 0);
    
    if (this._tipItemW.y < 2) this._tipItemW.y = 2;
    try{ var p4 = this._tipItemW.parent; p4.removeChild(this._tipItemW); p4.addChild(this._tipItemW); }catch(_){}
  }
};

Sprite_SGI.prototype._updateTooltip = function(){
  if (this._closing){ this._hideTooltip(); return; }
  if ($gameTemp._vsSGI_ctxOn || $gameTemp._vsSGI_tgtOn || (this._ctxWin && this._ctxWin.visible)) {
    this._hideTooltip();
    return;
  }
  if (!this.visible || this.drag || this._dragW){ this._hideTooltip(); return; }
  if (!this.inUI()){ this._hideTooltip(); return; }
  let it = null;
  let fromEquip = false;
  const gi = this.gridIndexFromMouse();
  if (gi>=0 && this._slots[gi]){ it = this._slots[gi].it; fromEquip = false; }
  if (!it){
    const ei = this._eqIndexFromMouse();
    if (ei>=0){
      const a=$gameParty.leader();
      it = a && a.equips()[ei];
      fromEquip = !!it; 
    }
  }
  this._tipFromEquip = !!fromEquip;
  if (it){
    if (gi>=0 && this._slots[gi]) this._tipStackN = this._slots[gi].n|0; else this._tipStackN = 1;
    this._refreshTooltip(it);
    this._refreshSellMiniTip && this._refreshSellMiniTip(it);
    this._refreshItemWMiniTip && this._refreshItemWMiniTip(it);
    this._placeTooltip();
  } else {
    this._hideTooltip();
    if (this._tipSell) this._tipSell.visible = false;
    if (this._tipItemW) this._tipItemW.visible = false; 
  }
}

// === SGI: Mini Sell Tooltip (Single/Stack) =======
Sprite_SGI.prototype._ensureSellMiniTip = function(){
  if (this._tipSell) return;
  const sc = SceneManager._scene;
  let L = null;
  if (sc){
    try{ sc.sortableChildren = true; }catch(_){}
    if (!sc._vsTipLayer){
      sc._vsTipLayer = new Sprite();
      sc._vsTipLayer.sortableChildren = true;
      sc._vsTipLayer.zIndex = 2000000;
      sc.addChild(sc._vsTipLayer);
    }
    L = sc._vsTipLayer;
  }
  const mini = new Sprite(new Bitmap(160, 44));
  mini.visible = false;
  (L||this).addChild(mini);
  this._tipSell = mini;
};

Sprite_SGI.prototype._refreshSellMiniTip = function(it){
  this._ensureSellMiniTip();
  try{
    if (window.VS221_ShopDD && typeof VS221_ShopDD.canSell === "function"){
      if (!VS221_ShopDD.canSell(it)){ this._tipSell.visible=false; return; }
    }
  }catch(_){}
  let unit = 0;
  try{
    if (window.VS221_ShopDD && typeof VS221_ShopDD.sellPrice === "function"){
      unit = Math.max(0, VS221_ShopDD.sellPrice(it)|0);
    }else{
      const rate = (typeof window.VS221_SDD_SellRate === "number") ? window.VS221_SDD_SellRate : 0.5;
      unit = Math.max(0, Math.floor((+it.price || 0) * rate));
    }
  }catch(_){
    unit = Math.max(0, Math.floor((+it?.price || 0) * 0.5));
  }
  const n = Math.max(1, (this._tipStackN|0) || 1);
  const stack = unit * n;
  
  const conf = S();
  const pad = 12, coin = 20, gap = 8;
  const sz = conf.tipSellSz || 18;
  const [W, H] = conf.tipSellWH || [160, 80];

  if (this._tipSell.bitmap.width !== W || this._tipSell.bitmap.height !== H) {
    this._tipSell.bitmap = new Bitmap(W, H);
  }
  try{ this._tipSell.scale.set(1, 1); }catch(_){}
  
  const bm = this._tipSell.bitmap;
  if (this._tipDrawPanel) this._tipDrawPanel(bm); else bm.clear();
  bm.outlineWidth = 3; bm.textColor = "#ffffff"; bm.fontSize = sz;
  const lineH = sz + 8;
  
  const drawLine = (label, value, y)=>{
    const txt = label + String(value|0);
    const tw  = bm.measureTextWidth(txt);
    const coinX = W - pad - coin;
    const coinY = y + Math.floor((lineH-coin)/2);
    const tx = coinX - gap - tw;
    bm.drawText(txt, tx, y, tw, lineH, "left");
    try{
      const iconId = (S && S().goldIcon!=null) ? (S().goldIcon|0) : 314;
      const set = ImageManager.loadSystem("IconSet");
      const sx = (iconId % 16) * 32;
      const sy = Math.floor(iconId / 16) * 32;
      set.addLoadListener(()=>{ try{ bm.blt(set, sx, sy, 32,32, coinX, coinY, coin, coin); }catch(_){ } });
    }catch(_){}
  };
  drawLine(S().txtSingle + " ", unit, pad);
  drawLine(S().txtStack + " ",  stack, pad + lineH + 4);
  this._tipSell.visible = true;
};

// === Mini Weight Tooltip ===
Sprite_SGI.prototype._ensureItemWMiniTip = function(){
  if (this._tipItemW) return;
  const sc = SceneManager._scene;
  let L = sc && sc._vsTipLayer ? sc._vsTipLayer : this;
  const mini = new Sprite(new Bitmap(144, 44));
  mini.visible = false;
  L.addChild(mini);
  this._tipItemW = mini;
};

Sprite_SGI.prototype._refreshItemWMiniTip = function(it){
  this._ensureItemWMiniTip();
  const conf = S();
  const pad = 8, icon = 20, gap = 8;
  let wv = 0;
  if (this._tipFromEquip && typeof SGI_equipWeightOf === 'function'){
    wv = SGI_equipWeightOf(it);
  } else {
    wv = (typeof SGI_weightOf === 'function') ? SGI_weightOf(it) : 0;
  }
  const label = S().txtWeight + " " + (wv.toFixed ? wv.toFixed(1) : String(wv));
  const sz = conf.tipWeightSz || 18;
  const [W, H] = conf.tipWeightWH || [144, 44];
  
  if (this._tipItemW.bitmap.width !== W || this._tipItemW.bitmap.height !== H) {
    this._tipItemW.bitmap = new Bitmap(W, H);
  }
  try{ this._tipItemW.scale.set(1, 1); }catch(_){}

  const bm = this._tipItemW.bitmap;
  bm.fontSize = sz;
  if (this._tipDrawPanel) this._tipDrawPanel(bm); else bm.clear();
  bm.outlineWidth = 4; 
  bm.textColor = "#ffffff";
  const tx = pad + icon + gap, ty = pad - 1;
  bm.drawText(label, tx, ty, Math.max(1, W - tx - pad), 20, "left");
  try{
    const iconId = (S && S().weightIcon!=null) ? (S().weightIcon|0) : 314;
    const set = ImageManager.loadSystem("IconSet");
    const sx = (iconId % 16) * 32, sy = Math.floor(iconId / 16) * 32;
    const iconX = pad, iconY = ty + Math.floor((20 - icon)/2);
    set.addLoadListener(()=>{ try{ bm.blt(set, sx, sy, 32,32, iconX, iconY, icon, icon); }catch(_){ } });
  }catch(_){}
  this._tipItemW.visible = true;
}

// ===== Context Menu (RMB) =====
Sprite_SGI.prototype._makeContextMenu = function(){
  const rect = new Rectangle(0, 0, 240, 120);
  const w = newWinCommand(rect);
  w.makeCommandList = function(){
    this.clearCommandList();
    const cmds = this._cmds || [];
    for (let i=0;i<cmds.length;i++){ const c = cmds[i]; this.addCommand(c.name, c.symbol, c.enabled!==false); }
  };
  const self = this;
  const setHandler = function(sym, fn){
    if (w.setHandler) w.setHandler(sym,fn);
    else w[sym] = fn; 
  };
  setHandler('use',    function(){ self._ctxDoUse();    });
  setHandler('equip',  function(){ self._ctxDoEquip();  });
  setHandler('unequip',function(){ self._ctxDoUnequip();});
  setHandler('cancel', function(){ self._ctxClose();    });
  setHandler('ok',     function(){ if (w.callHandler) w.callHandler(w.currentSymbol()); });
  setHandler('combine', function(){ self._ctxDoCombineStart(); });
  setHandler('sell',    function(){ self._ctxDoSell();   });
  w.deactivate(); if (w.close) w.close(); w.visible=false;
  this.addChild(w);
  this._ctxWin = w;
  this._ctxTarget = null; 
};

Sprite_SGI.prototype._ctxDoSell = function(){
  const t = this._ctxTarget;
  if (!t || !t.it){ SoundManager.playBuzzer?.(); return this._ctxClose(); }
  const it = t.it;
  const sc = SceneManager._scene;
  const isShopOpen = sc && sc._vsList && sc._vsList.visible;
  if (!isShopOpen) { SoundManager.playBuzzer?.(); return this._ctxClose(); }

  if (window.VS221_ShopDD && typeof VS221_ShopDD.canSell === "function"){
    if (!VS221_ShopDD.canSell(it)){ SoundManager.playBuzzer?.(); return this._ctxClose(); }
  }

  let take = 1;
  if (t.kind === 'equip') {
    const actor = $gameParty.leader();
    if (!actor) { SoundManager.playBuzzer?.(); return this._ctxClose(); }
    const eqi = t.index | 0;
    const eqItem = actor.equips()[eqi];
    if (eqItem) {
      const cannotSell = (eqItem.meta && (eqItem.meta.CannotSell !== undefined)) ||
                         (typeof eqItem.note === "string" && /<\s*CannotSell\s*>/i.test(eqItem.note));
      if (cannotSell) { SoundManager.playBuzzer?.(); return this._ctxClose(); }
    }
    $gameTemp._vsSGI_muteGain = true;
    actor.changeEquip(eqi, null);
    $gameTemp._vsSGI_muteGain = false;
  } else if (t.kind === 'grid') {
    const slot = this._slots[t.index];
    if (!slot) { SoundManager.playBuzzer?.(); return this._ctxClose(); }
    take = Input.isPressed("shift") ? Math.ceil(slot.n/2) : (Input.isPressed("control") ? 1 : slot.n);
  }

  const one = (window.VS221_ShopDD && typeof VS221_ShopDD.sellPrice === "function")
    ? Math.max(0, VS221_ShopDD.sellPrice(it))
    : Math.max(0, Math.floor((+it.price || 0) * ((typeof window.VS221_SDD_SellRate === 'number') ? window.VS221_SDD_SellRate : 0.5)));

  if (one <= 0){ SoundManager.playBuzzer?.(); return this._ctxClose(); }
  if (t.kind === 'grid') {
     $gameTemp._vsSGI_removeIndex = t.index|0;
  }
  $gameParty.gainItem(it, -take, false);
  $gameParty.gainGold(one * take);
  try{
    const sid = sc && sc._shopId || null;
    if (sid && typeof Stock !== 'undefined' && Stock.add){
      let type='i';
      if (DataManager.isWeapon(it)) type='w';
      else if (DataManager.isArmor(it)) type='a';
      Stock.add(String(sid), [{t:type, id: it.id, add: take}]);
    }
    if (sc && sc._vsList && sc._vsList.refresh) sc._vsList.refresh();
  }catch(_){}
  try{ VS221_ShopDD && VS221_ShopDD.playSellSE && VS221_ShopDD.playSellSE(); }catch(_){}
  this._ctxClose();
  this.redrawAll();
};

Sprite_SGI.prototype._ctxOpen = function(cmds, gx, gy, target){
  if (!this._ctxWin) return;
  const w = this._ctxWin;
  w._cmds = cmds;
  const h = w.fittingHeight ? w.fittingHeight(cmds.length) : (36*cmds.length+24);
  let x = gx + 8 - this.x, y = gy + 8 - this.y;
  if (x + 240 > Graphics.width)  x = Graphics.width - 244 - this.x;
  if (y + h   > Graphics.height) y = Graphics.height - h - 8 - this.y;
  if (w.move) w.move(x, y, 240, h); else { w.x=x; w.y=y; w.width=240; w.height=h; }
  if (w.createContents) w.createContents();
  if (w.refresh) w.refresh();
  if (w.select) w.select(0);
  if (w.open) w.open();
  if (w.activate) w.activate();
  w.visible = true;
  this._ctxTarget = target;
  $gameTemp._vsSGI_ctxOn = true;
  this._hideTooltip();
  if ($gameTemp.clearDestination) $gameTemp.clearDestination();
  else { $gameTemp._destinationX = null; $gameTemp._destinationY = null; }
  TouchInput.clear();
  this.drag = null; this._dragW = false;
};

// ==== Target Select (faces) ====
Sprite_SGI.prototype._makeTargetWin = function(){
  const rect = new Rectangle(0,0,176, 60);
  const w = newWinCommand(rect);
  w._actors = []; w._item = null;
  w.itemHeight  = function(){ return 128; };
  w.itemPadding = function(){ return 0;   };
  w.rowSpacing  = function(){ return 0;   };  
  w.itemWidth   = function(){ return 128; }; 
  w.makeCommandList = function(){
    this.clearCommandList();
    for (let i=0;i<this._actors.length;i++){
      const a = this._actors[i];
      this.addCommand(a.name(), String(i), this._enabledFlags[i]);
    }
  };
  w.drawItem = function(index){
  const rect = this.itemRectWithPadding(index);
  const a = this._actors[index];
  const enabled = this._enabledFlags[index];
  this.changePaintOpacity(enabled);
  if (this.drawActorFace) this.drawActorFace(a, rect.x, rect.y, 128, 128);
  else {
    const fn = a.faceName(), fi = a.faceIndex();
    if (this.drawFace) this.drawFace(fn, fi, rect.x, rect.y, 128, 128);
  }
  this.changePaintOpacity(true);
};

  const self = this;
  const ok = function(){
    const idx = w.index();
    const a = w._actors[idx];
    const user = $gameParty.leader();
    const act = new Game_Action(user); act.setItemObject(w._item);
    let okAny = false;
    if (act.testApply(a)){ act.apply(a); okAny = true; }
    if (okAny){
  user.consumeItem(w._item);
  if (SoundManager.playUseItem) SoundManager.playUseItem();
  else if (SoundManager.playOk) SoundManager.playOk();
  $gameTemp._vsSGI_swallow = true;
  if (TouchInput.clear) TouchInput.clear();
  } else SoundManager.playBuzzer();
  self._tgtClose();
  };
  const cancel = function(){ self._tgtClose(); };
  if (w.setHandler){ w.setHandler('ok', ok); w.setHandler('cancel', cancel); }
  this.addChild(w);
  this._tgtWin = w;
};

Sprite_SGI.prototype._tgtOpen = function(item){
  if (!this._tgtWin) this._makeTargetWin();
  const w = this._tgtWin;
  const actors = $gameParty.members();
  const probe = new Game_Action($gameParty.leader()); probe.setItemObject(item);
  w._actors = actors.slice();
  w._item = item;
  w._enabledFlags = actors.map(a => probe.testApply(a));
  actors.forEach(a=>{
  const bmp = ImageManager.loadFace(a.faceName());
  if (bmp && bmp.addLoadListener) bmp.addLoadListener(()=>{ if (w && w.visible && w.refresh) w.refresh(); });
});
if (w.makeCommandList) w.makeCommandList();
if (w.refresh) w.refresh();
const iPad    = w.itemPadding ? w.itemPadding() : 8;   
const padW    = w.padding ? w.padding : 12;            
const spacing = (w.spacing ? w.spacing() : 8);        
const face    = 128;
const cols    = actors.length;
w.maxCols = function(){ return cols; };
w.numVisibleRows = function(){ return 1; };
w.spacing = function(){ return spacing; };
w.itemRect = function(index){
  const pad = this.padding ? this.padding : 12;
  const col = index % this.maxCols();
  const x = pad + col * (128 + this.spacing());
  const y = pad;                      
  return new Rectangle(x, y, 128, 128);
};
w.itemRectWithPadding = function(index){
  return this.itemRect(index);        
};

const itemW = face + iPad*2;                           
const innerW = cols * itemW + spacing * (cols - 1);
const ww = innerW + padW * 2;
const itemH = (w.itemHeight ? w.itemHeight() : (face + iPad*2));
const hh = itemH + padW * 2;
let x = 0;               
let y = -hh - 6;        
if (w.move) w.move(x, y, ww, hh); else { w.x=x; w.y=y; w.width=ww; w.height=hh; }
if (w.createContents) w.createContents();
if (w.refresh) w.refresh();
if (w.refreshCursor) w.refreshCursor();   
if (w.createContents) w.createContents();
if (w.refresh) w.refresh();
w.visible = true; if (w.select) w.select(0);
if (w.open) w.open(); if (w.activate) w.activate();
  $gameTemp._vsSGI_tgtOn = true;
  $gameTemp._vsSGI_swallow = true;
  if (TouchInput.clear) TouchInput.clear();
};

Sprite_SGI.prototype._tgtClose = function(){
  if (!this._tgtWin) return;
  const w = this._tgtWin;
  if (w.deactivate) w.deactivate();
  if (w.close) w.close();
  w.visible = false;
  $gameTemp._vsSGI_tgtOn = false;   
  if (TouchInput.clear) TouchInput.clear();
};

Sprite_SGI.prototype._ctxClose = function(){
  if (!this._ctxWin) return;
  if (this._ctxWin.deactivate) this._ctxWin.deactivate();
  if (this._ctxWin.close) this._ctxWin.close();
  this._ctxWin.visible = false;
  this._ctxTarget = null;
  $gameTemp._vsSGI_ctxOn = false;
  if (this._tgtWin && this._tgtWin.visible){
    this._tgtClose();                  
  }
  $gameTemp._vsSGI_tgtOn = false;
  if (TouchInput.clear) TouchInput.clear();
};

// ===== Actions =====
Sprite_SGI.prototype._ctxDoCombineStart = function(){
  const t=this._ctxTarget; if(!t||t.kind!=='grid'||!t.it){ SoundManager.playBuzzer?.(); return this._ctxClose(); }
  const mx = TouchInput.x, my = TouchInput.y; 
  this._ctxClose();
  const it=t.it;
  const bit=ImageManager.loadSystem("IconSet"), iw=32, ih=32, ii=it.iconIndex;
  const ghost=new Sprite(bit); ghost.setFrame((ii%16)*iw, Math.floor(ii/16)*ih, iw, ih);
  const sc=(this.size-8)/iw; ghost.scale.set(sc,sc); ghost.anchor.set(0.5,0.5);
  const host=this.parent||this; if(host&&host.sortableChildren!=null) host.sortableChildren=true;
  ghost.zIndex=99999; host.addChild(ghost);
  var mg = this._mouseGlobal();
  var p  = (this.parent||this).toLocal(new PIXI.Point(mg.x, mg.y));
  ghost.x = p.x;
  ghost.y = p.y;
  this.drag={kind:"combine", it:it, ghost:ghost};
  _vsSE_combStart();
  $gameTemp._vsSGI_swallow = true; if (TouchInput.clear) TouchInput.clear();
};

Sprite_SGI.prototype._ctxDoUse = function(){
  const t = this._ctxTarget; if (!t || !t.it){ SoundManager.playBuzzer(); return this._ctxClose(); }
  const it = t.it;
  const user = $gameParty.leader();
  if (DataManager.isItem(it)) {
      if ($gameParty.numItems(it) <= 0 || !user || !user.canUse(it)) {
          if (SoundManager.playBuzzer) SoundManager.playBuzzer();
          return this._ctxClose();
      }
  }
  const probe = new Game_Action(user);
  probe.setItemObject(it);
  const needSelect = probe.isForFriend() && !probe.isForAll() && !probe.isForUser();
  if (needSelect && $gameParty.members().length > 1){
    if (t && t.kind==='grid') { try{ $gameTemp._vsSGI_removeIndex = (t.index|0); }catch(_){ $gameTemp._vsSGI_removeIndex = -1; } }
    this._ctxClose();
    this._tgtOpen(it);
    return;
  }
  if (t && t.kind==='grid') { try{ $gameTemp._vsSGI_removeIndex = (t.index|0); }catch(_){ $gameTemp._vsSGI_removeIndex = -1; } }
  const act = new Game_Action(user); act.setItemObject(it);
  let targets = [];
  if (act.isForUser()) targets = [user];
  else if (act.isForFriend() && act.isForAll()) targets = $gameParty.members();
  else targets = [user];
  let ok = false;
  for (const trg of targets){ if (act.testApply(trg)){ ok = true; act.apply(trg); } }
  if (ok){
  user.consumeItem(it);
  if (window.SGI_setCooldown) SGI_setCooldown(it);
  if (SoundManager.playUseItem) SoundManager.playUseItem();
  else if (SoundManager.playOk) SoundManager.playOk();
  $gameTemp._vsSGI_swallow = true;
  if (TouchInput.clear) TouchInput.clear();
} else if (SoundManager.playBuzzer) SoundManager.playBuzzer();
this._ctxClose();
};

Sprite_SGI.prototype._hasSpaceFor = function(it, n){
  if (!it || n<=0) return true;
  const lim = limitOf(it);
  for (let i=0;i<this._slots.length && n>0;i++){
    const s = this._slots[i];
    if (s && s.it===it && s.n < lim){
      const space = lim - s.n;
      n -= space;
    }
  }
  for (let i=0;i<this._slots.length && n>0;i++){
    if (!this._slots[i]) n -= lim;
  }
  return n<=0;
};

Sprite_SGI.prototype._ctxDoEquip = function(){
  const t = this._ctxTarget;
  if (!t || t.kind!=='grid' || !t.it){ SoundManager.playBuzzer(); return this._ctxClose(); }
  const it = t.it;
  if (!(DataManager.isWeapon(it) || DataManager.isArmor(it))){ SoundManager.playBuzzer(); return this._ctxClose(); }
  const a = $gameParty.leader();
  if (!a || !a.canEquip(it)){ SoundManager.playBuzzer(); return this._ctxClose(); }
  const slots = a.equipSlots();
  const eqs   = a.equips();
  const cand  = [];
  for (let i=0;i<slots.length;i++){ if (slots[i] === it.etypeId) cand.push(i); }
  if (cand.length===0){ SoundManager.playBuzzer(); return this._ctxClose(); }
  let slotIndex = -1;
  for (let i=0;i<cand.length;i++){ if (!eqs[cand[i]]){ slotIndex=cand[i]; break; } }
  if (slotIndex<0) slotIndex = cand[0];
  const prev = a.equips()[slotIndex] || null;
  if (prev && !this._hasSpaceFor(prev,1)){ SoundManager.playBuzzer(); return this._ctxClose(); }
  $gameTemp._vsSGI_muteGain = true;
  a.changeEquip(slotIndex, it);
  $gameTemp._vsSGI_muteGain = false;
  if (a.equips()[slotIndex] !== it){ SoundManager.playBuzzer(); return this._ctxClose(); }
  const s = this._slots[t.index];
  if (s && s.it === it){ s.n -= 1; if (s.n<=0) this._slots[t.index] = null; }
  else{
    for (let i=0;i<this._slots.length;i++){
      const ss=this._slots[i]; if (ss && ss.it===it){ ss.n-=1; if (ss.n<=0) this._slots[i]=null; break; }
    }
  }
  if (prev){
    const lim=limitOf(prev); let placed=false;
    for (let i=0;i<this._slots.length;i++){
      const ss=this._slots[i]; if(ss && ss.it===prev && ss.n<lim){ ss.n+=1; placed=true; break; }
    }
    if (!placed){
      for (let i=0;i<this._slots.length;i++){
        if (!this._slots[i]){ this._slots[i]={it:prev,n:1}; placed=true; break; }
      }
    }
  }
  _vsSE_equip(); this._ctxClose(); this.redrawAll();
};

Sprite_SGI.prototype._ctxDoUnequip = function(){
  const t = this._ctxTarget; if (!t || t.kind!=='equip'){ SoundManager.playBuzzer(); return this._ctxClose(); }
  const a = $gameParty.leader(); if (!a){ SoundManager.playBuzzer(); return this._ctxClose(); }
  const idx = t.index|0;
  const prev = a.equips()[idx];
  if (!prev){ SoundManager.playBuzzer(); return this._ctxClose(); }
  if (!this._hasSpaceFor(prev,1)){ SoundManager.playBuzzer(); return this._ctxClose(); }
  const capNow = SGI_capacityForActor(a);
  if (capNow > 0){
    const usedNow = SGI_usedWeightForActor(a);
    const itemW   = (typeof SGI_weightOf === 'function') ? SGI_weightOf(prev) : 0;
    const eqW     = (typeof SGI_equipWeightOf === 'function') ? SGI_equipWeightOf(prev) : itemW;
    const lossCap = (prev._vsSGI_AddCap || 0);
    const futureCap = capNow - lossCap;
    const futureUsed = usedNow - eqW + itemW;
    if (futureUsed > futureCap){
      SoundManager.playBuzzer();
      return this._ctxClose();
    }
  }

  $gameTemp._vsSGI_muteGain = true;
  a.changeEquip(idx, null);
  $gameTemp._vsSGI_muteGain = false;
  _sgiAddToLayout(prev, 1);
  if (SoundManager.playEquip) SoundManager.playEquip();
  this._ctxClose(); this.redrawAll();
};

// --- Mouse global (MV/MZ) ---
Sprite_SGI.prototype._mouseGlobal = function(){
  try{
    if (Graphics && Graphics.app && Graphics.app.renderer &&
        Graphics.app.renderer.plugins && Graphics.app.renderer.plugins.interaction &&
        Graphics.app.renderer.plugins.interaction.mouse){
      const g = Graphics.app.renderer.plugins.interaction.mouse.global;
      return {x:g.x, y:g.y};
    }
  }catch(_){}
  try{
    if (Graphics && Graphics._renderer &&
        Graphics._renderer.plugins && Graphics._renderer.plugins.interaction &&
        Graphics._renderer.plugins.interaction.mouse){
      const g = Graphics._renderer.plugins.interaction.mouse.global;
      return {x:g.x, y:g.y};
    }
  }catch(_){}
  return {x:TouchInput.x, y:TouchInput.y};
};

// ===== Drag & Drop =====
Sprite_SGI.prototype._startDragGrid=function(gidx){
  try {
    if (isGridSlotLocked(gidx)) {
      try { SoundManager.playBuzzer && SoundManager.playBuzzer(); } catch(sndE){}
      return;
    }
  } catch(lockE) {
  }
  const slot=this._slots[gidx]; if(!slot) return;
  const it=slot.it, take = Input.isPressed("shift") ? Math.ceil(slot.n/2) : Input.isPressed("control") ? 1 : slot.n;
  const bit=ImageManager.loadSystem("IconSet"), iw=32, ih=32, ii=it.iconIndex;
  const ghost=new Sprite(bit); ghost.setFrame((ii%16)*iw, Math.floor(ii/16)*ih, iw, ih);
  const sc=(this.size-8)/iw; ghost.scale.set(sc,sc); ghost.anchor.set(0.5,0.5);
  const host = this.parent || this;
  if (host && host.sortableChildren != null) host.sortableChildren = true;
  ghost.zIndex = 99999; host.addChild(ghost);
  const first = (this._scrollRow|0) * this.cols;
  const li = (gidx|0) - first;
  const cell=this._cells[li] || null;
  if(cell){ cell._icon.alpha=0.35; cell._num.alpha=0.35; }
  this.drag={kind:"grid", gidx:gidx, take:take, it:it, ghost:ghost, li:(li|0)};
  this._updateGhost(); _vsSE_drag();
};

Sprite_SGI.prototype._startDragEquip=function(eqIndex){
  const actor=$gameParty.leader(); if(!actor) return;
  const it=actor.equips()[eqIndex]; if(!it) return;
  const bit=ImageManager.loadSystem("IconSet"), iw=32, ih=32, ii=it.iconIndex;
  const ghost=new Sprite(bit); ghost.setFrame((ii%16)*iw, Math.floor(ii/16)*ih, iw, ih);
  const sc=(this.size-8)/iw; ghost.scale.set(sc,sc); ghost.anchor.set(0.5,0.5);
  const host = this.parent || this; if (host && host.sortableChildren != null) host.sortableChildren = true;
  ghost.zIndex = 99999; host.addChild(ghost);
  this.drag={kind:"equip", eqIndex:eqIndex, it:it, take:1, ghost:ghost};
  this._updateGhost(); _vsSE_drag();
};

Sprite_SGI.prototype._cancelDrag=function(){
  if(!this.drag) return;
  if (this.drag.ghost && this.drag.ghost.parent){
    this.drag.ghost.parent.removeChild(this.drag.ghost);
  }
  this.drag=null;
  if (this._resetCellAlphaAll) this._resetCellAlphaAll();
};

Sprite_SGI.prototype._resetCellAlphaAll=function(){
  if (!this._cells) return;
  const first = (this._scrollRow ? this._scrollRow : 0) * this.cols;
  const total = this.cols * this.rows;
  for (let i=0;i<this._cells.length;i++){
    const c=this._cells[i];
    if (!c) continue;
    const gi = first + i;
    let isLocked = false;
    try {
      isLocked = (gi >= 0 && gi < total) ? isGridSlotLocked(gi) : false;
    } catch(e) {
      isLocked = false;
    }
    if (isLocked) {
      c._icon.alpha = 0.3;
      c._num.alpha = 0.3;
    } else {
      c._icon.alpha = 1.0;
      c._num.alpha = 1.0;
    }
  }
};

Sprite_SGI.prototype._cancelHoldRefund = function(){
  if (!this.drag || this.drag.kind !== "hold") return;
  if (SoundManager.playCancel) SoundManager.playCancel();
  else if (SoundManager.playBuzzer) SoundManager.playBuzzer();
  if (this.drag._refund && Array.isArray(this.drag._refund)){
    $gameTemp._vsSGI_muteGain = true;
    for (var i=0;i<this.drag._refund.length;i++){
      var r = this.drag._refund[i];
      if (r && r.it && r.n>0){
        $gameParty.gainItem(r.it, r.n, false);
        _sgiAddToLayout(r.it, r.n); 
      }
    }
    $gameTemp._vsSGI_muteGain = false;
  }
  this._cancelDrag();
  this.redrawAll();
};

Sprite_SGI.prototype._updateGhost=function(){
  if(!this.drag || !this.drag.ghost) return;
  const host = (this.drag.ghost.parent) ? this.drag.ghost.parent : (this.parent || this);
  const mg   = this._mouseGlobal();
  const p    = host.toLocal(new PIXI.Point(mg.x, mg.y));
  this.drag.ghost.x = p.x;
  this.drag.ghost.y = p.y;
};

Sprite_SGI.prototype._dropToGrid=function(target){
  try {
    if (isGridSlotLocked(target)) {
      try { SoundManager.playBuzzer && SoundManager.playBuzzer(); } catch(sndE){}
      return false;
    }
  } catch(lockE) {
  }
  if (!this.drag || target<0 || target>=this._slots.length) return false;
  const lim=limitOf(this.drag.it);
  if(this.drag && this.drag.kind==="combine"){
    const dst=this._slots[target]; if(!dst||!dst.it){ SoundManager.playBuzzer?.(); return false; }
    const rec=_sgiFindRecipe(this.drag.it, dst.it); if(!rec||!rec.result){ SoundManager.playBuzzer?.(); return false; }
    if(_sgiCountInLayout(this.drag.it) < rec.need1 || _sgiCountInLayout(dst.it) < rec.need2){
      SoundManager.playBuzzer?.(); return false;
    }

const srcA  = this.drag.it;
const needA = rec.need1|0;
const srcB  = dst.it;
const needB = rec.need2|0;
$gameTemp._vsSGI_muteGain = true;
$gameParty.gainItem(srcA, -needA, false);
$gameParty.gainItem(srcB, -needB, false);
$gameTemp._vsSGI_muteGain = false;
_sgiRemoveFromLayout(srcA, needA);
_sgiRemoveFromLayout(srcB, needB);
const outIt = rec.result;
this._cancelDrag();
this.redrawAll();
const bit=ImageManager.loadSystem("IconSet"), iw=32, ih=32, ii=outIt.iconIndex;
const ghost=new Sprite(bit); ghost.setFrame((ii%16)*iw, Math.floor(ii/16)*ih, iw, ih);
const sc=(this.size-8)/iw; ghost.scale.set(sc,sc); ghost.anchor.set(0.5,0.5);
const host=this.parent||this; if(host&&host.sortableChildren!=null) host.sortableChildren=true;
ghost.zIndex=99999; host.addChild(ghost);
var mg = this._mouseGlobal();
var p  = (this.parent||this).toLocal(new PIXI.Point(mg.x, mg.y));
ghost.x = p.x;
ghost.y = p.y;
this.drag = {
  kind:"hold",
  it: outIt,
  take: 1,
  ghost: ghost,
  _refund: [{it:srcA, n:needA}, {it:srcB, n:needB}],
  _cool: Graphics.frameCount + 12
};
_vsSE_combDone();
$gameTemp._vsSGI_swallow = true; if (TouchInput.clear) TouchInput.clear();
return true;
  }
  if (this.drag.kind==="grid"){
    const src=this._slots[this.drag.gidx]; if(!src) return false;
    const dst=this._slots[target];
    const take=Math.min(this.drag.take, src.n);
    if(!dst){
      this._slots[target]={it:src.it,n:take};
      src.n-=take; if(src.n<=0) this._slots[this.drag.gidx]=null;
      _vsSE_place(); this.redrawAll(); return true;
    }else if(dst.it===src.it){
      const space=Math.max(0,lim-dst.n);
      const put=Math.min(space,take);
      if(put<=0) return false;
      dst.n+=put; src.n-=put; if(src.n<=0) this._slots[this.drag.gidx]=null;
      _vsSE_place(); this.redrawAll(); return true;
    }else{
      if(take===src.n){
        const tmp=this._slots[this.drag.gidx];
        this._slots[this.drag.gidx]=this._slots[target];
        this._slots[target]=tmp;
        _vsSE_place(); this.redrawAll(); return true;
      }
      return false;
    }
  } else if (this.drag.kind==="equip"){
    const actor=$gameParty.leader(); if(!actor) return false;
    const eqi=this.drag.eqIndex, cur=actor.equips()[eqi]; if(!cur) return false;
    const capNow = SGI_capacityForActor(actor);
    if (capNow > 0){
      const usedNow = SGI_usedWeightForActor(actor);
      const itemW   = (typeof SGI_weightOf === 'function') ? SGI_weightOf(cur) : 0;
      const eqW     = (typeof SGI_equipWeightOf === 'function') ? SGI_equipWeightOf(cur) : itemW;
      const lossCap = (cur._vsSGI_AddCap || 0);
      const futureCap = capNow - lossCap;
      const futureUsed = usedNow - eqW + itemW;
      if (futureUsed > futureCap){
        try{ SoundManager.playBuzzer && SoundManager.playBuzzer(); }catch(_){}
        return false;
      }
    }

    $gameTemp._vsSGI_muteGain = true;
    actor.changeEquip(eqi, null);
    $gameTemp._vsSGI_muteGain = false;
    const it=cur, dst=this._slots[target];
    if(!dst){
      this._slots[target]={it:it,n:1};
      _vsSE_place(); this.redrawAll(); return true;
    }else if(dst.it===it){
      const space2=Math.max(0,lim-dst.n);
      if(space2<=0){
        $gameTemp._vsSGI_muteGain = true; actor.changeEquip(eqi, cur); $gameTemp._vsSGI_muteGain = false;
        return false;
      }
      dst.n+=1; _vsSE_place(); this.redrawAll(); return true;
    }else{
      $gameTemp._vsSGI_muteGain = true; actor.changeEquip(eqi, cur); $gameTemp._vsSGI_muteGain = false;
      return false;
    }
  }
  return false;
};

Sprite_SGI.prototype._eqIndexFromMouse = function(){
  if (!this.cfg.showEquip) return -1;
  var eq = this._equip, rects = this._eqRects;
  if (!eq || !rects || !rects.length) return -1;
  var mx = 0, my = 0;
  try{
    var it =
      (Graphics && Graphics.app && Graphics.app.renderer && Graphics.app.renderer.plugins && Graphics.app.renderer.plugins.interaction) ||
      (Graphics && Graphics._renderer && Graphics._renderer.plugins && Graphics._renderer.plugins.interaction);
    if (it && it.mouse && it.mouse.global){ mx = it.mouse.global.x|0; my = it.mouse.global.y|0; }
  }catch(_){}
  if (!isFinite(mx) || !isFinite(my) || (mx===0 && my===0)){
    try{ mx = TouchInput.x|0; my = TouchInput.y|0; }catch(_){}
  }
  var W = Graphics.width||816, H = Graphics.height||624;
  mx = Math.max(0, Math.min(W-1, mx));
  my = Math.max(0, Math.min(H-1, my));
  var lp;
  try{
    if (eq.worldTransform && eq.worldTransform.applyInverse){
      lp = eq.worldTransform.applyInverse(new PIXI.Point(mx, my), new PIXI.Point());
    }else if (this.worldTransform && this.worldTransform.applyInverse){
      var p2 = this.worldTransform.applyInverse(new PIXI.Point(mx, my), new PIXI.Point());
      lp = new PIXI.Point(p2.x - (eq.x||0), p2.y - (eq.y||0));
    }else{
      var p3 = this.toLocal(new PIXI.Point(mx, my));
      lp = new PIXI.Point(p3.x - (eq.x||0), p3.y - (eq.y||0));
    }
  }catch(_){ lp = new PIXI.Point(0,0); }
  for (var i=0;i<rects.length;i++){
    var r = rects[i]; if(!r) continue;
    if (lp.x>=r.x && lp.x<=r.x+r.w && lp.y>=r.y && lp.y<=r.y+r.h) return i;
  }
  return -1;
};

Sprite_SGI.prototype._dropToEquip=function(eqIndex){
  if (this.drag && this.drag.kind === "hold"){ SoundManager.playBuzzer?.(); return false; }
  if (!this.drag || eqIndex<0) return false;
  const actor=$gameParty.leader(); if(!actor) return false;
  const slot=this._eqRects[eqIndex]; if(!slot) return false;
  if (this.drag.kind==="grid"){
    const src=this._slots[this.drag.gidx]; if(!src) return false;
    const it=src.it;
    if (!(DataManager.isWeapon(it)||DataManager.isArmor(it))) return false;
    if (actor.equipSlots()[slot.slotIndex] !== it.etypeId) return false;
    if (!actor.canEquip(it)) return false;
    $gameTemp._vsSGI_muteGain = true;
    if ($gameParty.numItems(it)<=0) $gameParty.gainItem(it,1,false);
    const prev = actor.equips()[slot.slotIndex];
    if (prev && !this._hasSpaceFor(prev,1)){ $gameTemp._vsSGI_muteGain=false; SoundManager.playBuzzer(); return false; }
    actor.changeEquip(slot.slotIndex, it);
    $gameTemp._vsSGI_muteGain = false;
    src.n -= 1; if(src.n<=0) this._slots[this.drag.gidx]=null;
    if (prev){
      const lim=limitOf(prev); let placed=false;
      for (let i=0;i<this._slots.length;i++){
        const s=this._slots[i]; if(s && s.it===prev && s.n<lim){ s.n+=1; placed=true; break; }
      }
      if(!placed){
        for (let j=0;j<this._slots.length;j++){ if(!this._slots[j]){ this._slots[j]={it:prev,n:1}; placed=true; break; } }
      }
    }
    _vsSE_equip(); this.redrawAll(); return true;
  } else if (this.drag.kind==="equip"){
    const from=this.drag.eqIndex; if(from===slot.slotIndex) return false;
    const aIt=actor.equips()[from]; if(!aIt) return false;
    const bIt=actor.equips()[slot.slotIndex];
    const etA = actor.equipSlots()[from];
    const etB = actor.equipSlots()[slot.slotIndex];
    if (aIt.etypeId !== etB) return false;
    if (bIt && bIt.etypeId !== etA) return false;
    $gameTemp._vsSGI_muteGain = true;
    actor.changeEquip(from, bIt||null);
    actor.changeEquip(slot.slotIndex, aIt||null);
    $gameTemp._vsSGI_muteGain = false;
    _vsSE_equip(); this.redrawAll(); return true;
  }
  return false;
};

// ===== Update =====
Sprite_SGI.prototype._handleBarClick = function(){
  const p = this.toLocal(new PIXI.Point(TouchInput.x, TouchInput.y));
  if (this._hitSort && this._hitSort(p.x, p.y)) {
    if (this._sgiDoSort) this._sgiDoSort();
    $gameTemp._vsSGI_swallow = true;
    if (TouchInput.clear) TouchInput.clear();
    return true;
  }

  if (this._hitClose(p.x, p.y)){
    if (this.drag && (this.drag.kind === "hold" || this.drag.kind === "combine")){
      if (SoundManager.playBuzzer) SoundManager.playBuzzer();
      $gameTemp._vsSGI_swallow = true;
      if (TouchInput.clear) TouchInput.clear();
      return true;
    }
    const sc = SceneManager._scene;
    if (sc && sc._vsList && sc._vsList.visible && window.$gameTemp){
      $gameTemp._vsSGI_closeSilent = true;
    }
    $gameTemp._vsSGI_swallow = true;
    try{
      const chest = sc && (sc._vsSGC || sc._vsChest);
      if (chest && chest.visible && sc.closeChest){
        sc.closeChest();
        return true;
      }
    }catch(_){}
    if (sc && sc.closeSGI) sc.closeSGI();
    return true;
  }
  return false;
};

Sprite_SGI.prototype.startWin=function(){
  const g=this.toGlobal(new PIXI.Point(0,0));
  this._dragW={dx:TouchInput.x-g.x, dy:TouchInput.y-g.y};
};

Sprite_SGI.prototype.stopWin=function(){
  if(this._dragW){ this._dragW=null; this._persist(); }
};

Sprite_SGI.prototype.moveWin=function(){
  if(!this._dragW) return;
  const nx=TouchInput.x-this._dragW.dx, ny=TouchInput.y-this._dragW.dy;
  this.x=Math.max(0,Math.min(Graphics.width -this.w(),nx));
  this.y=Math.max(0,Math.min(Graphics.height-this.h(),ny));
};

Sprite_SGI.prototype._sgiDoSort = function() {
  if (!this._slots || typeof itemKey !== 'function' || typeof limitOf !== 'function' || typeof isGridSlotLocked !== 'function') return;
  const allItems = new Map();
  const totalSlots = this.cols * this.rows;
  for (let i = 0; i < totalSlots; i++) {
    const slot = this._slots[i];
    if (slot && slot.it && !isGridSlotLocked(i)) {
      const k = itemKey(slot.it);
      if (k) {
        const entry = allItems.get(k) || { k: k, n: 0, it: slot.it };
        entry.n += slot.n;
        allItems.set(k, entry);
      }
    }
  }
  const consolidated = Array.from(allItems.values());
  consolidated.sort((a, b) => {
    const typeA = DataManager.isItem(a.it) ? 1 : (DataManager.isWeapon(a.it) ? 2 : 3);
    const typeB = DataManager.isItem(b.it) ? 1 : (DataManager.isWeapon(b.it) ? 2 : 3);
    if (typeA !== typeB) return typeA - typeB; 
    return a.it.id - b.it.id; 
  });

  for (let i = 0; i < totalSlots; i++) {
    if (!isGridSlotLocked(i)) {
      this._slots[i] = null;
    }
  }
  let slotIndex = 0;
  for (const item of consolidated) {
    let remaining = item.n;
    const limit = limitOf(item.it);
    while (remaining > 0) {
      if (slotIndex >= totalSlots) break; 
      if (isGridSlotLocked(slotIndex)) {
        slotIndex++;
        continue;
      }
      const put = Math.min(remaining, limit);
      this._slots[slotIndex] = { it: item.it, n: put };
      remaining -= put;
      slotIndex++; 
    }
  }
  try { _vsPlaySE(S().sePlace || "Cursor2"); } catch(e){}
  this.redrawAll(); 
};

Sprite_SGI.prototype.update=function(){
  Sprite.prototype.update.call(this);
  if(!this.visible) return;
  this._goldTarget = $gameParty.gold();
  if (this._goldShown !== this._goldTarget){
  const diff = this._goldTarget - this._goldShown;
  const step = Math.max(4, Math.floor(Math.abs(diff)*0.35));
  if (diff>0) this._goldShown = Math.min(this._goldTarget, this._goldShown + step);
  else        this._goldShown = Math.max(this._goldTarget, this._goldShown - step);
  this._redrawFooter();
}
  try{
    const sc = SceneManager._scene;
    if (sc && sc._hold && sc._hold.it){
      if (this.inUI && this.inUI()){
        if (TouchInput.isTriggered() || TouchInput.isPressed() || TouchInput.isReleased() || TouchInput.isCancelled()){
          const gi = (this.gridIndexFromMouse ? this.gridIndexFromMouse() : -1);
          if (gi < 0){
  $gameTemp._vsSGI_swallow = true;
  if (!(TouchInput.isCancelled && TouchInput.isCancelled())){
    if (TouchInput.clear) TouchInput.clear();
  }
  return;
         }
        }
      }
    }
  }catch(_){}

  if (TouchInput.isTriggered() && this._handleBarClick()) return;
  if(!this.drag && this.cfg.draggable){
    if(!this._dragW && TouchInput.isTriggered() && this.inTitle()) this.startWin();
    if(this._dragW){ if(TouchInput.isPressed()) this.moveWin(); else this.stopWin(); }
  }
  this._processSGIScrollDrag();
  if (!this.drag && !this._dragW){
    if ($gameTemp._vsSGI_needRefresh){ $gameTemp._vsSGI_needRefresh=false; this._actorKey = this._actorCharKey(); this.redrawAll(); }
    else{
      const k = this._actorCharKey(); if (k !== this._actorKey){ this._actorKey = k; this.redrawAll(); }
    }
  }

// ESC / RMB (refund)
if (this.drag && this.drag.kind === "hold" &&
   (TouchInput.isCancelled() || Input.isTriggered("cancel"))){
  this._cancelHoldRefund();
  $gameTemp._vsSGI_swallow = true;
  if (TouchInput.clear) TouchInput.clear();
  return;
}

if (this.drag && this.drag.kind === "combine" &&
   (TouchInput.isCancelled() || Input.isTriggered("cancel"))){
  if (SoundManager.playCancel) SoundManager.playCancel();
  else if (SoundManager.playBuzzer) SoundManager.playBuzzer();
  return;
}
  if(!this._dragW){
  if(!this.drag && TouchInput.isTriggered()){
    var sc = SceneManager._scene;
    if (sc && sc._hold && sc._hold.it){
      if ($gameTemp._vsSGI_swallow){
        $gameTemp._vsSGI_swallow = ($gameTemp._vsSGI_swallow|0) - 1;
        if (TouchInput.clear) TouchInput.clear();
      }
      return;
    }
    const gi=this.gridIndexFromMouse();
    if(!$gameTemp._vsSGI_ctxOn && gi>=0 && this._slots[gi] && !($gameTemp._vsSGI_swallow|0)){
      this._startDragGrid(gi);
    }else{
      const ei=this._eqIndexFromMouse();
      if(!$gameTemp._vsSGI_ctxOn && ei>=0 && !($gameTemp._vsSGI_swallow|0)){
        this._startDragEquip(ei);
      }
    }
  }
  if (this.drag){
  if (this.drag.kind==="combine" || this.drag.kind==="hold") this._updateGhost();
  else if (TouchInput.isPressed()) this._updateGhost(); 
}
const __isComb = (this.drag && this.drag.kind === "combine");
let __doDrop = __isComb ? TouchInput.isTriggered() : TouchInput.isReleased();
if (this.drag && this.drag._cool && Graphics.frameCount < this.drag._cool) __doDrop = false;
if (this.drag && __doDrop) {
// Support: Chestgrid
try{
  const sc    = SceneManager._scene;
  const chest = sc && (sc._vsSGC || sc._vsChest);
  if (chest && chest.visible !== false && chest.inUI && chest.gridIndexFromMouse){
    const giChest = chest.gridIndexFromMouse();
    if (giChest >= 0){
      return;
    }
  }
}catch(_){}
// Support END: Chestgrid
  try{
    const sc = SceneManager._scene;
    const W  = sc && sc._vsList && sc._vsList.visible ? sc._vsList : null; 
    if (W && typeof W.worldTransform?.applyInverse === 'function'){
      const lp = W.worldTransform.applyInverse(new PIXI.Point(TouchInput.x, TouchInput.y));
      let inShop = false;
      if (typeof W.gridRect === 'function'){
        const gr = W.gridRect();
        inShop = lp.x >= gr.x && lp.y >= gr.y && lp.x < gr.x + gr.width && lp.y < gr.y + gr.height;
      } else {
        const pad = W.padding || 0, iw = W.innerWidth||0, ih = W.innerHeight||0;
        inShop = lp.x >= pad && lp.y >= pad && lp.x < pad + iw && lp.y < pad + ih;
      }
// Support: Shop sell
    if (inShop){
      const it   = this.drag && this.drag.it;
      let   take = Math.max(1, (this.drag && this.drag.take)|0);
      if (this.drag && this.drag.kind === "equip") {
        const actor = $gameParty.leader();
        if (!actor) {
          try{ SoundManager.playBuzzer && SoundManager.playBuzzer(); }catch(_){}
          this._cancelDrag();
          $gameTemp._vsSGI_swallow = true;
          if (TouchInput.clear) TouchInput.clear();
          return;
        }
        take = 1;
        const eqi = this.drag.eqIndex | 0;
        const eqItem = actor.equips()[eqi];
        if (eqItem) {
          const cannotSell =
            (eqItem.meta && (eqItem.meta.CannotSell !== undefined)) ||
            (typeof eqItem.note === "string" && /<\s*CannotSell\s*>/i.test(eqItem.note));
          if (cannotSell) {
            try { SoundManager.playBuzzer && SoundManager.playBuzzer(); } catch (_) {}
            this._cancelDrag();
            $gameTemp._vsSGI_swallow = true; 
            if (TouchInput.clear) TouchInput.clear();
            return; 
          }
        }
        $gameTemp._vsSGI_muteGain = true;
        actor.changeEquip(eqi, null);
        $gameTemp._vsSGI_muteGain = false;
      }
      if (it && take > 0){
        if (window.VS221_ShopDD && typeof VS221_ShopDD.canSell === "function"){
          if (!VS221_ShopDD.canSell(it)){
        try{ SoundManager.playBuzzer && SoundManager.playBuzzer(); }catch(_){}
        this._cancelDrag();
        $gameTemp._vsSGI_swallow = true;
        if (TouchInput.clear) TouchInput.clear();
        return;
      }
    }
    const one = (window.VS221_ShopDD && typeof VS221_ShopDD.sellPrice === "function")
      ? Math.max(0, VS221_ShopDD.sellPrice(it))
      : Math.max(0, Math.floor((+it.price || 0) * (
          (typeof window.VS221_SDD_SellRate === 'number') ? window.VS221_SDD_SellRate : 0.5
        )));
    if (one <= 0){
      try{ SoundManager.playBuzzer && SoundManager.playBuzzer(); }catch(_){}
      this._cancelDrag();
      $gameTemp._vsSGI_swallow = true;
      if (TouchInput.clear) TouchInput.clear();
      return;
    }
    (()=>{ 
      try{
        const ui = this;
        const fromG = new PIXI.Point(TouchInput.x, TouchInput.y);
        const fromL = ui.toLocal(fromG);
        if (ui.drag && ui.drag.ghost){
          try{ ui.drag.ghost.scale.set(0.01, 0.01); ui.drag.ghost.alpha = 0.0; }catch(_){}
        }
        ui._vsSellShrink = ui._vsSellShrink || [];
        (function(){
          const iw=32, ih=32;
          const iconIndex = (it && it.iconIndex)|0;
          const set = ImageManager.loadSystem('IconSet');
          const sx = (iconIndex % 16) * iw;
          const sy = Math.floor(iconIndex / 16) * ih;
          const sp = new Sprite(set);
          sp.anchor.set(0.5,0.5);
          sp.setFrame(sx, sy, iw, ih);
          sp.x = fromL.x; sp.y = fromL.y;
          sp.scale.set(1.0, 1.0);
          sp.alpha = 1.0;
          sp._t   = 0; sp._dur = 18;
          sp._ease = function(t){ return t*t*(3-2*t); };
          ui.addChild(sp);
          ui._vsSellShrink.push(sp);
        })();
        const iw=32, ih=32;
        const h  = ui.cfg && ui.cfg.footerH ? ui.cfg.footerH : 24;
        const sca = Math.max(0.5, (h-4)/ih);
        const dw = Math.floor(iw*sca), dh=Math.floor(ih*sca);
        const dx = ui.pad||0, dy=Math.floor((h - dh)/2);
        const tx = (ui._footer ? ui._footer.x : 0) + dx + Math.floor(dw/2);
        const ty = (ui._footer ? ui._footer.y : 0) + dy + Math.floor(dh/2);
        const targetL = new PIXI.Point(tx, ty);
        ui._vsSellCoins = ui._vsSellCoins || [];
        const goldIcon = (S().goldIcon|0) || 314;
        const set = ImageManager.loadSystem('IconSet');
        const sx = (goldIcon % 16) * iw;
        const sy = Math.floor(goldIcon / 16) * ih;
        const N = 8;
        for (let i=0;i<N;i++){
          const sp = new Sprite(set);
          sp.anchor.set(0.5,0.5);
          sp.setFrame(sx, sy, iw, ih);
          sp.scale.set(0.5, 0.5);
          sp.x = fromL.x + (Math.random()*12-6);
          sp.y = fromL.y + (Math.random()*12-6);
          sp._t   = 0;
          sp._dur = 24 + Math.floor(Math.random()*10);
          sp._sx  = sp.x; sp._sy = sp.y;
          sp._tx  = targetL.x; sp._ty = targetL.y;
          sp._ease = function(t){ return t*t*(3-2*t); };
          ui.addChild(sp);
          ui._vsSellCoins.push(sp);
        }
        if (!ui.__vsSellFXUpdater){
          ui.__vsSellFXUpdater = true;
          const _upd = Sprite_SGI.prototype.update;
          Sprite_SGI.prototype.update = function(){
            _upd.call(this);
            const coins = this._vsSellCoins;
            if (Array.isArray(coins)){
              for(let i=coins.length-1;i>=0;i--){
                const s = coins[i]; s._t++;
                const t = Math.min(1, s._t/Math.max(1,s._dur));
                const k = s._ease ? s._ease(t) : t;
                s.x = s._sx + (s._tx - s._sx)*k;
                s.y = s._sy + (s._ty - s._sy)*k;
                const sca = 0.5 * (1.0 - 0.2*t);
                s.scale.set(sca, sca);
                s.alpha = 1.0 - 0.2*t;
                if (t>=1){ if (s.parent) s.parent.removeChild(s); coins.splice(i,1); }
              }
            }
            const shrink = this._vsSellShrink;
            if (Array.isArray(shrink)){
              for(let i=shrink.length-1;i>=0;i--){
                const s = shrink[i]; s._t++;
                const t = Math.min(1, s._t/Math.max(1,s._dur));
                const k = s._ease ? s._ease(t) : t;
                const sca = 1.0*(1.0 - k); 
                s.scale.set(Math.max(0, sca), Math.max(0, sca));
                s.alpha = 1.0 - k;
                if (t>=1){ if (s.parent) s.parent.removeChild(s); shrink.splice(i,1); }
              }
            }
          };
        }
      }catch(_){}
    })();
    try{
      if (this.drag && this.drag.kind === "grid" && window.$gameTemp){
        $gameTemp._vsSGI_removeIndex = this.drag.gidx|0;
      }
    }catch(_){}
    $gameParty.gainItem(it, -take, false);
    $gameParty.gainGold(one * take);
    try{
      const sc = SceneManager._scene;
      const sid = sc && sc._shopId || null;
      if (sid && typeof Stock !== 'undefined' && Stock.add){
        let t='i'; try{
          if (DataManager.isWeapon && DataManager.isWeapon(it)) t='w';
          else if (DataManager.isArmor && DataManager.isArmor(it)) t='a';
        }catch(_){}
        Stock.add(String(sid), [{t:t, id: it.id, add: take}]);
      }
      if (sc && sc._vsList && sc._vsList.refresh) sc._vsList.refresh();
    }catch(_){}
    try{ VS221_ShopDD && VS221_ShopDD.playSellSE && VS221_ShopDD.playSellSE(); }catch(_){}
    this._cancelDrag();
    this.redrawAll();
    $gameTemp._vsSGI_swallow = true;
    if (TouchInput.clear) TouchInput.clear();
    return;
  }
  try{ SoundManager.playBuzzer && SoundManager.playBuzzer(); }catch(_){}
  this._cancelDrag();
  $gameTemp._vsSGI_swallow = true;
  if (TouchInput.clear) TouchInput.clear();
  return;
}
// Support END: Shop sell
}
  }catch(_){}
  if (this.drag.kind === "hold") {
    var gi = this.gridIndexFromMouse();
    if (gi >= 0) {
      var outIt = this.drag.it;
      var lim   = limitOf(outIt);
      var dst   = this._slots[gi];
      var ok    = false;
      if (!dst) { this._slots[gi] = { it: outIt, n: 1 }; ok = true; }
      else if (dst.it === outIt && dst.n < lim) { dst.n += 1; ok = true; }
      if (ok) {
        $gameTemp._vsSGI_muteGain = true;
        $gameParty.gainItem(outIt, 1, false);
        $gameTemp._vsSGI_muteGain = false;
        _vsSE_place();
        this._cancelDrag();
        this.redrawAll();
      } else {
        if (SoundManager.playBuzzer) SoundManager.playBuzzer();
      }
    } else {
      if (SoundManager.playBuzzer) SoundManager.playBuzzer();
    }
    $gameTemp._vsSGI_swallow = true;
    if (TouchInput.clear) TouchInput.clear();
    return;
  }

var gi2 = this.gridIndexFromMouse();
var done = false;
if (gi2 >= 0) done = this._dropToGrid(gi2);
if (!done) {
  var ei2 = this._eqIndexFromMouse();
  if (ei2 >= 0) done = this._dropToEquip(ei2);
}
if (!done) {
  var canThrow = this.drag && this.drag.kind === "grid";
  var insideUI = (this.inUI && this.inUI()) ? true : false;
  if (canThrow && !insideUI
      && SceneManager._scene instanceof Scene_Map
      && $gameSystem && $gameSystem.vsDropIconAdd
      && SceneManager._scene._spriteset
      && SceneManager._scene._spriteset.spawnVSDropIcon) {
    try {
      var it   = this.drag.it;
      var slot = this._slots[this.drag.gidx];
      var take = Math.max(1, Math.min((this.drag.take|0)||1, slot ? (slot.n|0) : (this.drag.take|0)||1)); 
      if (it && take > 0) {
        $gameTemp._vsSGI_muteGain = true;
        $gameParty.gainItem(it, -take, false);
        $gameTemp._vsSGI_muteGain = false;
    try {
        $gameTemp._vsSGI_removeIndex =
        (this.drag && typeof this.drag.gidx === "number") ? (this.drag.gidx|0) : -1;
        } catch(_) { $gameTemp._vsSGI_removeIndex = -1; }
        _sgiRemoveFromLayout(it, take); 
        var kind =
          DataManager.isWeapon(it) ? "weapon" :
          (DataManager.isArmor(it) ? "armor" : "item");
        var iconIndex = it.iconIndex|0;
        var text = (it.name||"") + (take>1 ? (" ×"+take) : "");
        var px = $gamePlayer.x, py = $gamePlayer.y;
        var d  = $gamePlayer.direction(); 
        var dx = (d===6?1:(d===4?-1:0));
        var dy = (d===2?1:(d===8?-1:0));
        var mx = px + dx, my = py + dy;
        var OFF = 6, JH = 56;
        var offx = Math.round((Math.random()*2-1)*OFF);
        var offy = Math.round((Math.random()*2-1)*OFF);
        SceneManager._scene._spriteset.spawnVSDropIcon(
          mx, my, iconIndex, text,
          0, JH, offx, offy,
          kind, it.id, take,
          px, py
        ); 
        this._cancelDrag();
        this.redrawAll();
        $gameTemp._vsSGI_swallow = true;
        if (TouchInput.clear) TouchInput.clear();
        return;
      }
    } catch (_e) {
    }
  }
  if (SoundManager.playBuzzer) SoundManager.playBuzzer();
  this._cancelDrag();
  $gameTemp._vsSGI_swallow = true;
  if (TouchInput.clear) TouchInput.clear();
  return;
}

  if (!(this.drag && this.drag.kind === "hold")) this._cancelDrag();
  if (!done && SoundManager.playBuzzer) SoundManager.playBuzzer();
}

  // RMB context menu
  if (this.visible && this.inUI() && !this.drag && !this._dragW && TouchInput.isCancelled()&& !(SceneManager._scene && SceneManager._scene._hold) && !($gameTemp && $gameTemp._vsSGI_swallow) && !(SceneManager._scene && SceneManager._scene._vs221HB && SceneManager._scene._vs221HB.editing)){
    let it=null, tgt=null;
    const gi=this.gridIndexFromMouse();
    if (gi>=0 && this._slots[gi]){ it=this._slots[gi].it; tgt={kind:'grid', index:gi, it:it}; }
    if (!it){
      const ei=this._eqIndexFromMouse();
      if (ei>=0){ const a=$gameParty.leader(); const eit=a&&a.equipSlots && a.equips()[ei]; if (eit){ it=eit; tgt={kind:'equip', index:ei, it:eit}; } }
    }
    if (it){
    const cmds=[];
    if (DataManager.isItem(it)){
      const leader = $gameParty.leader();
      cmds.push({name:S().txtUse, symbol:"use", enabled: (leader && leader.canUse(it))});
    }
    if (tgt && tgt.kind==='grid') cmds.push({name:S().txtCombine, symbol:"combine"}); 
    if (DataManager.isWeapon(it) || DataManager.isArmor(it)){
    if (tgt.kind==='equip') cmds.push({name:S().txtUnequip, symbol:"unequip"});
    else cmds.push({name:S().txtEquip, symbol:"equip"});
  }
    try {
      const sc = SceneManager._scene;
      const isShopOpen = sc && sc._vsList && sc._vsList.visible;
      if (isShopOpen) {
        let canSell = true;
        if (window.VS221_ShopDD && typeof VS221_ShopDD.canSell === "function") {
          canSell = VS221_ShopDD.canSell(it);
        }
        if (tgt.kind === 'equip') {
          const cannotSell = (it.meta && (it.meta.CannotSell !== undefined)) || (typeof it.note === "string" && /<\s*CannotSell\s*>/i.test(it.note));
          if (cannotSell) canSell = false;
        }
        if (canSell) cmds.push({name:S().txtSell, symbol:"sell"});
      }
    } catch(_) {}
    cmds.push({name:S().txtCancel, symbol:"cancel"});
    this._ctxOpen(cmds, TouchInput.x, TouchInput.y, tgt);
    $gameTemp._vsSGI_swallow = true;
    }
  }
};

(function() {
  if (window.__VS221_CD_BLOCKER__) return;
  window.__VS221_CD_BLOCKER__ = true;
  const _GBB_canUse = Game_BattlerBase.prototype.canUse;
  Game_BattlerBase.prototype.canUse = function(item) {
    if (window.__VS221_HB_BYPASS__) return _GBB_canUse.call(this, item);
    if (item && DataManager.isItem(item)) {
      if (typeof item.note === 'string' && /<\s*hotbar(ceicon|switchicon|cenow|switchnow)\s*:/i.test(item.note)) return false;
      if (window.SGI_getCooldown && SGI_getCooldown(item)) return false;
    }
    return _GBB_canUse.call(this, item);
  };
})();

  // Tooltip
  if (this.drag) this._hideTooltip(); else this._updateTooltip();
};

(function(){
  const _setChar = Game_Actor.prototype.setCharacterImage;
  Game_Actor.prototype.setCharacterImage = function(name, index){
    _setChar.call(this, name, index);
    $gameTemp._vsSGI_needRefresh = true;
  };
})();

// ----- Scene glue & Input mapping -----
function mapToggleKey(){
  const k=String(S().key||"").trim().toLowerCase();
  if(!k) return;
  let code=null;
  if(k==='tab') code=9;
  else if(k.length===1) code=k.toUpperCase().charCodeAt(0);
  if(code!=null) Input.keyMapper[code]="vs_sgi_toggle";
}
const _BootStart=(IS_MZ?Scene_Boot.prototype.start:Scene_Boot.prototype.start);
Scene_Boot.prototype.start=function(){
  mapToggleKey();
  _BootStart.call(this);
};

// Plugin command (MZ)
if (IS_MZ){
  PluginManager.registerCommand(PN, 'ToggleWindow', function(){
    if (SceneManager._scene && SceneManager._scene.toggleSGI) {
      SceneManager._scene.toggleSGI(true);
    }
  });

  PluginManager.registerCommand(PN, 'CloseInventory', function(){
    const sc = SceneManager._scene;
    if (sc && sc._vsSGI && sc._vsSGI.visible && sc.closeSGI) sc.closeSGI();
  });

  PluginManager.registerCommand(PN, 'LockInventory', function(){
    if ($gameSystem) $gameSystem._vsSGI_locked = true;
    const sc = SceneManager._scene;
    if (sc && sc._vsSGI && sc._vsSGI.visible && sc.closeSGI) sc.closeSGI();
  });

  PluginManager.registerCommand(PN, 'UnlockInventory', function(){
    if ($gameSystem) $gameSystem._vsSGI_locked = false;
  });

  PluginManager.registerCommand(PN, 'ShowHotbar', function(){
    if ($gameSystem){ $gameSystem._vsHBVisible = true; $gameSystem._vsHBBlocked = false; }
    const sc = SceneManager._scene; if (sc && sc._sgiHB_beginFade) sc._sgiHB_beginFade(true);
  });

  PluginManager.registerCommand(PN, 'HideHotbar', function(){
    if ($gameSystem){ $gameSystem._vsHBVisible = false; $gameSystem._vsHBBlocked = true; }
    const sc = SceneManager._scene; if (sc && sc._sgiHB_beginFade) sc._sgiHB_beginFade(false);
  });

  PluginManager.registerCommand(PN, 'CancelHotbarHand', function(){
  const sc = SceneManager._scene;
  if (sc && sc.sgiHB_forceCancel) sc.sgiHB_forceCancel();
  });

  PluginManager.registerCommand(PN, 'AdjustActorWeight', function(args){
  const id = Number(args && args.actorId || 0);
  const d  = Number(args && args.delta   || 0);
  const A = $gameActors && $gameActors.actor ? $gameActors.actor(id) : null;
  if (A){
    const cur = Number(A._vsSGI_capAdj||0);
    A._vsSGI_capAdj = Number((cur + d).toFixed(1));
  }
  _sgiUI_redrawFooter();
});

  PluginManager.registerCommand(PN, 'SetSpeedPenalty', function(args){
    const on = String(args && args.enabled).toLowerCase();
    const flag = (on==="true"||on==="1"||on==="on");
    if ($gameSystem) $gameSystem._vsSGI_weightPenaltyEnabled = !!flag;
    _sgiUI_redrawFooter();
  });

  PluginManager.registerCommand(PN, 'UnlockGridLock', function(args){
    const deltaUnlock = Math.max(0, Number(args && args.unlockCount || 0));
    if ($gameSystem) {
      const currentUnlock = Math.max(0, $gameSystem._vsSGI_gridLockUnlocked || 0);
      $gameSystem._vsSGI_gridLockUnlocked = currentUnlock + deltaUnlock;
    }
    const sc = SceneManager._scene;
    if (sc && sc._vsSGI && sc._vsSGI.redrawAll) sc._vsSGI.redrawAll();
  });
  }

// Plugin command (MV)
if (!IS_MZ){
  const _pc = Game_Interpreter.prototype.pluginCommand;
  Game_Interpreter.prototype.pluginCommand = function(cmd, args){
    _pc.call(this, cmd, args);
    cmd = String(cmd || '').toLowerCase();
    if (cmd === 'sgi_toggle'){
      if (SceneManager._scene && SceneManager._scene.toggleSGI) {
        SceneManager._scene.toggleSGI(true);
      }
      return;
    }
    if (cmd === 'sgi_close'){
      const sc = SceneManager._scene;
      if (sc && sc._vsSGI && sc._vsSGI.visible && sc.closeSGI) sc.closeSGI();
      return;
    }
    if (cmd === 'sgi_lock'){
      if ($gameSystem) $gameSystem._vsSGI_locked = true;
      const sc = SceneManager._scene;
      if (sc && sc._sgi && sc._sgi.visible && sc.closeSGI) sc.closeSGI();
      return;
    }
    if (cmd === 'sgi_unlock'){
      if ($gameSystem) $gameSystem._vsSGI_locked = false;
      return;
    }
    if (cmd === 'sgi_hb_show'){
      if ($gameSystem){ $gameSystem._vsHBVisible = true; $gameSystem._vsHBBlocked = false; }
      const sc = SceneManager._scene; if (sc && sc._sgiHB_beginFade) sc._sgiHB_beginFade(true);
      return;
    }
    if (cmd === 'sgi_hb_hide'){
      if ($gameSystem){ $gameSystem._vsHBVisible = false; $gameSystem._vsHBBlocked = true; }
      const sc = SceneManager._scene; if (sc && sc._sgiHB_beginFade) sc._sgiHB_beginFade(false);
      return;
    }
    if (cmd === 'sgi_hb_cancel'){
      const sc = SceneManager._scene;
      if (sc && sc.sgiHB_forceCancel) sc.sgiHB_forceCancel();
      return;
    }
    if (cmd === 'sgi_weight'){
  const id = Number(args && args[0] || 0);
  const d  = Number(args && args[1] || 0);
  const A = $gameActors && $gameActors.actor ? $gameActors.actor(id) : null;
  if (A){
    const cur = Number(A._vsSGI_capAdj||0);
    A._vsSGI_capAdj = Number((cur + d).toFixed(1));
  }
  _sgiUI_redrawFooter();
  return;
}

  // === MV: Toggle speed penalty
  if (cmd === 'sgi_weight_penalty'){
    const v = String(args && args[0] || "").toLowerCase();
    const flag = (v==="true"||v==="1"||v==="on");
    if ($gameSystem) $gameSystem._vsSGI_weightPenaltyEnabled = !!flag;
    _sgiUI_redrawFooter();
    return;
  }

  // === NEW: MV — Unlock GridLock
  if (cmd === 'sgi_unlock_gridlock'){
    const deltaUnlock = Math.max(0, Number(args && args[0] || 0));
    if ($gameSystem){
      const currentUnlock = Math.max(0, $gameSystem._vsSGI_gridLockUnlocked || 0);
      $gameSystem._vsSGI_gridLockUnlocked = currentUnlock + deltaUnlock;
    }
    const sc = SceneManager._scene;
    if (sc && sc._vsSGI && sc._vsSGI.redrawAll) sc._vsSGI.redrawAll();
    return;
  }
  };
}

// Scene_Map hooks
const _SM_create = Scene_Map.prototype.create;
Scene_Map.prototype.create = function(){
  _SM_create.call(this);
  this._vsSGI = null;
};

const _SM_update = Scene_Map.prototype.update;
Scene_Map.prototype.update = function(){
  _SM_update.call(this);
  if (Input.isTriggered("vs_sgi_toggle")) this.toggleSGI(false);
};

Scene_Map.prototype._vsSGI_isBlocked = function(forced){
  if ($gameSystem && $gameSystem._vsSGI_locked) return true;
  if (forced) return false;
  if ($gameMessage && $gameMessage.isBusy && $gameMessage.isBusy()) return true;
  if ($gameMap && $gameMap.isEventRunning && $gameMap.isEventRunning()) return true;
  if ($gamePlayer && $gamePlayer.canMove && !$gamePlayer.canMove()) return true;
  return false;
};

Scene_Map.prototype.toggleSGI = function(forced){
  const sc = this;
  const partnerActive = !!(sc._vsList || sc._vsSGC || sc._vsChest);
  const isLocked = !!($gameSystem && $gameSystem._vsSGI_locked);
  if (isLocked){ $gameTemp._vsSGI_swallow = true; TouchInput.clear && TouchInput.clear(); return; }
  let busy = false;
  if (!forced) {
      try{
        if (!partnerActive){
          busy = !!(
            ($gameMessage && $gameMessage.isBusy && $gameMessage.isBusy()) ||
            ($gameMap && $gameMap.isEventRunning && $gameMap.isEventRunning()) ||
            ($gamePlayer && $gamePlayer.isTransferring && $gamePlayer.isTransferring())
          );
        }
      }catch(_){}
  }
  if (busy){ $gameTemp._vsSGI_swallow = true; TouchInput.clear && TouchInput.clear(); return; }
  (this._vsSGI && this._vsSGI.visible) ? this.closeSGI() : this.openSGI(forced);
};
Scene_Map.prototype.openSGI = function(forced){
  const sc = this;
  const partnerActive = !!(sc._vsList || sc._vsSGC || sc._vsChest);
  const isLocked = !!($gameSystem && $gameSystem._vsSGI_locked);
  if (isLocked){ $gameTemp._vsSGI_swallow = true; TouchInput.clear && TouchInput.clear(); return; }
  let busy = false;
  if (!forced) {
      try{
        if (!partnerActive){
          busy = !!(
            ($gameMessage && $gameMessage.isBusy && $gameMessage.isBusy()) ||
            ($gameMap && $gameMap.isEventRunning && $gameMap.isEventRunning()) ||
            ($gamePlayer && $gamePlayer.isTransferring && $gamePlayer.isTransferring())
          );
        }
      }catch(_){}
  }
 if (busy){ $gameTemp._vsSGI_swallow = true; TouchInput.clear && TouchInput.clear(); return; }
  if (this._vsSGI){
    this._vsSGI.visible = true;
    this._vsSGI._closing = false;
    try{ this._vsSGI._hideTooltip && this._vsSGI._hideTooltip(); }catch(_){ }
    this._vsSGI.redrawAll();
    this._vsSGI._goldShown  = $gameParty.gold();
    this._vsSGI._goldTarget = this._vsSGI._goldShown;
    this._vsSGI._redrawFooter();
    _vsSE_toggle && _vsSE_toggle();
    return;
  }
  const ui = new Sprite_SGI();
  this.addChild(ui);
  this._vsSGI = ui;
  _vsSE_toggle && _vsSE_toggle();
}

Scene_Map.prototype.closeSGI = function(silent){
  if (this._vsSGI && this._vsSGI.drag &&
     (this._vsSGI.drag.kind === "hold" || this._vsSGI.drag.kind === "combine")){
    SoundManager && SoundManager.playBuzzer && SoundManager.playBuzzer();
    $gameTemp._vsSGI_swallow = true; TouchInput.clear && TouchInput.clear();
    return;
  }
  if (this._vsSGI){
    if (this._vsSGI.drag){
      if (this._vsSGI.drag.kind === "hold") this._vsSGI._cancelHoldRefund && this._vsSGI._cancelHoldRefund();
      else this._vsSGI._cancelDrag && this._vsSGI._cancelDrag();
    }
    this._vsSGI._dragW = null;
    this._vsSGI._closing = true;
    try{ this._vsSGI._hideTooltip && this._vsSGI._hideTooltip(); }catch(_){ }
    this._vsSGI.visible = false;
    this._vsSGI._persist && this._vsSGI._persist();
    _vsSE_close && _vsSE_close();
  }
  if (this._vsSGI && this._vsSGI._ctxWin && this._vsSGI._ctxWin.visible){ this._vsSGI._ctxClose && this._vsSGI._ctxClose(); }
  $gameTemp._vsSGI_ctxOn = false;
  if (this._vsSGI && this._vsSGI._tgtWin && this._vsSGI._tgtWin.visible){ this._vsSGI._tgtClose && this._vsSGI._tgtClose(); }
  $gameTemp._vsSGI_tgtOn = false;
  $gameTemp._vsSGI_swallow = true;
  TouchInput.clear && TouchInput.clear();
  try{
    if ($gameSystem && $gameSystem._vsChest_open && this.closeChest) this.closeChest();
  }catch(_){}
}

const _SM_updateCallMenu = Scene_Map.prototype.updateCallMenu;
if (_SM_updateCallMenu){
  Scene_Map.prototype.updateCallMenu = function(){
    const ui = this._vsSGI;
    if (ui && ui.visible){
      if (TouchInput.isCancelled() || Input.isTriggered("cancel") || Input.isTriggered("menu")){
        if (!TouchInput.isCancelled() || !ui.inUI || !ui.inUI()) {
          $gameTemp._vsSGI_swallow = true;
        }
        return;
      }
      return;
    }
    _SM_updateCallMenu.call(this);
  };
}

const _SM_dest=Scene_Map.prototype.updateDestination;
Scene_Map.prototype.updateDestination=function(){
  if ($gameTemp._vsSGI_swallow){ $gameTemp._vsSGI_swallow=false; return; }
  if (this._sgiHotbar && this._sgiHotbar.visible && this._sgiHotbar._union && typeof this._sgiHotbar._union.getBounds === "function"){
      const bnd = this._sgiHotbar._union.getBounds();
      if (bnd && bnd.contains && bnd.contains(TouchInput.x, TouchInput.y)){
          return;
      }
  }
  const over=(this._vsSGI && this._vsSGI.visible && this._vsSGI.inUI && this._vsSGI.inUI());
  const cfg=S();
  if (this._vsSGI && this._vsSGI.visible){
    if (cfg.block==="always") return;
    if (cfg.block==="over_ui" && over && (TouchInput.isTriggered()||TouchInput.isPressed())) return;
  }
  _SM_dest.call(this);
};

// Block map touch 
const _SM_procTouch = Scene_Map.prototype.processMapTouch;
Scene_Map.prototype.processMapTouch = function(){
  const ui = this._vsSGI;
  if (ui && ui.visible && ui.drag && (ui.drag.kind === "hold" || ui.drag.kind === "combine")){
    return;
  }
  if ($gameTemp._vsSGI_tgtOn || $gameTemp._vsSGI_ctxOn){
    if (typeof Utils !== "undefined" && Utils.RPGMAKER_NAME === "MV") {
      return; 
    }
    if (TouchInput.isTriggered() || TouchInput.isPressed() || TouchInput.isReleased()){
      if (TouchInput.clear) TouchInput.clear();
    }
    return;
  }
  if (this._sgiHotbar && this._sgiHotbar.visible && this._sgiHotbar._union && typeof this._sgiHotbar._union.getBounds === "function"){
      const bnd = this._sgiHotbar._union.getBounds();
      if (bnd && bnd.contains && bnd.contains(TouchInput.x, TouchInput.y)){
          if (TouchInput.clear) TouchInput.clear();
          return;
      }
  }
  if ($gameTemp._vsSGI_swallow){
    $gameTemp._vsSGI_swallow = false;
    if (TouchInput.clear) TouchInput.clear();
    return;
  }
  _SM_procTouch.call(this);
};

const _GP_moveByInput = Game_Player.prototype.moveByInput;
Game_Player.prototype.moveByInput = function(){
if ($gameTemp._vsSGI_ctxOn) return;
if ($gameTemp._vsSGI_tgtOn) return;
const sc = SceneManager._scene;
const ui = sc && sc._vsSGI;
if (ui && ui.visible && ui.drag && (ui.drag.kind==="hold"||ui.drag.kind==="combine")) return;
_GP_moveByInput.call(this);
};

const _VS221_GP_triggerAction = Game_Player.prototype.triggerAction;
Game_Player.prototype.triggerAction = function(){
  const sc = SceneManager._scene;
  const ui = sc && sc._vsSGI;
  if (ui && ui.visible && ui.drag && (ui.drag.kind==="hold"||ui.drag.kind==="combine")) return false;
  if ($gameTemp._vsSGI_tgtOn || $gameTemp._vsSGI_ctxOn) return false;
  return _VS221_GP_triggerAction.call(this);
};

// Gold footer 
const _gainGold=Game_Party.prototype.gainGold;
Game_Party.prototype.gainGold=function(n){
  _gainGold.call(this,n);
  const sc=SceneManager._scene, ui=sc && sc._vsSGI;
  if (ui && ui.visible){
    ui._setGoldTarget(this.gold()); 
  }
};

// ==== SYNC: slots reference (UI / saved) ====
function _sgiSlotsRef() {
  const ui = SceneManager._scene && SceneManager._scene._vsSGI;
  if (ui && ui._slots) {
    return { slots: ui._slots, isUI: true, total: ui._slots.length, ui };
  }
  $gameSystem._vsSGI = $gameSystem._vsSGI || { layout:null, pos:{x:S().x,y:S().y} };
  const total = S().cols * S().rows;
  if (!Array.isArray($gameSystem._vsSGI.layout) || $gameSystem._vsSGI.layout.length !== total) {
    $gameSystem._vsSGI.layout = new Array(total).fill(null);
  }
  return { slots: $gameSystem._vsSGI.layout, isUI: false, total, ui: null };
}
function _sgiAddToLayout(it, n) {
  if (!it || n<=0) return;
  const lim = limitOf(it);
  const ref = _sgiSlotsRef();
  const totalSlots = ref.total;
  let pi = -1;
  try {
    if ($gameTemp && typeof $gameTemp._vsSGI_preferIndex === "number") {
      pi = $gameTemp._vsSGI_preferIndex|0;
    }
  } catch(_) {}
  if ($gameTemp) $gameTemp._vsSGI_preferIndex = null;
  if (pi>=0 && pi<ref.total && n>0) {
    if (!isGridSlotLocked(pi)) {
    const s = ref.slots[pi];
    const same = ref.isUI ? (s && s.it===it) : (s && s.k===itemKey(it));
    if (!s) {
      const put = Math.min(lim, n);
      ref.slots[pi] = ref.isUI ? {it:it, n:put} : {k:itemKey(it), n:put};
      n -= put;
    } else if (same && s.n < lim) {
      const space = Math.max(0, lim - s.n);
      const put   = Math.min(space, n);
      if (put>0) { s.n += put; n -= put; }
    }
   }
  }
  for (let i=0;i<ref.total && n>0;i++){
    if (isGridSlotLocked(i)) continue;
    const s = ref.slots[i];
    const same = ref.isUI ? (s && s.it===it) : (s && s.k===itemKey(it));
    if (same) {
      const space = Math.max(0, lim - s.n);
      const put = Math.min(space, n);
      if (put>0){ s.n += put; n -= put; }
    }
  }
  for (let i=0;i<ref.total && n>0;i++){
    if (isGridSlotLocked(i)) continue;
    const s = ref.slots[i];
    if (!s){
      const put = Math.min(lim, n);
      ref.slots[i] = ref.isUI ? {it:it, n:put} : {k:itemKey(it), n:put};
      n -= put;
    }
  }
  if (ref.ui) ref.ui.redrawAll();
}
//Support: Free drag drop gird, no stack
function _sgiRemoveFromLayout(it, n) {
  if (!it || n <= 0) return;
  const ref = _sgiSlotsRef();
  let pi = -1;
  try {
    if ($gameTemp && typeof $gameTemp._vsSGI_removeIndex === "number") {
      pi = $gameTemp._vsSGI_removeIndex | 0;
    }
  } catch (_) {}
  if ($gameTemp) $gameTemp._vsSGI_removeIndex = null;
  if (pi >= 0 && pi < ref.total && n > 0) {
    const s = ref.slots[pi];
    const same = ref.isUI ? (s && s.it === it) : (s && s.k === itemKey(it));
    if (same) {
      const take = Math.min(s.n, n);
      s.n -= take; n -= take;
      if (s.n <= 0) ref.slots[pi] = null;
    }
  }
  for (let i = 0; i < ref.total && n > 0; i++) {
    if (i === pi) continue;
    const s = ref.slots[i];
    const same = ref.isUI ? (s && s.it === it) : (s && s.k === itemKey(it));
    if (same) {
      const take = Math.min(s.n, n);
      s.n -= take; n -= take;
      if (s.n <= 0) ref.slots[i] = null;
    }
  }

  if (ref.ui) ref.ui.redrawAll();
}
//Support End: Free drag drop gird, no stack
// ==== SYNC: hook gainItem ====
const _sgi_gainItem = Game_Party.prototype.gainItem;
Game_Party.prototype.gainItem = function(item, amount, includeEquip) {
  _sgi_gainItem.call(this, item, amount, includeEquip);
  if ($gameTemp && $gameTemp._vsSGI_muteGain) return;
  try{
    if (!(DataManager.isItem(item) || DataManager.isWeapon(item) || DataManager.isArmor(item))) return;
    if (amount > 0){
      const key = itemKey(item);
      const refBefore = _sgiSlotsRef();
      const before = (function(){
        let t = 0;
        for (let i=0;i<refBefore.total;i++){
          const s = refBefore.slots[i];
          if (!s) continue;
          if (refBefore.isUI ? (s.it===item) : (s.k===key)) t += (s.n|0);
        }
        return t|0;
      })();
      _sgiAddToLayout(item, amount);
      const refAfter = _sgiSlotsRef();
      const after = (function(){
        let t = 0;
        for (let i=0;i<refAfter.total;i++){
          const s = refAfter.slots[i];
          if (!s) continue;
          if (refAfter.isUI ? (s.it===item) : (s.k===key)) t += (s.n|0);
        }
        return t|0;
      })();
      const added = Math.max(0, after - before);
      const left  = Math.max(0, (amount|0) - added);
      if (left > 0){
        const sc   = SceneManager._scene;
        const sp   = sc && sc._spriteset;
        const kind = DataManager.isWeapon(item)?'weapon' : (DataManager.isArmor(item)?'armor':'item');
        const name = String(item.name||"");
        const text = name ? (left>1 ? (name + " ×" + left) : name) : ("×" + left);
        const mx   = $gamePlayer ? ($gamePlayer.x|0) : 0;
        const my   = $gamePlayer ? ($gamePlayer.y|0) : 0;
        const icon = Number(item.iconIndex||0);
        if (sp && typeof sp.spawnVSDropIcon === "function" && $gameMap){
          sp.spawnVSDropIcon(
            mx, my, icon, text,
            0, null, null, null,
            kind, item.id|0, left,
            mx, my,
            null, null
          );
        } else if ($gameSystem && typeof $gameSystem.vsDropIconAdd === "function" && $gameMap) {
          $gameSystem.vsDropIconAdd(
            $gameMap.mapId(), mx, my, icon, text,
            0, null, null, null,
            kind, item.id|0, left,
            mx, my,
            null, null
          );
        }
        try{
          $gameTemp._vsSGI_muteGain = true;
          _sgi_gainItem.call(this, item, -left, includeEquip);
        } finally {
          $gameTemp._vsSGI_muteGain = false;
        }
      }
    } else if (amount < 0){
      _sgiRemoveFromLayout(item, -amount);
    }
  }catch(e){}
};

(function(){
  const _Scene_Equip_onItemOk = Scene_Equip.prototype.onItemOk;
  Scene_Equip.prototype.onItemOk = function(){
    const actor = this.actor();
    const slotId = this._slotWindow.index();
    const newItem = this._itemWindow.item();
    const oldItem = actor.equips()[slotId];
    const currentCap = SGI_capacityForActor(actor);
    if (currentCap > 0){
      const currentUsed = SGI_usedWeightForActor(actor);
      const oldAdd = (oldItem && oldItem._vsSGI_AddCap) ? Number(oldItem._vsSGI_AddCap) : 0;
      const newAdd = (newItem && newItem._vsSGI_AddCap) ? Number(newItem._vsSGI_AddCap) : 0;
      const futureCap = Math.max(0, currentCap - oldAdd + newAdd);
      const oldEqW = oldItem ? ((typeof SGI_equipWeightOf === 'function') ? SGI_equipWeightOf(oldItem) : SGI_weightOf(oldItem)) : 0;
      const oldNormW = oldItem ? SGI_weightOf(oldItem) : 0;
      const newEqW = newItem ? ((typeof SGI_equipWeightOf === 'function') ? SGI_equipWeightOf(newItem) : SGI_weightOf(newItem)) : 0;
      const newNormW = newItem ? SGI_weightOf(newItem) : 0;
      const futureUsed = currentUsed + (oldNormW - oldEqW) + (newEqW - newNormW);
      if (futureUsed > futureCap){
        SoundManager.playBuzzer();
        this._itemWindow.activate();
        return;
      }
    }
    _Scene_Equip_onItemOk.call(this);
  };

  const _Scene_Equip_commandClear = Scene_Equip.prototype.commandClear;
  Scene_Equip.prototype.commandClear = function(){
    const actor = this.actor();
    const currentCap = SGI_capacityForActor(actor);
    if (currentCap > 0){
      const currentUsed = SGI_usedWeightForActor(actor);
      let futureCap = currentCap;
      let futureUsed = currentUsed;
      const equips = actor.equips();
      for (let i = 0; i < equips.length; i++){
        const item = equips[i];
        if (item){
          const add = (item._vsSGI_AddCap) ? Number(item._vsSGI_AddCap) : 0;
          futureCap -= add;
          const eqW = (typeof SGI_equipWeightOf === 'function') ? SGI_equipWeightOf(item) : SGI_weightOf(item);
          const normW = SGI_weightOf(item);
          futureUsed += (normW - eqW);
        }
      }
      if (futureUsed > Math.max(0, futureCap)){
        SoundManager.playBuzzer();
        this._commandWindow.activate();
        return;
      }
    }
    _Scene_Equip_commandClear.call(this);
  };
})();

/* === HOOK: scrollbar === */
(function(){
  const _upd = Sprite_SGI.prototype.update;
  Sprite_SGI.prototype.update = function(){
    _upd.call(this);
    if (!this || !this.visible) return;
    if (TouchInput.wheelY){
  const p = this.toLocal(new PIXI.Point(TouchInput.x, TouchInput.y));
  const r = this._gridRect(); 
  const inGrid = (p.x>=r.x && p.x<=r.x+r.width && p.y>=r.y && p.y<=r.y+r.height);
  if (inGrid){
    if (TouchInput.wheelY>0) this._scrollBy && this._scrollBy(1);
    else if (TouchInput.wheelY<0) this._scrollBy && this._scrollBy(-1);
    TouchInput._wheelY = 0;
    $gameTemp._vsSGI_swallow = true;
  }
}
    if (this._processSGIScrollDrag) this._processSGIScrollDrag();
  };
})();

/* ================== Guard close while SHOP ====================== */
(function(){
  'use strict';
  const _close = Scene_Map.prototype.closeSGI;
  if (typeof _close === 'function'){
    Scene_Map.prototype.closeSGI = function(){
      try{
        if (this._hold && this._hold.it){
          SoundManager.playBuzzer?.();
          return; 
        }
      }catch(_){}
      return _close.apply(this, arguments);
    };
  }
})();
// === New: Combine FX === 
(function(){
  "use strict";
  if (typeof Sprite_SGI !== "function" || typeof PIXI === "undefined") return;
  const FX = {
    innerColor: 0xFFD166, shockColor: 0xFFFFFF, 
    ringLife: 60, ringWidth: 2,
    burstParts: 18, partLife: 60,
    shockLife: 60, shockWidth: 10, shockAlpha: 0.35
  };
  let __lastG = {x:0, y:0};

  function ensureFxLayer(ui){
    if (!ui._vsFxLayer){
      ui._vsFxLayer = new PIXI.Container();
      if (ui.sortableChildren !== undefined) ui.sortableChildren = true;
      ui._vsFxLayer.zIndex = 99999;
      ui.addChild(ui._vsFxLayer);
    }
    if (!Array.isArray(ui._vsFxNodes)) ui._vsFxNodes = [];
  }

  function readGlobalPointer(){
    let p = null;
    if (typeof TouchInput !== "undefined"){
      if (TouchInput.x !== 0 || TouchInput.y !== 0) {
        p = {x:TouchInput.x, y:TouchInput.y};
      }
    }
    if (!p) {
      try{
        const app = (Graphics && (Graphics.app || Graphics._app));
        const inter = app && app.renderer && app.renderer.plugins && app.renderer.plugins.interaction;
        const mg = inter && inter.mouse && inter.mouse.global;
        if (mg && isFinite(mg.x) && isFinite(mg.y) && (mg.x !== 0 || mg.y !== 0)){
          p = {x:mg.x, y:mg.y};
        }
      }catch(_){}
    }
    if (p) { __lastG.x = p.x; __lastG.y = p.y; return new PIXI.Point(p.x, p.y); }
    return new PIXI.Point(__lastG.x, __lastG.y);
  }

  function toLocal(ui, globalPt){
    try{
      if (ui && ui.worldTransform && typeof ui.worldTransform.applyInverse === "function"){
        const out = new PIXI.Point(); ui.worldTransform.applyInverse(globalPt, out); return out;
      }
    }catch(_){}
    try{
      if (ui && ui.parent && typeof ui.parent.toLocal === "function") return ui.parent.toLocal(globalPt);
    }catch(_){}
    try{
      if (ui && typeof ui.toLocal === "function") return ui.toLocal(globalPt);
    }catch(_){}
    return new PIXI.Point(globalPt.x||0, globalPt.y||0);
  }

  function clamp01(v){ return v<0?0:(v>1?1:v); }
  function spawnFxGroup(ui, localPt){
    ensureFxLayer(ui);
    const grp = new PIXI.Container();
    grp.x = localPt.x;
    grp.y = localPt.y;
    grp.followMouse = true;
    grp.life = Math.max(FX.ringLife, FX.shockLife, FX.partLife);
    ui._vsFxLayer.addChild(grp);
    const ring = new PIXI.Graphics();
    ring.__kind = "ring";
    ring.lineStyle(FX.ringWidth, FX.innerColor, 1);
    ring.drawCircle(0, 0, 8);
    ring.alpha = 1.0;
    ring.life = FX.ringLife|0;
    grp.addChild(ring);
    const shock = new PIXI.Graphics();
    shock.__kind = "shock";
    shock.lineStyle(FX.shockWidth, FX.shockColor, FX.shockAlpha);
    shock.drawCircle(0, 0, 10);
    shock.alpha = 1.0;
    shock.life = FX.shockLife|0;
    grp.addChild(shock);
    for (let i=0;i<FX.burstParts;i++){
      const dot = new PIXI.Graphics();
      dot.__kind = "part";
      dot.beginFill(FX.innerColor, 1);
      dot.drawCircle(0, 0, 2);
      if (dot.endFill) dot.endFill();
      dot.life = FX.partLife|0;
      const ang = Math.random()*Math.PI*2;
      const sp  = 1.6 + Math.random()*1.4;
      dot.vx = Math.cos(ang)*sp; dot.vy = Math.sin(ang)*sp;
      dot.drag = 0.92; dot.gravity = 0.02;
      grp.addChild(dot);
    }
    ui._vsFxNodes.push({ kind:"group", g:grp });
  }

  const _dropToGrid__FX = Sprite_SGI.prototype._dropToGrid;
  Sprite_SGI.prototype._dropToGrid = function(target){
    const isComb = !!(this && this.drag && this.drag.kind === "combine");
    const globalPt = readGlobalPointer();         
    const localPt  = toLocal(this, globalPt);    
    const ok = _dropToGrid__FX.apply(this, arguments);
    if (ok && isComb){
      try { spawnFxGroup(this, localPt); } catch(_){}
    }
    return ok;
  };

  (function(){
    const _upd = Sprite_SGI.prototype.update;
    Sprite_SGI.prototype.update = function(){
      _upd.call(this);
      ensureFxLayer(this);
      const nodes = this._vsFxNodes; if (!Array.isArray(nodes)) return;
      for (let i=nodes.length-1; i>=0; i--){
        const node = nodes[i]; const grp = node && node.g;
        if (!grp || !grp.parent){ nodes.splice(i,1); continue; }
        try{
          if (grp.followMouse){
            const gpGlobal = readGlobalPointer();
            if (gpGlobal.x !== 0 || gpGlobal.y !== 0) {
              const gp = toLocal(this, gpGlobal);
              if (isFinite(gp.x) && isFinite(gp.y)) { grp.x = gp.x; grp.y = gp.y; }
            }
          }
          for (let j=grp.children.length-1; j>=0; j--){
            const g = grp.children[j]; if (!g) { grp.removeChild(g); continue; }
            const kind = g.__kind;
            if (kind === "ring"){
              const T = Math.max(1, FX.ringLife|0); const k = clamp01((g.life|0)/T);
              g.scale.x += 0.06; g.scale.y += 0.06;
              g.alpha = k; g.life = (g.life|0) - 1;
              if (!g.life || g.life<=0) { grp.removeChild(g); }
            } else if (kind === "shock"){
              const T = Math.max(1, FX.shockLife|0); const k = clamp01((g.life|0)/T);
              g.clear();
              const newW = Math.max(1, FX.shockWidth*(0.25+0.75*k));
              g.lineStyle(newW, FX.shockColor, FX.shockAlpha*k);
              const cell = (this && this.size) ? this.size : 32;
              g.drawCircle(0, 0, 10 + (1 - k) * Math.max(24, cell));
              g.life = (g.life|0) - 1;
              if (!g.life || g.life<=0) { grp.removeChild(g); }
            } else if (kind === "part"){
              g.x += g.vx; g.y += g.vy;
              g.vx *= g.drag; g.vy = g.vy * g.drag + g.gravity;
              const T = Math.max(1, FX.partLife|0); const k = clamp01((g.life|0)/T);
              g.alpha = k; g.life = (g.life|0) - 1;
              if (!g.life || g.life<=0) { grp.removeChild(g); }
            }
          }
          grp.life = (grp.life|0) - 1;
          if (grp.children.length===0 || grp.life<=0){
            if (grp.parent) grp.parent.removeChild(grp);
            nodes.splice(i,1);
          }
        }catch(_){
          if (grp && grp.parent) grp.parent.removeChild(grp);
          nodes.splice(i,1);
        }
      }
    };
  })();
  // === End: Combine FX ===
  // === New: Fade open/close === 
(function(){
  'use strict';
  if (window.__VS_SGI_FADE_V2__) return;
  window.__VS_SGI_FADE_V2__ = true;
  const LERP=(a,b,t)=>a+(b-a)*t;
  const CLAMP=(x,a,b)=>x<a?a:(x>b?b:x);
  function ensureDim(sc){
    try{
      if (!sc._vsDim || !sc._vsDim.bitmap){
        const gw = Graphics.width  || Graphics.boxWidth  || 816;
        const gh = Graphics.height || Graphics.boxHeight || 624;
        const sp = new Sprite(new Bitmap(gw, gh));
        sp.bitmap.fillRect(0,0,gw,gh,'#000000');
        sp.opacity = 0;
        sp.visible = false;
        sc._vsDim = sp;
        if (sc.addChildAt) sc.addChildAt(sp, 0); else sc.addChild(sp);
      }
    }catch(_){}
  }
  function setDim(sc, v){
    try{
      if (!sc._vsDim) return;
      sc._vsDim.visible = v>0;
      sc._vsDim.opacity = Math.round(v);
    }catch(_){}
  }
  function othersVisible(sc){
  return !!(
    (sc._vsList  && sc._vsList.visible)  ||
    (sc._vsChest && sc._vsChest.visible) ||
    (sc._vsSGC   && sc._vsSGC.visible)  
  );
}

  function beginFX(sc, ui, mode){
    const already = !!sc._sgiFX;
    if (!already){
      ensureDim(sc);
      sc._sgiFX = { ui, t:(mode==='in'?0:1), mode, dur:12 };
      if (mode==='in'){ ui.scale.x=ui.scale.y=0.92; ui.opacity=0; }
    }else{
      sc._sgiFX.mode = mode;
    }
  }

  const _SM_update = Scene_Map.prototype.update;
  Scene_Map.prototype.update = function(){
    _SM_update.call(this);
    const inv = this._vsSGI;
    const fx  = this._sgiFX;
    if (inv && fx && fx.ui === inv){
      const step = 1/Math.max(1, fx.dur||12);
      fx.t += (fx.mode==='in' ? step : -step);
      const k = CLAMP(fx.t, 0, 1);
      try{
        const s = LERP(0.92, 1.00, k);
        inv.scale.x = inv.scale.y = s;
        inv.opacity = Math.floor(255*k);
      }catch(_){}
      try{
        ensureDim(this);
        if (othersVisible(this)){
          this._vsDim.visible = true;
          if ((this._vsDim.opacity|0) < 160) this._vsDim.opacity = 160;
        }else{
          setDim(this, 160*k);
        }
      }catch(_){}
      const doneIn  = (fx.mode==='in'  && fx.t>=1);
      const doneOut = (fx.mode==='out' && fx.t<=0);
      if (doneIn || doneOut){
        if (doneOut){
          try{
            inv.visible = false;
            if (TouchInput.clear) TouchInput.clear();
          }catch(_){}
        }
        this._sgiFX = null;
      }
    }
    try{
      const d=this._vsDim;
      if (inv && inv.visible && othersVisible(this)){
        if (!d.visible) d.visible = true;
        if ((d.opacity|0) < 160) d.opacity = 160;
      }
    }catch(_){}
  };

  const _openSGI = Scene_Map.prototype.openSGI;
  if (_openSGI){
    Scene_Map.prototype.openSGI = function(){
      const r = _openSGI.apply(this, arguments);
      try{
        const ui = this._vsSGI;
        if (ui){
          ui.visible = true;
          ui._closing = false;
          try{ ui._hideTooltip && ui._hideTooltip(); }catch(_){ }
          beginFX(this, ui, 'in');
        }
      }catch(_){}
      return r;
    }
  }
  const _closeSGI = Scene_Map.prototype.closeSGI;
if (_closeSGI){
  Scene_Map.prototype.closeSGI = function(){
    try{
      const ui0 = this._vsSGI;
      if (ui0 && ui0.drag && (ui0.drag.kind === 'hold' || ui0.drag.kind === 'combine')){
        if (window.SoundManager?.playBuzzer) SoundManager.playBuzzer();
        if (TouchInput.clear) TouchInput.clear();
        return;
      }
      if (ui0 && ui0.drag){
        if (ui0.drag.kind === 'hold') ui0._cancelHoldRefund?.();
        else ui0._cancelDrag?.();
      }
    }catch(_){}
    try{
      if ($gameSystem && $gameSystem._vsChest_open && this.closeChest){
        this.closeChest();
        return;
      }
    }catch(_){}
    const ui = this._vsSGI;
    if (ui && ui.visible){
      try{
        if (ui._tgtWin && ui._tgtWin.visible) ui._tgtClose && ui._tgtClose();
        if (ui._ctxWin && ui._ctxWin.visible) ui._ctxClose && ui._ctxClose();
      }catch(_){}
      $gameTemp._vsSGI_ctxOn = false;
      $gameTemp._vsSGI_tgtOn = false;
      ui._closing = true;
      try{ ui._hideTooltip && ui._hideTooltip(); }catch(_){ }
      try{
        if (this._vsList && this._vsList.visible && window.$gameTemp){
          $gameTemp._vsSGI_closeSilent = true;
        }
      }catch(_){}
      _vsSE_close && _vsSE_close();
      beginFX(this, ui, 'out');
      return;
    }
    return _closeSGI.apply(this, arguments);
  }
}
})();
  // === End: Fade open/close === 
// === New: HOTBAR=======
(function(){
  "use strict";
  if (typeof Scene_Map === "undefined" || typeof PIXI === "undefined") return;
  const __HB_PN = (function(){try{
    const s=(document.currentScript&&document.currentScript.src)||"";
    const m=s.match(/([^\/]+)\.js$/i); return m? m[1] : "VS221_InventoryGridDragDrop";
  }catch(_){ return "VS221_InventoryGridDragDrop"; }})();
  const __HB_PARAMS = PluginManager.parameters(__HB_PN)||{};
  const __HB_SLOTS  = (function(n){ n=Number(n||8)|0; return Math.max(1,Math.min(12,n)); })(__HB_PARAMS["Slots"]);
  // --- Custom Hotbar ---
  function hb_parseColor(hexString, defaultValue) {
    try {
      return parseInt(String(hexString || defaultValue).replace('#', ''), 16);
    } catch(e) {
      return parseInt(String(defaultValue).replace('#', ''), 16);
    }
  }
  function hb_parseNum(val, defaultValue) {
    const n = Number(val);
    return isNaN(n) ? defaultValue : n;
  }
  const _HB_BG_C    = hb_parseColor(__HB_PARAMS["hotbarBgColor"], '#0F1A24');
  const _HB_BG_A    = hb_parseNum(__HB_PARAMS["hotbarBgAlpha"], 0.50);
  const _HB_BRD_C   = hb_parseColor(__HB_PARAMS["hotbarBorderColor"], '#FFFFFF');
  const _HB_BRD_A   = hb_parseNum(__HB_PARAMS["hotbarBorderAlpha"], 0.95);
  const _HB_BRD_T   = hb_parseNum(__HB_PARAMS["hotbarBorderThick"], 2);
  const _HB_GLOW_C  = hb_parseColor(__HB_PARAMS["hotbarGlowColor"], '#66CCFF');
  const _HB_ACT_T   = hb_parseNum(__HB_PARAMS["hotbarActiveThick"], 1);
  const _HB_SLOT_IMG = String(__HB_PARAMS["hotbarSlotImage"] || "");
  if (window.Input && Input.keyMapper){
    const km = Input.keyMapper;
    const map = [
      49,50,51,52,53,54,55,56, 
      57,                      
      48,                    
      189,                   
      187                  
    ];
    for (let i=0;i<__HB_SLOTS;i++){
      km[ map[i] ] = "sgi_hb"+(i+1);
    }
    const useKeyStr = String(__HB_PARAMS["useActiveButton"] || "").trim().toLowerCase();
    if (useKeyStr) {
      let code = null;
      if (useKeyStr === 'space') code = 32;
      else if (useKeyStr === 'tab') code = 9;
      else if (useKeyStr.length === 1) code = useKeyStr.toUpperCase().charCodeAt(0);
      if (code !== null) km[code] = "vs_sgi_hb_use";
    }
  }
  
  const ZS = { HOTBAR: 20, HAND: 19 };
  const HB = {
    COUNT: __HB_SLOTS, 
    SIZE:40, 
    PAD:8,   
    BG_COLOR: _HB_BG_C,
    BG_ALPHA: _HB_BG_A,
    BORDER_COLOR: _HB_BRD_C,
    BORDER_ALPHA: _HB_BRD_A,
    BORDER_THICK: _HB_BRD_T,
    GLOW_COLOR: _HB_GLOW_C,
    GLOW_ALPHA: _HB_BRD_A, 
    ACTIVE_EXTRA_THICK: _HB_ACT_T,
    SLOT_IMAGE: _HB_SLOT_IMG,
    ERR_COLOR:0xFF5566, ERR_ALPHA:0.95, ERROR_FLASH_FRAMES:14,
    KEY_TEXT:0xFFFFFF, KEY_BG:0x000000, KEY_BG_ALPHA:0.85,
    HOLD_SCALE:1.25, HOLD_OFFSET_Y:48,
    CLICK_MAX_DIST:6, CLICK_MAX_FRAMES:20,
    PLAYER_OVER_HB_DIM:0.70
  };

  const SYS={
    ensure(){
      if (!$gameSystem) return;
      if (!$gameSystem._sgiHotbar){
        const totalW=HB.COUNT*HB.SIZE+(HB.COUNT-1)*HB.PAD;
        const x0=Math.floor(Graphics.width/2-totalW/2);
        const y0=Graphics.height-HB.SIZE-8; //EDIT HERE Hotbar
        $gameSystem._sgiHotbar={
          pos:Array.from({length:HB.COUNT},(_,i)=>({x:x0+i*(HB.SIZE+HB.PAD),y:y0})),
          bind:Array.from({length:HB.COUNT},()=>null),
          active:-1
        };
      }else{
        const d=$gameSystem._sgiHotbar;
        if (d.pos.length!==HB.COUNT || d.bind.length!==HB.COUNT){
          const totalW=HB.COUNT*HB.SIZE+(HB.COUNT-1)*HB.PAD;
          const x0=Math.floor(Graphics.width/2-totalW/2);
          const y0=Graphics.height-HB.SIZE-28;
          d.pos = Array.from({length:HB.COUNT},(_,i)=> d.pos[i]||{x:x0+i*(HB.SIZE+HB.PAD),y:y0});
          d.bind= Array.from({length:HB.COUNT},(_,i)=> d.bind[i]||null);
          if (d.active>=HB.COUNT) d.active=-1;
        }
      }
    },
    data(){ this.ensure(); return $gameSystem._sgiHotbar; },
    pos(i){ return this.data().pos[i]; },
    bind(i){ return this.data().bind[i]; },
    setBind(i,b){ this.data().bind[i]=b; },
    clear(i){ this.data().bind[i]=null; if (this.data().active===i) this.data().active=-1; },
    setActive(i){ this.data().active=i; },
    clearActive(){ this.data().active=-1; }
  };

  function refToDB(ref){
    if (!ref) return null;
    if (ref.t==='i') return $dataItems[ref.id];
    if (ref.t==='w') return $dataWeapons[ref.id];
    if (ref.t==='a') return $dataArmors[ref.id];
    return null;
  }
  function sameRef(a,b){ return !!(a&&b&&a.t===b.t&&a.id===b.id); }
  function note(o){ return (o&&typeof o.note==="string")?o.note:""; }
  function nums(s){ return String(s).split(/[,\s]+/).map(v=>Number(v.trim())).filter(n=>Number.isFinite(n)&&n>=0); }
  function getTagNum(n, key){ const m=n.match(new RegExp(`<\\s*${key}\\s*:\\s*([^>]+)>`,'i')); if(!m) return null; const lst=nums(m[1]); return lst.length?lst[0]:null; }
  function parseHB(obj){
    if (!obj) return null; const n=note(obj);
    let m=n.match(/<\s*hotbarceicon\s*:\s*([^>]+)>/i);
    if (m){ const [a,b,c]=nums(m[1]); return {kind:"ceicon",a,b,c, scale:getTagNum(n,"hotbarIconScale"), oy:getTagNum(n,"hotbarIconY")}; }
    m=n.match(/<\s*hotbarswitchicon\s*:\s*([^>]+)>/i);
    if (m){ const [a,b,c]=nums(m[1]); return {kind:"swicon",a,b,c, scale:getTagNum(n,"hotbarIconScale"), oy:getTagNum(n,"hotbarIconY")}; }
    m=n.match(/<\s*hotbarcenow\s*:\s*([^>]+)>/i);
    if (m){ const [x]=nums(m[1]); return {kind:"cenow",x}; }
    m=n.match(/<\s*hotbarswitchnow\s*:\s*([^>]+)>/i);
    if (m){ const [x]=nums(m[1]); return {kind:"swnow",x}; }
    return null;
  }

  function runCE(id){ if (id>0) $gameTemp.reserveCommonEvent(id); }
  function pulseSW(id){ if (id>0) $gameSwitches.setValue(id,true); }
  if (typeof Utils !== "undefined" && Utils.RPGMAKER_NAME === "MV") {
      const _Game_Temp_initialize = Game_Temp.prototype.initialize;
      Game_Temp.prototype.initialize = function() {
          _Game_Temp_initialize.call(this);
          this._vs221_ceQueue = [];
      };
      const _Game_Temp_reserveCommonEvent = Game_Temp.prototype.reserveCommonEvent;
      Game_Temp.prototype.reserveCommonEvent = function(commonEventId) {
          if (this._commonEventId > 0 && this._commonEventId !== commonEventId) {
              this._vs221_ceQueue = this._vs221_ceQueue || [];
              this._vs221_ceQueue.push(commonEventId);
          } else {
              _Game_Temp_reserveCommonEvent.call(this, commonEventId);
          }
      };
      const _Game_Temp_clearCommonEvent = Game_Temp.prototype.clearCommonEvent;
      Game_Temp.prototype.clearCommonEvent = function() {
          _Game_Temp_clearCommonEvent.call(this);
          if (this._vs221_ceQueue && this._vs221_ceQueue.length > 0) {
              this.reserveCommonEvent(this._vs221_ceQueue.shift());
          }
      };
  }

  function makeIconSpriteFromDB(obj){
    const bit = ImageManager.loadSystem("IconSet");
    const iw=32, ih=32, ii=(obj.iconIndex|0);
    const sx=(ii%16)*iw, sy=Math.floor(ii/16)*ih;
    const sp=new Sprite(bit); sp.setFrame(sx,sy,iw,ih); sp.anchor.set(0.5);
    return sp; 
  }
  function slotIcon(ref){
    const obj=refToDB(ref); if(!obj) return null;
    const sp=makeIconSpriteFromDB(obj);
    sp.scale.set(HB.SIZE/32,HB.SIZE/32);
    sp.position.set(HB.SIZE/2,HB.SIZE/2);
    return sp;
  }
  function _hbCountForRef(ref){
  const obj = refToDB(ref);
  if (!obj || !$gameParty) return 0;
  return $gameParty.numItems(obj) | 0; 
}
  function shrinkFx(scene,gx,gy,obj){
    const sp=makeIconSpriteFromDB(obj); if(!sp) return;
    sp.position.set(gx,gy); sp.scale.set(1,1); sp.alpha=1; sp.zIndex=ZS.HOTBAR+2; sp._life=14;
    scene.addChild(sp); scene._sgiHB_fx=scene._sgiHB_fx||[]; scene._sgiHB_fx.push(sp); scene.sortChildren?.();
  }
  function tickFx(scene){
    const ls=scene._sgiHB_fx; if(!ls||!ls.length) return;
    for (let i=ls.length-1;i>=0;i--){
      const sp=ls[i]; sp._life--; const k=Math.max(0,sp._life/14);
      sp.scale.set(0.2+0.8*k); sp.alpha=k;
      if (sp._life<=0){ sp.parent?.removeChild(sp); ls.splice(i,1); }
    }
  }

  // ---------- Hotbar UI ----------
  function drawBox(g, mode, isCdOverlay) {
    const glow = (mode === 'hover' || mode === 'active');
    const bc = mode === 'error' ? HB.ERR_COLOR : (glow ? HB.GLOW_COLOR : HB.BORDER_COLOR);
    const ba = mode === 'error' ? HB.ERR_ALPHA : (glow ? HB.GLOW_ALPHA : HB.BORDER_ALPHA);
    const th = HB.BORDER_THICK + (mode === 'active' ? HB.ACTIVE_EXTRA_THICK : 0);
    g.clear(); 
    if (HB.SLOT_IMAGE) {
        if (!g._backgroundSprite) {
            g._backgroundSprite = new PIXI.Sprite();
            g.addChild(g._backgroundSprite);
        }
        const img = ImageManager.loadSystem(HB.SLOT_IMAGE);
            if (img.isReady()) {
                g._backgroundSprite.texture = new PIXI.Texture(img.baseTexture);
                g._backgroundSprite.width = HB.SIZE;
                g._backgroundSprite.height = HB.SIZE;
                g._backgroundSprite.visible = true; 
                if (isCdOverlay) {
                  g._backgroundSprite.tint = 0x000000;
                  g._backgroundSprite.alpha = 0.65;
                }
        } else {
            g._backgroundSprite.visible = false;
            g.beginFill(isCdOverlay ? 0x000000 : HB.BG_COLOR, isCdOverlay ? 0.65 : HB.BG_ALPHA);
            g.drawRoundedRect(0, 0, HB.SIZE, HB.SIZE, 8);
            g.endFill?.();
            img.addLoadListener(() => {
                    if (g && g._backgroundSprite && !g._destroyed && !g._backgroundSprite._destroyed) { 
                        g._backgroundSprite.texture = new PIXI.Texture(img.baseTexture);
                        g._backgroundSprite.width = HB.SIZE;
                        g._backgroundSprite.height = HB.SIZE;
                        g._backgroundSprite.visible = true;
                        if (isCdOverlay) {
                          g._backgroundSprite.tint = 0x000000;
                          g._backgroundSprite.alpha = 0.65;
                        } else {
                          g.lineStyle(th, bc, ba);
                          g.drawRoundedRect(0, 0, HB.SIZE, HB.SIZE, 8);
                        }
                }
            });
        }
    } else {
        if (g._backgroundSprite) g._backgroundSprite.visible = false; 
        g.beginFill(isCdOverlay ? 0x000000 : HB.BG_COLOR, isCdOverlay ? 0.65 : HB.BG_ALPHA);
        g.drawRoundedRect(0, 0, HB.SIZE, HB.SIZE, 8);
        g.endFill?.();
    }
    if (!isCdOverlay) {
      g.lineStyle(th, bc, ba);
      g.drawRoundedRect(0, 0, HB.SIZE, HB.SIZE, 8);
    }
}
function keyCap(i){
  const map=['1','2','3','4','5','6','7','8','9','0','-','='];
  const s=map[i-1]||String(i);
  const c=new PIXI.Container();
  const bg=new PIXI.Graphics();
  bg.beginFill(HB.KEY_BG,HB.KEY_BG_ALPHA); bg.drawRoundedRect(0,0,14,14,3); bg.endFill?.(); c.addChild(bg);
  const t=new PIXI.Text(s,{
    fontFamily:(window.Window_Base && Window_Base.prototype.standardFontFace) ? Window_Base.prototype.standardFontFace() : "GameFont",
    fontSize:11,fontWeight:"bold",fill:HB.KEY_TEXT, 
    stroke:0x000000,strokeThickness:3
  });
  t.resolution=2; t.anchor.set(0.5,0.5); t.position.set(7,7); c.addChild(t);
  c.position.set(2,2); return c;
}

  class Sprite_SGI_Hotbar extends PIXI.Container{
    constructor(){
      super(); this.zIndex=ZS.HOTBAR; this.interactive=true; this.sortableChildren=true;
      this._slots=[]; this._hover=-1; this._err=-1; this._errUntil=0; this._err2=null;
      this._union=new PIXI.Graphics(); this._union.beginFill(0,0.00001); this._union.drawRect(0,0,1,1); this.addChild(this._union);
      this.create(); this.updateUnion();
    }
    updateUnion(){
      let minx=1e9,miny=1e9,maxx=-1e9,maxy=-1e9;
      for(let i=0;i<HB.COUNT;i++){ const p=SYS.pos(i); minx=Math.min(minx,p.x); miny=Math.min(miny,p.y); maxx=Math.max(maxx,p.x+HB.SIZE); maxy=Math.max(maxy,p.y+HB.SIZE); }
      const pad=6; this._union.position.set(minx-pad,miny-pad); this._union.clear(); this._union.beginFill(0,0.00001); this._union.drawRect(0,0,(maxx-minx)+pad*2,(maxy-miny)+pad*2);
    }
    create(){
  this.removeChildren(); this.addChild(this._union); this._slots.length=0;
  for (let i=0;i<HB.COUNT;i++){
    const c=new PIXI.Container(); c.interactive=true; c.cursor="pointer"; c._i=i;
    c._bg=new PIXI.Graphics(); drawBox(c._bg,'normal'); c.addChild(c._bg);
    c._icon=null;
    c._cdLayer = new PIXI.Container();
    c._cdDark = new PIXI.Graphics();
    drawBox(c._cdDark, 'normal', true); 
    c._cdMask = new PIXI.Graphics();
    c._cdLayer.addChild(c._cdDark);
    c._cdLayer.mask = c._cdMask;
    c._cdLayer.visible = false;
    c._cdText = new PIXI.Text("", {
      fontFamily: (window.Window_Base && Window_Base.prototype.standardFontFace) ? Window_Base.prototype.standardFontFace() : "GameFont",
      fontSize: 16,
      fontWeight: "bold",
      fill: 0xFFFFFF,
      stroke: 0x000000,
      strokeThickness: 3
    });
    c._cdText.anchor.set(0.5, 0.5);
    const cdOff = S().cdTextOffset || {x:0, y:0};
    c._cdText.position.set(HB.SIZE / 2 + cdOff.x, HB.SIZE / 2 + cdOff.y);
    c._cdText.visible = false;
    c.addChild(c._cdLayer);
    c.addChild(c._cdMask);
    c.addChild(c._cdText);
    c._key=keyCap(i+1); c.addChild(c._key);
    const num = new PIXI.Text("", {
      fontFamily: "Arial",
      fontSize: 13,
      fontWeight: "bold",
      fill: 0xFFFFFF,
      stroke: 0x000000,
      strokeThickness: 3
    });
    num.resolution = 2;
    num.anchor.set(1,1);
    num.position.set(HB.SIZE - 1, HB.SIZE - 1);
    c._num = num; c.addChild(num);
    c.hitArea=new PIXI.Rectangle(0,0,HB.SIZE,HB.SIZE); c._down=null;
    c.on("pointerdown",(e)=>{ const lp=e.data.getLocalPosition(c); c._down={x:lp.x,y:lp.y,f:Graphics.frameCount,id:e.data.pointerId}; e.stopPropagation?.(); });
    c.on("pointerup",(e)=>{ if(!c._down) return; const lp=e.data.getLocalPosition(c);
      const dx=lp.x-c._down.x,dy=lp.y-c._down.y,dist=Math.hypot(dx,dy),df=Graphics.frameCount-c._down.f; const same=e.data.pointerId===c._down.id; c._down=null;
      if(!same) return; if(df<=HB.CLICK_MAX_FRAMES && dist<=HB.CLICK_MAX_DIST){
        const sc=SceneManager._scene;
        const inv=window.__SGI_INSTANCE__;
        if(inv && inv.visible){
            if(sc && SYS.bind(i)) sc._sgiHB_unbind(i);
        }
      }
    });
    this.addChild(c); this._slots.push(c);
  }
  this.redrawAll();}
  redrawAll(){
  this._err = -1; this._err2 = null; this._errUntil = 0; 
  for (let i=0;i<HB.COUNT;i++) this.redraw(i);
  this.updateUnion();}
  redraw(i){
  const s=this._slots[i]; if(!s) return;
  const p=SYS.pos(i); s.position.set(p.x,p.y);
  if (s._icon){ s.removeChild(s._icon); s._icon=null; }
  const ref=SYS.bind(i);
  if (ref){
  const ic=slotIcon(ref);
  if (ic){ s._icon=ic; s.addChildAt(ic,1); }
  }
  if (s._num){
    const n = ref
      ? (typeof _hbCountForRef === 'function'
          ? _hbCountForRef(ref)
          : (function(){ const obj=refToDB(ref); return obj ? ($gameParty.numItems(obj)|0) : 0; })())
      : 0;
    s._num.text = (n > 1 ? String(n) : "");
  }
  const mode=(i===SYS.data().active)?'active'
            :(i===this._hover?'hover'
            :(i===this._err && Graphics.frameCount<this._errUntil?'error':'normal'));
    drawBox(s._bg,mode);}
    hoverAt(gx,gy){
      const p=this.toLocal(new PIXI.Point(gx,gy)); let idx=-1;
      for (let i=0;i<HB.COUNT;i++){ const r=SYS.pos(i); if (p.x>=r.x&&p.x<=r.x+HB.SIZE&&p.y>=r.y&&p.y<=r.y+HB.SIZE){ idx=i; break; } }
      if (idx!==this._hover){ const old=this._hover; this._hover=idx; if(old>=0) this.redraw(old); if(idx>=0) this.redraw(idx); }
    }
    pulseErrorTwice(i){
    if (this._err === i && Graphics.frameCount < this._errUntil){
    this._err2 = { i, at: this._errUntil + 2 };
    return;
  }
  if (this._err >= 0 && this._err !== i){
    const old = this._err;
    this._err = -1;
    this._errUntil = 0;
    this._err2 = null;
    this.redraw(old);}
  this._err = i;
  this._errUntil = Graphics.frameCount + HB.ERROR_FLASH_FRAMES;
  this.redraw(i);
  this._err2 = { i, at: this._errUntil + 2 };}
  tickError(){ if (this._err2 && Graphics.frameCount>=this._err2.at){ this._err=this._err2.i; this._errUntil=Graphics.frameCount+HB.ERROR_FLASH_FRAMES; this._err2=null; this.redraw(this._err); }
                 if (this._err>=0 && Graphics.frameCount>=this._errUntil){ const i=this._err; this._err=-1; this.redraw(i); } }
  updateCooldowns() {
    for (let i = 0; i < HB.COUNT; i++) {
      const c = this._slots[i];
      if (!c) continue;
      const ref = SYS.bind(i);
      const it = refToDB(ref);
      let cd = null;
      if (it && window.SGI_getCooldown) {
          cd = SGI_getCooldown(it);
      }
      if (cd && c._cdLayer && c._cdMask && c._cdText) {
          c._cdLayer.visible = true;
          c._cdText.visible = true;
          const ratio = Math.min(1, Math.max(0, cd.remain / cd.max));
          c._cdMask.clear();
          c._cdMask.beginFill(0xFFFFFF);
          const startY = HB.SIZE * (1 - ratio);
          c._cdMask.drawRect(0, startY, HB.SIZE, HB.SIZE - startY);
          c._cdMask.endFill();
          
          let sec = (cd.remain / 60).toFixed(1);
          if (sec.endsWith('.0')) sec = sec.slice(0, -2);
          c._cdText.text = sec + "s";
      } else {
          if (c._cdLayer) c._cdLayer.visible = false;
          if (c._cdText) c._cdText.visible = false;
      }
    }
  }
}

  // ---------- Scene glue ----------
(function(){
  const _start=Scene_Map.prototype.start;
  Scene_Map.prototype.start=function(){
    _start.apply(this,arguments); 
    SYS.ensure(); 
    this.sortableChildren = true;
    if (!this._sgiHotbar){
      this._sgiHotbar = new Sprite_SGI_Hotbar();
      const wl = this._windowLayer;
      if (wl && this.getChildIndex){
        const idxWL = this.getChildIndex(wl);
        this.addChildAt(this._sgiHotbar, Math.max(0, idxWL)); 
        this._sgiHotbar.zIndex = wl.zIndex || 0;            
      }else{
        this.addChild(this._sgiHotbar);
        this._sgiHotbar.zIndex = 0;
      }
    }else{
      this._sgiHotbar.redrawAll();
      const wl = this._windowLayer;
      if (wl && this.getChildIndex){
        const idxWL = this.getChildIndex(wl);
        const cur   = this.getChildIndex(this._sgiHotbar);
        if (cur > idxWL){ 
          this.addChildAt(this._sgiHotbar, idxWL);
        }
        this._sgiHotbar.zIndex = wl.zIndex || 0;
      }
    }
    if (!this._sgiHBHand || this._sgiHBHand.destroyed){
      const hand=new PIXI.Container(); 
      hand.visible=false; 
      hand.zIndex=ZS.HAND; 
      hand._icon=null; 
      hand._scalePct=100; 
      hand._oy=0;
      this._sgiHBHand=hand; 
      this.addChild(hand);
    }else{
      this._sgiHBHand.zIndex=ZS.HAND;
    }
    const act=SYS.data().active;
    this._sgiHB_updateHand(act>=0?SYS.bind(act):null);
    this._sgiHB_adjustZ=()=>{
      const inv  = window.__SGI_INSTANCE__;
      const hand = this._sgiHBHand;
      if (inv && hand && inv.parent){
        const p = inv.parent;
        if (hand.parent !== p){
          hand.parent?.removeChild?.(hand);
          p.addChild(hand);
        }
        const idxInv = p.getChildIndex(inv);
        const newIdx = Math.max(0, idxInv - 1);
        try{ p.setChildIndex(hand, newIdx); }catch(_){}
        hand.zIndex = 0;
        p.sortChildren?.(); 
      }else if(hand){
        hand.zIndex = ZS.HAND;
        this.sortChildren?.();
      }
    };
    this._sgiHB_adjustZ();
    this._sgiHB_prevInvVis = !!(window.__SGI_INSTANCE__ && window.__SGI_INSTANCE__.visible);
    const wantVis = !!($gameSystem ? $gameSystem._vsHBVisible : true);
    if (this._sgiHotbar){ 
      this._sgiHotbar.alpha   = wantVis ? 1.0 : 0.0; 
      this._sgiHotbar.visible = wantVis; 
    }
    this._sgiHB_fadeK = wantVis ? 1.0 : 0.0;
  };

Scene_Map.prototype._sgiHB_beginFade = function(show){
  const hb = this._sgiHotbar; if (!hb) return;
  if (show){ 
    hb.visible = true; 
    return;
  }
  try{
    const inv = window.__SGI_INSTANCE__;
    try{ inv && inv._cancelDrag && inv._cancelDrag(); }catch(_){}
    const d = (typeof SYS!=="undefined" && SYS.data) ? SYS.data() : null;
    if (d && d.active!=null && d.active>=0){
      try{
        const ref  = SYS.bind(d.active);
        const obj  = refToDB(ref);
        const meta = parseHB(obj);
        if (meta && (meta.kind==="ceicon"||meta.kind==="swicon")){
          if (meta.kind==="ceicon" && meta.c) runCE(meta.c);
          else if (meta.kind==="swicon" && meta.c) pulseSW(meta.c);
        }
      }catch(_){}
      try{ SYS.clearActive(); }catch(_){}
    }
    try{ this._sgiHB_updateHand && this._sgiHB_updateHand(null); }catch(_){}
    try{ this._sgiHBHand && (this._sgiHBHand.visible = false); }catch(_){}
    try{ this._sgiHB_clearTagOverlay && this._sgiHB_clearTagOverlay(); }catch(_){}
    try{ this._sgiHotbar && this._sgiHotbar.redrawAll && this._sgiHotbar.redrawAll(); }catch(_){}
  }catch(_){}
};

Scene_Map.prototype.sgiHB_forceCancel = function(){
  try{
    const inv = window.__SGI_INSTANCE__;
    try{ inv && inv._cancelDrag && inv._cancelDrag(); }catch(_){}
    const d = (typeof SYS!=="undefined" && SYS.data) ? SYS.data() : null;
    if (d && d.active!=null && d.active>=0){
      try{
        const ref  = SYS.bind(d.active);
        const obj  = refToDB(ref);
        const meta = parseHB(obj);
        if (meta && (meta.kind==="ceicon"||meta.kind==="swicon")){
          if (meta.kind==="ceicon" && meta.c) runCE(meta.c);
          else if (meta.kind==="swicon" && meta.c) pulseSW(meta.c);
        }
      }catch(_){}
      try{ SYS.clearActive && SYS.clearActive(); }catch(_){}
    }
    try{ this._sgiHB_updateHand && this._sgiHB_updateHand(null); }catch(_){}
    try{ this._sgiHBHand && (this._sgiHBHand.visible = false); }catch(_){}
    try{ this._sgiHB_clearTagOverlay && this._sgiHB_clearTagOverlay(); }catch(_){}
    try{ this._sgiHotbar && this._sgiHotbar.redrawAll && this._sgiHotbar.redrawAll(); }catch(_){}
  }catch(_){}
};

window.SGI_HB_ForceCancel = function(){
  const sc = SceneManager._scene;
  if (sc && sc.sgiHB_forceCancel) sc.sgiHB_forceCancel();
};


    Scene_Map.prototype._sgiHB_iconActive=function(){
      const d=SYS.data(); if (!d || d.active<0) return false;
      const ref=SYS.bind(d.active);
      const obj=refToDB(ref);
      const meta=parseHB(obj);
      if (obj && DataManager.isItem(obj)) return true;
      return !!(meta && (meta.kind==="ceicon"||meta.kind==="swicon"));
    };

    Scene_Map.prototype._sgiHB_updateHand=function(ref){
      const hand=this._sgiHBHand; if(!hand) return;
      if (hand._icon){ hand.removeChild(hand._icon); hand._icon=null; }
      if (!ref){ 
        hand.visible=false; 
        hand._meta=null; 
        hand._ref=null; 
        return; 
      }
      const data=refToDB(ref), meta=parseHB(data);
      if (!data || !meta || !(meta.kind==="ceicon"||meta.kind==="swicon")){
        hand.visible=false; 
        hand._meta=null; 
        hand._ref=null; 
        return; 
      }
      const sp=makeIconSpriteFromDB(data); 
      const pct = (meta.scale==null?100:Math.max(10,Math.min(500,Number(meta.scale)|0)));
      const oy  = (meta.oy==null?0:Number(meta.oy)|0);
      sp.scale.set(HB.HOLD_SCALE * (pct/100));
      hand._scalePct=pct; hand._oy=oy;
      hand._meta = meta; 
      hand._ref  = ref;
      hand.addChild(sp); hand._icon=sp; hand.visible=true;
      hand.position.set($gamePlayer.screenX(), $gamePlayer.screenY() - HB.HOLD_OFFSET_Y + oy);
    };


// === HOTBAR TAG OVERLAY===
function __HB_readEvFilter(ev){
  try{
    const pi = ev._pageIndex|0;
    if (ev.__hbCachePi === pi && ev.__hbFilterCached) return;
    ev.__hbCachePi = pi; ev.__hbFilterCached = true;
    ev._vsHB_tags = [];
    ev._vsHB_filter = null;
    const p = ev.page && ev.page();
    if (!p || !Array.isArray(p.list)) return;
    let buf = "";
    for (let i = 0; i < p.list.length; i++){
      const c = p.list[i];
      if (c.code === 108){ buf = String(c.parameters[0] || ""); }
      else if (c.code === 408){ buf += "\n" + String(c.parameters[0] || ""); }
      else continue;
      const mTag = buf.match(/<\s*hotbartag\s*:\s*([^>]+)\s*>/i);
      if (mTag){
        ev._vsHB_tags = String(mTag[1])
          .split(/[, ]+/)
          .map(s => s.toLowerCase().trim())
          .filter(Boolean);
      }
      const mNew = buf.match(/<\s*hotbarfilter\s*\"([^"]*)\"\s*:\s*([a-z0-9_]+)\s*>/i);
      if (mNew){
        const tags = String(mNew[1] || "")
          .split(/[, ]+/)
          .map(s => s.toLowerCase().trim())
          .filter(Boolean);
        if (tags.length) ev._vsHB_tags = tags; 
        ev._vsHB_filter = String(mNew[2] || "").toLowerCase().trim();
      }
    }
  }catch(_){}
}

Scene_Map.prototype._sgiHB_drawTagOverlay = function(){
  const sc = SceneManager._scene;
  if (!sc || !sc._sgiHBHand || !sc._sgiHBHand.visible){
    return this._sgiHB_clearTagOverlay();
  }

  const ss = sc._spriteset;
  const chars = ss && ss._characterSprites || [];
  for (let s of chars){
    if (s && s._hbOL){
      for (let sp of s._hbOL){ if (sp && sp.parent) sp.parent.removeChild(sp); }
      s._hbOL = null;
    }
  }
  const fc = Graphics.frameCount||0;
  const breath = 0.5 + 0.5*Math.sin(fc * 0.12);
  const OUT_TINT = 0x8FECC0;        
  const CORE_TINT= 0xCFF6E1;        
  const CORE_A0  = 0.16 + 0.12*breath;
  const evs = $gameMap.events();
  for (let i=0;i<evs.length;i++){
    const ev = evs[i]; if (!ev || !ev.page || !ev.page()) continue;
    __HB_readEvFilter(ev);
    if (!ev._vsHB_filter || !Array.isArray(ev._vsHB_tags) || ev._vsHB_tags.length===0) continue;
    try{
      const db = ($gameTemp && $gameTemp._vsHB_db) ? $gameTemp._vsHB_db : null;
      const itags = (db && Array.isArray(db._vsHB_tags)) ? db._vsHB_tags : [];
      let ok = false;
      for (let j=0;j<ev._vsHB_tags.length;j++){
        const t = String(ev._vsHB_tags[j]||'').toLowerCase().trim();
        if (itags.indexOf(t) >= 0){ ok = true; break; }
      }
      if (!ok) continue;
    }catch(_){}

    const src = Scene_Map._sgiHB_findSpriteOfEvent(ev);
    if (!src || !src.bitmap || !src.bitmap.isReady()) continue;
    if (src._hbOL){ for (const ch of src._hbOL){ ch.parent && ch.parent.removeChild(ch); } src._hbOL=null; }
    const hasFrame = !!src._frame;
    const fx = hasFrame ? src._frame.x : 0;
    const fy = hasFrame ? src._frame.y : 0;
    const fw = hasFrame ? src._frame.width  : src.bitmap.width;
    const fh = hasFrame ? src._frame.height : src.bitmap.height;
    const listSp = [];
    if (ev._vsHB_filter === 'outline'){
      const OFF = [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];
      const alpha = 0.35 + 0.25*breath; 
      for (let j=0;j<OFF.length;j++){
        const dx=OFF[j][0], dy=OFF[j][1];
        const sp = new Sprite(src.bitmap);
        if (hasFrame) sp.setFrame(fx, fy, fw, fh);
        sp.anchor.set(src.anchor.x, src.anchor.y);
        sp.x = dx; sp.y = dy;
        sp.tint  = OUT_TINT;
        sp.alpha = alpha;
        if (sp.texture?.baseTexture) sp.texture.baseTexture.scaleMode = PIXI.SCALE_MODES.NEAREST;
        src.addChild(sp);
        listSp.push(sp);
      }
      const core = new Sprite(src.bitmap);
      if (hasFrame) core.setFrame(fx, fy, fw, fh);
      core.anchor.set(src.anchor.x, src.anchor.y);
      core.x = 0; core.y = 0;
      core.tint  = CORE_TINT;
      core.alpha = CORE_A0;
      if (core.texture?.baseTexture) core.texture.baseTexture.scaleMode = PIXI.SCALE_MODES.NEAREST;
      src.addChild(core);
      listSp.push(core);
    }
    else if (ev._vsHB_filter === 'square'){
  const hasFrame = !!src._frame;
  const fw = hasFrame ? src._frame.width  : src.bitmap.width;
  const fh = hasFrame ? src._frame.height : src.bitmap.height;
  const g  = new PIXI.Graphics();
  const W  = Math.round(fw), H = Math.round(fh);
  const px = Math.max(1, Math.round(Math.max(W,H)/48));   
  const pad= Math.max(1, px*2);
  const len= Math.max(4, Math.round(Math.min(W,H)*0.16)); 
  g.x = -fw * src.anchor.x; 
  g.y = -fh * src.anchor.y;
  g.beginFill(0x7ad563, 0.12);
  g.drawRect(pad+0.5, pad+0.5, W - pad*2 - 1, H - pad*2 - 1);
  g.endFill();
  g.lineStyle(px, 0x2e8a4e, 1).drawRect(0.5, 0.5, W-1, H-1);
  g.lineStyle(px, 0xbaf2a1, 1).drawRect(pad+0.5, pad+0.5, W - pad*2 - 1, H - pad*2 - 1);
  const Lx=pad+0.5, Rx=W-pad-0.5, Ty=pad+0.5, By=H-pad-0.5;
  g.moveTo(Lx, Ty+len).lineTo(Lx, Ty).lineTo(Lx+len, Ty);
  g.moveTo(Rx-len, Ty).lineTo(Rx, Ty).lineTo(Rx, Ty+len);
  g.moveTo(Lx, By-len).lineTo(Lx, By).lineTo(Lx+len, By);
  g.moveTo(Rx-len, By).lineTo(Rx, By).lineTo(Rx, By-len);
  if (!src.sortableChildren) src.sortableChildren = true;
  g.zIndex = (src.zIndex|0) + 1;
  src.addChild(g);
  listSp.push(g);
    }
  src._hbOL = listSp;
  }
};

Scene_Map.prototype._sgiHB_clearTagOverlay = function(){
  const ss = SceneManager._scene && SceneManager._scene._spriteset;
  const chars = ss && ss._characterSprites || [];
  for (let s of chars){
    if (s && s._hbOL){
      for (let sp of s._hbOL){ if (sp && sp.parent) sp.parent.removeChild(sp); }
      s._hbOL = null;
    }
  }
};

Scene_Map._sgiHB_findSpriteOfEvent = function(ev){
  const sc = SceneManager._scene, ss = sc && sc._spriteset;
  const arr = ss && ss._characterSprites || [];
  for (let i=0;i<arr.length;i++){
    const s = arr[i];
    if (s && s._character === ev) return s;
  }
  return null;
};

  Scene_Map.prototype._sgiHB_setActive=function(i){
  const d=SYS.data(), prev=d.active;
  const ref=SYS.bind(i), obj=refToDB(ref), meta=parseHB(obj);
  if (!ref || !obj || !meta){ if (i>=0) this._sgiHotbar.pulseErrorTwice(i); return; }
  if (prev>=0 && prev!==i){
    const refP=SYS.bind(prev), metaP=parseHB(refToDB(refP));
    if (metaP && (metaP.kind==="ceicon"||metaP.kind==="swicon")){
      if (metaP.kind==="ceicon" && metaP.c) runCE(metaP.c);
      else if (metaP.kind==="swicon" && metaP.c) pulseSW(metaP.c);
    }
  }
  if (i===prev){
    const ref0=SYS.bind(i), meta0=parseHB(refToDB(ref0));
    if (meta0 && (meta0.kind==="ceicon"||meta0.kind==="swicon")){
      if (meta0.kind==="ceicon" && meta0.c) runCE(meta0.c);
      else if (meta0.kind==="swicon" && meta0.c) pulseSW(meta0.c);
    }
    SYS.clearActive();
    this._sgiHB_updateHand(null);
    this._sgiHotbar.redraw(i);
    return;
  }
  if (meta.kind==="cenow" || meta.kind==="swnow"){
    if (window.SGI_getCooldown && SGI_getCooldown(obj)) {
      if (SoundManager.playBuzzer) SoundManager.playBuzzer();
      return;
    }
    try{
      if (meta.kind==="cenow" && meta.x) runCE(meta.x);
      else if (meta.kind==="swnow" && meta.x) pulseSW(meta.x);
      if (window.SGI_setCooldown) SGI_setCooldown(obj);
    }catch(_){}
    try{ SYS.clearActive(); }catch(_){}
    try{ this._sgiHB_updateHand && this._sgiHB_updateHand(null); }catch(_){}
    try{ this._sgiHBHand && (this._sgiHBHand.visible = false); }catch(_){}
    try{ this._sgiHB_clearTagOverlay && this._sgiHB_clearTagOverlay(); }catch(_){}
    try{ this._sgiHotbar && this._sgiHotbar.redrawAll && this._sgiHotbar.redrawAll(); }catch(_){}
    return;
  }
  SYS.setActive(i);
  this._sgiHotbar.redrawAll();
  if (meta.kind==="ceicon" && meta.a) runCE(meta.a);
  else if (meta.kind==="swicon" && meta.a) pulseSW(meta.a);
  this._sgiHB_updateHand(ref);
};

    Scene_Map.prototype._sgiHB_unbind=function(i){
      const ref=SYS.bind(i); if(!ref) return;
      const obj=refToDB(ref), meta=parseHB(obj);
      if (SYS.data().active===i && meta && (meta.kind==="ceicon"||meta.kind==="swicon")){
        if (meta.kind==="ceicon" && meta.c) runCE(meta.c); else if (meta.kind==="swicon" && meta.c) pulseSW(meta.c);
        SYS.clearActive(); this._sgiHB_updateHand(null);
      }
      const p=SYS.pos(i); shrinkFx(this,p.x+HB.SIZE/2,p.y+HB.SIZE/2,obj);
      SYS.clear(i); this._sgiHotbar.redraw(i);
    };

    Scene_Map.prototype._sgiHB_scanNumberKeys=function(){
      if ($gameMessage.isBusy() || $gameMap.isEventRunning()) return;
      if ($gameSystem && ($gameSystem._vsHBBlocked || !$gameSystem._vsHBVisible)) return; 
      for(let i=0;i<HB.COUNT;i++){
        const sym="sgi_hb"+(i+1);
        if (Input.isTriggered && Input.isTriggered(sym)) this._sgiHB_setActive(i);
      }
    };

    const _onMapTouch=Scene_Map.prototype.onMapTouch;
    Scene_Map.prototype.onMapTouch=function(){
      if ($gameSystem && ($gameSystem._vsHBBlocked || !$gameSystem._vsHBVisible)){
        return _onMapTouch.apply(this,arguments);
      }
      const hb=this._sgiHotbar;
      if (hb){
        const lp=hb.toLocal(new PIXI.Point(TouchInput.x,TouchInput.y));
        for (let i=0;i<HB.COUNT;i++){
          const s=SYS.pos(i);
          if (lp.x>=s.x&&lp.x<=s.x+HB.SIZE&&lp.y>=s.y&&lp.y<=s.y+HB.SIZE){
            return;
          }
        }
        try{
          const u = hb._union && hb._union.getBounds && hb._union.getBounds();
          if (u && u.contains && u.contains(TouchInput.x, TouchInput.y)) return;
        }catch(_){}
      }
      if (this._sgiHB_iconActive()){
        const rawBtn = String(__HB_PARAMS["useActiveButton"] || "").trim().toLowerCase();
        if (!rawBtn) {
            if (TouchInput.isTriggered()){
              if ((this._vsHB_drag) || ($gameTemp && $gameTemp._vsHB_dragging)) return;
              if ((this._vsSGI && this._vsSGI.visible) ||
                  ($gameMessage && $gameMessage.isBusy && $gameMessage.isBusy()) ||
                  ($gameMap && $gameMap.isEventRunning && $gameMap.isEventRunning())) {
                return;
              }
              this._sgiHB_tryUseActive();
            }
            return; 
        }
      }
      _onMapTouch.apply(this,arguments);
    };

  Scene_Map.prototype._sgiHB_tryUseActive = function(){
  if ($gameSystem && ($gameSystem._vsHBBlocked || !$gameSystem._vsHBVisible)) return;
  try{
    const hb = this._sgiHotbar;
    const u  = hb && hb._union && hb._union.getBounds && hb._union.getBounds();
    if (u && u.contains && u.contains(TouchInput.x, TouchInput.y)) return;
  }catch(_){}
  try{
    if (this._vsHB_drag || ($gameTemp && $gameTemp._vsHB_dragging)) return;
  }catch(_){}
  const d = SYS.data(); if (!d || d.active < 0) return;
  const ref  = SYS.bind(d.active);
  const obj  = refToDB(ref);
  const meta = parseHB(obj);
  let actionDone = false;

  if (obj && DataManager.isItem(obj)){
    if (window.SGI_getCooldown && SGI_getCooldown(obj)) {
      if (SoundManager.playBuzzer) SoundManager.playBuzzer();
      return;
    }
    const user = $gameParty.leader();
    let canUseIt = false;
    if (user) {
        window.__VS221_HB_BYPASS__ = true;
        canUseIt = user.canUse(obj);
        window.__VS221_HB_BYPASS__ = false;
    }
    if (canUseIt){
      const action = new Game_Action(user);
      action.setItemObject(obj);
      let targets = [user];
      if (action.isForAll()) targets = $gameParty.members();
      if (obj.animationId > 0) {
         if (typeof IS_MZ !== 'undefined' && IS_MZ) {
             $gameTemp.requestAnimation([$gamePlayer], obj.animationId);
         } else {
             $gamePlayer.requestAnimation(obj.animationId);
         }
      }
      targets.forEach(t => action.apply(t));
      action.applyGlobal();
      user.consumeItem(obj);
      actionDone = true;
      if (SoundManager.playUseItem) SoundManager.playUseItem();
      if (this._sgiHotbar) this._sgiHotbar.redraw(d.active);
    } else if (!meta) {
      if (SoundManager.playBuzzer) SoundManager.playBuzzer();
      return;
    }
  }

  if (meta){
    if (meta.kind === "ceicon"){ if (meta.b) runCE(meta.b); actionDone = true; }
    else if (meta.kind === "swicon"){ if (meta.b) pulseSW(meta.b); actionDone = true; }
  }

  if (actionDone) {
      if (window.SGI_setCooldown) SGI_setCooldown(obj);
      $gameTemp._vsHB_lastUseFrame = Graphics.frameCount || 0;
  }
};

  const _update=Scene_Map.prototype.update;
  Scene_Map.prototype.update=function(){
  _update.apply(this,arguments);
  const rawBtn = String(__HB_PARAMS["useActiveButton"] || "").trim().toLowerCase();
  let hbBtn = rawBtn;
  if (rawBtn === 'space' || rawBtn === 'tab' || rawBtn.length === 1) hbBtn = "vs_sgi_hb_use";
  if (hbBtn && Input.isTriggered(hbBtn) && this._sgiHB_iconActive()) {
      if (!((this._vsHB_drag) || ($gameTemp && $gameTemp._vsHB_dragging) || (this._vsSGI && this._vsSGI.visible) || ($gameMessage && $gameMessage.isBusy && $gameMessage.isBusy()) || ($gameMap && $gameMap.isEventRunning && $gameMap.isEventRunning()))) {
          this._sgiHB_tryUseActive();
      }
  }
  const hb=this._sgiHotbar; if(!hb) return;
  try{
  const dat = (typeof SYS==="object" && typeof SYS.data==="function") ? SYS.data() : null;
  if (dat && dat.active!=null && dat.active>=0){
    const hasBind = (typeof SYS.bind==="function") ? !!SYS.bind(dat.active) : false;
    if (!hasBind){
      try{
        const hand=this._sgiHBHand, m=hand && hand._meta;
        if (m && (m.kind==="ceicon"||m.kind==="swicon")){
          if (m.kind==="ceicon" && m.c) runCE(m.c);
          else if (m.kind==="swicon" && m.c) pulseSW(m.c);
        }
      }catch(_){}
      try{ SYS.clearActive && SYS.clearActive(); }catch(_){}
      try{ this._sgiHB_updateHand && this._sgiHB_updateHand(null); }catch(_){}
      try{ this._sgiHBHand && (this._sgiHBHand.visible=false); }catch(_){}
      try{ this._sgiHB_clearTagOverlay && this._sgiHB_clearTagOverlay(); }catch(_){}
      try{ this._sgiHotbar && this._sgiHotbar.redrawAll && this._sgiHotbar.redrawAll(); }catch(_){}
    }
  }
  }catch(_){}
  if (this._sgiHBHand && this._sgiHBHand.visible){
    const oy=this._sgiHBHand._oy||0;
    this._sgiHBHand.position.set($gamePlayer.screenX(), $gamePlayer.screenY()-HB.HOLD_OFFSET_Y + oy);
    this._sgiHB_drawTagOverlay();
  } else {
    this._sgiHB_clearTagOverlay();
  }
  hb.hoverAt(TouchInput.x,TouchInput.y); hb.tickError(); tickFx(this);
  if (hb.updateCooldowns) hb.updateCooldowns();
  const inv=window.__SGI_INSTANCE__, nowVis=!!(inv && inv.visible && inv.worldAlpha>0.05);
  if (this._sgiHB_prevInvVis && !nowVis){ try{ inv&&inv._cancelDrag&&inv._cancelDrag(); }catch(_){ } }
  this._sgiHB_prevInvVis = nowVis;
  const r=(function(){ 
    let minx=1e9, miny=1e9, maxx=-1e9, maxy=-1e9;
    for(let i=0;i<HB.COUNT;i++){ 
      const p=SYS.pos(i);
      minx=Math.min(minx,p.x); 
      miny=Math.min(miny,p.y); 
      maxx=Math.max(maxx,p.x+HB.SIZE); 
      maxy=Math.max(maxy,p.y+HB.SIZE);
    } 
    return {x:minx,y:miny,w:maxx-minx,h:maxy-miny};
  })();
  const px=$gamePlayer.screenX(), py=$gamePlayer.screenY();
  hb.alpha=(px>=r.x&&px<=r.x+r.w&&py>=r.y&&py<=r.y+r.h)?HB.PLAYER_OVER_HB_DIM:1.0;
  const wantVis = !!($gameSystem && $gameSystem._vsHBVisible !== false);
  const blocked = !!($gameSystem && $gameSystem._vsHBBlocked === true);
  const __step = 1/12;
  this._sgiHB_fadeK = (this._sgiHB_fadeK==null) ? (wantVis?1:0) : this._sgiHB_fadeK;
  this._sgiHB_fadeK = wantVis ? Math.min(1, this._sgiHB_fadeK + __step)
                              : Math.max(0, this._sgiHB_fadeK - __step);
  hb.alpha = hb.alpha * this._sgiHB_fadeK;
  hb.visible = hb.alpha > 0.01;
  if (!hb.visible) return; 
  if (blocked) return;
  // === NEW: Drag & Drop Hotbar ===
  try{
    if (!this._vsHB_drag && TouchInput.isTriggered()){
      const lp=hb.toLocal(new PIXI.Point(TouchInput.x,TouchInput.y));
      let from=-1;
      for (let i=0;i<HB.COUNT;i++){
        const s=SYS.pos(i);
        if (lp.x>=s.x&&lp.x<=s.x+HB.SIZE&&lp.y>=s.y&&lp.y<=s.y+HB.SIZE){
          if (SYS.bind(i)) from=i;
          break;
        }
      }
      if (from>=0){
        const inv = window.__SGI_INSTANCE__;
        if (!inv || !inv.visible) {
            this._sgiHB_setActive(from);
            $gameTemp._vsSGI_swallow = true;
            if (TouchInput.clear) TouchInput.clear();
        } else {
            const ref=SYS.bind(from);
            let ghost=null; try{ ghost=slotIcon(ref); }catch(_){}
            if(!ghost) ghost=new PIXI.Container();
            ghost.alpha=0.9;
            try{ ghost.zIndex=(typeof ZS!=='undefined' && ZS.HAND!=null)?ZS.HAND:999999; }catch(_){}
            const lp2=hb.toLocal(new PIXI.Point(TouchInput.x,TouchInput.y));
            ghost.position.set(lp2.x, lp2.y);
            hb.addChild(ghost); hb.sortChildren?.();
            try{ const slot = hb._slots && hb._slots[from]; if(slot&&slot._icon) slot._icon.alpha=0.35; }catch(_){}
            this._vsHB_drag={from,ghost};
        }
      }
    }
    if (this._vsHB_drag){
      const lp2=hb.toLocal(new PIXI.Point(TouchInput.x,TouchInput.y));
      try{ this._vsHB_drag.ghost.position.set(lp2.x, lp2.y); }catch(_){}
      if (TouchInput.isReleased()){
        const from=this._vsHB_drag.from;
        try{ const slot=hb._slots && hb._slots[from]; if(slot&&slot._icon) slot._icon.alpha=1.0; }catch(_){}
        try{ hb.removeChild(this._vsHB_drag.ghost); this._vsHB_drag.ghost.destroy?.(); }catch(_){}
        this._vsHB_drag=null;
        const gx=TouchInput.x, gy=TouchInput.y;
        let inHB=false;
        try{ const rHB = hb._union && hb._union.getBounds ? hb._union.getBounds() : null; inHB = !!(rHB && rHB.contains && rHB.contains(gx,gy)); }catch(_){}
        let onInv=false;
        try{
          const inv2 = window.__SGI_INSTANCE__;
          if (inv2 && inv2.visible && inv2.getBounds){
            const rInv=inv2.getBounds();
            onInv = !!(rInv && rInv.contains && rInv.contains(gx,gy));
          }
        }catch(_){}
        if (!inHB || onInv){
          try{ if (SYS.bind(from)) this._sgiHB_unbind(from); }catch(_){}
          try{ hb.redraw && hb.redraw(from); }catch(_){}
        }else{
          let target=-1;
          const lp3=hb.toLocal(new PIXI.Point(gx,gy));
          for (let j=0;j<HB.COUNT;j++){
            const s=SYS.pos(j);
            if (lp3.x>=s.x&&lp3.x<=s.x+HB.SIZE&&lp3.y>=s.y&&lp3.y<=s.y+HB.SIZE){ target=j; break; }
          }
          if (target>=0 && target!==from){
            try{
              const a=SYS.bind(from), b=SYS.bind(target);
              SYS.setBind(from,b);
              SYS.setBind(target,a);
              const act=SYS.data().active;
              if (act===from) SYS.setActive(target);
              else if (act===target) SYS.setActive(from);
              hb.redraw && hb.redraw(from); hb.redraw && hb.redraw(target);
              if (typeof _vsSE_place!=='undefined' && _vsSE_place) _vsSE_place();
            }catch(_){}
          }else{
            try{ hb.redraw && hb.redraw(from); }catch(_){}
          }
        }
      }
    }
  }catch(_){}
  this._sgiHB_scanNumberKeys();
  if (Graphics.frameCount%30===0 && this._sgiHB_adjustZ){ this._sgiHB_adjustZ(); }
  };
  })();

// ---------- Realtime sync ----------
if (Game_Party && !Game_Party.prototype._sgiHB_gainItemAliasedFinal){
  Game_Party.prototype._sgiHB_gainItemAliasedFinal=true;
  const _gain=Game_Party.prototype.gainItem;
  Game_Party.prototype.gainItem=function(item,amount,includeEquip){
    _gain.call(this,item,amount,includeEquip);
    try{
      const sc=SceneManager._scene, hb=sc && sc._sgiHotbar; if (!hb||!item) return;
      for (let i=0;i<HB.COUNT;i++){
        const ref=SYS.bind(i); if (!ref) continue;
        const obj=refToDB(ref);
        if (!obj){ SYS.clear(i); hb.redraw(i); continue; }
        const match=(DataManager.isItem(item)&&ref.t==='i'&&item.id===obj.id)||
                    (DataManager.isWeapon(item)&&ref.t==='w'&&item.id===obj.id)||
                    (DataManager.isArmor(item)&&ref.t==='a'&&item.id===obj.id);
        if (!match) continue;
        const count=this.numItems(obj)|0;
        if (count<=0){
          if (SYS.data().active===i){
            if (sc && typeof sc._sgiHB_setActive === "function"){
              sc._sgiHB_setActive(i);                 
            }else{
              SYS.clearActive(); sc && sc._sgiHB_updateHand && sc._sgiHB_updateHand(null);
            }
            try{ if (SYS.data().active===i){ SYS.clearActive(); sc && sc._sgiHB_updateHand && sc._sgiHB_updateHand(null); } }catch(_){}
          }
          const p=SYS.pos(i);
          shrinkFx(sc,p.x+HB.SIZE/2,p.y+HB.SIZE/2,obj);
          SYS.clear(i);
        }
        hb.redraw(i);
      }
    }catch(_){}
  }
}

  // ---------- drag integration ----------
  if (typeof Sprite_SGI === "function"){
    const _init=Sprite_SGI.prototype.initialize;
    Sprite_SGI.prototype.initialize=function(){ _init.apply(this,arguments); window.__SGI_INSTANCE__=this; this.__wasVis=!!this.visible; };
    const _upd=Sprite_SGI.prototype.update;
    Sprite_SGI.prototype.update=function(){
      try{
        const sc=SceneManager._scene, hb=sc&&sc._sgiHotbar;
        const nowVis=!!(this.visible && this.worldAlpha>0.05);
        if (this.__wasVis && !nowVis){ try{ this._cancelDrag&&this._cancelDrag(); }catch(_){ } }
        this.__wasVis=nowVis;
          if (hb && this.drag && this.drag.it && this.drag.kind !== "combine" && !this.drag._refund && TouchInput.isReleased()){
          const p=hb.toLocal(new PIXI.Point(TouchInput.x,TouchInput.y));
          let idx=-1; for(let i=0;i<HB.COUNT;i++){ const s=SYS.pos(i); if(p.x>=s.x&&p.x<=s.x+HB.SIZE&&p.y<=s.y+HB.SIZE&&p.y>=s.y){ idx=i; break; } }
          if (idx>=0){
            const obj=this.drag.it;
            const ref=DataManager.isItem(obj)?{t:'i',id:obj.id}:DataManager.isWeapon(obj)?{t:'w',id:obj.id}:DataManager.isArmor(obj)?{t:'a',id:obj.id}:null;
            const meta = ref ? parseHB(refToDB(ref)) : null;
            this._cancelDrag?.(); 
            if (!ref || !meta){
              hb.pulseErrorTwice(idx);
            }else{
              for (let k=0;k<HB.COUNT;k++){ const b=SYS.bind(k); if (k!==idx && sameRef(b,ref)){ SYS.setBind(k,null); sc._sgiHotbar.redraw(k); } }
              SYS.setBind(idx,ref); sc._sgiHotbar.redraw(idx);
              try{ if (typeof _vsSE_place==="function") _vsSE_place(); }catch(_){}
            }
            return;
          }
        }
      }catch(_){}
      _upd.call(this);
    };
  }
})();
// === End: HOTBAR=======
// === New: HOTBARTag====
(function(){
  "use strict";
  if (window.__VS221_HB_TAG_V11__) return;
  window.__VS221_HB_TAG_V11__ = true;
  function csv(s){ return String(s||"").split(/[,\s]+/).map(t=>t.trim()).filter(Boolean).map(t=>t.toLowerCase()); }
  function hasTag(arr,k){ k=String(k||"").toLowerCase().trim(); if(!k) return false;
    for (var i=0;i<(arr||[]).length;i++) if (String(arr[i]||"").toLowerCase().trim()===k) return true;
    return false;
  }
  function refToDbLocal(ref){
    if (!ref) return null;
    try{
      var id = +ref.id|0;
      if (ref.t === 'i') return $dataItems[id];
      if (ref.t === 'w') return $dataWeapons[id];
      if (ref.t === 'a') return $dataArmors[id];
    }catch(_){}
    return null;
  }

  var _db = DataManager.isDatabaseLoaded;
  DataManager.isDatabaseLoaded = function(){
    if(!_db.call(this)) return false;
    if (!DataManager.__vs221_hbTags_v11){
      var rx = /<\s*hotbartag\s*:\s*([^>]+)\s*>/i;
      var sets = [$dataItems,$dataWeapons,$dataArmors];
      for (var s=0;s<sets.length;s++){
        var set=sets[s]; if(!set) continue;
        for (var i=1;i<set.length;i++){
          var o=set[i]; if(!o||!o.note) continue;
          var m=o.note.match(rx); o._vsHB_tags = m ? csv(m[1]) : [];
        }
      }
      DataManager.__vs221_hbTags_v11 = true;
    }
    return true;
  };

  var _setup = Game_Event.prototype.setupPage;
  Game_Event.prototype.setupPage = function(){
    _setup.call(this);
    this._vsHB_eventTags = [];
    var p=this.page(); if(!p||!Array.isArray(p.list)) return;
    var L=p.list, rx=/<\s*hotbartag\s*:\s*([^>]+)\s*>/i;
    for (var i=0;i<L.length;i++){
      var c=L[i];
      if (c.code===108){
        var buf=String(c.parameters[0]||""); var j=i+1;
        while (j<L.length && L[j].code===408){ buf+="\n"+String(L[j].parameters[0]||""); j++; }
        var m=buf.match(rx); if(m){ this._vsHB_eventTags = csv(m[1]); break; }
      }
    }
  };

  (function(){
    var scp = Scene_Map.prototype;
    if (typeof scp._sgiHB_updateHand === "function"){
      var _old = scp._sgiHB_updateHand;
      scp._sgiHB_updateHand = function(ref){
        try{
          $gameTemp._vsHB_ref   = ref || null;
          $gameTemp._vsHB_db    = refToDbLocal(ref);
          $gameTemp._vsHB_bindN = (ref && ref.n!=null && !isNaN(ref.n)) ? (ref.n|0) : 0;
        }catch(_){}
        return _old.apply(this, arguments);
      };
    }
  })();

  function onHeadNow(){
    var sc=SceneManager._scene;
    try{ if (sc && typeof sc._sgiHB_iconActive==="function" && sc._sgiHB_iconActive()) return true; }catch(_){}
    try{
      var hand=sc&&sc._sgiHBHand;
      return !!(hand && (hand.visible || hand.alpha>0.01) && hand.children && hand.children.length>0);
    }catch(_){ return false; }
  }

  var HB = window.HB = window.HB || {};
  HB._ctx = null;
  HB.tag = function(eventId, tag, needQty){
    try{
      var ev = $gameMap.event(eventId|0); if(!ev) return false;
      tag = String(tag||"").toLowerCase().trim(); if(!tag) return false;
      var pageTags = ev._vsHB_eventTags||[];
      if (pageTags.length && !hasTag(pageTags, tag)) return false;
      if (!onHeadNow()) return false;
      var db = $gameTemp._vsHB_db || null;
      if (!db) return false;
      var itags = db._vsHB_tags || [];
      if (!hasTag(itags, tag)) return false;
      var need = Math.max(1, (needQty==null?1:(needQty|0)));
      var qty = 0;
      try{ qty = Math.max(($gameTemp._vsHB_bindN|0)||0, $gameParty.numItems(db)|0); }catch(_){}
      if (qty < need) return false;
      HB._ctx = { eventId:eventId|0, tag:tag, need:need, qty:qty, item:db };
      return true;
    }catch(_){ return false; }
  };

  HB.qty  = function(){ return HB._ctx ? HB._ctx.qty : 0; };
  HB.item = function(){ return HB._ctx ? HB._ctx.item : null; };
  HB.consume = function(n){
    try{
      if (!HB._ctx) return false;
      n = Math.max(1, n|0);
      var it = HB._ctx.item;

      if ($gameParty && $gameParty.numItems(it) >= n){
        $gameParty.gainItem(it, -n);
      }else{
        if (($gameTemp._vsHB_bindN|0) >= n){
          $gameTemp._vsHB_bindN = ($gameTemp._vsHB_bindN|0) - n;
        }else return false;
      }
      try{
        var sc=SceneManager._scene;
        if (sc && sc._sgiHotbar && sc._sgiHotbar.redrawAll) sc._sgiHotbar.redrawAll();
      }catch(_){}
      HB._ctx.qty = Math.max(0, HB._ctx.qty - n);
      return true;
    }catch(_){ return false; }
  };
})();
// === End: HOTBARTag=======
/* === New: HB.Eat ===
   Call:
     HB.Eat($dataItems[ID], qty, {
       from:[ax,ay], to:[bx,by],
       height:36, frames:24, upScale:1.0, downScale:1.0, gap:6, consume:false
     });
*/
(function(){
"use strict";

function picLayer(){
  const sc=SceneManager._scene, ss=sc&&sc._spriteset;
  return (ss&&ss._pictureContainer)||ss||sc;
}
function ensureSortable(c){ try{ if(c && c.sortableChildren===false) c.sortableChildren=true; }catch(_){ } }
function withIcon(cb){
  const bmp=ImageManager.loadSystem("IconSet");
  if(bmp && bmp.isReady && !bmp.isReady()) bmp.addLoadListener(()=>cb(bmp)); else cb(bmp);
}
function iconRect(ii){ const iw=32,ih=32; return new PIXI.Rectangle((ii%16)*iw,Math.floor(ii/16)*ih,iw,ih); }
function iconQuads(ii){
  const r=iconRect(ii), w=r.width/2, h=r.height/2;
  return [
    new PIXI.Rectangle(r.x,     r.y,     w,h),
    new PIXI.Rectangle(r.x + w, r.y,     w,h),
    new PIXI.Rectangle(r.x,     r.y + h, w,h),
    new PIXI.Rectangle(r.x + w, r.y + h, w,h),
  ];
}
function tickAdd(fn){
  const sc=SceneManager._scene; if(!sc) return ()=>{};
  sc._vsEatTicks = sc._vsEatTicks || [];
  sc._vsEatTicks.push(fn);
  return ()=>{ const a=sc._vsEatTicks; if(!a) return; const i=a.indexOf(fn); if(i>=0) a.splice(i,1); };
}
if(!Scene_Map.prototype.__vsEatV3Patched){
  const _u=Scene_Map.prototype.update;
  Scene_Map.prototype.update=function(){ _u.call(this); const a=this._vsEatTicks; if(Array.isArray(a)) for(let i=a.length-1;i>=0;i--) a[i]&&a[i](); };
  Scene_Map.prototype.__vsEatV3Patched=true;
}

function lerp(a,b,t){ return a+(b-a)*t; }
function scaleUpDown(k, upS, downS){
  if(k<=0.5) return upS;
  const t=(k-0.5)/0.5; return lerp(upS, downS, t);
}

function jumpFollow(ii, start, opt, onLand){
  const T=Math.max(8,(opt.frames||24)|0);
  const H=(opt.height!=null?opt.height:36);
  const upS=(opt.upScale!=null?opt.upScale:1.0);
  const dnS=(opt.downScale!=null?opt.downScale:1.0);
  withIcon((bmp)=>{
    const tex=new PIXI.Texture(bmp.baseTexture, iconRect(ii));
    tex.baseTexture.scaleMode = PIXI.SCALE_MODES.NEAREST;
    const sp=new PIXI.Sprite(tex);
    sp.anchor.set(0.5);
    sp.position.set(start.x, start.y);
    sp.scale.set(upS,upS);
    sp.alpha=1.0; sp.zIndex=100000;
    const layer=picLayer(); ensureSortable(layer);
    layer.addChild(sp); layer.sortChildren?.();
    let t=0;
    const stop=tickAdd(()=>{
      t++; const k=Math.min(1,t/T);
      const px=$gamePlayer.screenX(), py=$gamePlayer.screenY();
      const tx=px + (opt.to?.[0]||0), ty=py + (opt.to?.[1]||0);

      sp.x = lerp(start.x, tx, k);
      sp.y = lerp(start.y, ty, k) - Math.sin(Math.PI*k)*H;
      const s = scaleUpDown(k, upS, dnS);
      sp.scale.set(s,s);

      if(k>=1){
        stop();
        const at={x:tx,y:ty};
        sp.parent?.removeChild(sp); sp.destroy?.();
        onLand && onLand(at);
      }
    });
  });
}

function burst4(ii, at, opt){
  const life=(opt.life!=null?opt.life:24), g=(opt.gravity!=null?opt.gravity:0.6), fade=(opt.fade!=null?opt.fade:0.05);
  const s0=opt.downScale!=null?opt.downScale:1.0;
  withIcon((bmp)=>{
    bmp.baseTexture.scaleMode = PIXI.SCALE_MODES.NEAREST;
    const quads=iconQuads(ii);
    const v = [
      {vx:-2.2, vy:-3.6, vr:-0.08},
      {vx: 2.2, vy:-3.6, vr: 0.08},
      {vx:-1.6, vy:-2.8, vr:-0.06},
      {vx: 1.6, vy:-2.8, vr: 0.06},
    ];
    const layer=picLayer(); ensureSortable(layer);
    const parts=quads.map((r,i)=>{
      const sp=new PIXI.Sprite(new PIXI.Texture(bmp.baseTexture,r));
      sp.anchor.set(0.5); sp.position.set(at.x,at.y);
      sp.scale.set(s0,s0); sp.alpha=1.0; sp.zIndex=100000;
      sp._vx=v[i].vx; sp._vy=v[i].vy; sp._vr=v[i].vr;
      layer.addChild(sp); return sp;
    });
    layer.sortChildren?.();
    let t=0;
    const stop=tickAdd(()=>{
      t++;
      for(const s of parts){
        s.x+=s._vx; s.y+=s._vy; s._vy+=g; s.rotation+=s._vr;
        s.alpha=Math.max(0,s.alpha-fade); const sc=Math.max(0,s.scale.x*0.985); s.scale.set(sc,sc);
      }
      if(t>=life || parts.every(p=>p.alpha<=0.01)){
        stop(); parts.forEach(s=>{ s.parent?.removeChild(s); s.destroy?.(); });
      }
    });
  });
}

window.HB = window.HB || {};
HB.Eat = function(objOrIcon, qty, opt){
  const obj = (objOrIcon && objOrIcon.iconIndex!=null) ? objOrIcon
            : (typeof objOrIcon==="number" ? {iconIndex:objOrIcon|0}
               : ($dataItems[objOrIcon]||$dataWeapons[objOrIcon]||$dataArmors[objOrIcon]));
  if(!obj) return false;
  const ii = obj.iconIndex|0;
  const n  = Math.max(1, qty|0);
  const o  = opt||{};
  const px = $gamePlayer.screenX(), py = $gamePlayer.screenY();
  const start = { x: px + (o.from?.[0]||0), y: py + (o.from?.[1]||0) };
  if(o.consume){
    try{
      if (DataManager.isItem && (DataManager.isItem(obj)||DataManager.isWeapon(obj)||DataManager.isArmor(obj))){
        $gameParty.gainItem(obj, -n, false);
        window._sgiRemoveFromLayout && _sgiRemoveFromLayout(obj, n);
      }
    }catch(_){}
  }

  const gap=Math.max(1,(o.gap!=null?o.gap:6)|0);
  let left=n;
  (function chain(){
    if(left--<=0) return;
    jumpFollow(ii, start, o, (land)=> burst4(ii, land, o));
    let w=gap; const stop=tickAdd(()=>{ if(--w<=0){ stop(); chain(); } });
  })();

  return true;
};
})();
//=== End: HB.Eat ===
// === MV ONLY: fix hotbar use ===
(function(){
  'use strict';
  var IS_MV = !(window.Graphics && Graphics.app);
  if (!IS_MV) return;
  if (window.__VS_SGI_HB_LMB_USE_PATCH__) return;
  window.__VS_SGI_HB_LMB_USE_PATCH__ = true;
  function scn(){ return SceneManager && SceneManager._scene; }
  function iconActive(){
    try{
      var sc = scn();
      if (!sc) return false;
      if (typeof sc._sgiHB_iconActive === 'function') return !!sc._sgiHB_iconActive();
      var hb   = sc._sgiHotbar;
      var hand = sc._sgiHBHand;
      return (hb && hb._active!=null && hb._active>=0) || (hand && hand.visible);
    }catch(_){ return false; }
  }
  function callUseActive(){
    var sc = scn();
    if (!sc) return '(no scene)';
    try{
      if (typeof sc._sgiHB_tryUseActive === 'function'){
        sc._sgiHB_tryUseActive();
        return 'scene._sgiHB_tryUseActive()';
      }
    }catch(e){ return 'ERR:'+String(e); }
    try{
      var hb = sc._sgiHotbar;
      if (hb){
        if (typeof hb.useActive === 'function'){ hb.useActive(); return 'hotbar.useActive()'; }
        if (typeof hb.use === 'function' && hb._active!=null && hb._active>=0){ hb.use(hb._active|0); return 'hotbar.use(#'+(hb._active|0)+')'; }
      }
    }catch(e2){ return 'ERR2:'+String(e2); }
    return '(no-use-api-found)';
  }
  if (TouchInput && TouchInput._onMouseDown){
    var _onMouseDown = TouchInput._onMouseDown;
    TouchInput._onMouseDown = function(ev){
      try{
        try{
          if (ev && ev.button === 2){
            var sc0 = SceneManager && SceneManager._scene;
            if (sc0 && sc0._vs221HB && sc0._vs221HB.editing){
              if ($gameTemp) $gameTemp._vsSGI_swallow = true;
              if (ev.preventDefault) ev.preventDefault();
              if (ev.stopPropagation) ev.stopPropagation();
              return; 
            }
          }
        }catch(_){}
        if (ev && ev.button === 0 && iconActive()){
          var prm = PluginManager.parameters("VS221_InventoryGridDragDrop");
          var hbBtn = String(prm["useActiveButton"] || "").trim().toLowerCase();
          if (hbBtn) return _onMouseDown.call(this, ev);
          var sc       = SceneManager && SceneManager._scene;
          var uiOpen   = !!(sc && sc._vsSGI && sc._vsSGI.visible);
          var msgBusy  = !!($gameMessage && $gameMessage.isBusy && $gameMessage.isBusy());
          var waitBusy = !!($gameMap && $gameMap.isEventRunning && $gameMap.isEventRunning());
          if (uiOpen || msgBusy || waitBusy){
            return _onMouseDown.call(this, ev);
          }
          var via = callUseActive();
          if ($gameTemp){ $gameTemp._vsSGI_blockDashFrames = 2; }
          if (ev.preventDefault) ev.preventDefault();
          if (ev.stopPropagation) ev.stopPropagation();
          return _onMouseDown.call(this, ev);
        }
      }catch(e){}
      return _onMouseDown.call(this, ev);
    };
  }


  if (Scene_Map && Scene_Map.prototype){
    var _isMapTouchOk = Scene_Map.prototype.isMapTouchOk;
    Scene_Map.prototype.isMapTouchOk = function(){
      if ($gameTemp && $gameTemp._vsSGI_blockDashFrames > 0) return false;
      return _isMapTouchOk.call(this);
    };
  }
  if (Game_Player && Game_Player.prototype){
    var _moveByInput = Game_Player.prototype.moveByInput;
    Game_Player.prototype.moveByInput = function(){
      if ($gameTemp && $gameTemp._vsSGI_blockDashFrames > 0){
        $gameTemp._vsSGI_blockDashFrames--;
        if ($gameTemp.isDestinationValid && $gameTemp.isDestinationValid()){
          if ($gameTemp.clearDestination) $gameTemp.clearDestination();
        }
        return;
      }
      return _moveByInput.call(this);
    };
  }
})();
// === End MV ONLY: fix hotbar use ===
// === MV ONLY: fix draw icon open/close menu ====
(function(){
  if (typeof Utils !== "undefined" && Utils.RPGMAKER_NAME === "MV") {
    const _sgi_mv_update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function(){
      _sgi_mv_update.call(this);
      const hand = this._sgiHBHand;
      if (!this.isActive() || !hand || !hand.visible) return;
      if (!hand) return;
      const inv = window.__SGI_INSTANCE__;
      if (inv && inv.visible && inv.parent) {
        const p = inv.parent;
        if (hand.parent !== p) {
          try {
            if (hand.parent && hand.parent.removeChild) hand.parent.removeChild(hand);
            p.addChild(hand);
          } catch(_){}
        }
        try {
          const idxInv = p.getChildIndex(inv);
          p.setChildIndex(hand, Math.max(0, idxInv - 1));
        } catch(_){}
        return;
      }
      if (hand.parent !== this) {
        try {
          if (hand.parent && hand.parent.removeChild) hand.parent.removeChild(hand);
          this.addChild(hand);
        } catch(_){}
      } else {
        if (this.children[this.children.length - 1] !== hand) {
          try {
            this.removeChild(hand);
            this.addChild(hand);
          } catch(_){}
        }
      }
    };
  }
})();
// === End MV ONLY: fix draw icon open/close menu ====
// === HB_DEV_EDIT==== //
(function(){
  if (Scene_Map.prototype.__vs221_hbEditOnce) return;
  Scene_Map.prototype.__vs221_hbEditOnce = true;
  var EDGE_TOL  = 12;     
  var GRID_SNAP = 8;      
  var BTN_W = 96, BTN_H = 64, BTN_GAP = 30;
  function hbStore(){
    try{ if (typeof SYS === "object" && SYS.data) return SYS.data(); }catch(_){}
    $gameSystem._sgiHotbar = $gameSystem._sgiHotbar || {};
    return $gameSystem._sgiHotbar;
  }
  var _start = Scene_Map.prototype.start;
  Scene_Map.prototype.start = function(){
    _start.apply(this, arguments);
    try{
      var d = hbStore();
      if (this._sgiHotbar && d && d.at){
        var x  = Math.round(+d.at.x || 0);
        var y  = Math.round(+d.at.y || 0);
        var sx = Math.max(0.5, +d.at.sx || 1);
        var sy = Math.max(0.5, +d.at.sy || 1);
        this._sgiHotbar.x = x; this._sgiHotbar.y = y;
        this._sgiHotbar.scale.set(sx, sy);
      }
    }catch(_){}
  };
  var _onMapTouch = Scene_Map.prototype.onMapTouch;
  Scene_Map.prototype.onMapTouch = function(){
    if (this._vs221HB && this._vs221HB.editing){ $gameTemp._vsSGI_swallow = true; return; }
    _onMapTouch && _onMapTouch.apply(this, arguments);
  };
  var _processMapTouch = Scene_Map.prototype.processMapTouch;
  if (_processMapTouch){
    Scene_Map.prototype.processMapTouch = function(){
      if (this._vs221HB && this._vs221HB.editing){ $gameTemp._vsSGI_swallow = true; return; }
      _processMapTouch.apply(this, arguments);
    };
  }
  function mkBtn(text, fillN, fillH, font){
    var sp = new Sprite(new Bitmap(BTN_W, BTN_H));
    function redraw(bg){
      var bm = sp.bitmap; bm.clear();
      bm.fillRect(0,0,BTN_W,BTN_H, bg);
      bm.outlineWidth = 5; bm.fontSize = font||30; bm.textColor = "#ffffff";
      bm.drawText(text, 0, 0, BTN_W, BTN_H, "center");
    }
    sp._n = fillN || "rgba(0,0,0,0.65)";
    sp._h = fillH || "rgba(0,0,0,0.85)";
    redraw(sp._n);
    sp.interactive = true; sp.cursor = "pointer";
    sp.on("pointerover", ()=>redraw(sp._h));
    sp.on("pointerout",  ()=>redraw(sp._n));
    return sp;
  }
  Scene_Map.prototype._hbEditOpen = function(){
    var hb = this._sgiHotbar; if (!hb) return;
    if (this._vs221HB && this._vs221HB.editing) return;

    var ed = this._vs221HB = {
      editing:true, hb:hb,
      ox:hb.x|0, oy:hb.y|0, osx:hb.scale.x||1, osy:hb.scale.y||1,
      mode:"none",       
      edge:null,         
      px0:0, py0:0,      
      base:null,          
      mask:null, labels:null, ok:null, no:null,
      backup:null
    };

    var mask = new PIXI.Graphics();
    mask.beginFill(0x000000, 0.5).drawRect(0,0,Graphics.width,Graphics.height).endFill();
    mask.interactive = true; mask.cursor = "default";
    this.addChild(mask); ed.mask = mask;
    var labels = new PIXI.Container(); this.addChild(labels); ed.labels = labels;
    var ok = mkBtn("✔", "rgba(0,110,0,0.85)", "rgba(0,170,0,0.95)");
    var no = mkBtn("X",  "rgba(150,0,0,0.85)", "rgba(200,0,0,0.95)", 34);
    this.addChild(ok); this.addChild(no);
    ed.ok = ok; ed.no = no;
    try{
      var s = null;
      try{ s = hbStore(); }catch(_){ s = ($gameSystem && $gameSystem._sgiHotbar) ? $gameSystem._sgiHotbar : null; }
      if (s){
        try{ ed.backup = JSON.parse(JSON.stringify(s)); }catch(_){ ed.backup = s; }
      }
    }catch(_){ ed.backup = null; }
    $gameTemp._vsSGI_swallow = true;
    TouchInput.clear && TouchInput.clear();
  };
  Scene_Map.prototype._hbEditClose = function(save){
    var ed = this._vs221HB; if (!ed) return;
    var hb = ed.hb;
    if (save){
      var d = hbStore();
      d.at = { x: Math.round(hb.x), y: Math.round(hb.y), sx: hb.scale.x, sy: hb.scale.y };
      try{ if (ed.backup) { ed.backup = null; } }catch(_){}
    }else{
      try{ hb.x = ed.ox; hb.y = ed.oy; hb.scale.set(ed.osx, ed.osy); }catch(_){}
      try{
        if (ed.backup){
          try{ $gameSystem._sgiHotbar = JSON.parse(JSON.stringify(ed.backup)); }catch(_){ $gameSystem._sgiHotbar = ed.backup; }
          try{
            if (hb && typeof hb.redrawAll === 'function'){ hb.redrawAll(); }
            else if (hb && Array.isArray($gameSystem._sgiHotbar.pos) && hb._slots){
              for (var si=0; si < Math.min(hb._slots.length, $gameSystem._sgiHotbar.pos.length); si++){
                var p = $gameSystem._sgiHotbar.pos[si];
                if (!p) continue;
                try{
                  var s = hb._slots[si];
                  if (s && s.x !== undefined) s.x = Math.round(p.x);
                  if (s && s.y !== undefined) s.y = Math.round(p.y);
                  if (s && typeof s.setPosition === 'function') s.setPosition(Math.round(p.x), Math.round(p.y));
                }catch(_){}
              }
              if ($gameSystem._sgiHotbar.pos[0]){
                try{ hb.x = Math.round($gameSystem._sgiHotbar.pos[0].x); hb.y = Math.round($gameSystem._sgiHotbar.pos[0].y); }catch(_){}
              }
            }
          }catch(_){}
          try{ ed.backup = null; }catch(_){}
        }
      }catch(_){}
    }
    try{
      if (ed.mask && ed.mask.parent) ed.mask.parent.removeChild(ed.mask);
      if (ed.labels && ed.labels.parent) ed.labels.parent.removeChild(ed.labels);
      if (ed.ok && ed.ok.parent) ed.ok.parent.removeChild(ed.ok);
      if (ed.no && ed.no.parent) ed.no.parent.removeChild(ed.no);
    }catch(_){}
    this._vs221HB = null;
    $gameTemp._vsSGI_swallow = false;
    TouchInput.clear && TouchInput.clear();
  };

  // ==== Update: UI/labels ====
  var _update = Scene_Map.prototype.update;
  Scene_Map.prototype.update = function(){
    _update.apply(this, arguments);
    var ed = this._vs221HB; if (!ed || !ed.editing) return;
    var hb = ed.hb; if (!hb) return;
    var cx = Math.floor(Graphics.width/2);
    ed.no.x  = Math.floor(cx - BTN_GAP - BTN_W); ed.no.y  = 0;
    ed.ok.x  = Math.floor(cx + BTN_GAP);         ed.ok.y  = 0;
    try{
      var L = ed.labels; L.removeChildren();
      var d = hbStore(); var pos = Array.isArray(d.pos) ? d.pos : [];
      var sx = hb.scale.x||1, sy = hb.scale.y||1;
      for (var i=0;i<pos.length;i++){
        var p = pos[i]; if (!p) continue;
        var gx = Math.round(hb.x + (Number(p.x)||0)*sx);
        var gy = Math.round(hb.y + (Number(p.y)||0)*sy);
        var bg = new PIXI.Graphics();
        bg.beginFill(0x000000, 0.5).drawRoundedRect(gx, gy-16, 52, 14, 3).endFill();
        L.addChild(bg);
        var t = new PIXI.Text(gx+","+gy, {fontFamily:"Arial", fontSize:14, fill:0xffffff});
        t.resolution = 2; t.position.set(gx+3, gy-16);
        L.addChild(t);
      }
    }catch(_){}
    var mx=TouchInput.x, my=TouchInput.y;
    if (TouchInput.isTriggered()){
      var inYes = (mx>=ed.ok.x && my>=ed.ok.y && mx<=ed.ok.x+BTN_W && my<=ed.ok.y+BTN_H);
      var inNo  = (mx>=ed.no.x && my>=ed.no.y && mx<=ed.no.x+BTN_W && my<=ed.no.y+BTN_H);
      if (inYes){ this._hbEditClose(true);  return; }
      if (inNo ){ this._hbEditClose(false); return; }
    }
    if (TouchInput.isCancelled()){
      try{
        var d = hbStore() || {};
        var prev = d.orientation || 'horizontal';
        d.orientation = (prev === 'vertical') ? 'horizontal' : 'vertical';
        var count = (Array.isArray(d.pos) && d.pos.length) ? d.pos.length : HB.COUNT;
        d.pos = d.pos || Array.from({length:count}, function(_,i){ return {x:0,y:0}; });
        if (d.orientation === 'vertical'){
          var x0 = Math.round(hb.x || (Graphics.width/2 - (HB.SIZE/2)));
          var y0 = Math.round(hb.y || (Graphics.height/2 - ((count*HB.SIZE + (count-1)*HB.PAD)/2)));
          for (var i=0;i<count;i++){ d.pos[i].x = x0; d.pos[i].y = y0 + i*(HB.SIZE + HB.PAD); }
        }else{
          var totalW = count*HB.SIZE + (count-1)*HB.PAD;
          var xstart = Math.floor(Graphics.width/2 - totalW/2);
          var ybase = Graphics.height - HB.SIZE - 8;
          for (var j=0;j<count;j++){ d.pos[j].x = xstart + j*(HB.SIZE + HB.PAD); d.pos[j].y = ybase; }
        }
        $gameSystem._sgiHotbar = d;
        try{
          if (hb && typeof hb.updatePositions === 'function') hb.updatePositions(d.pos);
          else {
            if (d.pos[0]){ hb.x = Math.round(d.pos[0].x); hb.y = Math.round(d.pos[0].y); }
          }
        }catch(_){}
        var txt = new PIXI.Text("Hotbar: " + d.orientation, {fontFamily:"Arial", fontSize:18, fill:0xffffff, align:"center"});
        txt.x = Math.floor(Graphics.width/2 - txt.width/2);
        txt.y = 40;
        txt.resolution = 2;
        this.addChild(txt);
        setTimeout(function(){ try{ if (txt && txt.parent) txt.parent.removeChild(txt); }catch(_){} }, 900);
        if ($gameTemp) $gameTemp._vsSGI_swallow = true;
        if (TouchInput.clear) TouchInput.clear();
      }catch(_){}
    }
    var b = hb.getBounds(); 
    var inside = (mx>=b.x && my>=b.y && mx<=b.x+b.width && my<=b.y+b.height);
    if (TouchInput.isTriggered() && inside){
      var nearL = Math.abs(mx - b.x) <= EDGE_TOL;
      var nearR = Math.abs(mx - (b.x+b.width)) <= EDGE_TOL;
      var nearT = Math.abs(my - b.y) <= EDGE_TOL;
      var nearB = Math.abs(my - (b.y+b.height)) <= EDGE_TOL;
      if (nearL || nearR || nearT || nearB){
        ed.mode = "resize"; ed.edge = {L:nearL,R:nearR,T:nearT,B:nearB};
        var lb = hb.getLocalBounds();
        ed.base = {
          left: b.x, top: b.y, right: b.x+b.width, bottom: b.y+b.height,
          lw: Math.max(1, lb.width), lh: Math.max(1, lb.height)
        };
      }else{
        var d = hbStore();
        var curMinX = Infinity, curMinY = Infinity;
        if (d && Array.isArray(d.pos)) {
          for (var i=0;i<d.pos.length;i++){
            var p = d.pos[i]; if (!p) continue;
            curMinX = Math.min(curMinX, Number(p.x)||0);
            curMinY = Math.min(curMinY, Number(p.y)||0);
          }
        }
        if (!isFinite(curMinX)) curMinX = hb.x;
        if (!isFinite(curMinY)) curMinY = hb.y;
        ed.mode = "drag";
        ed.px0 = mx - curMinX;
        ed.py0 = my - curMinY;
      }
    }
    if (TouchInput.isPressed()){
      function snap(v){ return Input.isPressed('shift') ? Math.round(v/GRID_SNAP)*GRID_SNAP : Math.round(v); }
      function clamp(v,min,max){ return Math.max(min, Math.min(max, v)); }
      if (ed.mode === "drag"){
        var nx = snap(mx - ed.px0), ny = snap(my - ed.py0);
        try{
          var d = hbStore();
          if (d && Array.isArray(d.pos) && d.pos.length){
            var curMinX = Infinity, curMinY = Infinity;
            for (var i=0;i<d.pos.length;i++){ var p = d.pos[i]; if (!p) continue; curMinX = Math.min(curMinX, Number(p.x)||0); curMinY = Math.min(curMinY, Number(p.y)||0); }
            if (!isFinite(curMinX)) curMinX = 0;
            if (!isFinite(curMinY)) curMinY = 0;
            var dx = nx - curMinX;
            var dy = ny - curMinY;
            var bw = hb.getLocalBounds().width  * (hb.scale.x||1);
            var bh = hb.getLocalBounds().height * (hb.scale.y||1);
            var minDx = -curMinX;
            var maxDx = Graphics.width  - bw - curMinX;
            var minDy = -curMinY;
            var maxDy = Graphics.height - bh - curMinY;
            var clampDx = Math.max(minDx, Math.min(maxDx, dx));
            var clampDy = Math.max(minDy, Math.min(maxDy, dy));
            for (var i=0;i<d.pos.length;i++){
              var p = d.pos[i]; if (!p) continue;
              p.x = Math.round((Number(p.x)||0) + clampDx);
              p.y = Math.round((Number(p.y)||0) + clampDy);
            }
            try{ if (hb.redrawAll) hb.redrawAll(); }catch(_){}
          }else{
            var bwf = hb.getLocalBounds().width  * (hb.scale.x||1);
            var bhf = hb.getLocalBounds().height * (hb.scale.y||1);
            hb.x = clamp(nx, 0, Graphics.width  - bwf);
            hb.y = clamp(ny, 0, Graphics.height - bhf);
          }
        }catch(_){
          var bwf = hb.getLocalBounds().width  * (hb.scale.x||1);
          var bhf = hb.getLocalBounds().height * (hb.scale.y||1);
          hb.x = clamp(nx, 0, Graphics.width  - bwf);
          hb.y = clamp(ny, 0, Graphics.height - bhf);
        }
      }
      else if (ed.mode === "resize" && ed.base){
        var left  = ed.base.left,  right = ed.base.right;
        var top   = ed.base.top,   bottom= ed.base.bottom;
        if (ed.edge.L) left   = clamp(snap(mx), 0, right - 64);
        if (ed.edge.R) right  = clamp(snap(mx), left + 64, Graphics.width);
        if (ed.edge.T) top    = clamp(snap(my), 0, bottom - 64);
        if (ed.edge.B) bottom = clamp(snap(my), top + 64, Graphics.height);
        var newW = Math.max(64, right - left);
        var newH = Math.max(64, bottom - top);
        var lb = hb.getLocalBounds();
        var nsx = newW / Math.max(1, lb.width);
        var nsy = newH / Math.max(1, lb.height);
        nsx = Math.max(0.5, Math.min(3, nsx));
        nsy = Math.max(0.5, Math.min(3, nsy));
        hb.scale.set(nsx, nsy);
        hb.x = left; hb.y = top;
        var bw2 = hb.getLocalBounds().width  * hb.scale.x;
        var bh2 = hb.getLocalBounds().height * hb.scale.y;
        hb.x = clamp(hb.x, 0, Graphics.width  - bw2);
        hb.y = clamp(hb.y, 0, Graphics.height - bh2);
      }
    }else{
      ed.mode = "none"; ed.edge=null; ed.base=null;
    }
    $gameTemp._vsSGI_swallow = true;
  };
  window.VS221_HB_OpenEditor = function(){
    var sc = SceneManager._scene;
    sc && sc._hbEditOpen && sc._hbEditOpen();
  };
})();
// === End HB_DEV_EDIT==== //
})();
})();

