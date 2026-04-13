/*:
 * @target MZ MV
 * @plugindesc Create highlight/glow effect for events + Floating UI (Icon/Text).
 * @author Vishi221
 * @url https://vishi221.itch.io/
 * @help
 * Works on both MV and MZ.
 * --------------------------------------------------------------------------------
 * Version: 1.0.0
 * --------------------------------------------------------------------------------
 * Features:
 * - Multiple Highlight Styles: Outline, Scan, Pulse, Aura, Sparkle & Heat.
 * - Flexible Triggers: Player Proximity, Mouse Hover, or Always ON.
 * - Floating UI: Dynamic popup Text and/or Icon with stretch animation.
 * - Custom UI Styling: Support custom HEX colors, outline, and text size.
 * - Pixel-Perfect Hover: Accurately detects non-transparent sprite pixels.
 * - Page-Dependent: Automatically updates or removes effects when Event Pages change.
 * - Line-of-Sight Blocking: Hide highlights behind walls using Region IDs.
 *
 * How to use (quick):
 * - Open your Event, double click to add a new Event Command.
 * - Select "Comment" (Page 1).
 * - Enter the <Highlight> tag in the comment box.
 *
 * Parameter Details:
 * - style   : The visual effect. Choose ONE of the following:
 * 'scan'    : Vertical sweeping line.
 * 'outline' : Static glowing border.
 * 'pulse'   : Breathing/fading glow border.
 * 'sparkle' : Twinkling pixel particles.
 * 'heat'    : Wavy, heat-distortion effect.
 * 'aura'    : Burning, Goku-style energy aura.
 * (Default if empty: scan)
 * - trigger : Trigger condition ('char', 'mouse', or 'always'). Example: trigger=mouse
 * - radius  : Activation distance (tiles). Use 0 for map-wide. Example: radius=3
 * 
 * Floating UI Parameters (Add to notetag):
 * - text       : Floating text (use '_' for spaces). Example: text=Pick_Up
 * - colortext  : Text color (HEX). Example: colortext=#00FF00
 * - textsize   : Font size. Example: textsize=24
 * - outlinetext: Text outline thickness. Example: outlinetext=2
 * - outlinetextcolor: Text outline color (HEX). Example: outlinetextcolor=#FF0000
 * - icon       : Icon Index ID. Example: icon=4
 * - offx       : X offset position. Default: 0
 * - offy       : Y offset position (relative to head). Default: -10
 * - textfilter : 'true' or 'false'. Make UI inherit the event's filter. Default: false
 * - blockregion: Region IDs that block the effect (comma separated). Example: blockregion=1,2
 *
 * Examples:
 * 1) Pick up item (Mouse hover, Outline, Custom UI colors & size):
 * <Highlight style=outline trigger=mouse text=Pick_Up colortext=#00FF00 textsize=24 thickness=40 blur=0.6 
 * outlinetext=6 outlinetextcolor=#000000 icon=193 offx=0 offy=-20>
 *
 * 2) Danger warning (Player proximity, Red Pulse, Big Red Text, White Outline):
 * <Highlight style=pulse trigger=char radius=3 color=#FF0000 thickness=25 blur=0.8 speed=1.8 alpha=1.0 
 * text=DANGER colortext=#FF0000 textsize=28 outlinetext=4 outlinetextcolor=#FFFFFF icon=1 offx=0 offy=-40>
 *
 * 3) Save point (Always on, Cyan Sparkle, Cyan Text, Dark Blue Outline):
 * <Highlight style=sparkle trigger=always color=#00FFFF speed=1.5 alpha=0.9 text=Save_Game 
 * colortext=#00FFFF textsize=22 outlinetext=4 outlinetextcolor=#000088 icon=84 offx=0 offy=-25>
 *
 * 4) Environmental detail / Fire (Player proximity, Orange Heat, Orange Text):
 * <Highlight style=heat trigger=char radius=2 color=#FF8800 speed=1.2 alpha=0.8 text=Examine 
 * colortext=#FFAA00 textsize=18 outlinetext=3 outlinetextcolor=#331100 icon=24 offx=0 offy=-15>
 *
 * 5) Sci-fi scanner (Always on, Green Scan, Tech UI configuration):
 * <Highlight style=scan trigger=always color=#00FF00 speed=2.0 band=20 alpha=0.9 text=Scanning... 
 * colortext=#00FF00 textsize=16 outlinetext=2 outlinetextcolor=#003300 icon=89 offx=0 offy=-20>
 *
 * 6) Ghostly Whispering (Pulse, Text inherits the glowing filter, Giant Text):
 * <Highlight style=pulse color=#FF0000 trigger=char thickness=30 blur=0.7 speed=1.2 alpha=1.0 text=Help_Me 
 * colortext=#FFFFFF textsize=30 outlinetext=5 outlinetextcolor=#880000 icon=44 offx=0 offy=-35 textfilter=true>
 *
 * 7) Hidden Object Behind Wall (Proximity, blocked by Region 1/2, Purple Pulse):
 * <Highlight style=pulse trigger=char radius=5 blockregion=1,2 color=#8A2BE2 thickness=35 blur=0.7 speed=1.5 alpha=0.9 
 * text=Secret_Relic colortext=#E6E6FA textsize=20 outlinetext=3 outlinetextcolor=#4B0082 icon=210 offx=0 offy=-20>
 *
 * SUPPORT:
 *   Author: Vishi221  |  URL: https://vishi221.itch.io/
 *   Feedback / bug reports: via the itch.io page above
 *   Discord: https://discord.gg/C5EaJwgHwd
 * 
 * @param defaultTrigger
 * @text Default Trigger
 * @desc Default display condition: 'char' (proximity), 'mouse' (hover), 'always' (always ON).
 * @type select
 * @option Character Proximity (char)
 * @value char
 * @option Mouse Hover (mouse)
 * @value mouse
 * @option Always ON (always)
 * @value always
 * @default char
 *
 * @param defaultRadius
 * @text Default Radius (char trigger)
 * @desc Radius (tiles) to display when using trigger=char. Enter 0 to always display.
 * @type number
 * @min 0
 * @default 3
 *
 * @param defaultColor
 * @text Default Color
 * @desc Default effect color (HEX code).
 * @type string
 * @default #ffd34d
 *
 * @param defaultTextColor
 * @text Default Text Color
 * @desc Default floating text color (HEX code).
 * @type string
 * @default #ffffff
 *
 * @param defaultTextSize
 * @text Default Text Size
 * @desc Default floating text font size.
 * @type number
 * @min 10
 * @default 20
 *
 * @param defaultOutlineText
 * @text Default Outline Text
 * @desc Default text outline thickness.
 * @type number
 * @min 0
 * @default 4
 *
 * @param defaultOutlineTextColor
 * @text Default Outline Text Color
 * @desc Default text outline color (HEX code).
 * @type string
 * @default #000000
 *
 * @param defaultThickness
 * @text Default Thickness
 * @desc Outline spread thickness (only for style=outline). Enter pixels (e.g., 10).
 * @type number
 * @min 1
 * @max 50
 * @default 20
 *
 * @param defaultBlur
 * @text Default Blur
 * @desc Blur/softness of the outline (only for style=outline). From 0.0 to 1.0.
 * @type number
 * @decimals 2
 * @min 0.00
 * @max 1.00
 * @default 0.60
 *
 * @param defaultPixelPerfect
 * @text Pixel Perfect Hover
 * @desc Enable to ignore transparent parts of the sprite on mouse hover.
 * @type boolean
 * @default true
 *
 * @param blockRegions
 * @text Block Regions
 * @desc Region IDs that block the highlight line-of-sight (comma separated, e.g. 1,2,3).
 * @type string
 * @default
 */
(() => {
    "use strict";
    const _script = document.currentScript;
    const _pluginName = (_script && /([^\/]+)\.js$/i.exec(_script.src) || [])[1];
    if (_pluginName !== 'VS221_HighlightEvent') return;
    window.vs221 = window.vs221 || {};
    const PN = 'VS221_HighlightEvent';
    const P = PluginManager.parameters(PN);
    const clamp = (n, a, b) => Math.max(a, Math.min(b, Number(n) || 0));
    const num = (v, d) => {
        const n = Number(v);
        return Number.isFinite(n) ? n : d;
    };

    const CFG = {
        trigger: String(P['defaultTrigger'] || 'char').toLowerCase(),
        radius: num(P['defaultRadius'], 3),
        color: String(P['defaultColor'] || '#ffd34d'),
        textcolor: String(P['defaultTextColor'] || '#ffffff'),
        textsize: Math.max(1, num(P['defaultTextSize'], 20)),
        outlinetext: num(P['defaultOutlineText'], 4),
        outlinetextcolor: String(P['defaultOutlineTextColor'] || '#000000'),
        thickness: Math.max(1, Math.floor(num(P['defaultThickness'], 4))),
        blur: clamp(num(P['defaultBlur'], 0.6), 0, 1),
        pixelperfect: String(P['defaultPixelPerfect'] || 'true') === 'true',
        blockRegions: String(P['blockRegions'] || '').split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n))
    };

    function hexColor(hex) {
        let s = String(hex || CFG.color).trim();
        const m = s.match(/^#?([0-9a-f]{6})$/i);
        s = m ? "#" + m[1].toLowerCase() : CFG.color;
        return {
            hex: s,
            r: parseInt(s.slice(1, 3), 16),
            g: parseInt(s.slice(3, 5), 16),
            b: parseInt(s.slice(5, 7), 16)
        };
    }

    function readTag(page) {
        if (!page || !page.list) return null;
        let text = "";
        for (let i = 0; i < page.list.length; i++) {
            const cmd = page.list[i];
            if (cmd.code === 108 || cmd.code === 408) text += String(cmd.parameters[0] || "") + "\n";
        }
        if (!text) return null;
        const m = text.match(/<\s*(Highlight)\b([^>]*)>/i);
        if (!m) return null;
        const kv = (m[2] || "").trim();
        const opt = {};
        const parts = kv.match(/(\w+)=([^\s>]+)/g);
        if (parts) {
            for (let i = 0; i < parts.length; i++) {
                const idx = parts[i].indexOf('=');
                if (idx > 0) {
                    const k = parts[i].substring(0, idx).toLowerCase();
                    const v = parts[i].substring(idx + 1);
                    opt[k] = v;
                }
            }
        }
        return {
            style: (opt.style || "scan").toLowerCase(),
            trigger: (opt.trigger || CFG.trigger).toLowerCase(),
            radius: num(opt.radius, CFG.radius),
            color: hexColor(opt.color || CFG.color),
            speed: num(opt.speed, 1.6),
            band: Math.max(6, Math.floor(num(opt.band, 28))),
            alpha: clamp(num(opt.alpha, 0.9), 0, 1),
            thickness: Math.max(1, Math.floor(num(opt.thickness, CFG.thickness))),
            blur: clamp(num(opt.blur, CFG.blur), 0, 1),
            pixelperfect: opt.pixelperfect ? (opt.pixelperfect === "true" || opt.pixelperfect === "1") : CFG.pixelperfect,
            icon: num(opt.icon, 0),
            text: opt.text || "",
            colortext: opt.colortext ? hexColor(opt.colortext).hex : hexColor(CFG.textcolor).hex,
            textsize: num(opt.textsize, CFG.textsize),
            outlinetext: num(opt.outlinetext, CFG.outlinetext),
            outlinetextcolor: opt.outlinetextcolor ? hexColor(opt.outlinetextcolor).hex : hexColor(CFG.outlinetextcolor).hex,
            offx: num(opt.offx, 0),
            offy: num(opt.offy, -10),
            textfilter: opt.textfilter === "true" || opt.textfilter === "1",
            blockRegions: opt.blockregion ? opt.blockregion.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n)) : CFG.blockRegions
        };
    }

    function frameSize(sp) {
        const fw = (sp._frame && sp._frame.width) ? sp._frame.width : (typeof sp.patternWidth === "function" ? sp.patternWidth() : (sp.width || 48));
        const fh = (sp._frame && sp._frame.height) ? sp._frame.height : (typeof sp.patternHeight === "function" ? sp.patternHeight() : (sp.height || 48));
        return {
            W: Math.max(4, fw | 0),
            H: Math.max(4, fh | 0)
        };
    }

    function ensureGlowFilter(sp, cfg) {
        if (!window.PIXI || !sp.bitmap || (typeof sp.bitmap.isReady === 'function' && !sp.bitmap.isReady())) return false;
        const size = frameSize(sp);
        const W = size.W;
        const H = size.H;
        if (sp._vsHEF && sp._vsHEF.style !== cfg.style) {
            removeGlowFilter(sp);
        }
        if (!sp._vsHEF || sp._vsHEF._W !== W || sp._vsHEF._H !== H) {
            let frag = "";
            const texW = (sp.texture && sp.texture.baseTexture && sp.texture.baseTexture.width) || sp.bitmap.width || 512;
            const texH = (sp.texture && sp.texture.baseTexture && sp.texture.baseTexture.height) || sp.bitmap.height || 512;
            let currentBandNorm = 0;
            
            const glslHeader = `
                precision mediump float;
                varying vec2 vTextureCoord;
                uniform sampler2D uSampler;
                uniform vec3 uColor;
                uniform float uAlpha;
            `;

            if (cfg.style === "outline" || cfg.style === "pulse") {
                frag = glslHeader + `
                uniform vec2 uTexSize;
                uniform float uThickness;
                uniform float uBlur;
                void main() {
                    vec4 src = texture2D(uSampler, vTextureCoord);
                    if (src.a > 0.8) {
                        gl_FragColor = src;
                        return;
                    }
                    float dx = 1.0 / uTexSize.x;
                    float dy = 1.0 / uTexSize.y;
                    float a = 0.0;
                    float weight = 0.0;
                    for (int i = 1; i <= 50; i++) {
                        float d = float(i);
                        if (d > uThickness) break;
                        float w = mix(1.0, 1.0 - (d / uThickness), uBlur);
                        a += texture2D(uSampler, vTextureCoord + vec2(dx * d, 0.0)).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(-dx * d, 0.0)).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(0.0, dy * d)).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(0.0, -dy * d)).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(dx * d, dy * d)).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(-dx * d, -dy * d)).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(dx * d, -dy * d)).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(-dx * d, dy * d)).a * w;
                        weight += 8.0 * w;
                    }
                    a = clamp(a / max(1.0, weight * 0.35), 0.0, 1.0);
                    if (a > 0.01) {
                        float glowAlpha = a * uAlpha;
                        gl_FragColor = vec4(uColor * glowAlpha + src.rgb * src.a * (1.0 - glowAlpha), max(glowAlpha, src.a));
                    } else {
                        gl_FragColor = src;
                    }
                }`;
            } else if (cfg.style === "sparkle") {
                frag = glslHeader + `
                uniform float uTime;
                uniform vec2 uTexSize;
                float rand(vec2 co) {
                    return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453);
                }
                void main() {
                    vec4 src = texture2D(uSampler, vTextureCoord);
                    if (src.a > 0.8) {
                        gl_FragColor = src;
                        return;
                    }
                    float dx = 2.0 / uTexSize.x;
                    float dy = 2.0 / uTexSize.y;
                    float nearbyA = texture2D(uSampler, vTextureCoord + vec2(dx, 0.0)).a +
                                    texture2D(uSampler, vTextureCoord - vec2(dx, 0.0)).a +
                                    texture2D(uSampler, vTextureCoord + vec2(0.0, dy)).a +
                                    texture2D(uSampler, vTextureCoord - vec2(0.0, dy)).a;
                    if (nearbyA > 0.1 && src.a < 0.5) {
                        float r = rand(floor(vTextureCoord * uTexSize / 3.0) + floor(uTime * 8.0));
                        if (r > 0.95) {
                            gl_FragColor = vec4(uColor * uAlpha, uAlpha);
                            return;
                        }
                    }
                    gl_FragColor = src;
                }`;
            } else if (cfg.style === "heat") {
                frag = glslHeader + `
                uniform float uTime;
                uniform vec2 uTexSize;
                void main() {
                    vec4 src = texture2D(uSampler, vTextureCoord);
                    if (src.a > 0.8) {
                        gl_FragColor = src;
                        return;
                    }
                    float dx = 1.0 / uTexSize.x;
                    float dy = 1.0 / uTexSize.y;
                    float a = 0.0;
                    float offsetX = sin(vTextureCoord.y * 15.0 - uTime * 4.0) * 3.0 * dx;
                    float offsetY = (sin(vTextureCoord.x * 10.0 + uTime * 2.0) - 1.0) * 2.0 * dy;
                    for (int i = 1; i <= 5; i++) {
                        float d = float(i);
                        a += texture2D(uSampler, vTextureCoord + vec2(dx * d + offsetX, dy * d + offsetY)).a;
                        a += texture2D(uSampler, vTextureCoord + vec2(-dx * d + offsetX, -dy * d + offsetY)).a;
                        a += texture2D(uSampler, vTextureCoord + vec2(dx * d + offsetX, -dy * d + offsetY)).a;
                        a += texture2D(uSampler, vTextureCoord + vec2(-dx * d + offsetX, dy * d + offsetY)).a;
                    }
                    a = clamp(a / 12.0, 0.0, 1.0);
                    if (a > 0.01) {
                        float heatAlpha = a * uAlpha;
                        gl_FragColor = vec4(uColor * heatAlpha + src.rgb * src.a * (1.0 - heatAlpha), max(heatAlpha, src.a));
                    } else {
                        gl_FragColor = src;
                    }
                }`;
            } else if (cfg.style === "aura") {
                frag = glslHeader + `
                uniform float uTime;
                uniform vec2 uTexSize;
                uniform float uThickness;
                uniform float uBlur;
                void main() {
                    vec4 src = texture2D(uSampler, vTextureCoord);
                    if (src.a > 0.8) {
                        gl_FragColor = src;
                        return;
                    }
                    float dx = 1.0 / uTexSize.x;
                    float dy = 1.0 / uTexSize.y;
                    float a = 0.0;
                    float weight = 0.0;
                    float wave = sin(vTextureCoord.y * 15.0 - uTime * 10.0) * 2.0;
                    for (int i = 1; i <= 30; i++) {
                        float d = float(i);
                        if (d > uThickness) break;
                        float w = mix(1.0, 1.0 - (d / uThickness), uBlur);
                        vec2 off = vec2(wave * dx * (d / uThickness), -d * dy * 0.5);
                        a += texture2D(uSampler, vTextureCoord + vec2(dx * d, 0.0) + off).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(-dx * d, 0.0) + off).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(0.0, dy * d) + off).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(0.0, -dy * d) + off).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(dx * d, dy * d) + off).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(-dx * d, -dy * d) + off).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(dx * d, -dy * d) + off).a * w;
                        a += texture2D(uSampler, vTextureCoord + vec2(-dx * d, dy * d) + off).a * w;
                        weight += 8.0 * w;
                    }
                    a = clamp(a / max(1.0, weight * 0.35), 0.0, 1.0);
                    if (a > 0.01) {
                        float auraAlpha = a * uAlpha * (0.8 + 0.2 * sin(uTime * 15.0));
                        vec3 auraColor = uColor * (1.0 + a * 0.8);
                        gl_FragColor = vec4(auraColor * auraAlpha + src.rgb * src.a * (1.0 - auraAlpha), max(auraAlpha, src.a));
                    } else {
                        gl_FragColor = src;
                    }
                }`;
            } else {
                const bandPx = Math.min(Math.max(2, cfg.band | 0), H);
                currentBandNorm = bandPx / H;
                frag = glslHeader + `
                uniform float uScan;
                uniform float uBand;
                void main() {
                    vec4 src = texture2D(uSampler, vTextureCoord);
                    float y = 1.0 - vTextureCoord.y;
                    float halfB = max(uBand * 0.5, 0.0001);
                    float dist = abs(y - uScan);
                    float k = clamp(1.0 - dist / halfB, 0.0, 1.0);
                    k = smoothstep(0.0, 1.0, k);
                    float a = src.a;
                    vec3 glow = uColor * (uAlpha * k * a);
                    gl_FragColor = vec4(src.rgb + glow, src.a);
                }`;
            }

            const filter = new PIXI.Filter(null, frag);
            filter.padding = Math.max(cfg.thickness || 0, 40);
            
            filter.uniforms.uColor = [cfg.color.r / 255, cfg.color.g / 255, cfg.color.b / 255];
            filter.uniforms.uAlpha = cfg.alpha;
            
            if (cfg.style === "outline" || cfg.style === "pulse") {
                filter.uniforms.uTexSize = [texW, texH];
                filter.uniforms.uThickness = cfg.thickness;
                filter.uniforms.uBlur = cfg.blur;
            } else if (cfg.style === "sparkle" || cfg.style === "heat") {
                filter.uniforms.uTime = 0.0;
                filter.uniforms.uTexSize = [texW, texH];
            } else if (cfg.style === "aura") {
                filter.uniforms.uTime = 0.0;
                filter.uniforms.uTexSize = [texW, texH];
                filter.uniforms.uThickness = cfg.thickness;
                filter.uniforms.uBlur = cfg.blur;
            } else {
                filter.uniforms.uScan = currentBandNorm * 0.5;
                filter.uniforms.uBand = currentBandNorm;
            }

            const arr = (sp.filters && sp.filters.slice()) || [];
            for (let i = arr.length - 1; i >= 0; --i) {
                if (arr[i] && arr[i]._vsHighlightTag) arr.splice(i, 1);
            }
            filter._vsHighlightTag = true;
            arr.push(filter);
            sp.filters = arr;
            sp._vsHEF = {
                filter: filter,
                style: cfg.style,
                _W: W,
                _H: H,
                tick: 0,
                time: 0,
                bandNorm: (cfg.style === 'scan') ? (Math.min(Math.max(2, cfg.band | 0), H) / H) : 0,
                speedNorm: (cfg.speed || 1.6),
                scan: (cfg.style === 'scan') ? (Math.min(Math.max(2, cfg.band | 0), H) / H) : 0
            };
        } else {
            const f = sp._vsHEF.filter;
            f.uniforms.uColor = [cfg.color.r / 255, cfg.color.g / 255, cfg.color.b / 255];
            if (f.uniforms.uThickness !== undefined) f.uniforms.uThickness = cfg.thickness;
            if (f.uniforms.uBlur !== undefined) f.uniforms.uBlur = cfg.blur;
            if (cfg.style !== "pulse" && f.uniforms.uAlpha !== undefined) f.uniforms.uAlpha = cfg.alpha;
            if (cfg.style === "scan") {
                const bandPx = Math.min(Math.max(2, cfg.band | 0), H);
                const bandNorm = bandPx / H;
                sp._vsHEF.bandNorm = bandNorm;
                sp._vsHEF.speedNorm = (cfg.speed || 1.6);
                f.uniforms.uBand = bandNorm;
            } else if (cfg.style === "pulse" || cfg.style === "heat" || cfg.style === "sparkle" || cfg.style === "aura") {
                sp._vsHEF.speedNorm = (cfg.speed || 1.6);
            }
        }
        return true;
    }

    function updateGlowFilter(sp, cfg) {
        const S = sp._vsHEF;
        if (!S) return;
        if (cfg.style === 'scan') {
            S.scan += S.speedNorm / S._H;
            const halfB = S.bandNorm * 0.5;
            if (S.scan >= 1.0 + halfB) S.scan = halfB;
            if (S.filter.uniforms.uScan !== undefined) S.filter.uniforms.uScan = S.scan;
        } else if (cfg.style === 'pulse') {
            S.tick += S.speedNorm / 10;
            const wave = (Math.sin(S.tick) + 1) / 2;
            S.filter.uniforms.uAlpha = cfg.alpha * (0.3 + wave * 0.7);
        } else if (cfg.style === 'heat' || cfg.style === 'sparkle' || cfg.style === 'aura') {
            S.time += S.speedNorm / 30;
            if (S.filter.uniforms.uTime !== undefined) {
                S.filter.uniforms.uTime = S.time;
            }
        }
    }

    function removeGlowFilter(sp) {
        const S = sp && sp._vsHEF;
        if (!S) return;
        if (sp.filters && sp.filters.length) {
            const arr = sp.filters.filter(f => !(f && f._vsHighlightTag));
            sp.filters = arr.length > 0 ? arr : null;
        }
        sp._vsHEF = null;
    }

    const _GE_setupPage = Game_Event.prototype.setupPage;
    Game_Event.prototype.setupPage = function() {
        _GE_setupPage.apply(this, arguments);
        this._vsHE_cfg = readTag(this.page());
        this._vsHE_uiDirty = true;
        this._vsHE_dirty = true;
    };

    Sprite_Character.prototype.updateVSHighlightUI = function(cfg) {
        let isNewUI = false;
        if (!this._vsUI) {
            if (this.parent) {
                this._vsUI = new Sprite();
                this._vsUI.z = 9;
                this.parent.addChild(this._vsUI);
                isNewUI = true;
            } else {
                return;
            }
        } else if (this._vsUI.parent !== this.parent && this.parent) {
            this.parent.addChild(this._vsUI);
        }
        const ch = this._character;
        if (ch._vsHE_uiDirty || isNewUI) {
            const oldKids = this._vsUI.children;
            for (let i = 0; i < oldKids.length; i++) {
                const child = oldKids[i];
                if (child.bitmap && !child.bitmap.url && !child.bitmap._url) {
                    if (typeof child.bitmap.destroy === 'function') {
                        child.bitmap.destroy();
                    }
                }
                if (typeof child.destroy === 'function') {
                    child.destroy({ children: true, texture: false });
                }
            }
            this._vsUI.removeChildren();
            let currentY = 0;
            const hasText = cfg.text.length > 0;
            const hasIcon = cfg.icon > 0;
            if (hasText) {
                const textStr = cfg.text.replace(/_/g, ' ');
                const bmpW = Math.max(200, textStr.length * cfg.textsize);
                const bmpH = cfg.textsize + cfg.outlinetext * 2 + 10;
                const bmp = new Bitmap(bmpW, bmpH);
                bmp.fontSize = cfg.textsize;
                bmp.outlineWidth = cfg.outlinetext;
                bmp.outlineColor = cfg.outlinetextcolor;
                bmp.textColor = cfg.colortext;
                bmp.drawText(textStr, 0, 0, bmpW, bmpH, "center");
                const txtSp = new Sprite(bmp);
                txtSp.anchor.set(0.5, 1.0);
                txtSp.y = currentY;
                this._vsUI.addChild(txtSp);
                currentY -= (cfg.textsize + cfg.outlinetext * 2 + 4); 
            }

            if (hasIcon) {
                const iconSp = new Sprite(ImageManager.loadSystem('IconSet'));
                const pw = Window_Base._iconWidth || 32;
                const ph = Window_Base._iconHeight || 32;
                const sx = (cfg.icon % 16) * pw;
                const sy = Math.floor(cfg.icon / 16) * ph;
                iconSp.setFrame(sx, sy, pw, ph);
                iconSp.anchor.set(0.5, 1.0);
                iconSp.y = currentY;
                this._vsUI.addChild(iconSp);
            }
            ch._vsHE_uiDirty = false;
        }

        if (this._vsHE_uiScale > 0) {
            this._vsUI.visible = true;
            this._vsUI.scale.y = this._vsHE_uiScale;
            this._vsUI.scale.x = 0.5 + 0.5 * this._vsHE_uiScale;
            this._vsUI.opacity = this._vsHE_uiScale * 255;
            const ph = typeof this.patternHeight === "function" ? this.patternHeight() : (this.height || 48);
            this._vsUI.x = this.x + cfg.offx;
            this._vsUI.y = this.y - ph + cfg.offy;
            this._vsUI.z = 9;
            if (cfg.textfilter && this._vsHEF && this._vsHEF.filter) {
                this._vsUI.filters = [this._vsHEF.filter];
            } else {
                this._vsUI.filters = null;
            }
        } else {
            this._vsUI.visible = false;
        }
    };

    function checkLOS(x1, y1, x2, y2, regions) {
        if (!regions || regions.length === 0) return true;
        let dx = Math.abs(x2 - x1);
        let dy = Math.abs(y2 - y1);
        let sx = x1 < x2 ? 1 : -1;
        let sy = y1 < y2 ? 1 : -1;
        let err = dx - dy;
        let cx = x1;
        let cy = y1;
        while (true) {
            if (cx === x2 && cy === y2) break;
            if (cx !== x1 || cy !== y1) {
                if (regions.includes($gameMap.regionId(cx, cy))) return false;
            }
            let e2 = 2 * err;
            if (e2 > -dy) {
                err -= dy;
                cx += sx;
            }
            if (e2 < dx) {
                err += dx;
                cy += sy;
            }
        }
        return true;
    }

    const _SC_destroy = Sprite_Character.prototype.destroy;
    Sprite_Character.prototype.destroy = function(options) {
        if (this._vsUI) {
            const hasParent = !!this._vsUI.parent;
            if (hasParent) {
                this._vsUI.parent.removeChild(this._vsUI);
            }
            if (hasParent && typeof this._vsUI.destroy === 'function' && !this._vsUI._destroyed && !this._vsUI.destroyed) {
                try {
                    this._vsUI.destroy({ children: true, texture: false });
                } catch (e) {
                }
            }
            this._vsUI = null;
        }
        if (_SC_destroy) {
            _SC_destroy.call(this, options);
        } else if (Sprite.prototype.destroy) {
            Sprite.prototype.destroy.call(this, options);
        }
    };

    const _TouchInput_onMouseMove = TouchInput._onMouseMove;
    TouchInput._onMouseMove = function(event) {
        _TouchInput_onMouseMove.apply(this, arguments);
        this._vsIsTouchMode = false;
        if (typeof Utils !== "undefined" && Utils.RPGMAKER_NAME === "MV") {
            if (!this._mousePressed) {
                const x = Graphics.pageToCanvasX(event.pageX);
                const y = Graphics.pageToCanvasY(event.pageY);
                this._x = x;
                this._y = y;
            }
        }
    };

    const _TouchInput_onTouchStart = TouchInput._onTouchStart;
    TouchInput._onTouchStart = function(event) {
        _TouchInput_onTouchStart.apply(this, arguments);
        this._vsIsTouchMode = true;
    };

    const _TouchInput_onTouchMove = TouchInput._onTouchMove;
    TouchInput._onTouchMove = function(event) {
        _TouchInput_onTouchMove.apply(this, arguments);
        this._vsIsTouchMode = true;
    };

    const _TouchInput_onTouchEnd = TouchInput._onTouchEnd;
    TouchInput._onTouchEnd = function(event) {
        _TouchInput_onTouchEnd.apply(this, arguments);
        this._vsIsTouchMode = true;
    };

    const _SC_update = Sprite_Character.prototype.update;
    Sprite_Character.prototype.update = function() {
        _SC_update.apply(this, arguments);
        const ch = this._character;
        if (!(ch instanceof Game_Event)) return;
        const cfg = ch._vsHE_cfg;
        if (!cfg) {
            removeGlowFilter(this);
            if (this._vsUI) this._vsUI.visible = false;
            return;
        }
        let isVisible = false;
        if (cfg.trigger === 'always') {
            isVisible = true;
        } else {
            const dx = $gamePlayer.x - ch.x;
            const dy = $gamePlayer.y - ch.y;
            const dist = Math.hypot(dx, dy);
            const inRange = (cfg.radius <= 0 || dist <= cfg.radius);
            const hasLOS = inRange ? checkLOS($gamePlayer.x, $gamePlayer.y, ch.x, ch.y, cfg.blockRegions) : false;
            
            if (inRange && hasLOS) {
                if (cfg.trigger === 'char') {
                    isVisible = true;
                } else if (cfg.trigger === 'mouse') {
                    const isActive = TouchInput._vsIsTouchMode ? TouchInput.isPressed() : true;
                    if (isActive) {
                        const mx = TouchInput.x;
                        const my = TouchInput.y;
                        const pw = typeof this.patternWidth === "function" ? this.patternWidth() : (this.width || 48);
                        const ph = typeof this.patternHeight === "function" ? this.patternHeight() : (this.height || 48);
                        let lx = mx - ch.screenX();
                        let ly = my - ch.screenY();
                        if (this.worldTransform && this.worldTransform.applyInverse) {
                            const localPt = this.worldTransform.applyInverse(new PIXI.Point(mx, my));
                            lx = localPt.x;
                            ly = localPt.y;
                        }
                        const ax = this.anchor ? this.anchor.x : 0.5;
                        const ay = this.anchor ? this.anchor.y : 1.0;
                        const left = -pw * ax;
                        const right = pw * (1 - ax);
                        const top = -ph * ay;
                        const bottom = ph * (1 - ay);
                        if (lx >= left && lx <= right && ly >= top && ly <= bottom) {
                            if (cfg.pixelperfect && this.bitmap && this._frame) {
                                let cx = clamp(lx, -pw * ax, pw * (1 - ax) - 1);
                                let cy = clamp(ly, -ph * ay, ph * (1 - ay) - 1);
                                const px = Math.floor(cx + pw * ax + this._frame.x);
                                const py = Math.floor(cy + ph * ay + this._frame.y);
                                if (typeof this.bitmap.getAlphaPixel === 'function') {
                                    if (this._vsHE_lastPx !== px || this._vsHE_lastPy !== py) {
                                        this._vsHE_lastPx = px;
                                        this._vsHE_lastPy = py;
                                        this._vsHE_lastAlpha = this.bitmap.getAlphaPixel(px, py);
                                    }
                                    if (this._vsHE_lastAlpha > 0) isVisible = true;
                                } else {
                                    isVisible = true;
                                }
                            } else {
                                isVisible = true;
                            }
                        } else {
                            this._vsHE_lastPx = -1;
                            this._vsHE_lastPy = -1;
                        }
                    } else {
                        this._vsHE_lastPx = -1;
                        this._vsHE_lastPy = -1;
                    }
                }
            }
        }
        this._vsHE_uiScale = this._vsHE_uiScale || 0;
        if (isVisible) {
            this._vsHE_uiScale += 0.15;
        } else {
            this._vsHE_uiScale -= 0.15;
        }
        this._vsHE_uiScale = clamp(this._vsHE_uiScale, 0, 1);
        if (cfg.icon > 0 || cfg.text.length > 0) {
            this.updateVSHighlightUI(cfg);
        } else if (this._vsUI) {
            this._vsUI.visible = false;
        }
        if (!isVisible && this._vsHE_uiScale === 0) {
            if (this._vsHEF && this.filters) {
                const arr = this.filters.filter(f => f !== this._vsHEF.filter);
                this.filters = arr.length > 0 ? arr : null;
            }
            return;
        } else {
            if (this._vsHEF) {
                let arr = this.filters ? this.filters.slice() : [];
                if (!arr.includes(this._vsHEF.filter)) {
                    arr.push(this._vsHEF.filter);
                    this.filters = arr;
                }
            }
        }
        if (!ensureGlowFilter(this, cfg)) {
            removeGlowFilter(this);
            return;
        }
        if (cfg.style === 'scan' || cfg.style === 'pulse' || cfg.style === 'heat' || cfg.style === 'sparkle' || cfg.style === 'aura') {
            if (ch._vsHE_dirty || !this._vsHEF) {
                if (cfg.style === 'scan') {
                    this._vsHEF.scan = this._vsHEF.bandNorm * 0.5;
                }
                ch._vsHE_dirty = false;
            }
            updateGlowFilter(this, cfg);
        } else {
            ch._vsHE_dirty = false;
        }
    };
})();