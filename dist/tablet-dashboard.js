/* Tablet Dashboard 0.37.0. Built from src/ by build.mjs: do not edit.
   Includes the Barlow font, SIL Open Font License 1.1, see assets/Barlow-OFL.txt */
(() => {
'use strict';
const VERSION = "0.37.0";
const STYLE = "*{box-sizing:border-box}\n[hidden]{display:none!important}\n.stage{position:relative;display:flex;overflow:hidden;transform-origin:0 0;background:var(--bg);color:var(--ink);font:400 18px/1.25 \"TD Barlow\",sans-serif;user-select:none;-webkit-user-select:none;touch-action:manipulation}\n.stage[data-theme=light]{color-scheme:light;--bg:#cfe3f3;--card:#ffffff;--raise:#e6eff6;--ink:#162231;--mute:#4c5d70;--line:#c9d6e1;--solar:#e8a900;--solarfill:#ffeba6;--good:#1fa65a;--fair:#f7c948;--low:#ef7b3a;--use:#1767ad;--bat:#117a55;--onsolar:#ffffff;--none:#e6eff6;--on:#162231;--onink:#ffffff;--glass:rgba(255,255,255,.84)}\n.stage[data-theme=dark]{color-scheme:dark;--bg:#0d1726;--card:#182539;--raise:#26374f;--ink:#f3f6fa;--mute:#a9b8ca;--line:#33455e;--solar:#ffd34d;--solarfill:rgba(255,211,77,.42);--good:#3cc77a;--fair:#f7cf5a;--low:#f28a4e;--use:#7cc0ff;--bat:#62d6a5;--onsolar:#162231;--none:#2c3e57;--on:#f3f6fa;--onink:#162231;--glass:rgba(24,37,57,.86)}\nbutton{font:inherit;color:inherit;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}\nbutton:active:not([aria-disabled=true]){transform:scale(.97)}\nbutton:focus-visible{outline:3px solid #ff8a3c;outline-offset:2px}\n/* A figure or chart that opens its history. Comes early so each place can still style it. */\n.fig{display:block;padding:0;margin:0;background:none;border-radius:8px;text-align:left}\nbutton[data-held]{outline:3px solid #ff8a3c;outline-offset:2px}\nh1{margin:0;font-size:34px;line-height:48px;font-weight:700}\nh2{margin:0;font-size:21px;line-height:1.2;font-weight:700}\n\nnav{width:104px;flex:none;padding:16px 8px;background:var(--card);display:flex;flex-direction:column;gap:6px}\n.nav{flex:1;min-height:0;border-radius:18px;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:transparent}\n.nav[aria-current=page]{background:var(--on);color:var(--onink)}\n.nav-name{font-size:17px;line-height:1.15;font-weight:700}\n.nav-status{font-size:15px;line-height:1.1;font-weight:500;min-height:1.1em;white-space:nowrap}\n.theme{height:48px;flex:none;border-radius:14px;background:var(--raise);font-size:16px;font-weight:600;touch-action:none}\n\nmain{flex:1;min-width:0;padding:16px}\n.page{height:100%;display:flex;flex-direction:column;gap:12px}\n.empty{flex:1;border-radius:20px;background:var(--card);color:var(--mute);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-size:21px;font-weight:500}\n.tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\n.tile{min-height:96px;padding:14px 18px;border-radius:20px;background:var(--card);display:flex;flex-direction:column;justify-content:space-between;text-align:left}\n.tile-name{font-weight:700}\n.tile-state{min-height:1.25em;color:var(--mute);font-weight:500}\n.tile[aria-pressed=true]{background:var(--on);color:var(--onink)}\n.tile[aria-pressed=true] .tile-state{color:inherit}\n.tile[aria-disabled=true]{background:transparent;color:var(--mute);box-shadow:inset 0 0 0 2px var(--mute);cursor:default}\n\n.notice,.toast{position:absolute;left:calc(50% + 52px);transform:translateX(-50%);padding:12px 20px;border-radius:14px;font-weight:600;white-space:nowrap;background:#162231;color:#fff;box-shadow:0 0 0 2px #fff}\n.notice{top:16px}\n.toast{bottom:24px}\n.shade{position:absolute;inset:0;background:rgba(8,14,24,.6);display:grid;place-items:center}\n.sheet{width:380px;padding:22px;border-radius:20px;background:var(--card);display:flex;flex-direction:column;gap:10px}\n.sheet button{height:56px;border-radius:14px;background:var(--raise);font-weight:600}\n.sheet .strong{background:var(--on);color:var(--onink)}\n.sheet p{margin:4px 0 0;text-align:center;color:var(--mute);font-size:16px}\n\n.fill{position:absolute;inset:0;width:100%;height:100%}\n.mute,.card-note{color:var(--mute)}\n.home{position:relative;height:100%;display:flex;flex-direction:column;gap:14px}\n.home-top{height:76px;flex:none;display:flex;gap:14px}\n.home-body{flex:1;min-height:0;display:grid;grid-template-columns:380px minmax(0,1fr);gap:14px}\n/* Home's top: the time and weather, then Needs attention (shared with music while it plays). */\n.top-now{width:380px;flex:none;display:flex;align-items:center;gap:14px;padding:0 16px}\n.top-time{display:flex;flex-direction:column;flex:none}\n.top-clock{font-size:44px;line-height:1;font-weight:600;letter-spacing:-1px}\n.top-date{font-size:15px;font-weight:500;color:var(--mute);white-space:nowrap}\n.top-rule{width:1px;align-self:stretch;margin:14px 0;background:var(--line);flex:none}\n.top-weather{flex:1;min-width:0;padding:0;background:none;text-align:left;display:flex;flex-direction:column;gap:4px;pointer-events:auto}\n.top-weather .wx-now{display:block;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.top-weather .wx-now b{font-size:26px;line-height:1}\n.top-days{display:flex;gap:12px;font-size:15px;font-weight:500;color:var(--mute);white-space:nowrap}\n.top-days b{color:var(--ink);font-weight:700}\n.top-days b[data-hot=true]{color:#d9560f}\n.stage[data-theme=dark] .top-days b[data-hot=true]{color:#f28a4e}\n.att{flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:0 14px}\n.att-row-wrap{flex:1;min-width:0;display:flex;align-items:center;gap:8px;overflow:hidden}\n.att-row-wrap[hidden]{display:none}\n.att .notices,.att-chips{display:contents}\n.att .notice-chip{height:44px;border-radius:22px;flex:none;white-space:nowrap;pointer-events:auto}\n.att-chip[data-you=true],.att-more{background:var(--raise)!important;color:var(--ink)!important;box-shadow:inset 0 0 0 2px var(--line)}\n.att-you{display:inline-flex;opacity:.75;margin-left:-2px}\n.att-clear{display:flex;align-items:center;gap:10px;font-size:18px;font-weight:500;color:var(--mute)}\n.att-tick{width:32px;height:32px;border-radius:50%;background:var(--good);color:#fff;display:grid;place-items:center}\n.att-tick svg{width:18px;height:18px;stroke-width:3}\n.att>.music{flex:1;min-width:0;height:100%;padding:0;background:none;border-radius:0;animation:none}\n.att[data-mode=both]>.music{flex:0 0 330px;border-left:1px solid var(--line);padding-left:12px;border-radius:0}\n.att>.music .art{width:52px;height:52px}\n.att-shade{z-index:8;border-radius:20px;pointer-events:auto}\n.att-sheet{width:540px;max-height:calc(100% - 40px);overflow-y:auto}\n.att-sheet-head{display:flex;justify-content:space-between;align-items:center}\n.sheet .att-close{height:44px;padding:0 18px}\n.att-list{display:flex;flex-direction:column;gap:8px}\n.sheet .att-row,.att-row{display:flex;align-items:center;gap:10px;min-height:52px;height:auto;padding:6px 14px;border-radius:14px;background:var(--raise);text-align:left}\n.att-row i{width:14px;height:14px;flex:none;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(22,34,49,.2)}\n.att-row .mute{margin-left:auto;font-size:15px;font-weight:500;white-space:nowrap}\n.att-icon{display:inline-flex}\n.sheet .att-clear-btn{margin-left:auto;height:40px;padding:0 16px;border-radius:12px;background:var(--card)}\n.light-room:not(:has(.light-tiles>:not([hidden]))){display:none}\n.ph-home{position:relative}\n.ph-att-chips{display:flex;flex-wrap:wrap;gap:8px}\n.ph-att-chips .notices{display:contents}\n.ph-att-note{display:inline-flex;align-items:center;gap:4px;font-size:13px;opacity:.7}\n.ph-att-you .att-you{display:none}\n.ph-att .notice-chip{min-height:40px;height:auto;padding-top:4px;padding-bottom:4px;text-align:left}\n.ph-home .att-sheet{width:calc(100% - 24px)}\n.sheet p.att-group{margin:8px 0 0;text-align:left;font-weight:700;font-size:15px}\n.column{display:flex;flex-direction:column;gap:14px;min-width:0;min-height:0}\n.card{position:relative;background:var(--card);border-radius:20px}\n.cover{position:absolute;inset:0;width:100%;padding:0;background:none;border-radius:20px}\nbutton.cover:active:not([aria-disabled=true]){transform:none;background:rgba(128,150,175,.14)}\n.card-head{display:flex;justify-content:space-between;align-items:baseline;pointer-events:none}\n.card-head h2{display:flex;align-items:center;gap:4px}\n.card-note{white-space:nowrap}\n.card>:not(.cover){position:relative}\n.card>div:not(.door-buttons){pointer-events:none}\n.card button{pointer-events:auto}\n\n.scene{position:relative;flex:1;min-height:396px;border-radius:20px;overflow:hidden;isolation:isolate}\n.sky-front{pointer-events:none}\n.damp{background:linear-gradient(rgba(74,90,108,.5),rgba(88,108,130,.34) 45%,rgba(60,74,90,.46));pointer-events:none;transition:opacity 4s}\n.house{position:absolute;left:0;bottom:0;width:100%;aspect-ratio:1672/941}\n.beam{position:absolute}\n.lines{position:absolute;inset:0;width:100%;height:100%;will-change:transform}\n.flow{stroke-dasharray:1 27;stroke-linecap:round;animation:flow 1s linear infinite}\n.scene-battery{cursor:pointer}\n.flow[data-on=false]{display:none}\n@keyframes flow{to{stroke-dashoffset:-28}}\n@media (prefers-reduced-motion:reduce){.flow{animation:none}}\n.energy-label,.scene-note,.camera-note{position:absolute;background:#162231;color:#fff;border-radius:10px;padding:5px 10px;font-size:16px;font-weight:600;line-height:1.25;white-space:nowrap}\n.energy-label{transform:translate(-50%,-50%);z-index:1;border:0}\n.energy-today{display:block;font-size:13px;font-weight:500;line-height:1.2;opacity:.72;text-align:center}\n.energy-today[hidden]{display:none}\nbutton.energy-label:active:not([aria-disabled=true]){transform:translate(-50%,-50%) scale(.97)}\n.energy-label::after{content:\"\";position:absolute;inset:-9px -4px}\n.energy-label,.house .spot{z-index:1} /* above the weather */\n.scene-note{left:50%;top:40%;transform:translateX(-50%)}\n.scene-text{position:absolute;pointer-events:none;font-size:17px;font-weight:500}\n.scene-text.left{left:18px;top:9px}\n.scene-text.right{right:18px;top:12px;text-align:right}\n.clock{font-size:50px;line-height:1;font-weight:600;letter-spacing:-1px}\n.weather-now{display:inline-block;font-size:26px;line-height:1.1;font-weight:600;min-height:1.1em;pointer-events:auto}\n/* Home's outside picture: the house at the right, the lawn carried on to the left. */\n.scene.compact{flex:1;min-height:200px}\n.scene.compact .house{left:auto;right:0;width:auto;height:100%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%);mask-image:linear-gradient(90deg,transparent,#000 7%)}\n.ground{position:absolute;left:0;right:0;bottom:0;height:14%;display:none}\n.scene.compact .ground{display:block}\n.scene.compact .clock{font-size:44px}\n.scene.compact .scene-text.left{left:16px;top:6px}\n.scene.compact .adv-pill{top:12px;left:12px;height:38px;font-size:16px}\n.scene.compact .energy-label{font-size:14px;padding:2px 7px;border-radius:8px}\n.weather-block{position:absolute;left:10px;bottom:10px;width:268px;padding:6px 12px 8px;border-radius:14px;background:var(--glass);color:var(--ink);text-align:left;display:flex;flex-direction:column;gap:2px}\n.wx-now{font-size:17px;font-weight:500;line-height:1.2}\n.wx-now b{font-size:24px;font-weight:700}\n.wx-day{display:grid;grid-template-columns:78px minmax(0,1fr) 62px;gap:8px;align-items:center;font-size:16px;font-weight:600;line-height:1.3}\n.wx-range{text-align:right;white-space:nowrap}\n.wx-bar{display:block;width:100%;height:12px}\n.wx-track{fill:var(--line)}\n\n/* Home's inside view: both floors, each room outlined by its temperature against its target. */\n.inside{height:280px;flex:none;padding:10px 14px 12px;display:flex;flex-direction:column;gap:6px}\n.home .inside{height:250px}\n.home .halves{height:180px}\n.inside .card-note{display:flex;gap:12px;font-size:15px}\n.key i{display:inline-block;width:14px;height:10px;border-radius:3px;margin-right:4px;vertical-align:0}\n.key.cool i{box-shadow:inset 0 0 0 3px #4f8fd8}\n.key.comfy i{box-shadow:inset 0 0 0 2px #3cc77a88}\n.key.warm i{box-shadow:inset 0 0 0 3px #e8742a}\n.key.moved i{width:10px;border-radius:50%;background:#7a5cc4}\n.key.lit i{width:10px;border-radius:50%;background:#ffd34d;box-shadow:0 0 6px 2px #ffd34d}\n.plans{flex:1;min-height:0;display:flex;gap:12px;justify-content:center}\n.plan{position:relative;height:100%;flex:none;pointer-events:none}\n.plan-box{position:relative;height:100%;overflow:hidden;border-radius:10px;background:#fff}\n.plan-box>img{position:absolute;max-width:none;display:block}\n.stage[data-theme=dark] .plan-box>img{filter:brightness(.68)}\n.plan-floor{position:absolute;left:6px;top:4px;padding:0 6px;border-radius:7px;background:var(--card);font-size:14px;font-weight:700}\n.plan-room{position:absolute;padding:0;border-radius:4px;background:transparent;color:#162231;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;pointer-events:auto}\n.plan-outline{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}\n.plan-edge{fill:none;stroke-linejoin:round}\n.plan-name,.plan-temp{position:relative;background:rgba(255,255,255,.86);border-radius:5px;padding:0 4px;line-height:1.15;white-space:nowrap}\n.plan-name{font-size:13px;font-weight:600}\n.plan-temp{font-size:18px;font-weight:600}\n.plan-temp:empty{display:none}\n.plan-humid{position:relative;margin-top:2px;background:rgba(255,255,255,.86);border-radius:5px;padding:0 4px;font-size:13px;font-weight:700;line-height:1.15;white-space:nowrap}\n.plan-humid:empty{display:none}\n.wx-humid{margin-left:8px;font-size:15px;font-weight:700}\n.wx-humid[data-tone=wet]{color:#1f6cb8}\n.wx-humid[data-tone=dry]{color:#b55d0c}\n.stage[data-theme=dark] .wx-humid[data-tone=wet]{color:#7cc0ff}\n.stage[data-theme=dark] .wx-humid[data-tone=dry]{color:#f2a65e}\n.plan-humid[data-tone=wet]{color:#1f6cb8}\n.plan-humid[data-tone=dry]{color:#b55d0c}\n.plan-fan{position:absolute;left:4px;top:4px;display:flex;align-items:center;gap:2px;background:rgba(255,255,255,.9);color:#1d6b52;border-radius:9px;padding:1px 5px 1px 3px;font-size:13px;font-weight:700;line-height:1.2}\n.plan-fan[hidden]{display:none}\n.plan-move{position:absolute;left:5px;bottom:5px;width:12px;height:12px;border-radius:50%;background:#7a5cc4;box-shadow:0 0 0 4px rgba(122,92,196,.25)}\n.plan-move[data-now=true]{box-shadow:0 0 0 5px rgba(122,92,196,.4)}\n.plan-move[hidden]{display:none}\n.plan-fan .fan-icon{width:14px;height:14px}\n.plan-room[data-lit=true]::after{content:\"\";position:absolute;right:5px;top:5px;width:14px;height:14px;border-radius:50%;background:#ffd34d;box-shadow:0 0 12px 5px rgba(255,211,77,.7)}\n.plan-box.plain{display:flex;flex-wrap:wrap;gap:6px;padding:28px 6px 6px;background:var(--raise);width:340px}\n.plan-box.plain .plan-room{position:relative;overflow:hidden;flex:1 1 90px;min-height:60px;background:var(--card)}\n\n/* Home's notices, in the calendar card. */\n.notices{display:flex;flex-wrap:wrap;gap:6px}\n.notice-chip{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 14px;border-radius:19px;font-size:16px;font-weight:600;color:#162231;box-shadow:inset 0 0 0 2px rgba(22,34,49,.15)}\n.notice-chip:has(.notice-icon){padding-left:9px}\n.notice-icon{display:flex;flex:none;--mdc-icon-size:22px}\n.notice-icon svg{stroke-width:2.1}\n.notice-chip[data-mode=ask]{box-shadow:inset 0 0 0 3px #162231}\n.notice-chip[data-mode=undo]{background:var(--raise);color:var(--ink);box-shadow:none}\n/* Who's home: a card of its own between the front door and the calendar. */\n.card.people{flex:none;padding:12px 10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:6px}\n.person{padding:0;background:none;display:flex;flex-direction:column;align-items:center;gap:1px;font-size:14px;line-height:1.15;color:var(--mute);min-width:0}\n.person b{color:var(--ink);font-size:15px;margin-top:3px}\n.person .place{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.face{position:relative;width:44px;height:44px;border-radius:50%;overflow:hidden;display:grid;place-items:center;color:#162231;font-size:19px;font-weight:700;box-shadow:0 0 0 3px var(--card),0 0 0 5px var(--line)}\n.face img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.person[data-home=true] .face{box-shadow:0 0 0 3px var(--card),0 0 0 5px var(--good)}\n\n.halves{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;height:200px;flex:none}\n.half{transition:box-shadow .2s}\n.ac-row{display:flex;height:52px}\n.ac .card-head{align-items:center;gap:10px}\n.ac .card-head .card-note{margin-left:auto}\n.ac-power{flex:none;width:42px;height:42px;margin:-6px 0;padding:0;border-radius:12px;background:var(--raise);display:grid;place-items:center;pointer-events:auto}\n.ac-power svg{width:22px;height:22px}\n.card.ac[data-on=true]{outline:4px solid var(--good);outline-offset:-4px}\n.ac-power[aria-disabled=true]{opacity:.4;cursor:default}\n.ac-smart{flex:1;min-width:0;display:flex;align-items:center;gap:8px;border-radius:12px;padding:0 6px 0 12px;background:var(--raise);box-shadow:inset 0 0 0 3px var(--line);pointer-events:auto}\n.ac-smart[data-smart=on]{box-shadow:inset 0 0 0 3px var(--good)}\n.ac-smart[data-smart=paused]{box-shadow:inset 0 0 0 3px #ffc65c}\n.ac-smart-words{flex:1;min-width:0;padding:0;background:none;text-align:left;display:flex;flex-direction:column;line-height:1.15}\n.ac-smart-words small{font-size:13px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:var(--mute)}\n.ac-smart-words b{font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.ac-smart-act{flex:none;height:38px;padding:0 14px;border-radius:10px;background:var(--card);font-weight:600;white-space:nowrap}\n.ac-smart-act[aria-disabled=true]{opacity:.4;cursor:default}\n.home .favs>*{flex:1 1 30%}\n.half{padding:14px 18px;display:flex;flex-direction:column;justify-content:space-between}\n.ac-temp{display:flex;align-items:center;gap:6px}\n.big{font-size:44px;line-height:1;font-weight:600;margin-right:auto}\n.goal{width:44px;text-align:center;font-size:24px;font-weight:700}\n.round,.play{flex:none;padding:0;background:var(--raise);width:52px;height:52px;border-radius:16px;font-size:30px;line-height:1;display:grid;place-items:center}\n.play{width:60px;height:60px;border-radius:50%;background:var(--on);color:var(--onink)}\n.disc{border-radius:50%}\n.round[aria-disabled=true],.play[aria-disabled=true],.quick[aria-disabled=true]{opacity:.4;cursor:default}\n.ac-floors{display:flex;justify-content:space-between;color:var(--mute);font-size:17px}\n.pair{display:flex;flex-wrap:wrap;gap:8px}\n.pair>*{flex:1 1 40%;min-width:0}\n.quick{height:48px;border-radius:12px;padding:0 6px;font-weight:600;background:var(--raise)}\n.quick[aria-pressed=true]{background:var(--on);color:var(--onink)}\n.fav{height:50px;border-radius:12px;padding:0 6px;font-weight:600;line-height:1.1;background:var(--raise);display:flex;flex-direction:column;align-items:center;justify-content:center}\n.fav .tile-name{font-weight:600;white-space:nowrap}\n.fav .tile-state{min-height:0;font-size:15px}\n.fav[aria-pressed=true],.fav[data-asking=true]{background:#ffc65c;color:#162231}\n.fav[data-asking=true] .tile-state,.fav[aria-pressed=true] .tile-state{color:inherit}\n.fav[aria-disabled=true]{background:transparent;color:var(--mute);box-shadow:inset 0 0 0 2px var(--line);cursor:default}\n\n/* While something plays, a small music card sits under the calendar. */\n.music{height:64px;flex:none;padding:0 8px 0 10px;display:flex;align-items:center;gap:8px;animation:music-in .35s ease-out}\n@keyframes music-in{from{transform:translateY(80px);opacity:0}}\n@media (prefers-reduced-motion:reduce){.music{animation:none}}\n.music .card-head{display:none}\n.music .round,.music .play{width:46px;height:46px;font-size:26px}\n.music .art{width:46px;height:46px;border-radius:10px}\n.music>.card-head{flex:1}\n.art{position:relative;width:72px;height:72px;flex:none;border-radius:14px;overflow:hidden;background:#a9ceff;color:#162231;display:grid;place-items:center;pointer-events:none}\n.art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.music-text{flex:1;min-width:0}\n.one-line{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n\n.calendar{flex:1;min-height:0;padding:14px 16px;display:flex;flex-direction:column;gap:8px}\n.events{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:hidden}\n.event{display:grid;grid-template-columns:76px 72px minmax(0,1fr);gap:10px;align-items:center;flex:none;min-height:50px;border-top:1px solid var(--line);padding-top:6px}\n.event .who.none{visibility:hidden}\n.when{line-height:1.15;white-space:nowrap}\n.when b{display:block;font-size:20px;font-weight:700}\n.who{border-radius:12px;padding:4px 0;text-align:center;font-weight:700;line-height:1.15;white-space:pre-line;color:#162231}\n.what{font-size:18px;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n\n.door{overflow:hidden;flex:none}\n/* The doorbell rang or a person is at the door: the picture fills Home for a minute. */\n.home .door[data-big=true]{position:absolute;inset:0;z-index:7;background:#0b121c;display:flex;align-items:center;justify-content:center}\n.home .door[data-big=true] .camera{width:auto;height:100%;max-width:100%;background:none}\n.card.door>.door-close{position:absolute;right:14px;top:14px;z-index:2;height:52px;padding:0 22px;border-radius:14px;background:#ffffff;color:#162231;font-weight:600;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.3)}\n.card.door>.door-close[hidden],.home .door[data-big=true]>.door-buttons{display:none}\n/* The whole camera picture, square and never cropped. */\n.camera{display:block;position:relative;width:100%;aspect-ratio:1;padding:0;background:#26374f}\n.camera img{width:100%;height:100%;object-fit:contain;display:block}\n.camera-live{position:absolute;inset:0;display:flex;align-items:center;overflow:hidden;pointer-events:none;--ha-card-border-radius:0;--ha-card-border-width:0;--ha-card-box-shadow:none;--ha-card-background:transparent}\n.camera-live:empty{display:none}\n.cam-view .camera-live[data-playing=false]{opacity:0}\n.camera-live>*{flex:1;width:100%}\n.camera-note{left:10px;top:10px}\n.card.door>.door-buttons{position:absolute;left:10px;right:10px;bottom:10px;display:flex;gap:8px;justify-content:flex-end;pointer-events:none}\n.door-buttons>*{flex:0 1 50%;height:48px;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.3)}\n.alarm{border-radius:12px;padding:0 14px;display:flex;justify-content:space-between;align-items:center;font-weight:600;background:var(--card)}\n.alarm[data-alert=true]{background:#c62828;color:#fff}\n\n.lights{height:100%;display:grid;grid-template-columns:744px minmax(0,1fr);gap:14px}\n.lights.only-rooms{grid-template-columns:minmax(0,1fr)}\n.lights-scene{flex:none;height:460px;min-height:0}\n.scene-title{position:absolute;left:20px;top:14px;line-height:1;pointer-events:none}\n.spot{position:absolute;width:48px;height:48px;margin:-24px;padding:0;border-radius:50%;background:rgba(22,34,49,.55);display:grid;place-items:center}\n.dot{width:18px;height:18px;border-radius:50%;border:3px solid #fff}\n.spot[aria-disabled=true]{opacity:.4;cursor:default}\n.front{flex:1;min-height:0;padding:16px 20px;display:flex;flex-direction:column;justify-content:space-between}\n.looks,.switches{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}\n.switches{grid-template-columns:repeat(3,minmax(0,1fr))}\n.look{height:52px}\n.look[aria-disabled=true],.swatch[aria-disabled=true],.all-off[aria-disabled=true]{opacity:.4;cursor:default}\n.colours{display:flex;align-items:center;justify-content:space-between}\n.segments{width:220px;display:flex;gap:4px;background:var(--raise);padding:4px;border-radius:14px}\n.segments button{height:44px;flex:1;padding:0 4px;border-radius:11px;font-weight:600;background:transparent}\n.segments button[aria-pressed=true]{background:var(--on);color:var(--onink)}\n.swatch{width:50px;height:50px;padding:0;border-radius:50%;box-shadow:inset 0 0 0 1px var(--line)}\n.swatch[aria-pressed=true]{box-shadow:0 0 0 3px var(--card),0 0 0 7px var(--ink)}\n.rooms-list{padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;min-height:0;overflow-y:auto}\n.rooms-head{display:flex;justify-content:space-between;align-items:center}\n.card>.rooms-head,.card>.light-room,.card>.looks,.card>.colours,.card>.switches{pointer-events:auto}\n.all-off{height:50px;min-width:120px;padding:0 20px;border-radius:12px;font-weight:600;background:var(--on);color:var(--onink)}\n.light-room{display:grid;grid-template-columns:92px minmax(0,1fr);align-items:center;gap:10px;font-weight:600}\n.light-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.light-tiles .fav{height:58px}\n.light-tiles .fav .tile-name{max-width:100%;overflow:hidden;text-overflow:ellipsis}\n\n.cal{position:relative}\n.cal header{height:48px;flex:none;display:flex;align-items:center;gap:16px}\n.cal header .segments{margin-left:auto;background:var(--card)}\n.cal-week{flex:1;min-height:0;display:grid;grid-template-columns:118px 190px repeat(6,minmax(0,1fr));column-gap:8px;row-gap:6px}\n.cal-day{display:flex;align-items:center;justify-content:space-between;gap:4px;min-width:0;padding:0 6px 0 12px;border-radius:14px;background:var(--card);text-align:left;line-height:1.1;font-weight:600}\n.cal-day b{display:block;font-size:26px;font-weight:700}\n.cal-day.today{background:var(--on);color:var(--onink)}\n.cal-temp{padding:4px 6px;border-radius:12px;font-size:19px;font-weight:700}\n.cal-temp[data-heat=warm]{background:#ffd39a;color:#162231}\n.cal-temp[data-heat=high]{background:#ff9466;color:#162231}\n.cal-slot{border-radius:14px;background:var(--card)}\n.cal-slot.weekend{background:var(--raise)}\n.cal-lane{display:flex;flex-direction:column;justify-content:center;min-width:0;padding:0 12px;border-radius:14px;color:#162231}\n.cal-lane>span:first-child{font-size:24px;font-weight:700;line-height:1.1;overflow:hidden;text-overflow:ellipsis}\n.cal-at{font-size:17px;line-height:1.2}\nbutton.cal-lane,button.tl-head{text-align:left}\n.cal-block{position:relative;min-width:0;min-height:0;margin:3px;padding:0;display:flex;flex-direction:column;gap:3px;background:none;text-align:left;overflow:hidden}\n.cal-event{flex:1;min-height:0;display:flex;flex-direction:column;padding:6px 8px;border-radius:11px;color:#162231;font-size:16px;line-height:1.18;overflow:hidden}\n.cal-event b{flex:none;font-weight:700;white-space:pre-line}\n.cal-event span,.cal-what,.cal-chip{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}\n.cal-week.roomy .cal-block:not(.many) .cal-event span{-webkit-line-clamp:3}\n.cal-week .cal-block.tall:not(.many) .cal-event span{-webkit-line-clamp:6}\n.cal-block.many .cal-event{padding:2px 8px;font-size:15px}\n.cal-block.many .cal-event span{-webkit-line-clamp:1}\n.cal-block.tight .cal-event{flex:0 0 auto;display:block;padding:3px 8px;white-space:nowrap;text-overflow:ellipsis}\n.cal-block.tight .cal-event b{white-space:nowrap}\n.cal-block.tight .cal-event span{display:inline;margin-left:5px}\n.cal-more{flex:none;font-size:14px;font-weight:700;line-height:1.1;padding-left:4px}\n.cal-body{position:relative;flex:1;min-height:0;display:flex;gap:12px}\n.cal-body>.cal-week{flex:1;min-width:0}\n.cal-fold{flex:none;width:44px;border-radius:14px;background:var(--raise);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:16px;font-weight:600;padding:0}\n.cal-fold span{writing-mode:vertical-rl;transform:rotate(180deg)}\n.cal-fold svg{transform:rotate(180deg);transition:transform .3s}\n.cal-body[data-open=true] .cal-fold svg{transform:none}\n.cal-laterbox{position:absolute;top:0;bottom:0;right:56px;width:300px;z-index:4;display:flex;opacity:0;visibility:hidden;transform:translateX(24px);transition:transform .3s,opacity .3s,visibility 0s .3s}\n.cal-body[data-open=true] .cal-laterbox{opacity:1;visibility:visible;transform:none;transition-delay:0s}\n.cal-later{flex:1;min-width:0;display:flex;flex-direction:column;gap:14px;padding:16px;border-radius:20px;background:var(--card);box-shadow:0 8px 28px #0004;overflow:hidden}\n.cal-later h2{flex:none;margin:0;font-size:22px}\n.cal-next{flex:none;min-width:0;display:flex;align-items:center;gap:12px;padding:0;background:none;text-align:left;line-height:1.2}\n.cal-next>span:last-child{display:flex;flex-direction:column;min-width:0}\n.cal-next .cal-what{-webkit-line-clamp:2}\n.cal-otherslot{position:relative;min-width:0;display:flex;align-items:center}\n.cal-otherslot.open{z-index:3}\n.cal-other{height:28px;padding:0 10px 0 12px;border-radius:14px;background:var(--raise);color:var(--ink);font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:4px;white-space:nowrap}\n.cal-other svg{transform:rotate(90deg);transition:transform .2s}\n.cal-other[aria-expanded=true]{background:var(--on);color:var(--onink)}\n.cal-other[aria-expanded=true] svg{transform:rotate(-90deg)}\n.cal-pop{position:absolute;top:100%;left:0;margin-top:4px;width:max-content;min-width:100%;max-width:280px;display:flex;flex-direction:column;gap:4px;padding:6px;border-radius:14px;background:var(--card);box-shadow:0 8px 24px #0005}\n.cal-pop.edge{left:auto;right:0}\n.cal-pop .cal-event{flex:none;background:#d5dee7;color:#162231;text-align:left}\n.cal-bar{width:14px;height:44px;flex:none;border-radius:7px}\n.cal-month{flex:1;min-height:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-template-rows:28px repeat(4,minmax(0,1fr));gap:6px}\n.cal-dow{padding-left:10px;font-weight:700}\n.cal-cell{min-width:0;min-height:0;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:4px;padding:6px;border-radius:14px;background:var(--card);text-align:left;overflow:hidden}\n.cal-cell.today{background:var(--raise);box-shadow:inset 0 0 0 2px var(--ink)}\n.cal-cell.past .cal-date{color:var(--mute)}\n.cal-date{flex:none;font-size:18px;font-weight:700;line-height:1.2;padding-left:3px}\n.cal-chip{flex:none;border-radius:8px;color:#162231;padding:3px 7px;font-size:15px;line-height:1.15}\n.cal-cell.busy .cal-chip{-webkit-line-clamp:1}\n.cal header .segments{width:330px}\n.cal-timeline{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px}\n.tl-row{flex:none;display:grid;grid-template-columns:76px repeat(var(--columns),minmax(0,1fr))}\n.tl-head{min-width:0;margin:0 3px;padding:6px 10px;border-radius:14px;color:#162231;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:8px;align-items:baseline;line-height:1.2}\n.tl-head b{font-size:22px;font-weight:700;overflow:hidden;text-overflow:ellipsis}\n.tl-free{grid-row:2;grid-column:1/-1;font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.tl-at{grid-row:1;grid-column:2;font-size:15px;white-space:nowrap}\n.tl-label{align-self:center;font-size:15px;font-weight:600;color:var(--mute)}\n.tl-cell{min-width:0;margin:0 3px;display:flex;flex-direction:column;gap:3px}\n.tl-chip{height:24px;padding:0 8px;border-radius:8px;color:#162231;font-size:15px;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.tl-more{padding:0 8px;background:none;font-size:14px;font-weight:700;text-align:left}\n.tl-body{flex:1;min-height:0;display:flex;padding:8px 0;border-radius:20px;background:var(--card)}\n.tl-axis{position:relative;width:76px;flex:none}\n.tl-hour{position:absolute;right:8px;transform:translateY(-50%);font-size:15px;color:var(--mute);white-space:nowrap}\n.tl-hour.day{color:var(--ink);font-weight:700}\n.tl-grid{position:relative;flex:1;min-width:0;overflow:hidden}\n.tl-night,.tl-line,.tl-now,.tl-rule{position:absolute;left:0;right:0}\n.tl-night{background:var(--raise)}\n.tl-line{height:1px;background:var(--line)}\n.tl-line.day{height:2px;background:var(--ink)}\n.tl-rule{right:auto;top:0;bottom:0;width:1px;background:var(--line)}\n.tl-now{height:3px;margin-top:-1px;background:#e5484d;pointer-events:none}\n.tl-event{position:absolute;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;padding:2px 8px;border:1px solid var(--card);border-radius:10px;color:#162231;font-size:15px;line-height:1.15;text-align:left;overflow:hidden}\n.tl-event b{flex:none;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.tl-event span{flex:none;overflow:hidden;overflow-wrap:anywhere}\n.tl-event.short{flex-direction:row;align-items:center;gap:5px;padding:0 8px;line-height:1}\n.tl-event.short span{flex:1;min-width:0;white-space:nowrap;text-overflow:ellipsis}\n.tl-where{opacity:.8}\n.cal-shade{z-index:1;border-radius:20px}\n.cal-sheet{width:560px;max-height:calc(100% - 40px)}\n.cal-list{min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:12px}\n.cal-item{display:flex;gap:12px;overflow-wrap:anywhere}\n.cal-item .cal-bar{height:auto;align-self:stretch}\n.cal-sheet button{flex:none}\n\n.energy{height:100%;display:grid;grid-template-columns:744px minmax(0,1fr);gap:14px}\n.energy .scene-title h1{line-height:1}\n.en-when{margin-top:4px;font-size:21px;line-height:1.25;font-weight:600}\n.en-day{flex:1;min-height:0;padding:12px 20px 6px;display:flex;flex-direction:column}\n.card.en-day>div{pointer-events:auto}\n.en-top{height:46px;flex:none;margin-bottom:8px;display:flex;align-items:center;gap:8px;font-weight:500}\n.en-key{display:flex;align-items:center;gap:6px;height:44px;padding:0 12px;border-radius:12px;background:var(--raise)}\n.en-key i{width:16px;height:4px;border-radius:2px}\n.en-buttons{margin-left:auto;display:flex;gap:8px}\n.en-buttons .quick{height:44px;padding:0 16px}\n.en-plot{position:relative;flex:none}\n.en-chart{display:block;width:704px;height:176px;overflow:visible}\n.en-note{position:absolute;left:0;right:0;top:56px;text-align:center;font-weight:600;pointer-events:none}\n.en-axis{font-size:15px;fill:var(--mute)}\n.en-scale{paint-order:stroke;stroke:var(--card);stroke-width:5px;stroke-linejoin:round}\n.en-group{display:flex;flex-direction:column;gap:10px}\n.en-fill{flex:1}\n.en-mark{font-size:18px;font-weight:700;fill:var(--ink)}\n.scrub{-webkit-appearance:none;appearance:none;width:734px;height:44px;margin:0 0 0 -15px;flex:none;background:transparent;cursor:pointer;touch-action:none}\n.scrub::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:var(--raise)}\n.scrub::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;margin-top:-11px;border-radius:50%;border:0;background:var(--on)}\n.scrub::-moz-range-track{height:8px;border-radius:4px;background:var(--raise)}\n.scrub::-moz-range-thumb{width:30px;height:30px;border:0;border-radius:50%;background:var(--on)}\n.scrub:focus-visible{outline:3px solid #ff8a3c;border-radius:12px}\n.en-tabs{width:auto;flex:none;background:var(--card)}\n.en-panel{flex:1;min-height:0;padding:20px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;overflow-y:auto}\n.en-big{font-size:46px;line-height:1;font-weight:600}\n.en-panel b{font-weight:600}\n.en-panel p{margin:0}\n.en-bars{display:flex;flex-direction:column;gap:8px}\n.en-bar{display:grid;grid-template-columns:104px minmax(0,1fr) 76px;gap:10px;align-items:center;white-space:nowrap}\n.en-bar b{text-align:right}\nbutton.en-bar,button.en-row,button.en-figure,.en-open{width:100%}\n.en-track{height:16px;border-radius:5px;background:var(--raise);overflow:hidden}\n.en-track span{display:block;height:100%;border-radius:5px}\n.en-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;height:168px}\n.en-day-column{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;font-size:16px}\n.en-column{width:100%;flex:none;border-radius:6px;background:var(--solar)}\n.en-ahead,.en-prices{display:block;width:100%;flex:none}\n.en-rows{display:flex;flex-direction:column;gap:10px}\n.en-row{display:flex;align-items:baseline;justify-content:space-between;gap:10px}\n.en-row b{white-space:nowrap}\n.en-names{font-size:17px}\n.en-empty{flex:1;display:grid;place-items:center}\n\n/* Energy advice: the line on Home and Energy, and its detail sheet */\n[data-tone=good]{--tone:#1e8e4a;--toneink:#fff}\n[data-tone=warn]{--tone:#f2a007;--toneink:#162231}\n[data-tone=bad]{--tone:#d93636;--toneink:#fff}\n[data-tone=plain]{--tone:#162231;--toneink:#fff}\n[data-tone=own]{--tone:var(--own);--toneink:#fff}\n.adv-line{display:flex;align-items:center;gap:10px;text-align:left}\n.adv-line svg{flex:none}\n.adv-dot{width:14px;height:14px;flex:none;border-radius:50%;background:var(--tone)}\n.adv-pill{position:absolute;left:14px;top:88px;height:44px;padding:0 8px 0 14px;border-radius:14px;background:var(--tone);color:var(--toneink);font-weight:600;white-space:nowrap}\n.adv-pill .adv-dot{display:none}\n.adv-card{flex:none;width:100%;height:76px;padding:0 12px 0 18px}\n.adv-card b{font-size:21px;white-space:nowrap}\n.adv-card[data-tone=plain] .adv-dot{background:var(--mute)}\n.adv-reason{flex:1;min-width:0;color:var(--mute);font-size:17px;line-height:1.2;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.adv-card svg{margin-left:auto;color:var(--mute)}\n.adv-sheet,.en-sheet{width:580px;max-height:calc(100% - 40px);overflow-y:auto;gap:16px}\n.adv-sheet .fig,.en-sheet .fig{height:auto;background:none;border-radius:8px;font-weight:inherit}\n.adv-sheet .adv-badge{align-self:flex-start;display:flex;align-items:center;gap:10px;height:50px;padding:0 18px;border-radius:14px;background:var(--tone);color:var(--toneink);font-size:24px;font-weight:700}\n.adv-badge .adv-dot{display:none}\n.adv-head,.adv-body{display:flex;flex-direction:column;gap:14px}\n.adv-sheet .adv-why{margin:0;text-align:left;color:var(--ink);font-size:20px;line-height:1.3}\n.adv-battery{width:100%;display:flex;flex-direction:column;gap:8px}\n.adv-bar-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px}\n.adv-bar-head b{font-weight:600}\n.adv-track{position:relative;align-self:stretch;height:28px;border-radius:8px;background:var(--raise);overflow:hidden}\n.adv-track span{position:absolute;top:0;bottom:0}\n.adv-track .adv-fill{left:0;background:var(--bat)}\n.adv-track .adv-reserve{left:0;z-index:1;background:repeating-linear-gradient(135deg,rgba(128,140,155,.75) 0 3px,transparent 3px 8px)}\n.adv-track .adv-low{width:4px;margin-left:-2px;z-index:2;background:var(--ink)}\n.adv-track .adv-low.ac{background:#f2a007}\n.adv-keys{display:flex;flex-wrap:wrap;gap:6px 18px;color:var(--mute);font-size:16px}\n.adv-key{display:flex;align-items:center;gap:6px}\n.adv-key i{width:14px;height:14px;border-radius:4px}\n.adv-key .k-now{background:var(--bat)}\n.adv-key .k-low{width:4px;border-radius:1px;background:var(--ink)}\n.adv-key .k-ac{width:4px;border-radius:1px;background:#f2a007}\n.adv-key .k-res{background:repeating-linear-gradient(135deg,rgba(128,140,155,.75) 0 3px,transparent 3px 8px);box-shadow:inset 0 0 0 1px var(--line)}\n.adv-rows{display:flex;flex-direction:column}\n.adv-sheet .adv-row,.en-sheet .adv-row{width:100%;display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:8px 0;border-radius:0;border-top:1px solid var(--line)}\n.adv-row b{font-weight:600;text-align:right}\n.adv-sheet .adv-when,.en-sheet .adv-when{margin:0;text-align:left;font-size:15px}\n\n.adv-forecast{display:flex;flex-direction:column;gap:8px}\n.adv-sheet .adv-open,.en-sheet .adv-open{width:100%}\n.adv-chart{display:block;width:100%;overflow:visible}\n\n/* Energy tabs (3e) */\n.en-tab-row{display:flex;gap:10px;flex:none}\n.en-tab-row .en-tabs{flex:1}\n.en-prices-button{height:52px;padding:0 18px;border-radius:14px;background:var(--card)}\n.en-smart-button{display:flex;align-items:center;gap:4px;padding:0 10px 0 16px;white-space:nowrap}\n.en-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.en-pair .en-big{font-size:38px;white-space:nowrap}\n.en-progress{display:flex;flex-direction:column;gap:8px;width:100%}\n.en-progress-track{position:relative;height:22px;overflow:visible}\n.en-due{position:absolute;top:-5px;bottom:-5px;width:4px;margin-left:-2px;border-radius:2px;background:var(--ink)}\n.en-head{display:flex;justify-content:space-between;align-items:center;gap:8px}\n.en-switch{width:auto;padding:3px;border-radius:12px}\n.en-switch button{height:36px;padding:0 10px;font-size:16px;border-radius:9px;white-space:nowrap}\n.en-bands{display:flex;flex-direction:column;gap:8px}\n.en-band{display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 4px;border-radius:12px;line-height:1.15}\n.en-band b{font-weight:700}\n.en-band.first{flex-direction:row;align-items:baseline;gap:12px;padding:10px 16px}\n.en-band.first b{font-size:30px}\n.en-band.first .en-band-day{font-size:20px;font-weight:600}\n.en-band.first .en-band-kwh{margin-left:auto;font-size:17px}\n.en-later{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}\n.en-later .en-band{font-size:15px}\n.en-band-kwh{font-size:14px;opacity:.85}\n.band-good{background:var(--good)}\n.band-fair{background:var(--fair)}\n.band-low{background:var(--low)}\n.band-none{background:var(--raise);color:var(--mute)}\n.en-band-key{font-size:15px}\n.en-more{width:100%;display:flex;align-items:center;gap:12px;height:56px;padding:0 10px 0 16px;border-radius:14px;background:var(--raise);text-align:left}\n.en-more span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.en-more svg{flex:none;color:var(--mute)}\n.en-reserve{fill:rgba(128,140,155,.3)}\n.en-margin{fill:var(--bat);opacity:.2}\n.adv-key .k-dot{height:4px;border-radius:0;background:repeating-linear-gradient(90deg,var(--bat) 0 4px,transparent 4px 9px)}\n.adv-key .k-dot.ac{background:repeating-linear-gradient(90deg,#f2a007 0 4px,transparent 4px 9px)}\n.adv-key .k-margin{background:var(--bat);opacity:.35}\n.adv-key .k-use{background:var(--use)}\n.adv-key .k-before{height:3px;border-radius:0;background:var(--mute)}\n.adv-key .k-line{height:4px;border-radius:2px}\n.en-days{width:100%;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;height:112px}\n.en-days .en-column{background:var(--use)}\n.en-days .en-column.now{opacity:.5}\n.en-array-now{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}\n.en-sheet .en-array{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px 14px;border-radius:14px;background:var(--raise)}\n.en-array .en-big{font-size:32px;line-height:1}\n.en-array .en-none{font-size:22px;line-height:32px;color:var(--mute)}\n.en-key-name{display:flex;align-items:center;gap:8px;font-weight:600}\n.en-key-name i{width:18px;height:4px;border-radius:2px}\n.en-sheet h2{margin:0;font-size:20px}\n.en-sheet .en-pair .en-figure{text-align:left}\n\n.en-fc{position:relative;display:flex;align-items:flex-end;gap:7px;height:176px;width:100%}\n.en-fc-line{position:absolute;left:0;right:0;height:0;border-top:2px dashed var(--mute);opacity:.45;pointer-events:none}\n.en-fc-col{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;flex:1 1 0;min-width:0;gap:0}\n.en-fc-bar{display:block;border-radius:5px 5px 2px 2px}\n.en-fc-day{height:30px;line-height:30px;text-align:center;white-space:nowrap}\n.adv-key .k-avg{height:0;border-radius:0;background:none;border-top:2px dashed var(--ink);opacity:.6}\n.adv-key .k-before{opacity:.45}\n\n/* Weather page */\n.stage[data-theme=light] .weather{--wx-hot:#ef7b3a;--wx-mild:#f7b955;--wx-cool:#3d8fd6;--wx-rain:#2f7fd0;--wx-rainfill:#bcdaf7;--wx-radar:#d9e6ee}\n.stage[data-theme=dark] .weather{--wx-hot:#f28a4e;--wx-mild:#f7cf5a;--wx-cool:#7cc0ff;--wx-rain:#7cc0ff;--wx-rainfill:#2b5a8a;--wx-radar:#1c2a3c}\n.page.weather{display:grid;grid-template-columns:360px minmax(0,1fr);grid-template-rows:262px minmax(0,1fr);gap:14px}\n.wx-card{padding:14px 18px;min-height:0;min-width:0}\n.wx-nowcard{display:flex;flex-direction:column;gap:8px}\n.wx-nowtop{display:flex;align-items:center;gap:12px}\n.wx-now-icon{display:flex}\n.wx-deg{font-size:60px;line-height:.95;font-weight:600;letter-spacing:-1px;background:none}\n.wx-nowwords{display:flex;flex-direction:column;font-size:19px;font-weight:600;line-height:1.15}\n.wx-nowwords .mute{font-size:16px;font-weight:500}\n.wx-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 10px}\n.wx-fact{padding:2px 0;background:none}\n.wx-fact small{display:block;color:var(--mute);font-size:14px;line-height:1.1}\n.wx-fact b{font-size:18px;font-weight:600;white-space:nowrap}\n.wx-arrow{vertical-align:-2px;margin-left:4px}\n.wx-chips{display:flex;gap:6px;flex-wrap:wrap}\n.wx-chip{height:30px;border-radius:15px;padding:0 12px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;background:var(--raise);white-space:nowrap}\n.wx-chip.coloured{color:#162231}\n.wx-chip.light{color:#fff}\n.wx-hours{display:flex;flex-direction:column;gap:4px}\n.wx-keys{display:flex;gap:14px;font-size:15px;color:var(--mute)}\n.wx-key i{display:inline-block;width:14px;height:4px;border-radius:2px;margin-right:5px;vertical-align:3px}\n.wx-key i.temp{background:var(--wx-mild)}\n.wx-key i.wet{height:12px;vertical-align:-1px;background:var(--wx-rainfill)}\n.wx-plot{position:relative;flex:1;min-height:0;width:100%;background:none}\n.wx-chart{display:block;width:100%;height:100%}\n.wx-rainbar{fill:var(--wx-rainfill)}\n.wx-base{stroke:var(--line);stroke-width:2}\n.wx-line{fill:none;stroke:url(#wx-heat);stroke-width:4;stroke-linejoin:round;stroke-linecap:round}\n.wx-dot{fill:var(--card);stroke:var(--wx-mild);stroke-width:3}\n.wx-dot.hot{stroke:var(--wx-hot)}\n.wx-chart text{font:500 14px \"TD Barlow\",sans-serif;fill:var(--mute)}\n.wx-chart .wx-temp{font-weight:700;font-size:15px;fill:var(--ink)}\n.wx-chart .wx-chance{font-weight:600;fill:var(--wx-rain)}\n.wx-note{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--mute);font-weight:600;text-align:center}\n.wx-week{grid-column:1/3;display:flex;gap:10px;overflow:hidden}\n.wx-weekmain{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}\n.wx-desc{font-size:17px;line-height:1.3;min-height:1.3em;max-height:2.6em;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.wx-cols{--wx-top:120px;--wx-off:228px;position:relative;flex:1;min-height:0;display:grid;grid-template-columns:40px repeat(7,minmax(0,1fr));gap:6px}\n.wx-axis{position:relative;font-size:14px;color:var(--mute)}\n.wx-axis span{position:absolute;right:4px;transform:translateY(-50%)}\n.wx-col{min-width:0;border-radius:16px;display:grid;grid-template-rows:44px 40px 1fr 74px;padding:8px 4px;justify-items:center;text-align:center;background:none}\n.wx-col[aria-pressed=true]{background:var(--raise);box-shadow:inset 0 0 0 2px var(--line)}\n.wx-dname{font-weight:700;font-size:19px;line-height:1.1}\n.wx-dname small{display:block;font-weight:500;font-size:14px;color:var(--mute)}\n.wx-temps{position:relative;width:100%;margin:28px 0 26px}\n.wx-span{position:absolute;left:50%;width:22px;margin-left:-11px;border-radius:11px}\n.wx-hi,.wx-lo{position:absolute;left:0;right:0;font-weight:700;font-size:19px;line-height:1}\n.wx-lo{font-weight:500;color:var(--mute)}\n.wx-wet{width:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px}\n.wx-tub{width:60%;max-width:80px;height:34px;border-radius:8px;background:var(--raise);position:relative;overflow:hidden}\n.wx-col[aria-pressed=true] .wx-tub{background:var(--card)}\n.wx-tub i{position:absolute;left:0;right:0;bottom:0;background:var(--wx-rain)}\n.wx-wet b{font-size:16px;font-weight:600}\n.wx-wet b.wet{color:var(--wx-rain)}\n.wx-wet small{font-size:14px;color:var(--mute);line-height:1}\n.wx-fold{flex:none;width:44px;margin:-4px 0;border-radius:14px;background:var(--raise);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:16px;font-weight:600}\n.wx-fold span{writing-mode:vertical-rl;transform:rotate(180deg)}\n.wx-fold svg{transform:rotate(180deg);transition:transform .3s}\n.radar-open .wx-fold svg{transform:none}\n.wx-radar{flex:none;width:0;margin-right:-10px;display:flex;flex-direction:column;gap:8px;overflow:hidden;transition:width .3s,margin .3s}\n.radar-open .wx-radar{width:380px;margin-right:0}\n.wx-radar .card-head{width:380px}\n.wx-radar-pic{position:relative;flex:1;min-height:0;width:380px;padding:0;border-radius:14px;overflow:hidden;background:var(--wx-radar)}\n.wx-radar-img{display:block;width:100%;height:100%;object-fit:contain}\n.wx-radar-card{background:none}\n.wx-radar-card>:not(.wx-note){display:block;height:100%}\n\n/* ---- Air con page */\n.page.air{display:grid;grid-template-columns:330px minmax(0,1fr);gap:14px}\n.page.air[data-floors=\"2\"]{grid-template-columns:330px minmax(0,1fr) minmax(0,1fr)}\n.air .card>div{pointer-events:auto}\n.air-card{padding:14px 16px;display:flex;flex-direction:column;gap:8px}\n.air-ac{gap:12px}\n.air-status{color:var(--mute);font-size:17px;margin-top:-6px;font-weight:600}\n.air-status[data-running=true]{color:var(--ink)}\n.air-target{display:grid;grid-template-columns:72px minmax(0,1fr) 72px;align-items:center;gap:8px}\n.air-step{height:72px;border-radius:18px;background:var(--raise);font-size:36px;font-weight:500;padding:0}\n.air-step[aria-disabled=true]{opacity:.4;cursor:default}\n.air-goalbox{display:flex;flex-direction:column;align-items:center}\n.air-goal{font-size:64px;line-height:1;font-weight:600;letter-spacing:-1px;text-align:center}\n.air-house{font-size:15px;color:var(--mute);text-align:center}\n.air-ac[data-off=true] .air-goal{opacity:.4}\n.air-label{margin:0 0 5px;font-size:15px;font-weight:600;color:var(--mute)}\n.air-btns{display:grid;gap:6px}\n.air-three{grid-template-columns:repeat(3,minmax(0,1fr))}\n.air-four{grid-template-columns:repeat(4,minmax(0,1fr))}\n.air-btns button{height:46px;border-radius:12px;background:var(--raise);font-weight:600;font-size:17px;padding:0 4px}\n.air-btns button[aria-pressed=true]{background:var(--on);color:var(--onink)}\n.air-btns button[aria-disabled=true]{opacity:.45;cursor:default}\n/* Cool and Heat are tinted so the right one is quick to find. */\n.stage[data-theme=light] .air{--cool-tint:#b5d7f5;--heat-tint:#fde0cc}\n.stage[data-theme=dark] .air{--cool-tint:#24507d;--heat-tint:#4d301f}\n.air-btns button[data-mode=cool]{background:var(--cool-tint)}\n.air-btns button[data-mode=heat]{background:var(--heat-tint)}\n.air-btns button[data-mode=cool][aria-pressed=true]{background:#2f7fd0;color:#fff}\n.air-btns button[data-mode=heat][aria-pressed=true]{background:#e2681f;color:#fff}\n/* The setting that's on gets a ring as well as its fill, so a tinted button never reads as on. */\n.air-btns button[aria-pressed=true]{box-shadow:0 0 0 2px var(--card),0 0 0 5px var(--ink)}\n.air-timer{display:flex;align-items:center;justify-content:space-between;height:46px;border-radius:12px;background:var(--raise);padding:0 6px 0 14px;font-weight:600}\n.air-timer button{height:36px;padding:0 14px;border-radius:10px;background:var(--card);font-weight:600;font-size:16px}\n.air-by{margin:-4px 0 0;color:var(--mute);font-size:15px;line-height:1.25}\n.air-by[hidden]{display:none}\n.air-smart{margin-top:auto;border-radius:16px;padding:12px 14px;background:var(--raise);box-shadow:inset 0 0 0 3px var(--line)}\n.air-smart[data-smart=on]{box-shadow:inset 0 0 0 3px var(--good)}\n.air-smart[data-smart=paused]{box-shadow:inset 0 0 0 3px #ffc65c}\n.air-smart-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}\n.air-smart-head b{font-size:14px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--mute);margin-right:auto}\n.air-smart-head .air-why{flex:none;width:34px;height:34px;padding:0;border-radius:50%;background:var(--card);display:grid;place-items:center}\n.air-smart-head .air-why svg{width:22px;height:22px}\n.air-switch{position:relative;flex:none;width:60px;height:34px;padding:0;border-radius:17px;background:#9aa8b8;transition:background .2s}\n.air-switch i{position:absolute;left:3px;top:3px;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:left .2s}\n.air-switch[aria-checked=true]{background:var(--good)}\n.air-switch[aria-checked=true] i{left:29px}\n.air-switch[aria-disabled=true]{opacity:.45;cursor:default}\n.air-smart-top{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:40px}\n.air-smart-top b{font-size:18px;line-height:1.2}\n.air-smart-top button{height:40px;padding:0 14px;border-radius:10px;background:var(--card);font-weight:600;font-size:16px;white-space:nowrap}\n.air-smart-holds{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px;font-size:14px;line-height:1.25;color:var(--mute)}\n.air-smart-holds[hidden]{display:none}\n.air-smart .air-smart-small{height:32px;padding:0 10px;border-radius:8px;background:var(--card);font-weight:600;font-size:14px;white-space:nowrap;flex:none}\n.air-smart .air-smart-small[hidden]{display:none}\n.air-smart p{margin:6px 0 0;font-size:16px;line-height:1.3}\n.air-smart p:empty{display:none}\n.air-floor{min-width:0;min-height:0}\n.air-floor .card-head{flex-wrap:nowrap}\n.air-floor-plan{flex:none;height:214px;display:flex;justify-content:center}\n.air-floor .plan-floor{display:none}\n.air-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.air-grid .air-wide{grid-column:1/3}\n.air-grid .air-left{grid-column:1}\n.air-grid .air-right-col{grid-column:2}\n.air-floor-groups{margin-top:auto;display:flex;flex-direction:column}\n.air-floor-groups[hidden]{display:none}\n.air-floor .air-room{grid-template-rows:none;gap:5px}\n.air-floor .air-room-foot{height:18px}\n.air-floor .air-room-foot{min-height:0;justify-content:flex-end}\n.air-keys{display:flex;gap:12px;font-size:14px}\n.key.off i{box-shadow:inset 0 0 0 2px #8a98a8;background:repeating-linear-gradient(90deg,transparent 0 3px,var(--card) 3px 5px)}\n.plan-room[data-off=true] .plan-edge{stroke-dasharray:6 4}\n.air-room{border-radius:14px;background:var(--raise);padding:8px 10px;display:grid;grid-template-rows:auto 40px auto;gap:6px}\n.air-room.air-flash{animation:air-flash 1s}\n@keyframes air-flash{0%,60%{outline:4px solid #ff8a3c;outline-offset:-4px}100%{outline:4px solid transparent;outline-offset:-4px}}\n.air-room-top{display:flex;justify-content:space-between;align-items:baseline;gap:6px;min-width:0}\n.air-room-top b{font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}\n.air-room-temp{font-size:24px;font-weight:600;line-height:1;white-space:nowrap}\n.air-room-temp[data-none=true]{font-size:14px;font-weight:500;color:var(--mute)}\n.air-bar{position:relative;height:40px;border-radius:11px;background:var(--card);overflow:hidden;touch-action:pan-y;cursor:ew-resize}\n.air-bar i{position:absolute;left:0;top:0;bottom:0;background:#7cb8ea;border-radius:11px 0 0 11px}\n.stage[data-theme=dark] .air-bar i{background:#3b78b4}\n.air-bar span{position:absolute;left:10px;top:50%;transform:translateY(-50%);font-weight:700;font-size:17px}\n.air-bar[aria-disabled=true]{cursor:default;opacity:.5}\n.air-room[data-on=false] .air-bar i{opacity:.25}\n.air-room[data-on=false] .air-bar span{color:var(--mute)}\n.air-fan{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:6px;height:40px}\n.air-fan b{display:flex;align-items:center;justify-content:center;gap:6px;font-size:17px;color:var(--mute);white-space:nowrap}\n.air-fan[data-on=true] b{color:inherit}\n.air-fan .fan-icon{width:18px;height:18px}\n.air-fan[data-on=true] .fan-icon{color:#2f8a6c}\n.stage[data-theme=dark] .air-fan[data-on=true] .fan-icon{color:#5fc9a2}\n.fan-step{height:40px;border-radius:11px;background:var(--card);font-size:24px;font-weight:500;padding:0;line-height:1}\n.fan-step[aria-disabled=true]{opacity:.35;cursor:default}\n.air-room-foot{display:flex;justify-content:space-between;align-items:center;gap:6px;min-height:30px;font-size:14px;color:var(--mute)}\n.air-room-foot em{font-style:normal;text-align:right;line-height:1.1}\n.air-group{border-radius:14px;background:var(--raise);padding:8px 10px;display:flex;flex-direction:column;gap:6px}\n.air-group b{font-size:17px}\n.air-group small{font-size:14px;color:var(--mute);font-weight:500;margin-left:6px}\n\n/* Smart AC thinking (sheet over any page) */\n.think-sheet{width:calc(100% - 48px);max-width:1180px;height:calc(100% - 40px);padding:20px 22px;gap:14px}\n.think-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex:none}\n.think-head h2{margin:0;font-size:26px}\n.think-head .strong{width:130px}\n.think-cols{flex:1;min-height:0;display:grid;grid-template-columns:400px minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:18px}\n.think-now-side{display:flex;flex-direction:column;gap:12px;overflow-y:auto;min-height:0}\n.think-right{display:flex;flex-direction:column;gap:10px;min-height:0}\n.think-sheet .think-label{margin:0;text-align:left;font-size:14px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--mute)}\n.think-wants{display:flex;flex-direction:column;gap:4px;margin-top:4px}\n.think-wants b{font-size:28px;line-height:1.1}\n.think-wants span{font-size:18px;line-height:1.3}\n.think-flags{display:flex;flex-direction:column;gap:8px}\n.think-flags:empty{display:none}\n.think-flag{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:var(--raise);font-size:16px;line-height:1.3}\n.think-flag span{flex:1}\n.think-flag.practice{box-shadow:inset 0 0 0 3px #8a6df2}\n.think-flag.paused{box-shadow:inset 0 0 0 3px #ffc65c}\n.think-sheet .think-flag button{height:34px;padding:0 10px;font-size:14px;border-radius:10px;background:var(--card);white-space:nowrap;flex:none}\n.think-reasons{display:flex;flex-direction:column}\n.think-reason{display:grid;grid-template-columns:92px minmax(0,1fr);gap:10px;padding:9px 0;border-top:1px solid var(--line);font-size:17px;line-height:1.3}\n.think-reason b{font-weight:600}\n.think-rooms{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}\n.think-rooms span{padding:2px 8px;border-radius:8px;background:var(--raise);font-size:15px}\n.think-rooms span[data-over=cool]{box-shadow:inset 0 0 0 2px #ef7b3a}\n.think-rooms span[data-over=heat]{box-shadow:inset 0 0 0 2px #3d8fe0}\n.think-sheet .think-advice{height:auto;display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px 14px;text-align:left;font-weight:400;font-size:16px;line-height:1.3;background:var(--raise);box-shadow:inset 5px 0 0 var(--tone,var(--mute))}\n.think-advice b{font-weight:700;font-size:17px}\n.think-chartcard{flex:none;display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:14px;background:var(--raise)}\n.think-sheet .think-open{width:100%;height:auto;background:none;border-radius:8px;font-weight:inherit}\n.think-chart{display:block;width:100%;max-height:210px;overflow:visible}\n.think-temp{fill:none;stroke:#ef7b3a;stroke-width:3;stroke-linejoin:round}\n.think-bat{fill:none;stroke:var(--bat);stroke-width:2}\n.think-batfill{fill:var(--bat);opacity:.16}\n.think-band{fill:var(--good);opacity:.14}\n.think-target{stroke:var(--good);stroke-width:1.5;stroke-dasharray:5 4}\n.think-ac{fill:var(--use)}\n.think-now{stroke:var(--mute);stroke-width:1.5;stroke-dasharray:3 3}\n.think-mark{cursor:pointer}\n.think-mark path{stroke-width:2;stroke-dasharray:2 3}\n.think-mark[data-kind=did] path{stroke:var(--use)}\n.think-mark[data-kind=you] path{stroke:#d9822b}\n.think-mark text{font-size:14px;font-weight:700}\n.think-mark[data-kind=did] text{fill:var(--use)}\n.think-mark[data-kind=you] text{fill:#d9822b}\n.adv-key .k-temp{height:4px;border-radius:2px;background:#ef7b3a}\n.adv-key .k-target{background:var(--good);opacity:.4}\n.think-chartcard .adv-key .k-ac{width:14px;border-radius:4px;background:var(--use)}\n.think-listhead{display:flex;justify-content:space-between;align-items:center;gap:10px;flex:none}\n.think-chips{display:flex;gap:6px}\n.think-sheet .think-chips button{height:38px;padding:0 14px;border-radius:10px;font-size:16px}\n.think-sheet .think-chips button[aria-pressed=true]{background:var(--on);color:var(--onink)}\n.think-list{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column}\n.think-list>*{flex:none}\n.think-sheet .think-day{margin:8px 0 2px;text-align:left;font-size:14px;font-weight:600;color:var(--mute)}\n.think-row{display:grid;grid-template-columns:76px 66px minmax(0,1fr);gap:8px;align-items:baseline;padding:8px 6px;border-top:1px solid var(--line);border-radius:6px;font-size:16px;line-height:1.3}\n.think-row[data-lit=true]{background:var(--raise);box-shadow:inset 0 0 0 2px var(--use)}\n.think-row time{color:var(--mute);font-variant-numeric:tabular-nums}\n.think-tag{justify-self:start;align-self:baseline;padding:1px 7px;border-radius:7px;font-size:13px;font-weight:700;background:var(--raise)}\n.think-tag[data-kind=did]{background:var(--use);color:var(--onink)}\n.think-tag[data-kind=you]{background:#d9822b;color:#fff}\n.think-tag[data-kind=advice]{box-shadow:inset 0 0 0 2px var(--good)}\n.think-text small{display:block;color:var(--mute);font-size:14px}\n.think-practice{color:#8a6df2;font-weight:700}\n.think-sheet .think-empty{text-align:left;font-size:15px;margin:10px 0}\n.adv-sheet .adv-think{display:flex;align-items:center;justify-content:space-between;padding:0 12px 0 18px}\n.air-smart-line{display:block;width:100%;padding:0;background:none;text-align:left;font-weight:inherit;border-radius:8px}\n.think-note{padding:0;background:none;font-size:inherit}\n.think-sheet .think-back{display:none}\n/* Smart AC and energy on the phone: a page of its own, one column, the whole page scrolls */\n.stage[data-phone] .shade.think-shade{padding:0;place-items:stretch;background:var(--bg)}\n.stage[data-phone] .sheet.think-sheet{width:100%;max-width:none;height:100%;max-height:none;padding:0;gap:0;border-radius:0;overflow:hidden;background:var(--bg)}\n.stage[data-phone] .think-head{justify-content:flex-start;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 10px 8px;background:var(--card);box-shadow:0 1px 0 var(--line)}\n.stage[data-phone] .think-head h2{flex:1;min-width:0;font-size:21px;line-height:1.15}\n.stage[data-phone] .think-head .strong{display:none}\n.stage[data-phone] .think-sheet .think-back{display:flex;align-items:center;gap:2px;flex:none;height:44px;padding:0 12px 0 4px;border-radius:12px;background:var(--raise);font-size:16px}\n.stage[data-phone] .think-cols{display:flex;flex-direction:column;gap:18px;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px 14px calc(24px + env(safe-area-inset-bottom))}\n.stage[data-phone] .think-now-side,.stage[data-phone] .think-right{overflow:visible;flex:none;min-width:0}\n.stage[data-phone] .think-now-side{padding:14px;border-radius:16px;background:var(--card)}\n.stage[data-phone] .think-chartcard{background:var(--card)}\n.stage[data-phone] .think-list{padding:0 12px 4px;border-radius:16px;background:var(--card)}\n.stage[data-phone] .think-reason{grid-template-columns:minmax(0,1fr);gap:2px;font-size:16px}\n.stage[data-phone] .think-reason b{font-size:14px;color:var(--mute)}\n.stage[data-phone] .think-rooms span{font-size:14px}\n.stage[data-phone] .think-chartcard{padding:10px}\n.stage[data-phone] .think-chart{max-height:none}\n.stage[data-phone] .think-chartcard .adv-keys{gap:4px 14px;font-size:14px}\n.stage[data-phone] .think-listhead{flex-wrap:wrap;gap:8px}\n.stage[data-phone] .think-chips{flex-wrap:wrap}\n.stage[data-phone] .think-sheet .think-chips button{height:36px;padding:0 12px;font-size:15px}\n.stage[data-phone] .think-list{flex:none;overflow:visible;min-height:0}\n.stage[data-phone] .think-row{grid-template-columns:auto minmax(0,1fr);gap:2px 8px;padding:9px 2px;font-size:15px}\n.stage[data-phone] .think-row .think-text{grid-column:1/-1}\n\n/* Cameras page */\n.page.cams{gap:12px}\n.cam-head{height:52px;flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px}\n.cam-head-right{display:flex;align-items:center;gap:10px}\n.cam-head .fav{height:52px;min-width:150px;padding:0 18px;background:var(--card)}\n.cam-head .fav[data-asking=true]{background:#ffc65c}\n.cam-alarm{display:flex;align-items:center;gap:6px;padding:4px;border-radius:14px;background:var(--card)}\n.cam-alarm-state{padding:0 8px 0 10px;color:var(--mute);font-weight:600;white-space:nowrap}\n.cam-alarm-state[data-alert=true]{color:#e0402c}\n.cam-arm{height:44px;padding:0 14px;border-radius:11px;background:var(--raise);font-weight:600}\n.cam-arm[aria-pressed=true]{background:var(--on);color:var(--onink)}\n.cam-arm[data-asking=true]{background:#ffc65c;color:#162231}\n.cam-body{flex:1;min-height:0;display:flex;gap:12px}\n.cam-grid{position:relative;flex:1;min-width:0;min-height:0}\n.cam{position:absolute;left:0;top:0;width:0;height:0;border-radius:14px;overflow:hidden;background:#101a28;transition:left .3s,top .3s,width .3s,height .3s}\n.cam-open{position:absolute;inset:0;width:100%;height:100%;padding:0;background:none;border-radius:0}\nbutton.cam-open:active:not([aria-disabled=true]){transform:none}\n.cam-view{position:absolute;inset:0;display:block}\n.cam-view img{width:100%;height:100%;object-fit:contain;display:block}\n.cam-note{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);background:#162231d9;color:#fff;border-radius:8px;padding:3px 10px;font-size:15px;font-weight:600;white-space:nowrap}\n.cam-seen{position:absolute;left:10px;top:10px;background:#162231d9;color:#fff;border-radius:8px;padding:3px 10px;font-size:15px;font-weight:500;white-space:nowrap;pointer-events:none}\n.cam-seen[data-new=true]{background:#ffc65c;color:#162231;font-weight:600}\n.cam-flood{position:absolute;right:10px;top:10px;width:52px;height:52px;border-radius:14px;padding:0;background:#162231d9;color:#fff;display:flex;align-items:center;justify-content:center;gap:8px}\n.cam-flood[aria-pressed=true]{background:#ffc65c;color:#162231;box-shadow:0 0 18px #ffc65c}\n.cam-flood[aria-disabled=true]{opacity:.45;cursor:default}\n.cam-flood.big{top:auto;right:20px;bottom:20px;width:auto;height:60px;padding:0 20px;font-weight:600}\n.cam-fold{flex:none;width:44px;border-radius:14px;background:var(--raise);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:16px;font-weight:600;padding:0}\n.cam-fold span{writing-mode:vertical-rl;transform:rotate(180deg)}\n.cam-fold svg{transform:rotate(180deg);transition:transform .3s}\n.cam-body[data-open=true] .cam-fold svg{transform:none}\n.cam-logbox{flex:none;width:0;margin-left:-12px;overflow:hidden;display:flex;transition:width .3s,margin .3s}\n.cam-body[data-open=true] .cam-logbox{width:300px;margin-left:0}\n.cam-log{width:300px;flex:none;padding:14px 16px;display:flex;flex-direction:column;gap:6px;min-height:0}\n.card.cam-log>div.cam-log-list{flex:1;min-height:0;overflow-y:auto;pointer-events:auto;overscroll-behavior:contain}\n.cam-event{width:100%;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:10px;padding:8px 0;background:none;border-top:1px solid var(--line);border-radius:0;text-align:left}\n.cam-event:first-child{border-top:0}\n.cam-event svg{color:var(--mute)}\n.cam-event-what{display:flex;flex-direction:column;line-height:1.2}\n.cam-event-what b{font-weight:600}\n.cam-event-what .mute{font-size:15px}\n.cam-event>.mute{font-size:16px;white-space:nowrap}\n.cam-full{position:fixed;inset:0;z-index:4;background:#05090f}\n.cam-full .camera-live,.cam-full .cam-view{border-radius:0}\n.cam-full .cam-seen{left:20px;top:20px;font-size:18px;padding:6px 14px}\n.cam-close{position:absolute;right:20px;top:20px;height:60px;padding:0 24px;border-radius:14px;background:#162231d9;color:#fff;font-size:20px;font-weight:600}\n.cam-step{position:absolute;top:50%;margin-top:-36px;width:60px;height:72px;border-radius:14px;padding:0;background:#16223199;color:#fff;display:flex;align-items:center;justify-content:center}\n.cam-step.left{left:20px}\n.cam-step.left svg{transform:rotate(180deg)}\n.cam-step.right{right:20px}\n.stage>.notice,.stage>.toast{z-index:5}\n\n/* Music: now playing and up next on the left; play on and the library on the right */\n.stage[data-theme=light] .page.mu{--ma:#1767ad;--mat:#dcebf8;--sp:#16884a;--spt:#d9f2e3;--onsp:#fff}\n.stage[data-theme=dark] .page.mu{--ma:#7cc0ff;--mat:#1f3d5e;--sp:#3cc77a;--spt:#1d4232;--onsp:#0d1726}\n.page.mu{position:relative;display:grid;grid-template-columns:420px minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:14px}\n.mu-col{display:flex;flex-direction:column;gap:14px;min-width:0;min-height:0}\n.mu-card{background:var(--card);border-radius:20px;padding:14px 16px;min-width:0}\n.mu-card button{background:none;padding:0;text-align:left}\n.mu-head{display:flex;align-items:center;gap:10px}\n.mu-head h2{margin-right:auto}\n.mu-head.top{align-items:flex-start}\n.mu-ib{width:48px;height:48px;flex:none;border-radius:14px;background:var(--raise)!important;display:grid;place-items:center}\n.mu-ib[aria-disabled=true]{opacity:.4}\n.mu-art{position:relative;flex:none;display:grid;place-items:center;overflow:hidden;border-radius:14px;color:#fff;font-weight:700;text-align:center;line-height:1.05;padding:6px;font-size:15px;pointer-events:none;word-break:break-word}\n.mu-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n\n.mu-np{display:flex;flex-direction:column;flex:none}\n.mu-np.idle{flex:1}\n.mu-np-box{display:flex;flex-direction:column;gap:12px}\n.mu-np-top{display:flex;gap:14px;align-items:flex-start}\n.mu-np-top .mu-art{width:120px;height:120px;font-size:18px}\n.mu-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;align-self:stretch}\n.mu-title{font-size:24px;font-weight:700;line-height:1.1;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.mu-artist{font-size:19px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.mu-from{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.mu-tag{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:3px 12px;border-radius:16px;font-size:15px;font-weight:600;line-height:1.15;background:var(--raise)}\n.mu-tag[data-side=ma]{background:var(--mat);color:var(--ma)}\n.mu-tag[data-side=sp]{background:var(--spt);color:var(--sp)}\n.mu-eq{display:inline-flex;gap:2px;align-items:flex-end;height:14px;flex:none}\n.mu-eq i{width:3px;background:currentColor;border-radius:1px;animation:mu-eq 1s ease-in-out infinite}\n.mu-eq i:nth-child(2){animation-delay:-.4s}\n.mu-eq i:nth-child(3){animation-delay:-.7s}\n@keyframes mu-eq{0%,100%{height:4px}50%{height:14px}}\n@media (prefers-reduced-motion:reduce){.mu-eq i{animation:none;height:10px}}\n.mu-bar{position:relative;height:8px;border-radius:4px;background:var(--raise);overflow:hidden}\n.mu-bar>i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:var(--ink)}\n.mu-times{display:flex;justify-content:space-between;font-size:15px;margin-top:4px;min-height:19px}\n.mu-ctl{display:flex;align-items:center;justify-content:space-between}\n.mu-ctl .round{position:relative;background:var(--raise)!important;display:grid;place-items:center}\n.mu-ctl .round[aria-pressed=true]{background:var(--on)!important;color:var(--onink)}\n.mu-ctl .play{width:68px;height:68px;background:var(--on)!important;display:grid;place-items:center}\n.mu-one{position:absolute;right:4px;top:2px;font-size:12px}\n.mu-vol{display:flex;align-items:center;gap:10px}\n.mu-vol .mu-bar{flex:1;height:10px}\n.mu-vol>b{width:52px;text-align:right}\n.mu-sm{width:44px;height:44px;flex:none;border-radius:12px;background:var(--raise)!important;font-size:24px;font-weight:600;text-align:center!important;line-height:1}\n.mu-sm[aria-disabled=true]{opacity:.4}\n.mu-idle{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center}\n.mu-idle b{font-size:23px}\n\n.mu-un{display:flex;flex-direction:column;gap:8px;min-height:0;flex:none}\n.mu-un.open{flex:1}\n.mu-list{display:flex;flex-direction:column;gap:2px;min-height:0;overflow-y:auto;scrollbar-width:none;overscroll-behavior:contain}\n.mu-un.open .mu-list{flex:1}\n.mu-song{display:grid;grid-template-columns:48px minmax(0,1fr);gap:12px;align-items:center;padding:5px!important;border-radius:12px;font-size:17px;font-weight:600;line-height:1.2;width:100%}\n.mu-song>span:last-child{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.mu-song .mu-art{width:48px;height:48px;border-radius:9px;font-size:11px;padding:3px}\n.mu-song small{display:block;font-weight:500;color:var(--mute);font-size:15px;overflow:hidden;text-overflow:ellipsis}\n.mu-note{font-size:15px;color:var(--mute);line-height:1.3}\n\n.mu-po{position:relative;display:flex;flex-direction:column;gap:10px;flex:1;min-height:0}\n.mu-sides{flex:1;display:grid;grid-template-columns:minmax(0,1fr) 46px minmax(0,1fr);min-height:0;transition:grid-template-columns .3s}\n.mu-sides.one{grid-template-columns:minmax(0,1fr)}\n.mu-sides[data-big=ma]:not(.one){grid-template-columns:minmax(0,1.75fr) 46px minmax(0,1fr)}\n.mu-sides[data-big=sp]:not(.one){grid-template-columns:minmax(0,1fr) 46px minmax(0,1.75fr)}\n.mu-or{position:relative;display:flex;align-items:center;justify-content:center}\n.mu-or::before{content:\"\";position:absolute;top:0;bottom:0;left:50%;border-left:2px dashed var(--line)}\n.mu-or b{position:relative;width:40px;height:40px;border-radius:50%;background:var(--card);box-shadow:inset 0 0 0 2px var(--line);display:grid;place-items:center;font-size:16px;color:var(--mute)}\n.mu-side{border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;box-shadow:inset 0 0 0 2px var(--line);transition:opacity .2s;min-width:0;overflow-y:auto;scrollbar-width:none}\n.mu-side[data-side=ma].live{box-shadow:inset 0 0 0 3px var(--ma)}\n.mu-side[data-side=sp].live{box-shadow:inset 0 0 0 3px var(--sp)}\n.mu-side.rest{opacity:.55}\n.mu-side-h{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:700;padding:0 4px 2px}\n.mu-side-h span{margin-left:auto;font-size:14px;font-weight:600}\n.mu-dot{width:12px;height:12px;border-radius:50%;flex:none}\n[data-side=ma] .mu-dot{background:var(--ma)}\n[data-side=sp] .mu-dot{background:var(--sp)}\n[data-side=ma] .mu-side-h span{color:var(--ma)}\n[data-side=sp] .mu-side-h span{color:var(--sp)}\n.mu-spk{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px;min-height:48px;border-radius:12px;background:var(--raise);padding:2px 2px 2px 0}\n.mu-spk>button{height:44px;display:flex;align-items:center;gap:10px;padding:0 10px!important;font-size:16px;font-weight:600;line-height:1.1;min-width:0}\n.mu-spk>button>span:last-child{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.mu-spk>button[aria-disabled=true]{cursor:default}\n.mu-spk small{display:block;font-size:13px;font-weight:500;color:var(--mute)}\n.mu-tick{width:24px;height:24px;border-radius:7px;box-shadow:inset 0 0 0 2px var(--mute);display:grid;place-items:center;flex:none}\n.mu-tick svg{visibility:hidden}\n.mu-spk.on .mu-tick{box-shadow:none;background:var(--ma);color:var(--onsp)}\n.mu-spk.on .mu-tick svg{visibility:visible}\n.mu-sv{display:flex;align-items:center;gap:2px}\n.mu-sv .mu-sm{width:38px;height:38px;font-size:20px;border-radius:10px;background:var(--card)!important}\n.mu-sv b{min-width:46px;text-align:center;font-size:16px}\n.mu-vb{position:relative;width:64px;height:8px;border-radius:4px;background:var(--card);margin:0 4px;flex:none;overflow:hidden}\n.mu-vb i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:var(--ma)}\n.mu-off{font-size:14px;color:var(--mute);padding-right:10px}\n.mu-side.live .mu-spk{min-height:54px}\n.mu-side.live .mu-spk>button{height:50px;font-size:18px}\n.mu-side.rest .mu-side-h{font-size:15px}\n.mu-side.rest .mu-side-h span,.mu-side.rest small,.mu-side.rest .mu-off{display:none}\n.mu-side.rest .mu-spk{min-height:40px}\n.mu-side.rest .mu-spk>button{height:38px;font-size:14px;gap:8px;padding:0 8px!important}\n.mu-side.rest .mu-tick{width:20px;height:20px}\n\n.mu-eall{border-radius:16px;box-shadow:inset 0 0 0 2px var(--line);overflow:hidden;display:flex;flex-direction:column;background:var(--card);flex:none}\n.mu-eall.sel{box-shadow:inset 0 0 0 3px var(--sp)}\n.mu-gbar{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;font-weight:700;text-align:center!important;background:var(--spt)!important;color:var(--sp);line-height:1.1}\n.mu-gbar b{min-width:30px;height:30px;padding:0 6px;border-radius:15px;display:grid;place-items:center;font-size:18px;box-shadow:inset 0 0 0 2px currentColor}\n.mu-gbar.top{height:60px;font-size:24px}\n.mu-gbar[aria-pressed=true]{background:var(--sp)!important;color:var(--onsp)}\n.mu-egrps{padding:8px;display:flex;flex-direction:column;gap:8px}\n.mu-egrp{border-radius:14px;box-shadow:inset 0 0 0 2px var(--line);overflow:hidden}\n.mu-egrp.sel{box-shadow:inset 0 0 0 3px var(--sp)}\n.mu-egrp .mu-gbar{height:50px;font-size:21px;border-bottom:2px solid var(--line)}\n.mu-ebtns{display:grid;gap:6px;padding:8px}\n.mu-ebtn{height:52px;border-radius:12px;background:var(--raise)!important;box-shadow:inset 0 0 0 2px var(--line);font-size:16px;font-weight:600;text-align:center!important;line-height:1.1;padding:0 4px!important;min-width:0;overflow:hidden}\n.mu-ebtn.ing{background:var(--spt)!important;color:var(--sp);box-shadow:inset 0 0 0 2px var(--sp)}\n.mu-ebtn.pick{background:var(--sp)!important;color:var(--onsp);box-shadow:none}\n.mu-evol{display:grid;gap:6px;padding:0 8px 8px;margin-top:-2px}\n.mu-cell{display:flex;justify-content:center;min-width:0}\n.mu-evol .mu-sv{gap:1px}\n.mu-evol .mu-sm{width:26px;height:32px;font-size:18px;border-radius:8px;background:var(--raise)!important}\n.mu-evol b{min-width:28px;font-size:14px}\n.mu-side.live .mu-ebtn{height:60px;font-size:18px}\n.mu-side.rest .mu-gbar.top{height:44px;font-size:18px}\n.mu-side.rest .mu-egrp .mu-gbar{height:38px;font-size:16px}\n.mu-side.rest .mu-gbar b{min-width:22px;height:22px;font-size:13px}\n.mu-side.rest .mu-ebtns{padding:6px;gap:4px}\n.mu-side.rest .mu-ebtn{height:42px;font-size:13px}\n.mu-side.rest .mu-egrps{padding:6px;gap:6px}\n\n.mu-ask{position:absolute;left:12px;right:12px;bottom:12px;z-index:2;box-shadow:0 8px 24px rgba(0,0,0,.4);border-radius:14px;padding:8px 8px 8px 14px;display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600;line-height:1.25;background:var(--raise)}\n.mu-ask span{flex:1}\n.mu-ask button{height:44px;padding:0 14px!important;border-radius:12px;background:var(--on)!important;color:var(--onink);font-weight:700;white-space:nowrap}\n.mu-ask button.no{background:var(--card)!important;color:var(--ink)}\n\n.mu-lib{display:flex;flex-direction:column;gap:12px;min-height:0;flex:none}\n.mu-lib.open{flex:1}\n.mu-lib-top{display:flex;gap:10px;align-items:center}\n.mu-search{flex:1;min-width:0;height:52px;border-radius:16px;background:var(--raise);display:flex;align-items:center;gap:10px;padding:0 16px;color:var(--mute)}\n.mu-search:focus-within{box-shadow:inset 0 0 0 3px var(--ink);color:var(--ink)}\n.mu-search input{flex:1;min-width:0;height:100%;border:0;outline:0;background:none;color:var(--ink);font:inherit;font-size:19px}\n.mu-search input::placeholder{color:var(--mute)}\n.mu-search input::-webkit-search-cancel-button{display:none}\n.mu-pill{height:52px;padding:0 16px!important;border-radius:16px;background:var(--raise)!important;font-weight:600;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;flex:none}\n.mu-pill[aria-pressed=true],.mu-pill.strong{background:var(--on)!important;color:var(--onink)}\n.mu-where{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600}\n.mu-where .mu-tag{margin:0}\n.mu-lib-body{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:14px;scrollbar-width:none;padding-bottom:6px;overscroll-behavior:contain}\n.mu-sec-h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}\n.mu-sec-h h2{font-size:20px}\n.mu-pins{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}\n.mu-pin{height:72px;border-radius:16px;background:var(--raise)!important;display:flex;align-items:center;gap:12px;padding-right:12px!important;overflow:hidden;font-weight:700;font-size:17px;line-height:1.1;min-width:0}\n.mu-pin>span:last-child{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.mu-pin .mu-art{width:72px;height:72px;border-radius:0;font-size:13px}\n.mu-row{display:grid;grid-auto-flow:column;grid-auto-columns:150px;gap:12px;overflow-x:auto;scrollbar-width:none}\n.mu-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}\n.mu-tile{display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:16px;line-height:1.15;min-width:0;overflow-wrap:anywhere}\n.mu-tile .mu-art{width:100%;aspect-ratio:1;font-size:16px}\n.mu-tile small{font-weight:500;color:var(--mute);font-size:14px}\n.mu-only{position:absolute;left:6px;bottom:6px;z-index:1;padding:2px 7px;border-radius:8px;background:rgba(22,34,49,.85);color:#fff;font-size:12px;font-weight:700;line-height:1.3;white-space:nowrap}\n.mu-pin .mu-only{left:3px;bottom:3px;padding:1px 4px;border-radius:6px;font-size:10px}\n.mu-lib[data-side=sp] [data-echo=no]{opacity:.45}\n.mu-res{display:flex;flex-direction:column;gap:2px}\n\n.mu-full{position:absolute;inset:0;display:grid;grid-template-columns:auto minmax(0,1fr);gap:28px;padding:24px;border-radius:24px;z-index:3}\n.mu-full .mu-art.big{width:560px;height:560px;align-self:center;border-radius:20px;font-size:44px;box-shadow:0 18px 50px rgba(0,0,0,.4)}\n.mu-full-r{display:flex;flex-direction:column;gap:14px;min-height:0;min-width:0}\n.mu-full .mu-title{font-size:38px}\n.mu-full .mu-artist{font-size:26px}\n.mu-full .mu-from{font-size:18px}\n.mu-full .mu-tag{margin-top:4px}\n.mu-full .mu-un{border-top:2px solid var(--line);padding-top:12px}\n\n/* ---- Phone layout: one column of cards, a top bar and five buttons along the bottom. */\n.stage[data-phone]{flex-direction:column;font-size:16px;--ph-fill-good:rgba(31,166,90,.30);--ph-fill-low:rgba(239,123,58,.32);--ph-hot:#e2681f;--ph-mild:#e8a900;--ph-cool:#2f7fd0}\n.stage[data-phone][data-theme=dark]{--ph-fill-good:rgba(60,199,122,.32);--ph-fill-low:rgba(242,138,78,.34);--ph-hot:#ff8a4c;--ph-mild:#ffd34d;--ph-cool:#7cc0ff}\n.stage[data-phone] h2{font-size:18px}\n.ph-top{flex:none;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 10px;background:var(--card)}\n.ph-title{flex:1;min-width:0;font-size:24px;line-height:36px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.ph-where{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:15px;font-size:14px;font-weight:700;background:var(--raise)}\n.ph-where i{width:9px;height:9px;border-radius:50%;background:var(--good)}\n.ph-where[data-away=true] i{background:var(--low)}\n.stage[data-phone] .ph-theme{height:36px;padding:0 12px;border-radius:12px;font-size:14px}\n.stage[data-phone] main.ph-main{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:12px;-webkit-overflow-scrolling:touch}\n.ph-bar{flex:none;width:auto;flex-direction:row;padding:6px 6px calc(6px + env(safe-area-inset-bottom));gap:4px;background:var(--card);box-shadow:0 -1px 0 var(--line)}\n.ph-nav{flex:1;min-width:0;height:56px;border-radius:14px;background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:12px;font-weight:700;padding:0}\n.ph-nav svg{width:24px;height:24px}\n.ph-nav[aria-current=page]{background:var(--on);color:var(--onink)}\n.stage[data-phone] .page{height:auto;min-height:0;gap:10px}\n.ph-page{display:flex;flex-direction:column;gap:10px;padding-bottom:12px}\n.ph-card{position:relative;display:block;width:100%;background:var(--card);border-radius:16px;padding:12px 14px;text-align:left;color:var(--ink)}\nbutton.ph-card:active:not([aria-disabled=true]){transform:scale(.99)}\n.ph-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}\n.ph-head h2{margin-right:auto}\n.ph-head small{color:var(--mute);font-weight:600}\n.ph-pill{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:13px;font-size:13px;font-weight:700;white-space:nowrap;background:var(--raise);color:var(--ink)}\n.ph-pill[data-tone=good]{background:var(--good);color:#fff}\n.ph-pill[data-tone=warn]{background:#ffc65c;color:#162231}\n.ph-pill[data-tone=bad]{background:#c62828;color:#fff}\n.ph-fold{padding:0}\n.ph-fold-top{display:flex;align-items:flex-start;gap:8px;width:100%;padding:12px 14px;background:none;text-align:left;border-radius:16px}\n.ph-fold-top:active:not([aria-disabled=true]){transform:none;background:rgba(128,150,175,.12)}\n.ph-fold-top>:first-child{flex:1;min-width:0}\n.ph-fold-main{display:flex;flex-direction:column;gap:6px}\n.ph-fold-title{display:flex;align-items:center;gap:8px;font-weight:700;font-size:17px}\n.ph-chev{flex:none;display:flex;align-items:center;gap:4px;color:var(--mute);font-size:13px;font-weight:600;padding-top:3px}\n.ph-chev svg{fill:none;stroke:currentColor;stroke-width:2.4;transition:transform .2s}\n.ph-fold-top[aria-expanded=true] .ph-chev svg{transform:rotate(180deg)}\n.ph-fold-body{padding:0 14px 14px;display:flex;flex-direction:column;gap:10px}\n.ph-fold-body>div{display:flex;flex-direction:column;gap:10px}\n.ph-inner{background:var(--raise);margin-top:10px}\n.ph-sum{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}\n.ph-big{font-size:30px;font-weight:700;line-height:1}\n.ph-sum-text{color:var(--mute);font-weight:600}\n.ph-note{margin:0;color:var(--mute);font-size:14px;line-height:1.3}\n.ph-note:empty{display:none}\n.ph-btn{height:46px;padding:0 12px;border-radius:12px;background:var(--raise);font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:0}\n.ph-btn[data-asking=true],.ph-btn[aria-pressed=true]{background:#ffc65c;color:#162231}\n.ph-btn[aria-disabled=true]{opacity:.45;cursor:default}\n.ph-btn svg{fill:currentColor}\n.ph-wide{width:100%}\n.ph-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.ph-flowgrid{display:flex;flex-direction:column}\n.ph-lines{display:block;width:100%;height:72px}\n.ph-wire{stroke:#162231;stroke-width:12}\n.ph-hub{fill:#162231}\n.stage[data-theme=dark] .ph-wire{stroke:#3a4d68}\n.stage[data-theme=dark] .ph-hub{fill:#3a4d68}\n.ph-flow{stroke-width:7;stroke-dasharray:1 19;animation-name:phflow}\n@keyframes phflow{to{stroke-dashoffset:-20}}\n.ph-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.ph-row{display:flex;align-items:center;gap:12px}\n.ph-hot{color:var(--ph-hot)}\n.ph-alarm .ph-arms{margin-top:10px}\n.ph-disarm{margin-top:8px;display:flex}\n.ph-disarm .ph-btn{flex:1}\n.ph-cam-go{justify-content:flex-start;padding:0 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.ph-ac[data-on=true]{box-shadow:inset 0 0 0 3px var(--good)}\n.ph-rooms{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.ph-room{height:48px;padding:0 12px;border-radius:12px;background:var(--raise);display:flex;align-items:center;justify-content:space-between;gap:6px;font-weight:600;min-width:0}\n.ph-room em{font-style:normal;font-size:18px;font-weight:700}\n.ph-wx-icon{display:inline-grid;place-items:center;align-self:center}\n.ph-wx-icon svg{width:34px;height:34px}\n.ph-wx-icon.big svg{width:56px;height:56px}\n.ph-range{display:flex;gap:16px;font-size:15px;flex-wrap:wrap}\n.ph-chips{display:flex;flex-wrap:wrap;gap:6px}\n.ph-chips .ph-pill{height:30px;border-radius:15px}\n.ph-meter-row{display:flex;align-items:center;gap:10px;margin:10px 0}\n.ph-meter{flex:1;height:14px;border-radius:7px;background:var(--raise);overflow:hidden}\n.ph-meter i{display:block;height:100%;background:var(--good);border-radius:7px}\n.ph-pct{font-size:18px;min-width:44px;text-align:right}\n.ph-batt{display:flex;flex:none;color:var(--mute)}\n/* A soft shine along the charge: to the right while charging, to the left while discharging. */\n.ph-meter i{position:relative;overflow:hidden}\n.ph-meter[data-flow=in] i::after,.ph-meter[data-flow=out] i::after{content:'';position:absolute;top:0;bottom:0;left:0;width:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:ph-shine 2.4s linear infinite}\n.ph-meter[data-flow=out] i::after{animation-direction:reverse}\n@keyframes ph-shine{from{transform:translateX(-100%)}to{transform:translateX(100%)}}\n@media (prefers-reduced-motion:reduce){.ph-meter i::after{display:none}}\n.ph-fig{display:flex;flex-direction:column;gap:2px;min-width:0}\n.ph-fig b{font-size:13px;color:var(--mute);font-weight:600}\n.ph-fig strong{font-size:18px;white-space:nowrap}\n/* Home's two to four figures share the width evenly, each centred under its name. */\n.ph-figs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px}\n.ph-figs .ph-fig{align-items:center;text-align:center}\n.ph-figs .ph-fig strong{font-size:min(18px,4.8vw)}\n.ph-fig[hidden]{display:none}\n.ph-fig strong[data-tone=charge]{color:var(--good)}\n.ph-fig strong[data-tone=draw]{color:var(--low)}\n.ph-energy .ph-note{margin-top:8px}\n.ph-ppl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}\n.ph-ppl button{display:grid;grid-template-columns:38px minmax(0,1fr);grid-template-rows:auto auto;column-gap:10px;align-items:center;padding:6px;border-radius:12px;background:var(--raise);text-align:left;min-width:0}\n.ph-ppl i{position:relative;grid-row:1/3;width:38px;height:38px;border-radius:50%;overflow:hidden;display:grid;place-items:center;font-style:normal;font-weight:700;color:#162231}\n.ph-ppl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.ph-ppl b{font-size:15px}\n.ph-ppl span{font-size:13px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.ph-today-empty .mute{margin-top:6px}\n.ph-ev{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:center;padding:6px 0}\n.ph-ev+.ph-ev{border-top:1px solid var(--line)}\n.ph-ev.past{opacity:.5}\n.ph-pd{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px;color:#162231;box-shadow:inset 0 0 0 1px rgba(22,34,49,.12)}\n.ph-pd.small{font-size:11px}\n.ph-pd.none{visibility:hidden}\n.ph-ev-what{min-width:0}\n.ph-ev-what b{display:block;font-weight:600;line-height:1.2;overflow-wrap:anywhere}\n.ph-ev-what small{display:block;color:var(--mute);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.ph-ev-time{text-align:right;font-size:13px;color:var(--mute);font-weight:600;white-space:pre-line;line-height:1.25}\n.ph-seg{display:flex;gap:4px;padding:4px;border-radius:14px;background:var(--card)}\n.ph-seg button{flex:1;height:38px;border-radius:11px;background:transparent;font-weight:600}\n.ph-seg button[aria-pressed=true]{background:var(--on);color:var(--onink)}\n.ph-dayh{margin:12px 0 2px;font-size:14px;font-weight:700;color:var(--mute);text-transform:uppercase;letter-spacing:.03em}\n.ph-dayh:first-child{margin-top:0}\n.ph-nothing{padding:4px 0;font-size:14px}\n.ph-music{position:relative;width:auto;height:64px}\n/* Cameras */\n.ph-viewer{padding:0;overflow:hidden}\n.ph-cam-frame{position:relative;background:#000;aspect-ratio:16/9;max-height:70vh}\n.ph-cam-frame .cam-view,.ph-viewer-box>*{width:100%}\n.ph-cam-name{position:absolute;left:8px;bottom:8px;padding:3px 8px;border-radius:8px;background:rgba(0,0,0,.55);color:#fff;font-size:13px;font-weight:600;pointer-events:none}\n.ph-cam-name:empty{display:none}\n.ph-cam-close{position:absolute;right:8px;top:8px;width:40px;height:40px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;display:grid;place-items:center;padding:0;z-index:2}\n.ph-cam-close svg{fill:none;stroke:currentColor;stroke-width:2.6}\n.ph-flood{position:absolute;right:56px;top:8px;z-index:2}\n.ph-thumbs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.ph-thumb{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000;padding:0}\n.ph-thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.ph-cam-play{position:absolute;inset:0;display:grid;place-items:center;color:#fff;pointer-events:none}\n.ph-cam-play svg{width:34px;height:34px;padding:6px;border-radius:50%;background:rgba(0,0,0,.5);fill:currentColor}\n.ph-cam-note{position:absolute;left:8px;top:8px;padding:2px 7px;border-radius:7px;background:rgba(0,0,0,.6);color:#fff;font-size:12px}\n.ph-moves{display:flex;flex-direction:column;gap:2px}\n.ph-move{display:flex;justify-content:space-between;gap:8px;padding:8px 4px;border-radius:8px;background:none;text-align:left;font-size:15px}\n.ph-move+.ph-move{border-top:1px solid var(--line);border-radius:0}\n.ph-door .fav{width:100%;height:56px}\n/* Energy */\n.ph-linkcard{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:8px;align-items:center}\n.ph-linkcard b{font-size:17px}\n.ph-linkcard span{grid-column:1;font-size:14px}\n.ph-linkcard svg{grid-column:2;grid-row:1/3;color:var(--mute)}\n.ph-advice{background:var(--card)}\n.ph-advice[data-tone=good]{background:var(--good);color:#fff}\n.ph-advice[data-tone=warn]{background:#ffc65c;color:#162231}\n.ph-advice[data-tone=bad]{background:#c62828;color:#fff}\n.ph-advice[data-tone=own]{background:var(--own);color:#162231}\n.ph-advice .ph-pill{background:rgba(255,255,255,.3);color:inherit}\n.ph-advice>div:last-child{margin-top:4px;font-size:15px;line-height:1.3}\n.ph-tile{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border-radius:16px;background:var(--card);text-align:left;min-height:92px}\n.ph-tile b{font-size:14px;color:var(--mute);font-weight:600}\n.ph-tile strong{font-size:24px;line-height:1.1}\n.ph-tile span{font-size:13px;color:var(--mute);font-weight:600}\n.ph-chart{display:block;width:100%;height:auto;margin-top:6px}\n.ph-grid{stroke:var(--line);stroke-width:1}\n.ph-axis{fill:var(--mute);font-size:11px;font-weight:500}\n.ph-now{stroke:var(--mute);stroke-width:1;stroke-dasharray:2 3}\n.ph-keys{display:flex;align-items:center;gap:5px;font-size:12px;flex-wrap:wrap;justify-content:flex-end}\n.ph-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-left:4px}\n.ph-fc-top{display:flex;gap:16px;font-size:15px}\n.ph-sb{display:grid;grid-template-columns:78px minmax(0,1fr) 40px;align-items:center;gap:8px;width:100%;padding:3px 0;background:none;text-align:left}\n.ph-sb b{font-size:14px;font-weight:600}\n.ph-sb em{font-style:normal;text-align:right;font-weight:700;font-size:14px}\n.ph-track{height:14px;border-radius:7px;background:var(--raise);overflow:hidden}\n.ph-track i{display:block;height:100%;border-radius:7px;background:var(--mute)}\n.ph-track i.band-good{background:var(--good)}\n.ph-track i.band-fair{background:var(--fair)}\n.ph-track i.band-low{background:var(--low)}\n/* Weather */\n.ph-big-tap{background:none;padding:0;border-radius:8px}\n.ph-wx-now .ph-big{font-size:44px}\n.ph-wx-words{display:flex;flex-direction:column;gap:2px;font-size:15px}\n.ph-wx-now .ph-g2{margin-top:12px}\n.ph-wx-now .ph-fig{padding:8px 10px;border-radius:12px;background:var(--raise)}\n.ph-wx-now .ph-chips{margin-top:10px}\n.ph-wx-line{fill:none;stroke:url(#ph-wx-line);stroke-width:3.5;stroke-linecap:round}\n.ph-wx-dot{fill:var(--card);stroke-width:2.5}\n.ph-wx-temp{fill:var(--ink);font-size:12px;font-weight:700}\n.ph-rain{fill:var(--use)}\n.ph-wd{display:grid;grid-template-columns:72px 30px minmax(0,1fr);gap:8px;align-items:center;padding:7px 0}\n.ph-wd+.ph-wd{border-top:1px solid var(--line)}\n.ph-wd svg{width:26px;height:26px}\n.ph-wd-tt{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:flex-end}\n.ph-wd-tt small{color:var(--mute);font-size:12px}\n.ph-wd-rain{flex-basis:100%;text-align:right;color:var(--use)!important}\n/* More */\n.ph-more-item{height:104px;border-radius:16px;background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:0}\n.ph-more-item b{font-size:17px}\n.ph-more-item span{font-size:13px;color:var(--mute);font-weight:600}\n.ph-more-item[aria-disabled=true]{opacity:.4;cursor:default}\n/* Tablet pages used on the phone */\n.stage[data-phone] .notice,.stage[data-phone] .toast{left:50%;max-width:calc(100% - 24px);white-space:normal;text-align:center}\n.stage[data-phone] .notice{top:calc(64px + env(safe-area-inset-top))}\n.stage[data-phone] .toast{bottom:calc(84px + env(safe-area-inset-bottom))}\n.stage[data-phone] .sheet{width:calc(100% - 24px);max-width:440px;max-height:calc(100% - 24px);overflow-y:auto}\n.stage[data-phone] .shade{padding:12px}\n.stage[data-phone] .page.air{display:flex;flex-direction:column;gap:10px}\n.stage[data-phone] .air-floor-plan{display:none}\n.stage[data-phone] .air .card-head{flex-wrap:wrap;gap:4px 10px}\n.stage[data-phone] .air-goal{font-size:52px}\n.stage[data-phone] .air-btns button{font-size:15px}\n.stage[data-phone] .lights{height:auto;display:flex;flex-direction:column;gap:10px}\n.stage[data-phone] .lights-scene{display:none}\n.stage[data-phone] .front{gap:12px}\n.stage[data-phone] .looks{grid-template-columns:repeat(2,minmax(0,1fr))}\n.stage[data-phone] .switches{grid-template-columns:repeat(2,minmax(0,1fr))}\n.stage[data-phone] .colours{flex-wrap:wrap;gap:10px}\n.stage[data-phone] .rooms-list{overflow:visible}\n.stage[data-phone] .light-room{grid-template-columns:minmax(0,1fr);gap:6px}\n.stage[data-phone] .page.mu{display:flex;flex-direction:column;gap:10px}\n.stage[data-phone] .mu-col{min-height:0}\n.stage[data-phone] .mu-list{max-height:320px}\n.stage[data-phone] .mu-lib-body{max-height:70vh}\n.stage[data-phone] .mu-sides{grid-template-columns:minmax(0,1fr)!important;gap:10px}\n.stage[data-phone] .mu-or{display:none}\n.stage[data-phone] .mu-pins{grid-template-columns:repeat(2,minmax(0,1fr))}\n.stage[data-phone] .mu-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n.stage[data-phone] .mu-full{position:fixed;grid-template-columns:minmax(0,1fr);overflow-y:auto;padding:16px}\n.stage[data-phone] .mu-full .mu-art.big{width:100%;height:auto;aspect-ratio:1;max-width:360px;justify-self:center}\n/* Weather station: a button on the Weather page's Now card, and its sheet */\n.wx-nowcard .card-head{align-items:center}\n.wx-headright{display:flex;align-items:center;gap:10px;min-width:0}\n.wx-headright .card-note{overflow:hidden;text-overflow:ellipsis}\n.wx-station{display:flex;align-items:center;gap:2px;height:34px;padding:0 4px 0 12px;border-radius:10px;font-size:16px;white-space:nowrap;flex:none}\n.stn-sheet .think-head{flex:none}\n.stn-body{flex:1;min-height:0;display:grid;grid-template-columns:420px minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:18px}\n.stn-side{display:flex;flex-direction:column;gap:12px;min-height:0;overflow-y:auto;overscroll-behavior:contain}\n.stn-main{display:flex;flex-direction:column;gap:8px;min-height:0;overflow-y:auto;overscroll-behavior:contain}\n.stn-card{display:flex;flex-direction:column;gap:6px;padding:12px 14px;border-radius:14px;background:var(--raise)}\n.stn-mainhead{display:flex;align-items:center;gap:14px;flex-wrap:wrap;flex:none}\n.stn-mainhead .card-note{margin-left:auto;font-size:15px}\n.stn-table{display:grid;grid-template-columns:minmax(92px,auto) repeat(var(--stn-cols,3),minmax(0,1fr));font-size:17px}\n/* Every cell fills its row, so each row has one straight line above it */\n.stn-table>*{display:flex;align-items:center;min-height:42px;box-sizing:border-box;padding:6px 4px;border:0;border-top:1px solid var(--line);line-height:1.2}\n.stn-table>.stn-corner,.stn-table>.stn-src{border-top:0;padding-top:0;align-items:baseline}\n.stn-src{display:flex;gap:6px;align-items:baseline;font-size:15px;line-height:1.15;font-weight:700}\n.stn-src i,.stn-key i{flex:none;width:10px;height:10px;border-radius:50%;background:var(--c)}\n.stn-src small{display:block;font-weight:500;color:var(--mute);font-size:13px}\n.stn-name{color:var(--mute);font-size:15px}\n.sheet .stn-cell{height:auto;gap:4px;padding:6px 4px;border-radius:0;background:none;text-align:left;font-weight:600;white-space:nowrap}\n.stn-cell.none{color:var(--mute)}\n.sheet p.stn-text{margin:0;text-align:left;color:var(--ink);font-size:17px;line-height:1.3}\n.stn-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.sheet .stn-fact{height:auto;display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:8px 10px;border-radius:10px;background:var(--card);text-align:left;font-weight:400}\n.stn-fact small{color:var(--mute);font-size:13px}\n.stn-fact b{font-size:18px;font-weight:700}\n.stn-fact .mute{font-size:14px}\n.sheet .stn-tone{box-shadow:inset 5px 0 0 var(--tone)}\n.stn-keys{display:flex;gap:12px;flex-wrap:wrap;font-size:15px}\n.stn-key{display:flex;align-items:center;gap:5px}\n.stn-charts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.sheet .stn-chart{height:auto;display:flex;flex-direction:column;gap:2px;padding:8px 10px 4px;border-radius:14px;background:var(--raise);text-align:left;font-weight:400}\n.stn-charthead{display:flex;justify-content:space-between;align-items:baseline;gap:8px}\n.stn-charthead b{font-size:16px}\n.stn-charthead small{color:var(--mute);font-size:13px}\n.stn-wait{padding:50px 0;color:var(--mute);font-size:15px;align-self:center}\n.tchart{display:block;width:100%;height:auto;overflow:visible}\n.tchart-grid{stroke:var(--line);stroke-width:1}\n.tchart-tick{stroke:var(--line);stroke-width:1;stroke-dasharray:2 4}\n.tchart-y,.tchart-x{fill:var(--mute);font-size:13px}\n.tchart-line{fill:none;stroke-width:2.5;stroke-linejoin:round}\n.tchart-line.dashed{stroke-width:1.8;stroke-dasharray:5 4;opacity:.85}\n.tchart-none{fill:var(--mute);font-size:14px}\n/* On the phone: a page of its own, one column */\n.stage[data-phone] .stn-body{display:flex;flex-direction:column;gap:14px;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px 14px calc(24px + env(safe-area-inset-bottom))}\n.stage[data-phone] .stn-side,.stage[data-phone] .stn-main{overflow:visible;flex:none;min-height:0}\n.stage[data-phone] .stn-card,.stage[data-phone] .sheet .stn-chart{background:var(--card)}\n.stage[data-phone] .sheet .stn-fact{background:var(--raise)}\n.stage[data-phone] .stn-charts{grid-template-columns:minmax(0,1fr)}\n.stage[data-phone] .stn-table{font-size:15px;grid-template-columns:minmax(74px,auto) repeat(var(--stn-cols,3),minmax(0,1fr))}\n.stage[data-phone] .stn-src{font-size:14px}\n.stage[data-phone] .stn-name{font-size:14px}\n/* Devices: the IT cupboard and appliance energy, for the people the settings name */\n.page.devices{display:grid;grid-template-columns:420px minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:14px}\n.dev-card{padding:14px 18px;display:flex;flex-direction:column;gap:10px;min-height:0;min-width:0}\n.card.dev-card>div{pointer-events:auto}\n.dev-it{display:flex;flex-direction:column;gap:6px;min-height:0;overflow-y:auto}\n.dev-reading{display:grid;grid-template-columns:92px minmax(0,1fr);align-items:center;gap:8px;padding:6px 0;border-top:1px solid var(--line);border-radius:0;background:none}\n.dev-reading:first-child{border-top:0}\n.dev-figure small{display:block;color:var(--mute);font-size:14px;line-height:1.15}\n.dev-figure b{font-size:24px;font-weight:600;white-space:nowrap}\n.dev-reading[data-warn=true] .dev-figure b{color:#ef7b3a}\n.dev-reading.off .dev-figure b{font-size:16px;color:var(--mute)}\n.dev-usehead,.dev-row{display:grid;grid-template-columns:minmax(0,1.3fr) 74px minmax(0,1.4fr) minmax(0,1fr);gap:10px;align-items:center}\n.dev-usehead{font-size:14px;color:var(--mute);padding:0 2px}\n.dev-use{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column}\n.dev-row{padding:7px 2px;border-top:1px solid var(--line);font-size:17px;flex:none}\n.dev-name{font-weight:600;line-height:1.15;min-width:0;overflow:hidden;text-overflow:ellipsis}\n.dev-name small{display:block;font-size:13px;font-weight:500;color:var(--mute)}\n.dev-row.off .dev-name{color:var(--mute)}\n.dev-now{background:none;padding:0;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}\n.dev-row[data-on=true] .dev-now{color:var(--use)}\n.dev-today{display:flex;align-items:center;gap:8px;background:none;padding:0;min-width:0}\n.dev-bar{flex:1;height:12px;border-radius:6px;background:var(--raise);overflow:hidden}\n.dev-bar i{display:block;height:100%;border-radius:6px;background:var(--solar)}\n.dev-today b{flex:none;width:68px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}\n.dev-weekcell{display:flex;align-items:center;gap:8px;background:none;padding:0;min-width:0}\n.dev-week{flex:1;min-width:0;height:28px}\n.dev-week rect{fill:var(--mute);opacity:.45}\n.dev-week rect.today{fill:var(--solar);opacity:1}\n.dev-weekcell small{flex:none;width:58px;color:var(--mute);font-size:14px;white-space:nowrap}\n/* On the phone: one card under the other, the page scrolls */\n.stage[data-phone] .page.devices{display:flex;flex-direction:column;gap:10px}\n.stage[data-phone] .dev-card{padding:12px 14px}\n.stage[data-phone] .dev-it,.stage[data-phone] .dev-use{overflow:visible;flex:none}\n.stage[data-phone] .dev-reading{grid-template-columns:84px minmax(0,1fr)}\n.stage[data-phone] .dev-figure b{font-size:20px}\n.stage[data-phone] .dev-usehead{display:none}\n.stage[data-phone] .dev-row{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:\"name now\" \"today today\" \"week week\";gap:4px 10px;font-size:16px}\n.stage[data-phone] .dev-name{grid-area:name}\n.stage[data-phone] .dev-now{grid-area:now;text-align:right}\n.stage[data-phone] .dev-today{grid-area:today}\n.stage[data-phone] .dev-weekcell{grid-area:week}\n.stage[data-phone] .dev-week{height:22px}\n\n/* Motion on the floor plans (Cameras page while armed). Red while a room sees movement, then a fading amber. */\n.cam-motion{flex:none;width:460px;display:flex;min-height:0}\n.cam-motion[hidden]{display:none}\n.card.motion{flex:1;min-height:0;padding:14px 16px;display:flex;flex-direction:column;gap:8px}\n.motion .card-note[data-alert=true]{color:#e0402c;font-weight:700}\n.motion-floors{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px}\n.motion-floor{position:relative;flex:none;width:100%}\n.motion-box{position:relative;width:100%;overflow:hidden;border-radius:10px;background:#fff;aspect-ratio:1.6}\n.motion-box.no-picture{background:var(--raise)}\n.motion-box>img{position:absolute;max-width:none;display:block}\n.stage[data-theme=dark] .motion-box>img{filter:brightness(.68)}\n.motion-room{position:absolute;padding:0;border-radius:0;background:transparent;display:flex;align-items:center;justify-content:center;pointer-events:auto}\nbutton.motion-room:active:not([aria-disabled=true]){transform:none}\n.motion-shape{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}\n.motion-edge{fill:transparent;stroke:none;stroke-linejoin:round}\n.motion-room[data-look=now] .motion-edge{fill:rgba(224,64,44,.42);stroke:#e0402c;stroke-width:6px;animation:motion-pulse 1.6s ease-in-out infinite}\n.motion-room[data-look=recent] .motion-edge{fill:rgba(255,170,30,calc(.42 * var(--fade)));stroke:rgba(232,140,0,var(--fade));stroke-width:5px}\n.motion-room[data-look=missing] .motion-edge{stroke:#8a98a8;stroke-opacity:.9;stroke-width:5px;stroke-dasharray:6 4}\n@keyframes motion-pulse{50%{fill:rgba(224,64,44,.2)}}\n.motion-label{position:absolute;transform:translate(-50%,-50%);display:none;flex-direction:column;align-items:center;background:rgba(255,255,255,.92);color:#162231;border-radius:5px;padding:0 4px;line-height:1.15;white-space:nowrap;pointer-events:none;box-shadow:0 1px 3px rgba(0,0,0,.25)}\n.motion-label[data-look=now],.motion-label[data-look=recent]{display:flex}\n.motion-name{font-size:12px;font-weight:600}\n.motion-when{font-size:13px;font-weight:700}\n.motion-label[data-look=now] .motion-when{color:#c22d1a}\n.motion-missing{margin:0;font-size:14px;color:var(--mute)}\n.motion-missing[hidden]{display:none}\n.ph-motion{flex:none;padding:12px;border-radius:16px}\n.ph-motion[hidden]{display:none}\n.ph-motion .motion-name{font-size:11px}\n.ph-motion .motion-when{font-size:12px}\n\n.hb-sheet{width:min(520px,calc(100% - 32px));max-height:calc(100% - 40px);overflow:auto;gap:12px}\n.hb-head{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.hb-head h2{margin:0;font-size:22px}\n.sheet .hb-close{height:40px;padding:0 14px;font-size:15px}\n.sheet.night-sheet>button{height:auto;min-height:60px;padding:10px 16px;display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left}\n.night-sheet>button b{font-size:18px}\n.night-sheet>button small{font-size:14px;font-weight:500;opacity:.85}\n.hb-lead:empty,.hb-note:empty{display:none}\n.air-smart>.air-smart-small{margin-top:8px}\n.hb-body{display:flex;flex-direction:column;gap:12px}\n.hb-part{display:flex;flex-direction:column;gap:6px;padding:12px 14px;border-radius:14px;background:var(--raise)}\n.hb-part-head{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.hb-part h3{margin:0;font-size:17px}\n.sheet .hb-part-head button{height:34px;padding:0 12px;border-radius:9px;background:var(--card);font-size:14px;white-space:nowrap}\n.sheet p.hb-lead,.sheet p.hb-note{margin:0;text-align:left;font-size:14px;line-height:1.3}\n.sheet p.hb-lead{color:var(--ink)}\n.hb-row{display:grid;grid-template-columns:1fr auto;column-gap:10px;align-items:baseline;font-size:15px;padding:3px 0;border-top:1px solid var(--line)}\n.hb-row b{font-weight:600;white-space:nowrap}\n.hb-row em{font-style:normal;color:var(--mute);white-space:nowrap}\n.hb-row small{grid-column:1/-1;font-size:13px;color:var(--mute)}\n.sheet .hb-all{height:44px;font-size:15px}\n";
const FONTS = "@font-face{font-family:\"TD Barlow\";font-weight:400;font-display:swap;src:url(data:font/woff2;base64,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) format(\"woff2\")}@font-face{font-family:\"TD Barlow\";font-weight:500;font-display:swap;src:url(data:font/woff2;base64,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) format(\"woff2\")}@font-face{font-family:\"TD Barlow\";font-weight:600;font-display:swap;src:url(data:font/woff2;base64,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) format(\"woff2\")}@font-face{font-family:\"TD Barlow\";font-weight:700;font-display:swap;src:url(data:font/woff2;base64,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) format(\"woff2\")}";
// ---- util.js
// Small helper for building elements. Text always goes in as text, never as HTML.
function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else if (key === 'class') el.className = value;
    else el.setAttribute(key, value);
  }
  el.append(...children.flat().filter((c) => c != null));
  return el;
}

function svg(tag, props = {}, ...children) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(props)) el.setAttribute(key, value);
  el.append(...children.flat());
  return el;
}

function icon(path, size = 32) {
  return svg('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, svg('path', { d: path }));
}

// Only touches the page when something really changed.
function setText(el, text) { if (el.textContent !== text) el.textContent = text; }
function setAttr(el, name, value) { if (el.getAttribute(name) !== String(value)) el.setAttribute(name, value); }

// Compares with what was last asked for, because browsers rewrite colours and gradients.
const styles = new WeakMap();
function setStyle(el, name, value) {
  let last = styles.get(el);
  if (!last) styles.set(el, last = {});
  if (last[name] === value) return;
  last[name] = value;
  // A custom property such as --own can only be set this way.
  if (name.startsWith('--')) { if (value) el.style.setProperty(name, value); else el.style.removeProperty(name); } else el.style[name] = value;
}

// Choices kept on this device. If storage is blocked they last until the page reloads.
const choices = {};
const store = {
  get(key, fallback) {
    try { choices[key] ??= localStorage.getItem(`tablet-dashboard.${key}`) ?? undefined; } catch { /* blocked */ }
    return choices[key] ?? fallback;
  },
  set(key, value) {
    choices[key] = value;
    try { localStorage.setItem(`tablet-dashboard.${key}`, value); } catch { /* blocked */ }
  },
};

function formatTime(date) {
  const hour = date.getHours();
  return `${hour % 12 || 12}:${String(date.getMinutes()).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`;
}

// The start of the hour on this device's clock, and the next one. Not whole hours of world time: in a
// half-hour time zone (Adelaide is 10:30 ahead) those fall at half past.
function hourStart(time) { const d = new Date(time); d.setMinutes(0, 0, 0); return d.getTime(); }
function nextHour(time) { const t = hourStart(time); return t < time ? hourStart(t + 90 * 60000) : t; }
function threeHourly(time) { let t = nextHour(time); while (new Date(t).getHours() % 3) t = hourStart(t + 90 * 60000); return t; }

// True while a finger or the mouse is down inside `el`: a list that is drawn again on each new reading
// waits until it is let go, so a tap or a hold on one of its rows isn't lost.
function pressGuard(el) {
  let down = false;
  const up = () => { down = false; };
  el.addEventListener('pointerdown', () => { down = true; });
  for (const kind of ['pointerup', 'pointercancel']) window.addEventListener(kind, up, true);
  return () => down;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Runs a job now and then every so often, only while its page is open and the screen is on.
// A job that fails or returns false is tried again sooner.
function poller(app, job, every, retry = 15000) {
  let timer = 0;
  let on = false;
  let busy = false;
  let again = false;
  async function run() {
    clearTimeout(timer);
    if (!on || document.hidden) return;
    if (busy) { again = true; return; }
    busy = true;
    let ok = false;
    try { ok = app.hass && app.connected ? await job() : false; } catch (err) { console.warn('Tablet Dashboard:', err); }
    busy = false;
    if (!on) return;
    clearTimeout(timer);
    timer = setTimeout(run, again ? 1000 : ok ? every : Math.min(retry, every));
    again = false;
  }
  const seen = () => { if (!document.hidden) run(); };
  return {
    start() { if (on) return; on = true; document.addEventListener('visibilitychange', seen); run(); },
    stop() { on = false; clearTimeout(timer); document.removeEventListener('visibilitychange', seen); },
    now() { run(); },
  };
}

// Plus and minus buttons: several quick taps are sent as one change. The new value
// shows straight away and gives way to the real one if the device doesn't follow.
function createStepper({ read, limits, send, changed, wait }) {
  let wanted = null;
  let timer = 0;
  let after = null; // once sent: { was, sent }, so the real value takes over as soon as it moves
  return {
    value() {
      if (after && wanted != null) {
        const real = read();
        if (real === after.sent || real !== after.was) { wanted = null; after = null; clearTimeout(timer); timer = 0; }
      }
      return wanted ?? read();
    },
    press(by) {
      const [min, max] = limits();
      const base = wanted ?? read();
      // Nothing to step from (no reading yet): sending a guess could set the device to its lowest.
      if (base == null || !Number.isFinite(base) || !Number.isFinite(min) || !Number.isFinite(max)) return;
      wanted = Math.max(min, Math.min(max, base + by));
      after = null;
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const sent = wanted;
        const was = read();
        const mine = timer;
        const ok = await send(sent);
        if (timer !== mine) return;
        after = ok ? { was, sent } : null;
        timer = setTimeout(() => { wanted = null; after = null; timer = 0; changed(); }, ok ? 8000 : 0);
      }, wait);
      changed();
    },
  };
}

// ---- data.js
// Reading Home Assistant states.
const MISSING = 'Not found';
const UNAVAILABLE = 'Unavailable';

// Why an entity can't be used, or '' when it can. "unknown" is normal for
// buttons, scenes and devices that don't report back, so it isn't a problem here.
function problem(hass, id) {
  const state = hass.states[id];
  if (!state) return MISSING;
  return state.state === 'unavailable' ? UNAVAILABLE : '';
}

function numberOf(hass, id) {
  const state = hass.states[id];
  if (!state || state.state === '') return null;
  const n = Number(state.state);
  return Number.isFinite(n) ? n : null;
}

function kilowatts(hass, id) {
  const n = numberOf(hass, id);
  if (n == null) return null;
  const unit = hass.states[id].attributes.unit_of_measurement;
  return unit === 'W' ? n / 1000 : unit === 'MW' ? n * 1000 : n;
}

// "2026-01-31 19:00:00" in the home's own time, as calendars report it.
function parseLocal(text) {
  const m = /^(\d+)-(\d+)-(\d+)(?:[ T](\d+):(\d+))?/.exec(text || '');
  return m ? new Date(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) : null;
}

const ALARM_TEXT = { disarmed: 'Disarmed', armed_home: 'Home', armed_away: 'Away', armed_night: 'Night', armed_vacation: 'Holiday', armed_custom_bypass: 'Armed', arming: 'Arming', pending: 'Pending', triggered: 'Alarm!', disarming: 'Disarming' };

// The small line under each side button. Each returns text for the current state.
const STATUS = {
  clock: () => formatTime(new Date()),

  value(hass, s) {
    const n = numberOf(hass, s.entity);
    if (n == null) return problem(hass, s.entity) || 'No reading';
    return `${n.toFixed(s.decimals ?? 1)}${s.unit ?? ''}`;
  },

  // The weather now, from a weather entity's temperature.
  weather(hass, s) {
    const bad = problem(hass, s.entity);
    if (bad) return bad;
    const t = Number(hass.states[s.entity].attributes.temperature ?? NaN);
    return Number.isFinite(t) ? `${t.toFixed(s.decimals ?? 0)}°` : 'No reading';
  },

  next_event(hass, s) {
    const bad = problem(hass, s.entity);
    if (bad) return bad;
    const { state, attributes } = hass.states[s.entity];
    const start = parseLocal(attributes.start_time);
    if (!start) return 'No events';
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    const away = Math.round((day - today) / 864e5);
    if (attributes.all_day) return away <= 0 ? 'Today' : away < 7 ? DAYS[day.getDay()] : `${day.getDate()}/${day.getMonth() + 1}`;
    if (state === 'on') return 'Now';
    if (away <= 0) return 'Today';
    return away < 7 ? DAYS[day.getDay()] : `${day.getDate()}/${day.getMonth() + 1}`;
  },

  alarm(hass, s) {
    return problem(hass, s.entity) || ALARM_TEXT[hass.states[s.entity].state] || 'Unknown';
  },

  // Power, or a battery level once the power drops to nothing (solar at night).
  power(hass, s) {
    const kw = kilowatts(hass, s.entity);
    if (kw != null && (Math.abs(kw) >= 0.05 || !s.battery)) return `${kw.toFixed(1)} kW`;
    const level = s.battery ? numberOf(hass, s.battery) : null;
    if (level != null) return `${Math.round(level)}%`;
    return problem(hass, s.entity) || 'No reading';
  },

  count_on(hass, s) {
    const usable = s.entities.filter((id) => !problem(hass, id));
    if (!usable.length) return UNAVAILABLE;
    return `${usable.filter((id) => hass.states[id].state === 'on').length} on`;
  },

  // When a camera last saw something, with the camera's first word if it fits.
  movement(hass, s) {
    const last = camLastSeen(hass, s.cameras || []);
    if (!last || last.at < new Date().setHours(0, 0, 0, 0)) return 'Quiet';
    const time = formatTime(new Date(last.at)).replace(/ [ap]m$/, '');
    const text = `${(last.cam.name || '').split(' ')[0]} ${time}`.trim();
    return text.length <= 11 ? text : time;
  },

  playing(hass, s) {
    const usable = s.entities.filter((id) => !problem(hass, id));
    if (!usable.length) return UNAVAILABLE;
    return usable.some((id) => hass.states[id].state === 'playing') ? 'Playing' : 'Off';
  },
};
const STATUS_NEEDS = { value: 'entity', weather: 'entity', next_event: 'entity', alarm: 'entity', power: 'entity', count_on: 'entities', playing: 'entities', movement: 'cameras' };

// The one entity behind a side button's figure, for its history. Counts and clocks have none.
function statusEntity(hass, status) {
  if (!hass || !['value', 'weather', 'power', 'alarm'].includes(status?.type)) return null;
  const kw = status.type === 'power' ? kilowatts(hass, status.entity) : null;
  return status.type === 'power' && status.battery && !(Math.abs(kw ?? 0) >= 0.05) ? status.battery : status.entity;
}

function statusText(hass, status) {
  return status ? STATUS[status.type](hass, status) : '';
}

// ---- actions.js
// Running what a tile does: one Home Assistant action, or several in order.
function asList(steps) { return steps == null ? [] : Array.isArray(steps) ? steps : [steps]; }

// A tile can give `tap`, or `on` and `off`. With neither, its entity is toggled.
function stepsFor(tile, state) {
  if (tile.on || tile.off) return asList(state === 'on' ? tile.off : tile.on);
  if (tile.tap) return asList(tile.tap);
  return [{ action: 'homeassistant.toggle', target: { entity_id: tile.entity } }];
}

// Stops at the first failure, so a helper is never marked on when the command wasn't sent.
async function runSteps(hass, steps) {
  for (const step of steps) {
    const [domain, service] = step.action.split('.');
    await hass.callService(domain, service, step.data || {}, step.target, false);
  }
}

// Short vibration. Fully Kiosk, then the browser; the Home Assistant app listens for the event.
function haptic(root) {
  if (store.get('vibration', 'on') !== 'on') return;
  root.dispatchEvent(new CustomEvent('haptic', { detail: 'light', bubbles: true, composed: true }));
  if (window.externalApp || window.externalAppV2 || window.webkit?.messageHandlers?.externalBus) return;
  try {
    if (typeof window.fully?.vibrate === 'function') window.fully.vibrate(15);
    else navigator.vibrate?.(15);
  } catch { /* no vibration on this device */ }
}

// Runs steps for a named control and says so if they fail. True when they were sent.
async function runFor(app, name, steps) {
  try {
    if (!app.connected) throw new Error('No connection');
    await runSteps(app.hass, steps);
    return true;
  } catch (err) {
    console.error('Tablet Dashboard:', name, err);
    app.toast(`${name} didn't respond`);
    return false;
  }
}

// ---- history.js
// Home Assistant's own history window. One rule everywhere:
// tap a figure or a chart, hold anything whose tap already does something else.
const HOLD_MS = 600;
const HOLD_SLIP = 12; // moving further than this is a scroll or a slip, not a hold
const holds = new WeakMap();

// `entity` is an entity ID, or a function giving the one that applies at that moment.
function holdHistory(el, entity) { holds.set(el, entity); return el; }

const idOf = (entity) => (typeof entity === 'function' ? entity() : entity);

// A figure or chart: a button when there is an entity behind it, otherwise plain.
function historyTap(app, entity, props, ...children) {
  if (!entity) return h('div', props, ...children);
  return h('button', { ...props, class: `${props.class || ''} fig`.trim(), type: 'button', onclick: () => app.openHistory(idOf(entity)) }, ...children);
}

// Watches for holds on the whole screen. The window opens on letting go, so the
// finger coming up can't land on it, and the button's own tap is swallowed.
function watchHolds(app, root) {
  let press = null;
  let swallow = false;
  const clear = () => {
    if (!press) return;
    clearTimeout(press.timer);
    press.el.removeAttribute('data-held');
    press = null;
  };
  const on = (type, fn) => root.addEventListener(type, fn, true);
  on('pointerdown', (e) => {
    clear();
    swallow = false;
    const el = e.composedPath().find((node) => holds.has(node));
    if (!el || !idOf(holds.get(el))) return;
    press = { el, x: e.clientX, y: e.clientY, ready: false };
    press.timer = setTimeout(() => {
      press.ready = true;
      el.setAttribute('data-held', '');
      haptic(app.host);
    }, HOLD_MS);
  });
  on('pointermove', (e) => { if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > HOLD_SLIP) clear(); });
  on('pointercancel', clear);
  on('pointerup', () => {
    if (!press?.ready) return clear();
    const id = idOf(holds.get(press.el));
    clear();
    swallow = true;
    setTimeout(() => app.openHistory(id), 0);
  });
  on('click', (e) => {
    if (!swallow) return;
    swallow = false;
    e.stopPropagation();
    e.preventDefault();
  });
  on('contextmenu', (e) => { if (e.composedPath().some((node) => holds.has(node))) e.preventDefault(); });
  return clear;
}

// ---- advice.js
// Energy advice: one line on Home and Energy, and a sheet with the detail behind it.
// The advice itself is worked out in Home Assistant; this only shows one sensor and its attributes.
const ADVICE_TONES = { green: 'good', neutral: 'plain', amber: 'warn', red: 'bad' };
const ADVICE_CHEVRON = 'M9 5l7 7-7 7';

// What the sensor says now, in a form ready to draw.
function adviceNow(app) {
  const s = app.config.advice;
  const stateObj = app.hass?.states[s.entity];
  const bad = problem(app.hass, s.entity);
  if (bad) return { ok: false, title: 'Advice unavailable', tone: 'plain', colour: null, reason: bad, a: {} };
  const look = s.states?.[stateObj.state] || {};
  const a = stateObj.attributes;
  const named = ADVICE_TONES[look.colour];
  return {
    ok: true, state: stateObj.state, a,
    title: look.label || a.title || stateObj.state.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()),
    reason: a.reason || '',
    tone: named || (look.colour ? 'own' : 'plain'),
    colour: named ? null : look.colour || null,
  };
}

function paintTone(el, now) {
  setAttr(el, 'data-tone', now.tone);
  setStyle(el, '--own', now.colour || '');
}

// The line itself. `full` adds the reason after the title.
function adviceLine(app, { full = false, cls = '' } = {}) {
  const dot = h('span', { class: 'adv-dot', 'aria-hidden': 'true' });
  const title = h('b', {});
  const reason = full ? h('span', { class: 'adv-reason' }) : null;
  const el = h('button', { class: `adv-line ${cls}`.trim(), type: 'button', onclick: () => app.openAdvice() }, dot, title, reason, icon(ADVICE_CHEVRON, 20));
  holdHistory(el, app.config.advice.entity);
  return {
    el,
    update() {
      const now = adviceNow(app);
      paintTone(el, now);
      setText(title, now.title);
      if (reason) setText(reason, now.reason);
      setAttr(el, 'aria-label', `Energy advice: ${now.title}${now.reason ? `. ${now.reason}` : ''}. Tap for detail, hold for history.`);
    },
  };
}

const num = (v) => (v == null || v === '' || Number.isNaN(Number(v)) ? null : Number(v));
const kwhText = (v) => `${v.toFixed(1)} kWh`.replace('-', '−');
const centsText = (dollars) => `${Math.round(dollars * 1000) / 10}c`.replace('.0c', 'c');

// "7:30 am", "7:30 am tomorrow" or "7:30 am Fri".
function adviceTime(value, now = Date.now()) {
  const t = Date.parse(value);
  if (Number.isNaN(t)) return null;
  const away = Math.round((midnight(t) - midnight(now)) / DAY);
  return `${formatTime(new Date(t))}${away === 0 ? '' : away === 1 ? ' tomorrow' : away === -1 ? ' yesterday' : ` ${DAYS[new Date(t).getDay()]}`}`;
}

// The figures behind the advice, as rows: [name, value]. Only those the sensor gives.
function adviceRows(a, now = Date.now()) {
  const rows = [];
  const spare = num(a.spare_kwh);
  if (spare != null) rows.push(['Spare solar today', `${Math.round(spare)} kWh`.replace('-', '−')]);
  const margin = num(a.margin_kwh);
  const acMargin = num(a.with_ac_margin_kwh);
  if (margin != null) rows.push(['Margin above reserve', kwhText(margin)]);
  if (acMargin != null) rows.push(['With air con as usual', kwhText(acMargin)]);
  const grid = num(a.grid_kwh);
  const acGrid = num(a.with_ac_grid_kwh);
  if ((grid ?? 0) > 0 || (acGrid ?? 0) > 0) {
    const from = adviceTime(a.grid_from, now);
    rows.push(['From the grid', `${kwhText(grid ?? 0)}${acGrid != null && acGrid !== grid ? `, ${kwhText(acGrid)} with air con` : ''}${from ? `, from ${from}` : ''}`]);
  }
  const full = adviceTime(a.full_at, now);
  if (full) rows.push(['Battery full', full]);
  const takeover = adviceTime(a.takeover_at, now);
  if (takeover) rows.push(['Solar takes over', takeover]);
  const buy = num(a.buy_price);
  const sell = num(a.sell_price);
  if (buy != null || sell != null) {
    const parts = [buy != null ? `buy ${centsText(buy)}` : null, sell != null ? `feed-in ${centsText(sell)}` : null].filter(Boolean).join(', ');
    rows.push(['Prices', `${parts.replace(/^./, (c) => c.toUpperCase())}${a.tariff === 'flat' ? ', flat rate' : a.tariff ? `, ${String(a.tariff).replace(/_/g, ' ')}` : ''}`]);
  }
  return rows;
}

// Battery now against the lowest it is expected to reach, with and without the air con.
function adviceBar(app, a) {
  const s = app.config.advice;
  const level = numberOf(app.hass, s.battery);
  const size = s.battery_kwh;
  const reserve = size && num(a.reserve_kwh) != null ? num(a.reserve_kwh) / size * 100 : null;
  const lowest = num(a.lowest_pct);
  const acLowest = num(a.with_ac_lowest_pct);
  if (level == null && lowest == null) return null;
  const at = (pct) => `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`;
  const track = h('span', { class: 'adv-track', 'aria-hidden': 'true' });
  if (reserve != null) { const r = h('span', { class: 'adv-reserve' }); r.style.width = at(reserve); track.append(r); }
  if (level != null) { const f = h('span', { class: 'adv-fill' }); f.style.width = at(level); track.append(f); }
  for (const [pct, cls] of [[lowest, 'adv-low'], [acLowest, 'adv-low ac']]) {
    if (pct == null || (cls.includes('ac') && pct === lowest)) continue;
    const m = h('span', { class: cls }); m.style.left = at(pct); track.append(m);
  }
  const when = adviceTime(a.lowest_at);
  const key = (cls, text) => h('span', { class: 'adv-key' }, h('i', { class: cls }), text);
  const words = [
    level != null ? `Now ${Math.round(level)}%` : null,
    lowest != null ? `lowest ${Math.round(lowest)}%${when ? ` at ${when}` : ''}` : null,
    acLowest != null && acLowest !== lowest ? `${Math.round(acLowest)}% with air con` : null,
  ].filter(Boolean).join(', ');
  return historyTap(app, s.battery, { class: 'adv-battery', 'aria-label': `Battery: ${words}. Battery history` },
    h('div', { class: 'adv-bar-head' }, h('b', {}, 'Battery'), h('span', { class: 'mute' }, when ? `lowest before ${adviceTime(a.takeover_at) || when}` : '')),
    track,
    h('div', { class: 'adv-keys' },
      level != null ? key('k-now', `Now ${Math.round(level)}%`) : null,
      lowest != null ? key('k-low', `Lowest ${Math.round(lowest)}%`) : null,
      acLowest != null && acLowest !== lowest ? key('k-ac', `With air con ${Math.round(acLowest)}%`) : null,
      reserve != null ? key('k-res', `Reserve ${Math.round(reserve)}%`) : null));
}


// The battery forecast the sensor works out: [{ at, pct, load, solar, with_ac_pct }] in half-hours, from now.
// Drawn dotted, as it is an estimate. Without the series, the sheet just has the bar.
const ADV_CHART = { width: 536, height: 140, top: 8 };
function adviceSeries(a) {
  if (!Array.isArray(a.forecast)) return [];
  return a.forecast.map((p) => ({ at: Date.parse(p?.at ?? p?.time), pct: num(p?.pct), ac: num(p?.with_ac_pct), load: num(p?.load), solar: num(p?.solar) }))
    .filter((p) => !Number.isNaN(p.at) && (p.pct != null || p.ac != null)).sort((x, y) => x.at - y.at);
}

function adviceChart(app, a) {
  const s = app.config.advice;
  const list = adviceSeries(a);
  if (list.length < 2) return null;
  const from = list[0].at;
  const to = list.at(-1).at;
  const x = (t) => ((t - from) / (to - from) * ADV_CHART.width).toFixed(1);
  const y = (v) => (ADV_CHART.height - Math.max(0, Math.min(100, v)) / 100 * (ADV_CHART.height - ADV_CHART.top)).toFixed(1);
  const path = (name) => {
    let d = '';
    let pen = false;
    for (const p of list) {
      if (p[name] == null) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${x(p.at)} ${y(p[name])}`;
      pen = true;
    }
    return d;
  };
  const parts = [];
  const reserve = s.battery_kwh && num(a.reserve_kwh) != null ? num(a.reserve_kwh) / s.battery_kwh * 100 : null;
  if (reserve != null) {
    parts.push(svg('path', { d: `M0 ${y(reserve)}H${ADV_CHART.width}`, 'stroke-dasharray': '2 5', style: 'stroke:var(--mute)' }));
    parts.push(svg('text', { x: ADV_CHART.width, y: (Number(y(reserve)) - 5).toFixed(1), class: 'en-axis', 'text-anchor': 'end' }, 'Reserve'));
  }
  const takeover = Date.parse(a.takeover_at);
  if (takeover > from && takeover < to) parts.push(svg('path', { d: `M${x(takeover)} 0V${ADV_CHART.height}`, style: 'stroke:var(--line)', 'stroke-width': 2 }));
  for (const [name, colour, width] of [['ac', '#f2a007', 3], ['pct', 'var(--bat)', 3.5]]) {
    const d = path(name);
    if (d) parts.push(svg('path', { d, fill: 'none', 'stroke-width': width, 'stroke-linejoin': 'round', 'stroke-dasharray': '3 6', style: `stroke:${colour}` }));
  }
  parts.push(svg('path', { d: `M0 ${ADV_CHART.height}H${ADV_CHART.width}`, style: 'stroke:var(--line)' }));
  // The lowest point of each line gets a dot.
  for (const [name, colour] of [['ac', '#f2a007'], ['pct', 'var(--bat)']]) {
    const known = list.filter((p) => p[name] != null);
    if (!known.length) continue;
    const low = known.reduce((m, p) => (p[name] < m[name] ? p : m));
    if (low === known[0]) continue;
    parts.push(svg('circle', { cx: x(low.at), cy: y(low[name]), r: 6, style: `fill:${colour};stroke:var(--card);stroke-width:2px` }));
  }
  // Time marks every few hours, on the hour.
  const marks = [];
  for (let t = nextHour(from); t < to; t += HOUR) {
    if (new Date(t).getHours() % 3 === 0 && Number(x(t)) > 16 && Number(x(t)) < ADV_CHART.width - 16) marks.push(t);
  }
  parts.push(svg('text', { x: 0, y: ADV_CHART.height + 22, class: 'en-axis' }, 'Now'));
  for (const t of marks) parts.push(svg('text', { x: x(t), y: ADV_CHART.height + 22, class: 'en-axis', 'text-anchor': 'middle' }, shortHour(t)));
  const lowest = list.filter((p) => p.pct != null).reduce((m, p) => (m == null || p.pct < m.pct ? p : m), null);
  const words = lowest ? `Battery forecast, lowest ${Math.round(lowest.pct)}% at ${formatTime(new Date(lowest.at))}` : 'Battery forecast';
  return historyTap(app, s.battery, { class: 'adv-open', 'aria-label': `${words}. Battery history` },
    svg('svg', { class: 'adv-chart', viewBox: `0 0 ${ADV_CHART.width} ${ADV_CHART.height + 30}`, role: 'img', 'aria-label': words }, parts));
}

// The sheet. Built once; drawn again only when what it shows changes.
function adviceSheet(app) {
  const s = app.config.advice;
  const head = h('div', { class: 'adv-head' });
  const body = h('div', { class: 'adv-body' });
  const close = () => { shade.hidden = true; drawn = ''; };
  const sheet = h('div', { class: 'sheet adv-sheet', role: 'dialog', 'aria-label': 'Energy advice' }, head, body,
    h('button', { type: 'button', class: 'strong', onclick: close }, 'Close'));
  const shade = h('div', { class: 'shade adv-shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);
  let drawn = '';

  function update() {
    if (shade.hidden || !app.hass) return;
    const now = adviceNow(app);
    const level = numberOf(app.hass, s.battery);
    const key = JSON.stringify([now, level == null ? null : Math.round(level), new Date().getDate()]);
    if (key === drawn) return;
    drawn = key;
    const badge = historyTap(app, s.entity, { class: 'adv-badge', 'aria-label': `${now.title}. Advice history` }, h('span', { class: 'adv-dot', 'aria-hidden': 'true' }), now.title);
    paintTone(badge, now);
    head.replaceChildren(badge, now.reason ? h('p', { class: 'adv-why' }, now.reason) : null);
    if (!now.ok) { body.replaceChildren(); return; }
    const rows = adviceRows(now.a);
    const chart = adviceChart(app, now.a);
    const updated = adviceTime(now.a.updated);
    body.replaceChildren(...[
      chart ? h('div', { class: 'adv-forecast' }, h('div', { class: 'adv-bar-head' }, h('b', {}, 'Battery forecast'), h('span', { class: 'mute' }, 'estimate')), chart,
        h('div', { class: 'adv-keys' }, h('span', { class: 'adv-key' }, h('i', { class: 'k-now' }), 'As things are'), adviceSeries(now.a).some((q) => q.ac != null) ? h('span', { class: 'adv-key' }, h('i', { class: 'k-ac' }), 'With air con as usual') : null, h('span', { class: 'adv-key' }, h('i', { class: 'k-res' }), 'Reserve'))) : adviceBar(app, now.a),
      rows.length ? h('div', { class: 'adv-rows' }, rows.map(([name, value]) => historyTap(app, s.entity, { class: 'adv-row' }, h('span', { class: 'mute' }, name), h('b', {}, value)))) : null,
      updated ? h('p', { class: 'adv-when' }, `Worked out at ${updated}`) : null,
      app.thinking ? h('button', { type: 'button', class: 'adv-think', onclick: () => app.openThinking() }, 'Smart AC thinking', icon(ADVICE_CHEVRON, 20)) : null,
    ].filter(Boolean));
  }
  return { el: shade, open() { shade.hidden = false; drawn = ''; update(); }, close, update };
}

// ---- tiles.js
// A button for one device. Shows its real state, and says so when it can't be used.
function createTile(app, tile, look = '') {
  const state = h('span', { class: 'tile-state' });
  const el = h('button', { class: look || 'tile', type: 'button', onclick: tap }, h('span', { class: 'tile-name' }, tile.name), state);
  let busy = false;
  let asking = 0;
  holdHistory(el, tile.entity);

  async function tap() {
    if (busy || !app.connected || (tile.entity && problem(app.hass, tile.entity))) return;
    if (tile.confirm && !asking) {
      asking = setTimeout(() => { asking = 0; update(); }, 4000);
      return update();
    }
    clearTimeout(asking);
    asking = 0;
    busy = true;
    update();
    await runFor(app, tile.name, stepsFor(tile, tile.entity && app.hass.states[tile.entity].state));
    busy = false;
    update();
  }

  function update() {
    const bad = tile.entity ? problem(app.hass, tile.entity) : '';
    // A device that has been offline for a day shows only to the owner (see Needs attention), and says since when.
    const gone = bad && tile.entity ? offlineSince(app.hass, tile.entity, Number(app.config.pages.home?.attention?.offline_hours) || 24) : null;
    const forOwner = gone ? ownerOnly(app) : true;
    el.hidden = Boolean(gone) && !forOwner;
    const now = tile.entity && !bad ? app.hass.states[tile.entity].state : '';
    const on = now === 'on';
    setAttr(el, 'aria-disabled', Boolean(bad) || !app.connected);
    setAttr(el, 'aria-pressed', on);
    setAttr(el, 'data-asking', Boolean(asking));
    const words = on ? 'On' : now === 'off' ? 'Off' : now === 'unknown' ? 'State unknown' : '';
    // Infrared and radio lights can't report back, so say it is only what was last sent.
    const sent = on || now === 'off' ? `Sent: ${now}` : words;
    setText(state, (gone && `Offline ${sinceWords(gone)}`) || bad || (asking ? 'Tap again to confirm' : busy ? 'Sending' : tile.assumed ? sent : look ? '' : words));
  }

  return { el, update, stop() { clearTimeout(asking); asking = 0; } };
}

// ---- sky.js
// The moving weather on the house picture. One canvas sits behind the house (stars, sun or moon, rainbow, cloud,
// lightning, distant rain) and one in front (rain, splashes, fog, leaves). Both stop when their page is closed.

// What each weather condition means when nothing better is known: cloud 0 to 1, rain in mm an hour, fog 0 to 1.
const CONDITIONS = {
  sunny: { cloud: 0.04 }, 'clear-night': { cloud: 0.04 }, windy: { cloud: 0.2, wind: 45 }, 'windy-variant': { cloud: 0.65, wind: 45 },
  partlycloudy: { cloud: 0.45 }, cloudy: { cloud: 0.9 }, fog: { cloud: 0.6, fog: 0.9 },
  rainy: { cloud: 0.92, rain: 3 }, pouring: { cloud: 1, rain: 15 }, hail: { cloud: 1, rain: 15 }, snowy: { cloud: 0.95, rain: 2 }, 'snowy-rainy': { cloud: 0.95, rain: 3 },
  lightning: { cloud: 0.95, storm: true }, 'lightning-rainy': { cloud: 1, rain: 9, storm: true },
};

// Rain now in mm an hour from a gauge or rain sensor. A gauge in plain mm (Netatmo's) counts the last 5 minutes.
// 'on' gives null: it is raining, but not known how hard. Nothing readable counts as dry.
function rainRate(state, unit = '') {
  if (state === 'on') return null;
  const n = Number(state);
  if (state == null || state === '' || !(n > 0)) return 0;
  return n * (/^in/.test(unit) ? 25.4 : 1) * (/\//.test(unit) ? 1 : 12);
}

// 0 for dry to 1 for a downpour (40 mm an hour). Light rain (up to 2.5 mm an hour) stays under 0.2, moderate
// (5) is about 0.3 and heavy (10 and up) starts at about 0.45.
function rainStrength(rate) { return rate > 0 ? Math.min(1, (rate / 40) ** 0.6) : 0; }

// The first reading of one kind (cloud, wind, gust, wind_direction) among the weather station's sources, then the Home weather entity.
function skyReading(app, settings, key) {
  const attr = { cloud: 'cloud_coverage', wind: 'wind_speed', gust: 'wind_gust_speed', wind_direction: 'wind_bearing' }[key];
  const { states } = app.hass;
  const sources = asList(app.config.pages.weather?.station?.sources);
  const good = (v) => v != null && !['', 'unknown', 'unavailable'].includes(v);
  for (const s of sources) if (s[key] && good(states[s[key]]?.state)) return states[s[key]].state;
  for (const id of [settings.weather, ...sources.map((s) => s.weather)]) if (good(states[id]?.attributes[attr])) return states[id].attributes[attr];
  return null;
}

// This hour's forecast condition, for weather entities whose own state is the whole day's. The forecast is fetched
// once for the whole dashboard and again every half-hour; until it is there this gives nothing.
function hourCondition(app, id) {
  const now = Date.now();
  const kept = app.skyHours?.id === id ? app.skyHours : (app.skyHours = { id, list: [], next: 0 });
  if (now >= kept.next && app.connected) {
    kept.next = now + 60000; // sooner again if it fails
    app.hass.callService('weather', 'get_forecasts', { type: 'hourly' }, { entity_id: id }, false, true).then((result) => {
      kept.list = asList(result.response[id]?.forecast).map((f) => ({ at: Date.parse(f.datetime), condition: f.condition }));
      if (kept.list.length) kept.next = Date.now() + 30 * 60000;
      if (app.running) app.update();
    }).catch((err) => console.warn('Tablet Dashboard:', err));
  }
  return kept.list.findLast((f) => f.at <= now && f.at > now - 2 * HOUR && CONDITIONS[f.condition])?.condition;
}

// The condition to name and draw as "now", so the words agree with the house picture: the rain gauge decides
// whether it is raining, and measured cloud cover how cloudy it is. `id` is the weather entity shown.
function conditionNow(app, id) {
  const home = app.config.pages.home || {};
  const state = app.hass.states[id]?.state;
  if (id !== home.weather || !CONDITIONS[state]) return state;
  const w = skyWeather(app, home);
  if (w.storm) return 'lightning-rainy';
  if (w.rain) return w.rain >= 10 ? 'pouring' : CONDITIONS[w.condition]?.rain && !/^(lightning|pouring)/.test(w.condition) ? w.condition : 'rainy';
  if (w.fog > 0.5) return 'fog';
  const plain = ['sunny', 'clear-night', 'partlycloudy', 'cloudy'].includes(w.condition);
  if (!CONDITIONS[w.condition]?.rain && !(plain && w.measured)) return w.condition;
  return w.cloud < 0.2 ? 'sunny' : w.cloud < 0.7 ? 'partlycloudy' : 'cloudy';
}

// The weather to draw. `moment` is another time being replayed.
function skyWeather(app, settings, moment) {
  const { states } = app.hass;
  const entity = states[settings.weather];
  const past = moment != null && moment.condition != null;
  let condition = past ? moment.condition : entity?.state;
  // Some weather entities (the BOM's) give the whole day's forecast as the weather now, so ask something closer to now.
  if (!past && entity?.attributes.condition_source === 'daily') {
    const other = asList(app.config.pages.weather?.station?.sources).map((s) => states[s.weather]?.state).find((c) => CONDITIONS[c]);
    condition = hourCondition(app, settings.weather) || other || condition;
  }
  const usual = CONDITIONS[condition] || CONDITIONS.sunny;
  const gauge = settings.rain && states[settings.rain];
  const rate = past ? moment.rain : settings.rain ? rainRate(gauge?.state, gauge?.attributes.unit_of_measurement) : undefined;
  const rain = rate === undefined ? usual.rain || 0 : rate === null ? usual.rain || 3 : rate;
  const now = (key) => { const v = past ? null : skyReading(app, settings, key); return v == null || !Number.isFinite(Number(v)) ? null : Number(v); };
  const measured = now('cloud');
  let cloud = measured != null ? measured / 100 : rain || !usual.rain ? usual.cloud : 0.6;
  // It can rain from a broken sky, but not from a clear one.
  if (rain) cloud = Math.max(cloud, 0.6 + 0.4 * rainStrength(rain));
  const storm = Boolean(usual.storm) && (rain > 0 || !usual.rain);
  if (storm) cloud = 1;
  const km = past ? null : Number(entity?.attributes.visibility ?? NaN);
  const thin = km != null && km >= 0 ? (1 - ease(0.5, 5, km)) * (rain ? 0.5 : 1) : 0;
  const bearing = past ? null : wxBearing(skyReading(app, settings, 'wind_direction'))?.deg;
  const wind = now('wind') ?? usual.wind ?? 10;
  return {
    condition, cloud, measured: measured != null, rain, storm, fog: Math.max(usual.fog || 0, thin), wind, gust: Math.max(now('gust') ?? 0, wind),
    // West is on the left, so a westerly blows to the right.
    blow: bearing == null ? 1 : -Math.sin(bearing * Math.PI / 180) || 0.01,
    hot: past ? false : Number(entity?.attributes.temperature) >= 35,
  };
}

// How far through its month the moon is: 0 new, 0.5 full.
function moonAge(time) { return ((((time - 947182440000) / 864e5 / 29.530588853) % 1) + 1) % 1; }

// The same "random" numbers every time, so the sky doesn't rearrange itself.
function seeded(seed) {
  let a = seed;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const skyInk = (hex, alpha) => `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',')},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
function skyCanvas(width, height) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(width)); c.height = Math.max(1, Math.round(height)); return c; }

// A cloud: overlapping puffs, lit from above, with a soft flat base.
const PUFF = { width: 520, height: 220 };
// `flat` (0 to 1) takes the shine off the puffs, for a grey sky.
function paintCloud(seed, lit, shade, flat) {
  const c = skyCanvas(PUFF.width, PUFF.height);
  const g = c.getContext('2d');
  const rnd = seeded(seed);
  const puffs = Array.from({ length: 26 }, () => {
    const across = rnd();
    const bell = Math.sin(across * Math.PI) ** 0.8;
    const r = 20 + bell * (22 + rnd() * 26);
    return { x: 70 + across * 380, y: 164 - r * 0.6 - rnd() * bell * 62, r };
  }).sort((a, b) => a.y - b.y);
  const blob = (x, y, r, stops) => {
    const fill = g.createRadialGradient(x, y, 0, x, y, r);
    for (const [at, colour] of stops) fill.addColorStop(at, colour);
    g.fillStyle = fill;
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  };
  for (const p of puffs) {
    blob(p.x, p.y, p.r, [[0, shade], [0.72 - 0.3 * flat, shade], [1, skyInk(shade, 0)]]);
    g.globalCompositeOperation = 'source-atop';
    blob(p.x - p.r * 0.1, p.y - p.r * 0.45, p.r * 1.15, [[0, skyInk(lit, 0.62 - 0.4 * flat)], [0.5, skyInk(lit, 0.34 - 0.2 * flat)], [1, skyInk(lit, 0)]]);
    g.globalCompositeOperation = 'source-over';
  }
  // The whole cloud is lighter on top and darker underneath, which ties the puffs together.
  g.globalCompositeOperation = 'source-atop';
  const body = g.createLinearGradient(0, 40, 0, 172);
  body.addColorStop(0, skyInk(lit, 0.75)); body.addColorStop(0.5, skyInk(lit, 0.3)); body.addColorStop(1, skyInk(shade, 0.65));
  g.fillStyle = body; g.fillRect(0, 0, PUFF.width, PUFF.height);
  g.globalCompositeOperation = 'destination-out';
  const base = g.createLinearGradient(0, 138, 0, 178);
  base.addColorStop(0, 'rgba(0,0,0,0)'); base.addColorStop(1, '#000');
  g.fillStyle = base; g.fillRect(0, 130, PUFF.width, 90);
  return c;
}

// A long soft bank of fog.
function paintFog(colour) {
  const c = skyCanvas(640, 160);
  const g = c.getContext('2d');
  const rnd = seeded(5);
  for (let i = 0; i < 26; i++) {
    const r = 40 + rnd() * 40;
    g.setTransform(2.3, 0, 0, 0.8, 100 + rnd() * 440, 80 + (rnd() - 0.5) * 50);
    const fill = g.createRadialGradient(0, 0, 0, 0, 0, r);
    fill.addColorStop(0, skyInk(colour, 0.24)); fill.addColorStop(1, skyInk(colour, 0));
    g.fillStyle = fill; g.fillRect(-r, -r, 2 * r, 2 * r);
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  // Fade the ends, so a bank never shows an edge.
  g.globalCompositeOperation = 'destination-in';
  const ends = g.createLinearGradient(0, 0, 640, 0);
  for (const [at, a] of [[0, 0], [0.25, 1], [0.75, 1], [1, 0]]) ends.addColorStop(at, `rgba(0,0,0,${a})`);
  g.fillStyle = ends; g.fillRect(0, 0, 640, 160);
  return c;
}

// One falling drop: a thin streak, faint at the top.
function paintDrop(colour) {
  const c = skyCanvas(4, 64);
  const g = c.getContext('2d');
  const fill = g.createLinearGradient(0, 0, 0, 64);
  fill.addColorStop(0, skyInk(colour, 0)); fill.addColorStop(0.75, skyInk(colour, 0.75)); fill.addColorStop(1, colour);
  g.fillStyle = fill;
  g.beginPath(); g.moveTo(2, 0); g.lineTo(3.4, 61); g.arc(2, 61.5, 1.4, 0, Math.PI); g.closePath(); g.fill();
  return c;
}

// On the house picture: the driveway, and the roof edges that rain bounces off.
const DRIVEWAY = [[800, 790], [1350, 798], [1386, 806], [1462, 941], [355, 941], [602, 851]];
const ROOFS = [[[195, 167], [682, 100]], [[765, 183], [1277, 150]], [[738, 508], [1085, 432]], [[1205, 431], [1580, 490]]];

const FIELD = (() => { const rnd = seeded(21); return Array.from({ length: 18 }, (_, i) => ({ at: (i * 0.618 + 0.1) % 1, y: rnd(), depth: [0.55, 0.8, 1][i % 3], size: 0.8 + rnd() * 0.5, from: (i + 0.5) / 18, kind: i % 4 })); })();
const STARFIELD = (() => { const rnd = seeded(8); return Array.from({ length: 90 }, () => ({ x: rnd(), y: rnd() ** 1.3, r: 0.4 + rnd() ** 3 * 1.1, beat: 0.5 + rnd() * 1.5, off: rnd() * 6 })); })();

function createSky(app, house) {
  const back = h('canvas', { class: 'fill sky-back', 'aria-hidden': 'true' });
  const front = h('canvas', { class: 'fill sky-front', 'aria-hidden': 'true' });
  const b = back.getContext('2d');
  const f = front.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  let W = 0, H = 0, scale = 1, box = null;
  let look = null, want = null, live = null;
  let open = false, frame = 0, last = 0, checked = 0;
  let art = {}, artKey = '';
  let drift = 0;
  let drops = [], splashes = [], leaves = [];
  let bolt = null, nextBolt = 0;
  let pace = 1, slow = 0; // fewer drops if the screen can't keep up

  function measure() {
    const w = back.clientWidth, t = back.clientHeight;
    if (!w || !t) return false;
    const s = Math.min(1.5, window.devicePixelRatio || 1);
    box = { x: house.offsetLeft, y: house.offsetTop, k: house.offsetWidth / PICTURE.width };
    if (w === W && t === H && s === scale) return true;
    W = w; H = t; scale = s; drops = []; splashes = []; leaves = [];
    for (const c of [back, front]) { c.width = Math.round(W * s); c.height = Math.round(H * s); }
    return true;
  }
  const spot = ([x, y]) => [box.x + x * box.k, box.y + y * box.k];

  // Clouds, fog and drops are painted once for the light they are in, then only moved.
  function paint() {
    const q = (v, step) => Math.round(v / step) * step;
    const n = q(look.n, 0.1), dull = q(look.dull, 0.1), glow = q(look.glow, 0.125);
    const key = [n, dull, glow, look.storm].join();
    if (key === artKey) return;
    artKey = key;
    const mix3 = (fair, grey, storm) => (look.storm ? storm : mixColour(fair, grey, Math.min(1, dull * 1.15)));
    const lit = mixColour(mixColour(mix3('#ffffff', '#c6ced7', '#98a2b0'), '#ffc79a', glow * 0.8), mix3('#566b8c', '#42526b', '#374158'), n);
    const shade = mixColour(mixColour(mix3('#c6d5e3', '#8b98a6', '#4d5868'), '#a8809a', glow * 0.7), mix3('#263753', '#202d43', '#161d2d'), n);
    art = {
      lit, shade, clouds: [3, 14, 27, 41].map((seed) => paintCloud(seed, lit, shade, Math.min(1, dull * 1.2))),
      fogColour: mixColour('#e6ebee', '#5d6c80', n),
      pale: paintDrop(mixColour('#f4f9fd', '#c4d6ea', n)), dark: paintDrop(mixColour('#6f8599', '#8fa6bf', n)),
    };
    art.fog = paintFog(art.fogColour);
  }

  function drawStars(now) {
    const a = look.n * (1 - ease(0.35, 0.9, live.cloud)) * (1 - live.fog);
    if (a < 0.02) return;
    b.fillStyle = '#fff';
    for (const s of STARFIELD) {
      b.globalAlpha = a * (0.55 + 0.45 * Math.sin(now / 1000 * s.beat + s.off));
      b.beginPath(); b.arc(s.x * W, s.y * H * 0.7, s.r, 0, 7); b.fill();
    }
    b.globalAlpha = 1;
  }

  function drawSun() {
    const x = look.sunX * W, y = look.sunY * H;
    const seen = (1 - ease(0.6, 0.86, live.cloud)) * (1 - live.fog * 0.7);
    if (look.isDay) {
      const R = Math.max(W, H) * (look.hot ? 0.5 : 0.3);
      const halo = b.createRadialGradient(x, y, 8, x, y, R);
      const veil = 0.18 + 0.82 * seen; // a grey sky is still a little brighter near the sun
      halo.addColorStop(0, skyInk(look.dull > 0.4 ? '#ffffff' : look.sunFill, 0.62 * veil)); halo.addColorStop(0.25, skyInk(look.sunFill, 0.2 * veil)); halo.addColorStop(1, skyInk(look.sunFill, 0));
      b.fillStyle = halo; b.fillRect(0, 0, W, H);
      b.globalAlpha = seen; b.fillStyle = mixColour(look.sunFill, '#ffffff', 0.35);
      b.beginPath(); b.arc(x, y, 21, 0, 7); b.fill(); b.globalAlpha = 1;
      return;
    }
    if (seen < 0.02) return;
    const age = moonAge(look.time);
    const part = (1 - Math.cos(age * 2 * Math.PI)) / 2;
    const r = 16;
    const halo = b.createRadialGradient(x, y, r * 0.8, x, y, 90);
    halo.addColorStop(0, skyInk('#cfdcf2', 0.3 * part * seen)); halo.addColorStop(1, skyInk('#cfdcf2', 0));
    b.fillStyle = halo; b.fillRect(x - 90, y - 90, 180, 180);
    b.globalAlpha = seen; b.fillStyle = 'rgba(160,178,208,.16)';
    b.beginPath(); b.arc(x, y, r, 0, 7); b.fill();
    // The lit half, then the curved edge between light and dark. South of the equator a waxing moon is lit on the left.
    const south = (app.hass.config?.latitude ?? -1) < 0;
    b.save(); b.translate(x, y); if ((age < 0.5) === south) b.scale(-1, 1);
    b.fillStyle = '#eef2fa'; b.beginPath(); b.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
    b.ellipse(0, 0, Math.abs(1 - 2 * part) * r, r, 0, Math.PI / 2, -Math.PI / 2, part < 0.5);
    b.fill(); b.restore(); b.globalAlpha = 1;
  }

  // Sun and a passing shower: a rainbow stands opposite the sun, only while the sun is low enough.
  function drawRainbow() {
    const a = look.isDay && look.high < 0.7 && live.rain > 0.05 && live.rain < 0.6 && !look.storm ? (1 - ease(0.72, 0.9, live.cloud)) * 0.3 : 0;
    if (a < 0.02) return;
    const x = W * (look.sunX > 0.5 ? 0.24 : 0.64), y = H * 1.05, r = H * 0.86;
    const bands = ['#ff5a52', '#ff9d42', '#ffe15a', '#6fd77a', '#4fb4f0', '#5a72e0', '#9a62d8'];
    const width = H * 0.075;
    const fill = b.createRadialGradient(x, y, r - width, x, y, r);
    fill.addColorStop(0, skyInk(bands[6], 0));
    bands.toReversed().forEach((c, i) => fill.addColorStop((i + 1) / 8, skyInk(c, a)));
    fill.addColorStop(1, skyInk(bands[0], 0));
    b.fillStyle = fill; b.fillRect(0, 0, W, H);
  }

  function drawClouds() {
    if (live.cloud < 0.03) return;
    // A full sky has a grey deck behind the clouds.
    const deck = ease(0.62, 1, live.cloud);
    if (deck > 0) {
      const fill = b.createLinearGradient(0, 0, 0, H * 0.75);
      fill.addColorStop(0, skyInk(art.shade, 0.85 * deck)); fill.addColorStop(0.55, skyInk(mixColour(art.shade, art.lit, 0.4), 0.45 * deck)); fill.addColorStop(1, skyInk(art.lit, 0));
      b.fillStyle = fill; b.fillRect(0, 0, W, H);
    }
    const unit = Math.max(H, 260) / 273;
    for (const c of FIELD) {
      const a = ease(c.from - 0.05, c.from + 0.05, live.cloud);
      if (a < 0.01) continue;
      const size = c.size * c.depth * unit * (0.62 + 0.4 * deck);
      const w = PUFF.width * size, t = PUFF.height * size;
      const run = W + w;
      const x = (((c.at * run + drift * c.depth) % run) + run) % run - w;
      // Far clouds sit lower and smaller.
      const y = (1 - c.depth) * H * 0.42 + c.y * H * 0.16 - t * 0.42;
      b.globalAlpha = a * (0.72 + 0.28 * c.depth);
      b.drawImage(art.clouds[c.kind], x, y, w, t);
    }
    b.globalAlpha = 1;
  }

  // Lightning: a branching bolt and two soft flickers, a few times a minute. Never a hard strobe.
  function strike(now) {
    const rnd = Math.random;
    const run = (x, y, end, wide, out) => {
      const pts = [[x, y]];
      while (y < end) {
        y += 8 + rnd() * 14; x += (rnd() - 0.5) * 26; pts.push([x, y]);
        if (wide > 1 && rnd() < 0.2) run(x, y, Math.min(end, y + 30 + rnd() * 50), wide * 0.45, out);
      }
      out.push({ pts, wide });
      return out;
    };
    bolt = { at: now, near: rnd() < 0.6, lines: run(W * (0.08 + rnd() * 0.8), H * 0.12, H * 0.8, 2.4, []) };
    nextBolt = now + 7000 + rnd() * 16000;
  }
  function flashNow(now) {
    if (!bolt) return 0;
    const t = now - bolt.at;
    if (t > 1100) { bolt = null; return 0; }
    const pulse = (from, up, down) => (t < from ? 0 : t < from + up ? (t - from) / up : Math.max(0, 1 - (t - from - up) / down));
    return Math.max(pulse(0, 60, 260), 0.7 * pulse(420, 70, 560)) * (bolt.near ? 1 : 0.6);
  }
  function drawBolt(flash) {
    const wash = b.createLinearGradient(0, 0, 0, H);
    wash.addColorStop(0, skyInk('#cfdcff', 0.5 * flash)); wash.addColorStop(1, skyInk('#aebfff', 0.14 * flash));
    b.fillStyle = wash; b.fillRect(0, 0, W, H);
    if (!bolt.near) return;
    b.lineCap = b.lineJoin = 'round';
    for (const [extra, colour, alpha] of [[7, '#8fa8ff', 0.22], [0, '#ffffff', 0.95]]) {
      b.strokeStyle = skyInk(colour, alpha * flash);
      for (const { pts, wide } of bolt.lines) { b.lineWidth = wide + extra * wide / 2.4; b.beginPath(); pts.forEach(([x, y], i) => (i ? b.lineTo(x, y) : b.moveTo(x, y))); b.stroke(); }
    }
  }

  // Rain falls in three depths. Harder rain has more drops, and they are longer, faster and brighter.
  function moveRain(seconds) {
    const k = live.rain;
    const count = k < 0.02 ? 0 : Math.round(W * H / 1e5 * (9 + 330 * k ** 1.7) * pace);
    while (drops.length < count) drops.push({ x: Math.random(), y: Math.random(), z: Math.random(), dark: Math.random() < 0.4 });
    if (drops.length > count) drops.length = count;
    const fall = (430 + 520 * k) / H;
    for (const d of drops) {
      d.y += fall * (0.55 + 0.6 * d.z) * seconds;
      if (d.y > 1) { d.y %= 1; d.x = Math.random(); }
    }
  }
  function drawRain(g, near) {
    const k = live.rain;
    if (!drops.length) return;
    const lean = look.blow * Math.min(0.42, 0.05 + look.wind / 130);
    const tall = H + 60;
    const reach = Math.abs(lean) * tall;
    g.save();
    // Lean the whole sheet, so every drop falls along its own streak.
    g.transform(1, 0, lean, 1, lean > 0 ? -reach : 0, 0);
    for (const d of drops) {
      if (d.z > 0.45 !== near) continue;
      const size = 0.55 + 0.6 * d.z;
      const length = (8 + 28 * k) * size;
      const width = (1.3 + 0.9 * k) * size;
      g.globalAlpha = Math.min(1, (near ? 0.34 + 0.42 * k : 0.24 + 0.32 * k) * (0.6 + 0.5 * d.z));
      g.drawImage(d.dark && look.n < 0.6 ? art.dark : art.pale, d.x * (W + reach), d.y * tall - 50, width, length);
    }
    g.restore();
    g.globalAlpha = 1;
  }

  // Drops landing: rings on the driveway, small bounces on the grass and roof edges.
  function moveSplashes(seconds) {
    const k = live.rain;
    for (const s of splashes) s.age += seconds / s.life;
    splashes = splashes.filter((s) => s.age < 1);
    if (k < 0.02) return;
    let due = (3 + 190 * k ** 1.5) * seconds * W / 1100 * pace;
    while (due > 0) {
      if (due < 1 && Math.random() > due) break;
      due--;
      const pick = Math.random();
      let x, y, ring = false;
      if (pick < 0.5) {
        // Down the driveway: its left edge runs out as it comes nearer.
        const t = Math.random();
        const left = t < 0.4 ? 800 - 198 * (t / 0.4) : 602 - 247 * ((t - 0.4) / 0.6);
        [x, y] = spot([left + Math.random() * (1355 + 105 * t - left), 796 + 140 * t]); ring = true;
      } else if (pick < 0.75 || box.x < 10) {
        const [from, to] = ROOFS[Math.floor(Math.random() * ROOFS.length)];
        const t = Math.random();
        [x, y] = spot([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
      } else { x = Math.random() * box.x; y = H * (0.88 + Math.random() * 0.12); }
      splashes.push({ x, y, ring, age: 0, life: ring ? 0.55 : 0.3, size: (0.7 + Math.random() * 0.6) * (0.8 + 0.7 * k), side: Math.random() - 0.5 });
    }
  }
  function drawSplashes() {
    const colour = look.n > 0.5 ? '#bcd0e6' : '#ffffff';
    f.lineWidth = 0.9;
    for (const s of splashes) {
      if (s.ring) {
        f.strokeStyle = skyInk(colour, 0.5 * (1 - s.age));
        f.beginPath(); f.ellipse(s.x, s.y, 1 + 6.5 * s.size * s.age, 0.4 + 2 * s.size * s.age, 0, 0, 7); f.stroke();
      }
      if (s.age < 0.7) {
        f.fillStyle = skyInk(colour, 0.65 * (1 - s.age));
        const up = Math.sin(s.age / 0.7 * Math.PI) * 5 * s.size;
        f.fillRect(s.x + s.side * 9 * s.age, s.y - up, 1.2, 1.2);
        f.fillRect(s.x - s.side * 12 * s.age, s.y - up * 0.7, 1, 1);
      }
    }
  }

  function drawFog(g, now, rows, strength) {
    if (strength < 0.02) return;
    const wash = g.createLinearGradient(0, 0, 0, H);
    wash.addColorStop(0, skyInk(art.fogColour, 0.12 * strength)); wash.addColorStop(0.75, skyInk(art.fogColour, 0.42 * strength)); wash.addColorStop(1, skyInk(art.fogColour, 0.5 * strength));
    g.fillStyle = wash; g.fillRect(0, 0, W, H);
    for (const [i, y, size, speed] of rows) {
      const w = W * size, run = W + w;
      const x = (((now / 1000 * speed + i * run * 0.37) % run) + run) % run - w;
      g.globalAlpha = Math.min(1, strength * (0.8 + 0.2 * Math.sin(now / 5000 + i)));
      g.drawImage(art.fog, x, H * y, w, H * 0.5);
    }
    g.globalAlpha = 1;
  }

  // A strong wind carries a few leaves past.
  function moveLeaves(seconds, now) {
    const many = look.gust >= 35 ? Math.min(14, Math.round((look.gust - 25) / 3)) : 0;
    while (leaves.length < many) leaves.push({ x: Math.random(), y: 0.35 + Math.random() * 0.6, v: 0.7 + Math.random() * 0.6, spin: Math.random() * 6, tone: Math.random() });
    if (leaves.length > many) leaves.length = many;
    const dir = Math.sign(look.blow);
    for (const l of leaves) {
      l.x += dir * l.v * (90 + look.gust * 3) / W * seconds; l.spin += seconds * 5 * l.v;
      if (l.x > 1.04 || l.x < -0.04) { l.x = dir > 0 ? -0.03 : 1.03; l.y = 0.35 + Math.random() * 0.6; }
      const y = (l.y + Math.sin(now / 420 * l.v + l.spin * 0.3) * 0.035) * H;
      f.save(); f.translate(l.x * W, y); f.rotate(l.spin); f.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(l.spin * 1.3)));
      f.fillStyle = mixColour(l.tone < 0.5 ? '#8a9a3c' : '#a9793a', '#2c3626', look.n * 0.65);
      f.beginPath(); f.moveTo(-5, 0); f.quadraticCurveTo(0, -4, 5, 0); f.quadraticCurveTo(0, 4, -5, 0); f.fill(); f.restore();
    }
  }

  function draw(now, seconds) {
    // Changes in the weather come in over a few seconds.
    const near = seconds ? 1 - Math.exp(-seconds * 1.2) : 1;
    for (const key of ['cloud', 'rain', 'fog']) { live[key] += (want[key] - live[key]) * near; if (Math.abs(want[key] - live[key]) < 0.003) live[key] = want[key]; }
    paint();
    drift += seconds * (Math.sign(look.blow) || 1) * (2.5 + look.wind * 0.3);
    for (const g of [b, f]) { g.setTransform(scale, 0, 0, scale, 0, 0); g.clearRect(0, 0, W, H); }
    drawStars(now); drawSun(); drawRainbow(); drawClouds();
    if (look.storm && !still.matches) { if (!nextBolt) nextBolt = now + 2500; if (now >= nextBolt) strike(now); } else { nextBolt = 0; bolt = null; }
    const flash = flashNow(now);
    if (flash) drawBolt(flash);
    moveRain(seconds); drawRain(b, false);
    const mist = Math.max(live.fog, 0.45 * ease(0.62, 1, live.rain)); // a downpour blurs the distance
    drawFog(b, now, [[0, 0.32, 1.3, 7], [1, 0.42, 1.1, -5]], mist);
    if (flash) { f.fillStyle = skyInk('#cfdcff', 0.13 * flash); f.fillRect(0, 0, W, H); }
    drawFog(f, now, [[0, 0.5, 1.2, 9], [1, 0.62, 1.4, -6], [2, 0.4, 0.9, 12]], live.fog * 0.8 + (mist - live.fog) * 0.35);
    moveSplashes(seconds); drawSplashes(); drawRain(f, true);
    moveLeaves(seconds, now);
  }

  // Full speed for rain, a slower one for cloud and stars, and nothing at all for an empty blue sky.
  function gap() {
    if (still.matches) return 0;
    if (want.rain || live.rain || look.gust >= 35 || bolt) return 15;
    if (look.storm || want.fog || live.fog || want.cloud >= 0.03 || live.cloud >= 0.03) return 45;
    return look.n > 0.02 ? 100 : 0;
  }
  function tick(now) {
    frame = 0;
    if (!open || !look) return;
    const wait = gap();
    const since = now - last;
    if (!last || since >= wait - 1) {
      if (now - checked > 1000) { checked = now; if (!measure()) { frame = requestAnimationFrame(tick); return; } }
      if (wait === 15 && last && since < 500) { slow = slow * 0.98 + since * 0.02; if (slow > 34 && pace > 0.4) { pace *= 0.85; slow = 20; } }
      draw(now, last ? Math.min(0.1, since / 1000) : 0);
      last = now;
    }
    if (wait) frame = requestAnimationFrame(tick);
  }
  const wake = () => { if (open && look && !frame) frame = requestAnimationFrame(tick); };

  return {
    back, front,
    show() { open = true; last = 0; checked = 0; wake(); },
    hide() { open = false; cancelAnimationFrame(frame); frame = 0; },
    update(next) {
      look = next;
      want = { cloud: next.cloud, rain: rainStrength(next.rain), fog: next.fog };
      live ??= { ...want };
      setAttr(front, 'data-rain', want.rain.toFixed(2));
      setAttr(front, 'data-sky', [next.storm && 'storm', next.fog > 0.3 && 'fog', next.gust >= 35 && 'wind'].filter(Boolean).join(' '));
      wake();
    },
  };
}

// ---- scene.js
// The house scene: sky colour, picture layers, front lights and energy lines. The moving weather is in sky.js.
// Positions are for a 1672 x 941 picture with a see-through sky.
const PICTURE = { width: 1672, height: 941 };
const HOUR = 36e5;
const DAY = 24 * HOUR;

// The words for each weather condition.
const WEATHER = {
  sunny: 'sunny', 'clear-night': 'clear', windy: 'windy', 'windy-variant': 'windy',
  partlycloudy: 'part cloudy', cloudy: 'cloudy', fog: 'fog',
  rainy: 'rain', pouring: 'heavy rain', hail: 'hail', snowy: 'snow', 'snowy-rainy': 'sleet',
  lightning: 'storms', 'lightning-rainy': 'storms', exceptional: '',
};

function mixColour(a, b, k) {
  const parts = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const x = parts(a);
  const y = parts(b);
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
}

// 0 (black) to 1 (white), as used for text contrast.
function brightness(colour) {
  const [r, g, b] = [1, 3, 5].map((i) => (parseInt(colour.slice(i, i + 2), 16) / 255) ** 2.2);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// 0 below a, 1 above b, smooth in between.
function ease(a, b, v) {
  const k = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return k * k * (3 - 2 * k);
}

// Next sunrise and sunset, moved by whole days if Home Assistant hasn't updated for a while or `now` is another day.
function sunTimes(hass, id, now) {
  const { next_rising: rising, next_setting: setting } = hass.states[id]?.attributes || {};
  let rise = Date.parse(rising);
  let set = Date.parse(setting);
  if (!Number.isFinite(rise) || !Number.isFinite(set)) {
    const d = new Date(now);
    rise = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 6).getTime();
    set = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 19).getTime();
  }
  // A little over a day ahead is normal, as each day differs by a minute or two.
  const roll = (t) => (t <= now || t > now + DAY + 5 * 60000 ? t + (Math.floor((now - t) / DAY) + 1) * DAY : t);
  return { rise: roll(rise), set: roll(set) };
}

// What the scene looks like at one moment. `rise` and `set` are the next ones after `now`; `weather` is from skyWeather.
// `wet` is true while the ground is wet: it is raining, or stopped a short while ago.
function sceneLook(now, { rise, set }, weather, wet) {
  const { cloud, rain, storm, fog } = weather;
  // How grey the sky is, 0 to 1.
  const dull = storm ? 0.92 : Math.min(0.9, Math.max(cloud * 0.08 + ease(0.5, 1, cloud) * 0.5 + (rain ? 0.12 + 0.2 * rainStrength(rain) : 0), fog * 0.65));
  const day = set < rise;
  const lastRise = day ? rise - DAY : rise;
  const lastSet = day ? set : set - DAY;
  const morning = ease(-0.6, 0.5, (now - lastRise) / HOUR);
  const evening = 1 - ease(-0.5, 0.7, (now - lastSet) / HOUR);
  const n = 1 - (day ? Math.min(morning, evening) : Math.max(morning, evening));
  const glow = Math.max(0, 1 - Math.min(Math.abs(now - lastRise), Math.abs(now - lastSet)) / HOUR / 1.5) * (1 - dull);
  const heat = weather.hot && cloud < 0.5 ? 0.4 : 0;
  const top = mixColour(mixColour(mixColour('#58b3f5', storm ? '#5f6d7e' : fog > 0.5 ? '#aab6c0' : '#8496a8', dull), '#5a5f9c', glow * 0.8), storm ? '#161a26' : '#0a1430', n * (1 - glow * 0.35));
  const low = mixColour(mixColour(mixColour(mixColour('#d3edff', '#f7dfae', heat), storm ? '#93a0ad' : '#bcc7d0', dull), '#ffb070', glow), mixColour('#1f3a66', '#23344a', dull), n * (1 - glow * 0.45));
  const along = day ? (now - lastRise) / (lastSet - lastRise) : (now - lastSet) / (lastRise - lastSet);
  let filter = 'none';
  if (dull > 0.2) filter = `saturate(${(1 - dull * 0.45).toFixed(2)}) brightness(${(1 - dull * 0.25).toFixed(2)})`;
  else if (glow > 0.05) filter = `sepia(${(glow * 0.35).toFixed(2)}) saturate(${(1 + glow * 0.35).toFixed(2)})`;
  return {
    n, sky: `linear-gradient(${top},${low} 78%)`, filter,
    day: n > 0.98 ? 0 : 1, night: wet ? 0 : n, wet: wet ? n : 0, glow, dull, time: now, isDay: day,
    // Across the sky from left to right, and how high.
    sunX: 0.06 + along * 0.88, sunY: 0.52 - Math.sin(along * Math.PI) * 0.43, high: Math.sin(along * Math.PI),
    sunFill: mixColour('#ffd75e', '#ff9a4d', glow),
    ink: brightness(top) < 0.2 ? '#ffffff' : '#162231',
  };
}

// The lines meet in the middle of the garage door: solar from above, house to the left,
// battery to the right (through the inverter), grid down and under the driveway to the street.
// They stay below the LED strip across the top of the garage door.
const HUB = { x: 1140, y: 620 };
const LINES = [
  { id: 'solar', name: 'Solar', colour: '#ffc65c', path: 'M1140 225V620', x: 60.4, y: 13 },
  { id: 'house', name: 'House', colour: '#7cc0ff', path: 'M1140 620H812', x: 52, y: 58 },
  { id: 'battery', name: 'Battery', colour: '#62d6a5', path: 'M1140 620H1370', x: 84.9, y: 54.5 },
  { id: 'grid', name: 'Grid', colour: '#d3b3ff', path: 'M1140 620V941', x: 52, y: 91 },
];

// Moving dots: one every 28 units of line, travelling 40 units a second for each kW.
const DOT_GAP = 28;
const UNITS_PER_KW = 40;
function flowSeconds(kw) {
  const speed = Math.max(8, Math.min(480, Math.abs(kw) * UNITS_PER_KW));
  return DOT_GAP / speed;
}

// The inverter hangs on the garage wall; the battery stands on the ground under it.
const INVERTER = { x: 1370, y: 560, width: 98, height: 106 };
// Battery: a dark cap, five white sections (each 20% of the charge, top one holds the light strip) and a dark base.
const BATTERY = { x: 1372, width: 94, cap: [682, 5], band: [710, 3], base: [797, 11],
  sections: [[776, 21], [755, 21], [734, 21], [713, 21], [687, 23]] }; // bottom (0 to 20%) to top (80 to 100%)
function batteryColour(level) {
  if (level == null) return '#8a96a3';
  if (level < 20) return '#ff7a6b';
  if (level < 50) return '#ffc65c';
  return '#62d6a5';
}
// How full each section is, bottom first: 54% gives [1, 1, 0.7, 0, 0].
function sectionParts(level) {
  return BATTERY.sections.map((_s, i) => (level == null ? 0 : Math.max(0, Math.min(1, level / 20 - i))));
}

// The grid runs down the garage door and under the driveway to the street.
const PIT = { x: 1140, y: 806 };

function createProps(onBattery) {
  const { x: ix, y: iy, width: iw, height: ih } = INVERTER;
  const inverter = svg('rect', { x: ix, y: iy, width: iw, height: ih, rx: 7, 'stroke-width': 2 });
  const screen = svg('rect', { x: ix + iw / 2 - 13, y: iy + 16, width: 26, height: 14, rx: 2 });
  const digits = svg('rect', { x: ix + iw / 2 - 8, y: iy + 21, width: 16, height: 4, rx: 1 });
  const brand = svg('rect', { x: ix + iw / 2 - 12, y: iy + 66, width: 24, height: 3, rx: 1.5 });
  const screws = svg('g', {}, [[8, 8], [iw - 8, 8], [8, ih - 8], [iw - 8, ih - 8]].map(([dx, dy]) => svg('circle', { cx: ix + dx, cy: iy + dy, r: 2.5 })));
  // Covers the bottom of the inverter in the picture, which is lower than this one.
  const backing = svg('rect', { x: ix + 2, y: iy + ih - 4, width: iw - 4, height: 20 });
  const glands = svg('g', {}, [26, 44, 70].map((dx, i) => svg('rect', { x: ix + dx - 4, y: iy + ih, width: i === 2 ? 10 : 7, height: 12, rx: 2 })));

  const { x: bx, width: bw } = BATTERY;
  const panel = ([y, t], rx = 2) => svg('rect', { x: bx, y, width: bw, height: t, rx });
  const cap = panel(BATTERY.cap, 2);
  const band = panel(BATTERY.band, 0);
  const base = svg('rect', { x: bx + 3, y: BATTERY.base[0], width: bw - 6, height: BATTERY.base[1], rx: 2 });
  const whites = BATTERY.sections.map((part) => panel(part, 3));
  const tints = BATTERY.sections.map(([y]) => svg('rect', { x: bx + 3, y, width: bw - 6, height: 0, rx: 2 }));
  const seams = svg('path', { d: BATTERY.sections.slice(0, 3).map(([y]) => `M${bx} ${y}h${bw}`).join(''), 'stroke-width': 1.2 });
  const led = svg('rect', { x: bx + bw / 2 - 18, y: BATTERY.band[0] + 0.6, width: 36, height: 1.8, rx: 0.9 });
  const battery = svg('g', { class: 'scene-battery', role: 'button', 'aria-label': 'Battery level history' }, base, whites, tints, seams, cap, band, led);
  battery.addEventListener('click', onBattery);

  // Drawn over the grid line, so the run under the driveway looks buried.
  const buried = svg('rect', { x: PIT.x - 16, y: PIT.y + 6, width: 32, height: PICTURE.height - PIT.y });
  const lid = svg('rect', { x: PIT.x - 22, y: PIT.y - 7, width: 44, height: 14, rx: 3, 'stroke-width': 2 });

  return {
    el: svg('g', {}, backing, glands, inverter, screen, digits, brand, screws, battery),
    over: svg('g', { 'aria-hidden': 'true' }, buried, lid),
    update(level, n) {
      const mix = (a, b) => mixColour(a, b, n * 0.75);
      const white = mix('#f6f7f6', '#5b6676');
      const dark = mix('#45494f', '#1e2530');
      setAttr(inverter, 'fill', white);
      setAttr(inverter, 'stroke', mix('#cfd3d6', '#3a4350'));
      setAttr(screen, 'fill', '#151a20');
      setAttr(digits, 'fill', n > 0.5 ? '#7c8a99' : '#9fb3c8');
      setAttr(brand, 'fill', mix('#9aa1a8', '#3a4350'));
      setAttr(screws, 'fill', mix('#b9bfc4', '#3a4350'));
      setAttr(glands, 'fill', dark);
      setAttr(backing, 'fill', mix('#e2ded7', '#2c3442'));
      for (const part of whites) setAttr(part, 'fill', white);
      for (const part of [cap, band, base]) setAttr(part, 'fill', dark);
      setAttr(seams, 'stroke', mix('#b7bcc1', '#2a3240'));
      // Each white section takes on a soft wash of the charge colour, rising from its bottom edge.
      const colour = batteryColour(level);
      sectionParts(level).forEach((part, i) => {
        const [y, t] = BATTERY.sections[i];
        const height = ((t - 2) * part).toFixed(1);
        setAttr(tints[i], 'y', (y + 1 + (t - 2) * (1 - part)).toFixed(1));
        setAttr(tints[i], 'height', height);
        setAttr(tints[i], 'fill', colour);
        setAttr(tints[i], 'fill-opacity', (0.42 - n * 0.12).toFixed(2));
      });
      setAttr(led, 'fill', level == null ? '#5b6676' : colour);
      setAttr(buried, 'fill', mix('#dcd7cf', '#2a3240'));
      setAttr(buried, 'fill-opacity', 0.6);
      setAttr(lid, 'fill', mix('#b8b4ad', '#2e3744'));
      setAttr(lid, 'stroke', mix('#8f8b85', '#1e2530'));
    },
  };
}

// Power along each line in kW. Below zero runs the line backwards; null means no reading.
function energyNow(hass, s) {
  const net = (plus, minus) => {
    const a = kilowatts(hass, plus);
    const b = kilowatts(hass, minus);
    return a == null || b == null ? null : a - b;
  };
  return { solar: kilowatts(hass, s.solar), house: kilowatts(hass, s.load), battery: net(s.charge, s.discharge), grid: net(s.sell, s.buy), level: numberOf(hass, s.battery) };
}

function energyLabels({ solar, house, battery, grid, level }) {
  const show = (kw) => (kw == null ? 'No reading' : `${Math.abs(kw).toFixed(1)} kW`);
  return {
    solar: { kw: solar, text: show(solar) },
    house: { kw: house, text: show(house) },
    battery: { kw: battery, text: level == null ? 'No reading' : `${Math.round(level)}%` },
    grid: { kw: grid, text: show(grid) + (grid == null || Math.abs(grid) < 0.05 ? '' : grid > 0 ? ' out' : ' in') },
  };
}

// Today's grid total in whole kWh, such as "IN 12kWh · OUT 4kWh". A side that rounds to nothing is left out.
function gridToday(hass, t) {
  return [['IN', t?.bought], ['OUT', t?.sold]].map(([word, id]) => [word, Math.round(numberOf(hass, id) ?? 0)])
    .filter(([, n]) => n > 0).map(([word, n]) => `${word} ${n}kWh`).join(' · ');
}

// Today's kWh for one energy label: { solar, house, bought, sold, charged, discharged } sensors, each optional.
function todayText(hass, t, id) {
  const v = (key) => { const n = numberOf(hass, t[key]); return n == null ? null : n.toFixed(1); };
  const pair = (a, b) => { const x = v(a); const y = v(b); return x == null && y == null ? '' : [x != null ? `in ${x}` : '', y != null ? `out ${y}` : ''].filter(Boolean).join(' · ') + ' kWh today'; };
  if (id === 'solar' || id === 'house') return v(id) == null ? '' : `${v(id)} kWh today`;
  if (id === 'grid') return gridToday(hass, t);
  if (id === 'battery') return pair('charged', 'discharged');
  return '';
}

// Where each front light falls on the picture: [left, top, width, height].
const BEAMS = {
  left_up: { boxes: [[311, 290, 72, 264]], from: '22% 100%' },
  left_down: { boxes: [[311, 582, 72, 225]], from: '22% 0%' },
  right_up: { boxes: [[602, 282, 72, 264]], from: '28% 100%' },
  right_down: { boxes: [[602, 574, 72, 225]], from: '28% 0%' },
  strip: { boxes: [[384, 524, 218, 250], [674, 532, 76, 235], [752, 531, 742, 62]] },
  plants: { boxes: [[1514, 786, 52, 52], [1536, 806, 64, 64], [1562, 832, 80, 80], [1590, 864, 100, 100]] },
};

function lightColour(hass, id) {
  const state = id && hass.states[id];
  if (!state || state.state !== 'on') return '';
  const rgb = state.attributes.rgb_color;
  if (!Array.isArray(rgb)) return '#ffd9a0';
  return `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
}

function beamBackground(key, colour) {
  if (key === 'plants') return 'radial-gradient(closest-side,#fff3b8,#e6ff8a88 45%,transparent)';
  if (key === 'strip') return `linear-gradient(#fff,${colour} 4%,${colour}66 30%,transparent)`;
  // Up/down fittings: a short bright wedge that fades out, not a wash over the whole pillar.
  const dir = key.endsWith('_up') ? 'to top' : 'to bottom';
  return `linear-gradient(${dir},#fff,${colour} 7%,${colour}aa 28%,${colour}33 55%,transparent 75%)`;
}

const DRY_MS = 30 * 60000; // the driveway stays wet this long after rain

function createScene(app, settings) {
  const sky = h('div', { class: 'fill' });
  const layers = Object.fromEntries(['day', 'night', 'wet'].map((k) => [k, h('img', { alt: '', class: 'fill', draggable: 'false', hidden: '' })]));
  const percent = (v, of) => `${(v / of * 100).toFixed(2)}%`;
  const beams = Object.entries(BEAMS).flatMap(([key, beam]) => beam.boxes.map(([x, y, w, t]) => {
    const el = h('div', { class: 'beam', hidden: '' });
    el.style.cssText = `left:${percent(x, PICTURE.width)};top:${percent(y, PICTURE.height)};width:${percent(w, PICTURE.width)};height:${percent(t, PICTURE.height)}`;
    return { key, el };
  }));
  const behind = {}; // the sensor behind each energy label; the grid's follows its direction
  const lines = LINES.map((line) => {
    const base = svg('path', { d: line.path, stroke: '#162231', 'stroke-width': 15, 'stroke-linejoin': 'round' });
    const flow = svg('path', { d: line.path, stroke: line.colour, 'stroke-width': 10, class: 'flow' });
    const value = h('span', {});
    const name = h('span', {}, `${line.name} `);
    name.style.color = line.colour;
    const today = h('small', { class: 'energy-today', hidden: '' });
    const label = h('button', { class: 'energy-label', type: 'button', onclick: () => app.openHistory(behind[line.id]) }, name, value, today);
    label.style.left = `${line.x}%`;
    label.style.top = `${line.y}%`;
    return { ...line, base, flow, value, label, today };
  });
  const missing = h('div', { class: 'scene-note', hidden: '' }, 'House pictures not found');
  // Wet ground by day; the wet night picture has its own.
  const damp = h('div', { class: 'fill damp' });
  damp.style.clipPath = `polygon(${DRIVEWAY.map(([x, y]) => `${percent(x, PICTURE.width)} ${percent(y, PICTURE.height)}`).join()})`;
  const house = h('div', { class: 'house' }, Object.values(layers), damp, beams.map((b) => b.el));
  const props = settings.energy ? createProps(() => app.openHistory(behind.battery)) : null;
  if (settings.energy) {
    house.append(svg('svg', { class: 'lines', viewBox: `0 0 ${PICTURE.width} ${PICTURE.height}`, fill: 'none' },
      props.el, svg('g', { 'aria-hidden': 'true' }, lines.map((l) => [l.base, l.flow]).flat(), svg('circle', { cx: HUB.x, cy: HUB.y, r: 20, fill: '#162231' })), props.over), ...lines.map((l) => l.label));
  }
  const weather = createSky(app, house);
  const el = h('div', { class: 'fill' }, sky, weather.back, house, weather.front, missing);
  let lastRain = 0; // when it was last seen raining

  // Pictures in Home Assistant's media library need a signed address, so ask for one each time.
  const pictures = poller(app, async () => {
    const todo = Object.entries(layers).filter(([key, img]) => settings.pictures?.[key] && img.hidden);
    const results = await Promise.all(todo.map(async ([key, img]) => {
      try {
        let url = settings.pictures[key];
        if (url.startsWith('media-source://')) url = (await app.hass.callWS({ type: 'media_source/resolve_media', media_content_id: url })).url;
        img.src = app.hass.hassUrl(url);
        await img.decode();
        img.hidden = false;
        return true;
      } catch { return false; }
    }));
    missing.hidden = !results.includes(false);
    return !results.includes(false);
  }, DAY);

  return {
    el, sky, house,
    show() { pictures.start(); weather.show(); },
    hide() { pictures.stop(); weather.hide(); },
    // Shows now, or another moment: { time, condition, rain, flow }.
    update(moment) {
      const { hass, config } = app;
      const now = moment?.time ?? Date.now();
      const outside = skyWeather(app, settings, moment);
      if (!moment && outside.rain) lastRain = now;
      const wet = outside.rain > 0 || (!moment && now >= lastRain && now - lastRain < DRY_MS);
      const look = sceneLook(now, sunTimes(hass, config.sun || 'sun.sun', now), outside, wet);
      weather.update({ ...outside, ...look });
      setStyle(damp, 'opacity', wet ? (1 - look.n).toFixed(2) : '0');
      setStyle(sky, 'background', look.sky);
      setStyle(layers.day, 'filter', look.filter);
      for (const key of ['day', 'night', 'wet']) setStyle(layers[key], 'opacity', look[key].toFixed(3));
      for (const { key, el: beam } of beams) {
        const colour = lightColour(hass, settings.front_lights?.[key]);
        beam.hidden = !colour;
        if (colour) {
          if (key.endsWith('_up') || key.endsWith('_down')) setStyle(beam, 'clipPath', key.endsWith('_up') ? 'polygon(38% 100%,62% 100%,100% 45%,50% 36%,0 45%)' : 'polygon(38% 0,62% 0,100% 55%,50% 64%,0 55%)');
          setStyle(beam, 'background', beamBackground(key, colour));
          setStyle(beam, 'opacity', ((key === 'strip' ? 0.7 : 0.9) * (0.35 + 0.65 * look.n)).toFixed(2));
        }
      }
      if (settings.energy) {
        const flow = moment?.flow ?? energyNow(hass, settings.energy);
        const energy = energyLabels(flow);
        const s = settings.energy;
        Object.assign(behind, { solar: s.solar, house: s.load, battery: s.battery, grid: energy.grid.kw > 0 ? s.sell : s.buy });
        props.update(flow.level, look.n);
        for (const line of lines) {
          const { kw, text } = energy[line.id];
          const moving = kw != null && Math.abs(kw) >= 0.05;
          setText(line.value, text);
          if (settings.today) {
            // Today's totals sit small under each label, and only for now, not while a day is replayed.
            const t = moment ? '' : todayText(hass, settings.today, line.id);
            line.today.hidden = !t;
            setText(line.today, t);
          }
          setStyle(line.base, 'opacity', moving ? 0.8 : 0.25);
          setAttr(line.flow, 'data-on', moving);
          if (moving) {
            // A new speed jolts the dots a little, so only change it when the power has moved by a tenth or more.
            const seconds = flowSeconds(kw);
            if (!line.seconds || Math.abs(seconds / line.seconds - 1) > 0.1) {
              line.seconds = seconds;
              setStyle(line.flow, 'animationDuration', `${seconds.toFixed(3)}s`);
            }
            setStyle(line.flow, 'animationDirection', kw < 0 ? 'reverse' : 'normal');
          } else line.seconds = 0;
        }
      }
      return { ink: look.ink, night: look.n > 0.5, n: look.n, filter: look.filter, condition: outside.condition };
    },
  };
}

// ---- plan.js
// Floor plans: each room outlined by how its temperature sits against the comfortable band, with a glow where a light is on.
// Built to be shared: Home shows both floors small; the Air con page shows them larger.

// How a room's outline looks for a temperature against the comfortable band, [low, high].
// Inside the band it is on target: a thin, faint green. Outside it turns blue (cooler) or orange
// (warmer), and a little darker, thicker and stronger the further out, reaching its strongest 4 degrees out.
function roomOutline(temp, band) {
  if (temp == null || !band) return null;
  const [low, high] = band;
  if (temp >= low && temp <= high) return { colour: '#3cc77a', width: 1.5, alpha: 0.45, word: 'comfy' };
  const off = temp > high ? temp - high : temp - low;
  const k = Math.min(1, Math.abs(off) / 4);
  const [light, dark] = off > 0 ? ['#ffc27a', '#d9560f'] : ['#9ecbf5', '#2f6fc4'];
  return { colour: mixColour(light, dark, k), width: Math.round((2 + k * 2) * 2) / 2, alpha: 0.6 + k * 0.3, word: off > 0 ? 'warm' : 'cool' };
}

// A room's shape on the plan, as corner points in % of the view. `plan` is either a box
// ([left, top, width, height]) or a list of corners ([[x, y], ...]) for a room that isn't a rectangle.
function roomShape(plan) {
  if (!plan) return null;
  if (Array.isArray(plan[0])) return plan.map(([x, y]) => [Number(x), Number(y)]);
  const [l, t, w, hh] = plan.map(Number);
  return [[l, t], [l + w, t], [l + w, t + hh], [l, t + hh]];
}

// Pictures in Home Assistant's media library need a signed address each time they're loaded.
async function mediaUrl(app, url) {
  const signed = url.startsWith('media-source://') ? (await app.hass.callWS({ type: 'media_source/resolve_media', media_content_id: url })).url : url;
  return app.hass.hassUrl(signed);
}

// The comfortable band: `comfort` as [low, high], or one target with 2 degrees either side. 20 to 24 if not set.
function comfortBand(comfort) {
  if (Array.isArray(comfort)) return [Math.min(...comfort), Math.max(...comfort)];
  return typeof comfort === 'number' && comfort > 0 ? [comfort - 2, comfort + 2] : [20, 24];
}

// A room's temperature, from its own sensor only. A room without one, or one reading 0 (a sensor that
// has lost its value), shows no temperature and no outline.
function roomTemperature(hass, room) {
  const t = room.temperature ? numberOf(hass, room.temperature) : null;
  return t == null || t === 0 ? null : t;
}

// A ceiling fan's speed, 0 when its power flag is off, null with no reading.
function fanSpeed(hass, f) {
  if (!f) return null;
  if (f.power && hass.states[f.power]?.state === 'off') return 0;
  const n = numberOf(hass, f.speed);
  return n == null ? null : Math.max(0, Math.round(n));
}

// A small ceiling fan: three blades round a hub.
function fanIcon() {
  return svg('svg', { class: 'fan-icon', viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' },
    [0, 120, 240].map((a) => svg('path', { d: 'M12 12c-1.2-2.6-1-6.4 1.2-8.4 1.6-1.4 3.6-.6 3.4 1.3-.2 2.4-2.1 4.7-4.6 7.1z', transform: `rotate(${a} 12 12)` })),
    svg('circle', { cx: 12, cy: 12, r: 2 }));
}

function planRoom(app, room, options) {
  const temp = h('span', { class: 'plan-temp' });
  const humid = h('span', { class: 'plan-humid' });
  const edge = svg('polygon', { class: 'plan-edge', 'vector-effect': 'non-scaling-stroke' });
  // On Home a room opens the Air con page; the Air con page gives its own `tap`.
  const el = h('button', { class: 'plan-room', type: 'button', 'aria-label': room.name, onclick: () => (options.tap ? options.tap(room) : app.open(options.open || 'aircon')) },
    svg('svg', { class: 'plan-outline', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, edge),
    h('span', { class: 'plan-name' }, room.name), temp, humid);
  // A room whose ceiling fan is on shows a fan and its speed in the top left corner.
  const fanNum = h('span', {});
  const fanTag = room.fan ? h('span', { class: 'plan-fan', hidden: '' }, fanIcon(), fanNum) : null;
  if (fanTag) el.append(fanTag);
  // Home only: a purple dot in the bottom left for a few minutes after the room's motion sensor saw movement.
  const moves = options.movement?.(room) || null;
  const moveDot = moves ? h('span', { class: 'plan-move', hidden: '' }) : null;
  if (moveDot) el.append(moveDot);
  const shape = options.placed ? roomShape(room.plan) : null;
  if (shape) {
    // The button covers the room's bounds and is cut to its shape, so the outline sits just inside the walls.
    const xs = shape.map((p) => p[0]); const ys = shape.map((p) => p[1]);
    const left = Math.min(...xs); const top = Math.min(...ys);
    const width = Math.max(...xs) - left; const height = Math.max(...ys) - top;
    el.style.cssText = `left:${left}%;top:${top}%;width:${width}%;height:${height}%`;
    const inner = shape.map(([x, y]) => [((x - left) * 100) / width, ((y - top) * 100) / height]);
    edge.setAttribute('points', inner.map((p) => p.map((n) => n.toFixed(2)).join(',')).join(' '));
    el.style.clipPath = `polygon(${inner.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`;
    if (inner.length !== 4) el.classList.add('shaped');
  } else {
    edge.setAttribute('points', '0,0 100,0 100,100 0,100');
  }
  holdHistory(el, room.temperature);
  return {
    el,
    update() {
      const { hass } = app;
      const t = roomTemperature(hass, room);
      const look = roomOutline(t, comfortBand(options.comfort));
      // A room whose air con zone is off has a dashed outline, grey when its sensor gives no reading.
      // A room with no temperature sensor at all has no outline.
      const off = Boolean(room.temperature && options.isOff?.(room));
      setText(temp, t == null ? '' : `${t.toFixed(1)}°`);
      const wet = humidNote(room.humidity ? numberOf(hass, room.humidity) : null, app.config.humidity_range);
      setText(humid, wet?.text || '');
      setAttr(humid, 'data-tone', wet?.tone || '');
      // Twice the width, since the outer half of the line is cut off at the room's edge.
      setAttr(edge, 'style', look ? `stroke:${look.colour};stroke-opacity:${look.alpha.toFixed(2)};stroke-width:${look.width * 2}px` : off ? 'stroke:#8a98a8;stroke-opacity:.85;stroke-width:4px' : 'stroke:none');
      setAttr(el, 'data-off', off);
      setAttr(el, 'data-look', look?.word || '');
      setAttr(el, 'data-lit', asList(room.lights).some((id) => hass.states[id]?.state === 'on'));
      if (moveDot) {
        const m = motionState(hass, moves, (options.movementMinutes || 5) * 60000);
        moveDot.hidden = !(m.look === 'now' || m.look === 'recent');
        setAttr(moveDot, 'data-now', m.look === 'now');
      }
      if (fanTag) {
        const speed = fanSpeed(hass, room.fan);
        fanTag.hidden = !(speed > 0);
        setText(fanNum, speed > 0 ? String(speed) : '');
        setAttr(el, 'aria-label', speed > 0 ? `${room.name}, fan ${speed}` : room.name);
      }
    },
  };
}

// One floor. With a picture and a view it draws the plan, rooms placed by their `plan` boxes;
// without, the rooms sit side by side so the outlines still show.
function createFloorPlan(app, name, rooms, picture, options) {
  const placed = Boolean(picture?.picture) && rooms.some((r) => r.plan);
  // On a plan, a room needs its box; without a plan, every room shows.
  const parts = rooms.filter((r) => !placed || r.plan).map((r) => planRoom(app, r, { ...options, placed }));
  const img = h('img', { alt: '', draggable: 'false', hidden: '' });
  const view = picture?.view || [0, 0, 100, 100];
  // The picture is stretched so only its `view` part ([left, top, width, height] in %) fills the box.
  img.style.cssText = `width:${(10000 / view[2]).toFixed(3)}%;height:${(10000 / view[3]).toFixed(3)}%;left:${(-view[0] * 100 / view[2]).toFixed(3)}%;top:${(-view[1] * 100 / view[3]).toFixed(3)}%`;
  const box = h('div', { class: placed ? 'plan-box' : 'plan-box plain' }, placed ? img : null, parts.map((p) => p.el));
  if (placed) box.style.aspectRatio = picture.ratio || 1.6;
  const el = h('div', { class: 'plan' }, box, h('span', { class: 'plan-floor' }, name));
  const load = placed ? poller(app, async () => {
    try {
      img.src = await mediaUrl(app, picture.picture);
      await img.decode();
      // The real shape of the view, now the picture's size is known.
      if (!picture.ratio) box.style.aspectRatio = ((img.naturalWidth * view[2]) / (img.naturalHeight * view[3])).toFixed(4);
      img.hidden = false;
      return true;
    } catch { return false; }
  }, DAY) : null;
  return {
    el,
    update() { parts.forEach((p) => p.update()); },
    show() { load?.start(); },
    hide() { load?.stop(); },
  };
}

// ---- home.js
// The Home page: house scene and room view, air con, lights, music, calendar and front door.
const CHEVRON = 'M9 5l7 7-7 7';
const PLAY = 'M7 4l13 8-13 8z';
const PAUSE = 'M6 5h4v14H6zM14 5h4v14h-4z';
const NEXT = 'M5 5l10 7-10 7zM16 5h3v14h-3z';
const LONG_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// A card that opens a page when tapped anywhere outside its own buttons.
function linkCard(app, pageId, name, cls, ...children) {
  const note = h('span', { class: 'card-note' });
  const head = h('div', { class: 'card-head' }, h('h2', {}, name, icon(CHEVRON, 20)), note);
  const el = h('section', { class: `card ${cls}`, 'aria-label': name },
    h('button', { class: 'cover', type: 'button', 'aria-label': `Open ${name}`, onclick: () => app.open(pageId) }), head, ...children);
  return { el, note, head };
}

// Stands in for a card whose settings haven't been added yet.
function unsetCard(app, pageId, name, cls) {
  const card = linkCard(app, pageId, name, cls);
  setText(card.note, 'Not set up');
  return { el: card.el, update() {} };
}

function pushButton(props, onclick, ...children) {
  const el = h('button', { type: 'button', ...props, onclick: () => { if (el.getAttribute('aria-disabled') !== 'true') onclick(); } }, ...children);
  return el;
}

function solidIcon(path) { return svg('svg', { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' }, svg('path', { d: path })); }

const degrees = (n) => (n == null ? '–' : `${n.toFixed(1)}°`);

// ---- House

// Today's and tomorrow's lows and highs from a daily forecast.
function weatherDays(forecast, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = [];
  for (const f of forecast || []) {
    const date = new Date(f.datetime);
    const away = Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()) - today) / DAY);
    if ((away === 0 || away === 1) && !days[away] && f.temperature != null) {
      days[away] = { name: away ? 'Tomorrow' : 'Today', high: f.temperature, low: f.templow ?? null, condition: f.condition };
    }
  }
  return days.filter(Boolean);
}

// A low-to-high bar on a fixed 5 to 45 degree scale, so the two days compare at a glance.
const BAR_LOW = 5;
const BAR_HIGH = 45;
function rangeBar(low, high, hot) {
  const x = (t) => (Math.max(BAR_LOW, Math.min(BAR_HIGH, t)) - BAR_LOW) / (BAR_HIGH - BAR_LOW) * 92 + 4;
  const from = x(low ?? high);
  return svg('svg', { class: 'wx-bar', viewBox: '0 0 100 12', 'aria-hidden': 'true' },
    svg('rect', { x: 0, y: 3, width: 100, height: 6, rx: 3, class: 'wx-track' }),
    svg('rect', { x: from - 4, y: 0, width: Math.max(8, x(high) - from + 8), height: 12, rx: 6, fill: high >= hot ? '#ef7b3a' : '#7cc0ff' }));
}

// The weather's own page once there is one; until then Home Assistant's weather window.
function openWeather(app, settings) {
  if (PAGES.some((p) => p.id === 'weather' && p.build)) app.open('weather');
  else app.openHistory(settings.weather, 'info');
}

// Outside humidity: the Home `humidity` sensor if set, else the weather entity's own.
function outsideHumidity(hass, settings) {
  if (settings.humidity) return numberOf(hass, settings.humidity);
  const n = Number(hass.states[settings.weather]?.attributes.humidity);
  return Number.isFinite(n) ? n : null;
}

// The house picture: sky, house and garden as they are now, and the energy advice. A tap opens Energy.
// No energy lines, inverter or battery here: those are on the Energy page. The time and weather sit in their own card.
function housePanel(app, settings, ...extra) {
  const scene = createScene(app, { ...settings, energy: null });
  const ground = h('div', { class: 'ground' });
  scene.el.insertBefore(ground, scene.house);
  const advice = app.config.advice ? adviceLine(app, { cls: 'adv-pill' }) : null;
  const outside = h('button', { class: 'cover', type: 'button', 'aria-label': 'Open Energy', onclick: () => app.open('energy') });
  function update() {
    const look = scene.update();
    setStyle(ground, 'background', mixColour('#8c9a43', '#1b2618', look.n * 0.85));
    setStyle(ground, 'filter', look.filter);
    advice?.update();
  }
  const el = h('section', { class: 'scene compact', 'aria-label': 'House' }, scene.el, outside, advice?.el, ...extra);
  return { el, update, show() { scene.show(); }, hide() { scene.hide(); } };
}

// The time, and the weather now with today's and tomorrow's lows and highs. The weather opens the Weather page.
function nowCard(app, settings) {
  const clock = h('span', { class: 'top-clock' });
  const date = h('span', { class: 'top-date' });
  const now = h('div', { class: 'wx-now' });
  const days = h('div', { class: 'top-days' });
  const weather = h('button', { class: 'top-weather', type: 'button', 'aria-label': 'Weather', onclick: () => openWeather(app, settings) }, now, days);
  if (!settings.weather) weather.hidden = true;
  let forecast = null;
  const outlookPoll = poller(app, async () => {
    if (!settings.forecast) return true;
    const result = await app.hass.callService('weather', 'get_forecasts', { type: 'daily' }, { entity_id: settings.forecast }, false, true);
    forecast = result.response[settings.forecast].forecast;
    update();
    return true;
  }, 30 * 60000);
  let drawnNow = '';
  let drawnDays = '';
  function update() {
    const time = new Date();
    setText(clock, formatTime(time).slice(0, -3));
    setText(date, `${LONG_DAYS[time.getDay()]} ${time.getDate()} ${MONTHS[time.getMonth()].slice(0, 3)}`);
    const st = app.hass.states[settings.weather];
    const degreesNow = st?.attributes.temperature;
    const sun = app.hass.states[app.config.sun || 'sun.sun'];
    const night = sun?.state === 'below_horizon';
    const condition = conditionNow(app, settings.weather);
    const words = night && condition === 'sunny' ? 'clear' : WEATHER[condition] || '';
    const wet = humidNote(outsideHumidity(app.hass, settings), app.config.humidity_range);
    const nowKey = JSON.stringify([degreesNow == null ? null : Math.round(degreesNow), words, wet]);
    if (nowKey !== drawnNow) {
      drawnNow = nowKey;
      now.replaceChildren(h('b', {}, degreesNow == null ? '–' : `${Math.round(degreesNow)}°`), ` ${words}`, wet ? h('span', { class: 'wx-humid', 'data-tone': wet.tone }, wet.text) : '');
    }
    const list = weatherDays(forecast, time);
    const key = JSON.stringify(list);
    if (key !== drawnDays) {
      drawnDays = key;
      const hot = settings.hot_day ?? 35;
      days.replaceChildren(...list.map((d) => h('span', { class: 'top-day' }, `${d.name} `,
        h('b', { 'data-hot': String(d.high >= hot) }, d.low == null ? `${Math.round(d.high)}°` : `${Math.round(d.low)}–${Math.round(d.high)}°`))));
    }
  }
  const el = h('section', { class: 'card top-now', 'aria-label': 'Time and weather' }, h('div', { class: 'top-time' }, clock, date), h('i', { class: 'top-rule' }), weather);
  return { el, update, show() { outlookPoll.start(); }, hide() { outlookPoll.stop(); } };
}

// ---- Inside

function insideCard(app, settings) {
  const rooms = settings.rooms || {};
  // Movement: a room's own `motion` sensors, else the Cameras page's motion room with the same name.
  const camMotion = app.config.pages.cameras?.motion || {};
  const motionRooms = ['down', 'up'].flatMap((f) => asList(camMotion[f])).filter((r) => r?.name && motionIds(r).length);
  const movement = settings.movement === false ? null : (room) => (room.motion ? { name: room.name, entity: room.motion }
    : motionRooms.find((r) => r.name.trim().toLowerCase() === room.name.trim().toLowerCase()) || null);
  const options = { comfort: settings.comfort, movement, movementMinutes: settings.movement_minutes };
  const anyMovement = Boolean(movement) && ['down', 'up'].some((f) => asList(rooms[f]).some((r) => movement(r)));
  const floors = ['down', 'up'].filter((f) => rooms[f]?.length)
    .map((f) => createFloorPlan(app, f === 'up' ? 'Upstairs' : 'Downstairs', rooms[f], settings.plans?.[f], options));
  if (!floors.length) return unsetCard(app, 'aircon', 'Inside', 'inside');
  const card = linkCard(app, 'aircon', 'Inside', 'inside', h('div', { class: 'plans' }, floors.map((f) => f.el)));
  const key = (cls, text) => h('span', { class: `key ${cls}` }, h('i', {}), text);
  card.note.replaceChildren(key('cool', 'Cooler'), key('comfy', 'On target'), key('warm', 'Warmer'), key('lit', 'Light on'), ...(anyMovement ? [key('moved', 'Movement')] : []));
  return {
    el: card.el,
    update() { floors.forEach((f) => f.update()); },
    show() { floors.forEach((f) => f.show()); },
    hide() { floors.forEach((f) => f.hide()); },
  };
}

// ---- Notices and people

// A notice's icon: one of the built-in drawings by name, or any Home Assistant icon ("mdi:robot-vacuum").
const NOTICE_ICONS = {
  robot_vacuum: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18zM12 6.2a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 1 0 0-4.4zM5.2 14.6h13.6',
  bin: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
};
function noticeIcon(name) {
  if (!name) return null;
  if (NOTICE_ICONS[name]) return h('span', { class: 'notice-icon' }, icon(NOTICE_ICONS[name], 22));
  if (/^[a-z]+:/.test(name)) return h('span', { class: 'notice-icon' }, h('ha-icon', { icon: name }));
  return null;
}

// A notice shows while its switch is on. One tap asks, a second clears it, and Undo stays for 10 seconds.
const ASK_MS = 4000;
const UNDO_MS = 10000;
function noticesRow(app, notices) {
  const el = h('div', { class: 'notices' });
  const asking = new Map(); // entity -> 'ask' or 'undo'
  const timers = new Map();
  const later = (id, ms) => { clearTimeout(timers.get(id)); timers.set(id, setTimeout(() => { asking.delete(id); draw(); }, ms)); };
  const turn = (n, on) => runFor(app, n.name, [{ action: `homeassistant.turn_${on ? 'on' : 'off'}`, target: { entity_id: n.entity } }]);
  async function press(n) {
    const now = asking.get(n.entity);
    if (!now) { asking.set(n.entity, 'ask'); later(n.entity, ASK_MS); }
    else if (now === 'ask') {
      asking.set(n.entity, 'undo'); later(n.entity, UNDO_MS); draw();
      if (!(await turn(n, false))) { clearTimeout(timers.get(n.entity)); asking.delete(n.entity); } // didn't clear: no Undo
    }
    else { clearTimeout(timers.get(n.entity)); asking.delete(n.entity); turn(n, true); }
    draw();
  }
  const chips = notices.map((n) => {
    const words = h('span', {});
    const chip = h('button', { class: 'notice-chip', type: 'button', onclick: () => press(n) }, noticeIcon(n.icon), words);
    holdHistory(chip, n.entity);
    return { n, chip, words };
  });
  let drawn = '';
  function draw() {
    const { hass } = app;
    const shown = chips.filter(({ n }) => asking.get(n.entity) === 'undo' || hass.states[n.entity]?.state === 'on');
    const key = JSON.stringify(shown.map(({ n }) => [n.entity, asking.get(n.entity) || '']));
    if (key === drawn) return;
    drawn = key;
    for (const { n, chip, words } of shown) {
      const mode = asking.get(n.entity) || '';
      setAttr(chip, 'data-mode', mode);
      setStyle(chip, 'background', mode === 'undo' ? '' : n.colour || '#ffffff');
      setText(words, mode === 'ask' ? `Clear ${n.name.toLowerCase()}?` : mode === 'undo' ? `${n.name} cleared. Undo` : n.name);
    }
    el.replaceChildren(...shown.map(({ chip }) => chip));
    el.hidden = !shown.length;
  }
  el.hidden = true;
  return { el, update: draw, hide() { timers.forEach((t) => clearTimeout(t)); timers.clear(); asking.clear(); } };
}

function peopleRow(app, where) {
  const colours = app.config.people || {};
  const people = Object.entries(where || {}).map(([name, id]) => {
    const picture = h('img', { alt: '', hidden: '' });
    picture.addEventListener('error', () => { picture.hidden = true; });
    const face = h('span', { class: 'face' }, h('span', {}, name.charAt(0)), picture);
    face.style.background = colours[name] || '#d5dee7';
    const place = h('span', { class: 'place' });
    const el = h('button', { class: 'person', type: 'button', 'aria-label': `${name}, where`, onclick: () => app.openHistory(id, 'info') }, face, h('b', {}, name), place);
    return {
      el,
      update() {
        const { hass } = app;
        // The same words as the Calendar page: Home, a zone's name, or Out.
        const spot = whereabouts(hass, id) || '–';
        setText(place, spot);
        setAttr(el, 'data-home', spot === 'Home');
        const art = hass.states[id]?.attributes.entity_picture;
        const url = art ? hass.hassUrl(art) : '';
        if (picture.dataset.url !== url) {
          picture.dataset.url = url;
          picture.hidden = !url;
          if (url) picture.src = url; else picture.removeAttribute('src');
        }
      },
    };
  });
  const el = h('section', { class: 'card people', 'aria-label': 'People' }, people.map((p) => p.el));
  el.hidden = !people.length;
  return { el, update() { people.forEach((p) => p.update()); } };
}

// ---- Air con

const MODES = { cool: 'Cool', heat: 'Heat', fan_only: 'Fan', dry: 'Dry', auto: 'Auto', heat_cool: 'Auto' };

function airconCard(app, settings) {
  const s = settings.aircon;
  if (!s) return unsetCard(app, 'aircon', 'Air con', 'half');
  const target = { entity_id: s.entity };
  const ac = () => app.hass.states[s.entity];
  const smartOn = () => Boolean(s.smart) && app.hass.states[s.smart.enabled]?.state === 'on';
  const pausedUntil = () => {
    const t = app.hass.states[s.smart.paused_until]?.attributes.timestamp * 1000;
    return t > Date.now() ? new Date(t) : null;
  };
  // The automatic control ignores changes made just after its own, so pause it first.
  const change = (step) => runFor(app, 'Air con', [...(smartOn() ? asList(s.smart.pause) : []), step]);

  const temp = historyTap(app, s.temperature, { class: 'big', 'aria-label': 'Temperature history' });
  const goal = historyTap(app, s.entity, { class: 'goal', 'aria-label': 'Air con history' });
  const step = createStepper({
    read: () => ac()?.attributes.temperature,
    limits: () => [ac()?.attributes.min_temp ?? 16, ac()?.attributes.max_temp ?? 30],
    send: (value) => change({ action: 'climate.set_temperature', target, data: { temperature: value } }),
    changed: () => update(), wait: 900,
  });
  const by = () => ac()?.attributes.target_temp_step || 1;
  const cooler = pushButton({ class: 'round', 'aria-label': 'Cooler' }, () => step.press(-by()), '−');
  const warmer = pushButton({ class: 'round', 'aria-label': 'Warmer' }, () => step.press(by()), '+');
  const floors = ['up', 'down'].map((f) => ({ name: f === 'up' ? 'Up' : 'Down', ids: (settings.rooms?.[f] || []).map((r) => r.temperature).filter(Boolean), el: h('span', {}) })).filter((f) => f.ids.length);
  const mode = h('span', {});
  // The air con's own power button sits top right and the card is outlined while the air con runs; Smart AC has the bottom row to itself.
  const power = pushButton({ class: 'ac-power' }, async () => {
    const off = ac().state !== 'off';
    if (await change({ action: off ? 'climate.turn_off' : 'climate.turn_on', target }) && off) app.nightOff?.ask();
  },
    svg('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'aria-hidden': 'true' }, svg('path', { d: 'M12 3v8' }), svg('path', { d: 'M6.4 6.6a8 8 0 1 0 11.2 0' })));
  holdHistory(power, s.entity);
  const smartState = h('b', {});
  const pause = pushButton({ class: 'ac-smart-act' }, () => runFor(app, 'Smart AC', asList(pausedUntil() ? s.smart.resume : s.smart.pause)));
  // With Smart AC thinking set up, its words open it.
  const smartWords = h(app.thinking ? 'button' : 'div', { class: 'ac-smart-words', ...(app.thinking ? { type: 'button', 'aria-label': 'Smart AC thinking', onclick: () => app.openThinking() } : {}) }, h('small', {}, 'Smart AC'), smartState);
  const smartBox = s.smart ? h('div', { class: 'ac-smart' }, smartWords, pause) : null;
  if (smartBox) holdHistory(smartBox, s.smart.enabled);
  const card = linkCard(app, 'aircon', 'Air con', 'half ac',
    h('div', { class: 'ac-temp' }, temp, cooler, goal, warmer), h('div', { class: 'ac-floors' }, floors.map((f) => f.el), mode), smartBox ? h('div', { class: 'ac-row' }, smartBox) : null);
  card.note.after(power);

  function update() {
    const { hass } = app;
    const bad = problem(hass, s.entity);
    const state = bad ? '' : ac().state;
    const running = !bad && state !== 'off';
    setText(temp, degrees(numberOf(hass, s.temperature)));
    setText(goal, bad ? '–' : running ? `${step.value() ?? '–'}°` : 'Off');
    setText(mode, running ? MODES[state] || '' : '');
    for (const b of [cooler, warmer]) setAttr(b, 'aria-disabled', !running || !app.connected || step.value() == null);
    setAttr(power, 'aria-disabled', Boolean(bad) || !app.connected);
    setAttr(power, 'aria-label', running || bad ? 'Turn off AC' : 'Turn on AC');
    setAttr(card.el, 'data-on', running);
    for (const f of floors) {
      const values = f.ids.map((id) => numberOf(hass, id)).filter((v) => v != null && v !== 0); // 0: a sensor that lost its value
      setText(f.el, `${f.name} ${degrees(values.length ? values.reduce((a, b) => a + b, 0) / values.length : null)}`);
    }
    setText(card.note, bad || '');
    if (smartBox) {
      const until = smartOn() ? pausedUntil() : null;
      // The box's outline shows Smart AC's state: green in control, amber paused.
      setAttr(smartBox, 'data-smart', !smartOn() ? 'off' : until ? 'paused' : 'on');
      setText(smartState, !smartOn() ? 'Off' : until ? `Paused until ${formatTime(until)}` : 'In control');
      setText(pause, until ? 'Resume' : 'Pause');
      pause.hidden = !smartOn();
      setAttr(pause, 'aria-disabled', !app.connected);
    }
  }
  return { el: card.el, update };
}

// ---- Lights

function lightsCard(app, settings) {
  if (!settings.lights) return unsetCard(app, 'lights', 'Lights', 'half');
  const tiles = settings.lights.map((t) => createTile(app, t, 'fav'));
  const card = linkCard(app, 'lights', 'Lights', 'half', h('div', { class: 'pair favs' }, tiles.map((t) => t.el)));
  return {
    el: card.el,
    update() { tiles.forEach((t) => t.update()); setText(card.note, statusText(app.hass, app.config.pages.lights?.status)); },
    hide() { tiles.forEach((t) => t.stop()); },
  };
}

// ---- Music

// The card is only there while something is actually playing. Paused or stopped, it goes.
function musicCard(app, settings) {
  const s = settings.music;
  if (!s) return unsetCard(app, 'music', 'Music', 'music');
  const isPlaying = (p) => !problem(app.hass, p.entity) && ['playing', 'buffering'].includes(app.hass.states[p.entity].state);
  const current = () => s.players.find(isPlaying) || null;
  const call = (player, action) => runFor(app, player.name, [{ action: `media_player.${action}`, target: { entity_id: player.entity } }]);
  const picture = h('img', { alt: '', hidden: '' });
  picture.addEventListener('error', () => { picture.hidden = true; });
  const line = h('div', { class: 'one-line' });
  const where = h('div', { class: 'one-line mute' });
  let busy = false;
  const play = pushButton({ class: 'play', 'aria-label': 'Pause' }, async () => {
    const now = current();
    if (busy || !now) return;
    busy = true;
    update();
    await call(now, 'media_pause');
    busy = false;
    update();
  }, solidIcon(PAUSE));
  const next = pushButton({ class: 'round disc', 'aria-label': 'Next' }, () => { const p = current(); if (p) call(p, 'media_next_track'); }, solidIcon(NEXT));
  const card = linkCard(app, 'music', 'Music', 'music');
  card.el.append(h('span', { class: 'art' }, icon(PAGES.find((p) => p.id === 'music').icon, 36), picture), h('div', { class: 'music-text' }, card.head, line, where), play, next);

  function update() {
    const { hass } = app;
    const now = current();
    card.el.hidden = !now;
    if (!now) return;
    const state = hass.states[now.entity];
    const title = [state.attributes.media_title, state.attributes.media_artist].filter(Boolean).join(', ');
    setText(line, busy ? 'Sending' : title || 'Playing');
    setText(where, now.name);
    const art = state.attributes.entity_picture;
    const url = art ? hass.hassUrl(art) : '';
    if (picture.dataset.url !== url) {
      picture.dataset.url = url;
      picture.hidden = !url;
      if (url) picture.src = url; else picture.removeAttribute('src');
    }
    setAttr(play, 'aria-disabled', busy || !app.connected);
    setAttr(next, 'aria-disabled', !app.connected);
  }
  card.el.hidden = true;
  return { el: card.el, update };
}

// ---- Calendar

// "Alex/Sam: Dinner" belongs to Alex and Sam. Anything else before a colon is part of the title.
// Without a colon, names at the very start still count (see below).
function splitEvent(summary, people) {
  const names = Object.keys(people);
  const m = /^([^:]+):\s*(.+)$/s.exec(summary || '');
  if (m) {
    if (/^(all|everyone|family)$/i.test(m[1].trim())) return { who: names, what: m[2] };
    const who = m[1].split(/[/,&+]/).map((part) => names.find((n) => n.toLowerCase() === part.trim().toLowerCase()));
    if (who.every(Boolean)) {
      // "Alex: Alex dentist" reads better as "Dentist".
      const again = who.length === 1 && m[2].toLowerCase().startsWith(`${who[0].toLowerCase()} `) && !/^\S+\s+(and|&|\+)\s/i.test(m[2]);
      const what = again ? m[2].slice(who[0].length + 1).trim() : m[2];
      return { who: [...new Set(who)], what: what.charAt(0).toUpperCase() + what.slice(1) };
    }
  }
  // Titles that start with names but no colon: "Alex - Team reveal" and "Alex/Sam – Training" lose the
  // names and the dash; "Sam swim meet" keeps its whole title. Only the people's own names count.
  if (names.length && summary) {
    const name = names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const lead = new RegExp(`^((?:${name})(?:\\s*(?:[/,&+]|\\band\\b)\\s*(?:${name}))*)(?:\\s*[-–—]\\s*|\\s+)(\\S.*)$`, 'is').exec(summary.trim());
    if (lead) {
      const who = lead[1].split(/\s*(?:[/,&+]|\band\b)\s*/i).map((part) => names.find((n) => n.toLowerCase() === part.toLowerCase()));
      if (who.every(Boolean)) {
        const dashed = /^\s*[-–—]/.test(summary.trim().slice(lead[1].length));
        const what = dashed ? lead[2] : summary.trim();
        return { who: [...new Set(who)], what: what.charAt(0).toUpperCase() + what.slice(1) };
      }
    }
  }
  return { who: [], what: summary || 'Untitled' };
}

// Midnight at the end of the 7 days from today (today and the next 6), as on the Calendar page's week.
function weekEnd(now = new Date()) { return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7); }

// Events that haven't finished, soonest first.
function upcoming(events, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return (events || []).map((e) => {
    const allDay = !String(e.start).includes('T');
    const start = allDay ? parseLocal(e.start) : new Date(e.start);
    const end = allDay ? parseLocal(e.end) : new Date(e.end);
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    const away = Math.round((day - today) / DAY);
    return {
      summary: e.summary, start, end,
      day: away <= 0 ? 'Today' : away < 7 ? DAYS[start.getDay()] : `${DAYS[start.getDay()]} ${start.getDate()}`,
      time: allDay ? 'All day' : start <= now ? 'Now' : formatTime(start),
    };
  }).filter((e) => e.end > now).sort((a, b) => a.start - b.start);
}

// `extras` sit between the heading and the events (Home's notices).
function calendarCard(app, settings, extras = []) {
  const id = settings.calendar;
  if (!id) return unsetCard(app, 'calendar', 'Calendar', 'calendar');
  const people = app.config.people || {};
  const list = h('div', { class: 'events' });
  const card = linkCard(app, 'calendar', 'Calendar', 'calendar', ...extras, list);
  let events = null;
  let failed = false;
  let drawn = '';
  let seen;

  const poll = poller(app, async () => {
    try {
      const result = await app.hass.callService('calendar', 'get_events', { duration: { days: 8 } }, { entity_id: id }, false, true);
      events = result.response[id].events;
      failed = false;
    } catch { failed = true; }
    update();
    return !failed;
  }, 5 * 60000);

  function row(e) {
    const { who, what } = splitEvent(e.summary, people);
    const all = who.length > 2 && who.length === Object.keys(people).length;
    const chip = h('span', { class: 'who' }, all ? 'All' : who.length > 2 ? `${who[0]}\n+${who.length - 1}` : who.join('\n'));
    const part = 100 / who.length;
    if (all) chip.style.background = '#d5dee7';
    else if (who.length) chip.style.background = who.length === 1 ? people[who[0]] : `linear-gradient(${who.map((n, i) => `${people[n]} ${i * part}% ${(i + 1) * part}%`).join(',')})`;
    else chip.classList.add('none'); // keeps its place, so every event's name lines up
    if (who.length && !all) chip.style.color = inkFor(who, people);
    return h('div', { class: who.length ? 'event' : 'event nobody' }, h('span', { class: 'when' }, h('b', {}, e.day), h('span', { class: 'mute' }, e.time)), chip, h('span', { class: 'what' }, what));
  }

  function update() {
    // Ask again as soon as the calendar itself changes.
    const stamp = app.hass.states[id]?.last_updated;
    if (seen !== undefined && stamp !== seen) poll.now();
    seen = stamp ?? null;
    // Worked out again only when the events or the minute change, not on every screen update.
    const minute = Math.floor(Date.now() / 60000);
    if (events !== soonFor || minute !== soonAt) { soonFor = events; soonAt = minute; soon = upcoming(events).filter((e) => e.start < weekEnd()).slice(0, 12); }
    const next = soon;
    const key = JSON.stringify([events === null, failed, next.map((e) => [e.day, e.time, e.summary])]);
    if (key !== drawn) {
      drawn = key;
      setText(card.note, failed ? (events ? 'Not updating' : UNAVAILABLE) : '');
      list.replaceChildren(...(next.length ? next.map(row) : [h('p', { class: 'mute' }, events ? 'No events in the next 7 days' : failed ? '' : 'Loading')]));
      room = -1;
      fit();
    }
  }
  let soon = [];
  let soonFor;
  let soonAt = -1;
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => fit()).observe(list); // the card changing size

  // Only whole events show: any that would be cut off at the bottom are left out.
  let room = -1;
  function fit() {
    const height = list.clientHeight;
    if (height === room || !height) return;
    room = height;
    const rows = [...list.children];
    rows.forEach((r) => { r.hidden = false; });
    for (const r of rows) r.hidden = r.offsetTop + r.offsetHeight > height + 1;
  }
  return { el: card.el, update, show() { poll.start(); }, hide() { poll.stop(); } };
}

// ---- Front door

function doorCard(app, settings) {
  // Two pictures take turns: one shows while the other loads.
  let picture = h('img', { alt: '', draggable: 'false' });
  let loader = h('img', { alt: '', draggable: 'false' });
  const frame = h('span', { class: 'fill' });
  const note = h('span', { class: 'camera-note' }, settings.camera || settings.camera_card ? 'Loading' : 'Camera not set up');
  let taken = 0;
  let live = null; // the Home Assistant card showing the live video, while it shows

  // Live video comes from a Home Assistant card placed over the stills: its own picture card in live
  // view, or the card given by `camera_card` (such as a WebRTC camera card). It plays just as it would on
  // any Home Assistant dashboard. The stills carry on underneath until it's up, and if it can't be made.
  // Its sound is off; see `door_sound` below.
  const liveConfig = settings.camera_card ? { ...settings.camera_card, ...(settings.camera_card.type === 'custom:webrtc-camera' ? { muted: true } : {}) } : (settings.camera && settings.camera_live !== false ? {
    type: 'picture-entity', entity: settings.camera, camera_view: 'live', show_name: false, show_state: false,
    fit_mode: 'contain', tap_action: { action: 'none' }, hold_action: { action: 'none' },
  } : null);
  const liveBox = h('span', { class: 'camera-live' });
  let making = false;
  async function startLive() {
    if (!liveConfig || live || making) return;
    making = true;
    try {
      const helpers = await window.loadCardHelpers?.();
      if (!helpers || !shown || live) return;
      const el = helpers.createCardElement(liveConfig);
      el.hass = app.hass;
      live = el;
      liveBox.replaceChildren(el);
      poll.stop();
      taken = Date.now();
      update();
      setSound();
    } catch (err) {
      console.warn('Tablet Dashboard: camera card', err);
    } finally { making = false; }
  }
  function stopLive() {
    if (!live) return;
    liveBox.replaceChildren();
    live = null;
  }
  let shown = false;

  // The box takes the camera's own shape, so the picture fills it with no bars: `camera_ratio` if set,
  // else the shape of its pictures (remembered for next time), else 4:3 until the first one arrives.
  const camera = h('button', { class: 'camera', type: 'button', 'aria-label': 'Front door camera, open Cameras', onclick: () => app.open('cameras') }, frame, liveBox, note);
  const fixed = Number(settings.camera_ratio) || 0;
  const setRatio = (r) => setStyle(camera, 'aspectRatio', String(Math.round(r * 1000) / 1000));
  setRatio(fixed || Number(store.get('door-ratio', 0)) || 4 / 3);
  function shape(img) {
    if (fixed || !img.naturalWidth || !img.naturalHeight) return;
    const r = Math.min(2.4, Math.max(0.75, img.naturalWidth / img.naturalHeight));
    if (Math.abs(r - Number(camera.style.aspectRatio)) < 0.01) return;
    setRatio(r);
    store.set('door-ratio', String(Math.round(r * 1000) / 1000));
  }

  // A new still every few seconds, swapped in only once it has arrived.
  const poll = poller(app, async () => {
    const path = app.hass.states[settings.camera]?.attributes.entity_picture;
    let ok = false;
    if (path && !problem(app.hass, settings.camera)) {
      ok = await new Promise((done) => {
        const late = setTimeout(() => done(false), 15000);
        loader.onload = () => { clearTimeout(late); done(true); };
        loader.onerror = () => { clearTimeout(late); done(false); };
        loader.src = app.hass.hassUrl(`${path}${path.includes('?') ? '&' : '?'}time=${Date.now()}`);
      });
    }
    if (ok) { shape(loader); frame.replaceChildren(loader); [picture, loader] = [loader, picture]; taken = Date.now(); }
    update();
    return ok;
  }, (settings.camera_seconds ?? 10) * 1000, (settings.camera_seconds ?? 10) * 1000);

  // The alarm button shows only with `alarm: true`; it can stay off until the alarm is in use.
  const cams = app.config.pages.cameras || {};
  const alarm = settings.alarm === true ? (typeof cams.alarm === 'string' ? cams.alarm : cams.status?.type === 'alarm' ? cams.status.entity : null) : null;
  const alarmText = h('span', {});
  const alarmButton = h('button', { class: 'alarm', type: 'button', onclick: () => app.open('cameras') }, h('span', {}, 'Alarm'), alarmText);
  holdHistory(alarmButton, alarm);
  // No garage door button on Home: it is on the Cameras page (and the phone's More page).

  // When the doorbell rings or a person is seen at the door, the picture fills the screen for a minute.
  // `door_alert`: the sensors that do this; by default the doorbell (visitor) and person sensors of the
  // Cameras page's camera for this one. `door_alert: false` turns it off.
  const camEntry = asList(cams.cameras).find((c) => c?.entity === settings.camera);
  const alertIds = settings.door_alert === false ? [] : settings.door_alert ? asList(settings.door_alert)
    : asList(camEntry?.detect).filter((id) => /visitor|doorbell|person|ring/i.test(id));
  const alertMs = (Number(settings.door_alert_seconds) || 60) * 1000;
  let bigUntil = 0;
  const done = new Set(); // events already shown or closed: sensor and when it turned on
  const close = h('button', { class: 'door-close', type: 'button', onclick: (e) => { e.stopPropagation(); bigUntil = 0; soundUntil = 0; setSound(); update(); } }, 'Close');

  // The door's sound is off, and on only for `door_alert_seconds` after the doorbell is pressed, not when a
  // person is seen. `door_sound`: the doorbell sensors; by default those among the sensors above and the
  // Cameras page's. `door_sound: false` keeps it silent.
  const bellIds = settings.door_sound === false ? [] : settings.door_sound ? asList(settings.door_sound)
    : [...new Set([...asList(settings.door_alert || null), ...asList(camEntry?.detect)])]
      .filter((id) => /visitor|doorbell|(^|[._])ring/i.test(id) && !/person|people|vehicle|pet|animal|motion|package|parcel/i.test(id));
  let soundUntil = 0;
  let soundTimer = 0;
  let refused = null; // a video the browser wouldn't play with sound
  const rung = new Set();
  function setSound() {
    const on = shown && Date.now() < soundUntil;
    const video = camMedia(liveBox);
    if (video?.tagName === 'VIDEO' && refused !== video && video.muted === on) {
      video.muted = !on;
      // Some browsers stop a video that gets sound before anyone has touched the page: play it silently instead.
      if (on) video.play()?.catch((err) => { if (err?.name === 'NotAllowedError') { refused = video; video.muted = true; video.play()?.catch(() => {}); } });
    }
    // While it is on, look again often: the video may only just be starting, and the sound has to stop on time.
    if (on && !soundTimer) soundTimer = setInterval(setSound, 500);
    else if (!on) { clearInterval(soundTimer); soundTimer = 0; refused = null; }
  }
  function checkBell() {
    for (const id of bellIds) {
      const st = app.hass.states[id];
      if (st?.state !== 'on') continue;
      const at = Date.parse(st.last_changed) || 0;
      const mark = `${id}@${at}`;
      if (rung.has(mark) || Date.now() - at > alertMs || at - camHaStart(app.hass) < 120000) continue;
      if (rung.size > 50) rung.clear();
      rung.add(mark);
      soundUntil = at + alertMs;
      refused = null;
    }
    setSound();
  }
  function checkAlert() {
    for (const id of alertIds) {
      const st = app.hass.states[id];
      if (st?.state !== 'on') continue;
      const at = Date.parse(st.last_changed) || 0;
      const mark = `${id}@${at}`;
      if (done.has(mark) || Date.now() - at > alertMs || at - camHaStart(app.hass) < 120000) continue;
      done.add(mark);
      bigUntil = at + alertMs;
    }
    if (done.size > 50) done.clear();
  }

  function update() {
    if (live) { live.hass = app.hass; taken = Date.now(); }
    if (settings.camera || live) {
      const old = Date.now() - taken > 60000;
      note.hidden = !old;
      if (old) setText(note, taken ? `Picture from ${formatTime(new Date(taken))}` : problem(app.hass, settings.camera) || 'No picture yet');
    }
    checkAlert();
    checkBell();
    const big = shown && Date.now() < bigUntil;
    setAttr(card, 'data-big', big);
    close.hidden = !big;
    if (alarm) {
      setText(alarmText, STATUS.alarm(app.hass, { entity: alarm }));
      setAttr(alarmButton, 'data-alert', ['triggered', 'pending'].includes(app.hass.states[alarm]?.state));
    }
  }
  const card = h('section', { class: 'card door', 'aria-label': 'Front door', 'data-big': 'false' },
    camera, close, alarm ? h('div', { class: 'door-buttons' }, alarmButton) : null);
  close.hidden = true;
  return {
    el: card,
    update,
    show() { shown = true; if (settings.camera) poll.start(); startLive(); },
    hide() { shown = false; bigUntil = 0; soundUntil = 0; setSound(); poll.stop(); stopLive(); },
  };
}

// ---- Page

// Home is the summary of the whole house; each part opens its own page for more.
// Across the top: the time and weather, then Needs attention, which music shares while it plays.
// Left: people, the next 7 days and the front door. Right: the house picture, inside, air con and lights.
function homePage(app, page, settings) {
  const music = musicCard(app, settings);
  const top = nowCard(app, settings);
  const attention = attentionCard(app, settings, settings.music ? music : null);
  const people = peopleRow(app, settings.where || app.config.pages.calendar?.where);
  const house = housePanel(app, settings);
  const inside = insideCard(app, settings);
  const aircon = airconCard(app, settings);
  const lights = lightsCard(app, settings);
  const calendar = calendarCard(app, settings);
  const door = doorCard(app, settings);
  const parts = [top, attention, people, house, inside, aircon, lights, calendar, door];
  const el = h('section', { class: 'home', 'aria-label': page.name },
    h('div', { class: 'home-top' }, top.el, attention.el),
    h('div', { class: 'home-body' },
      h('div', { class: 'column' }, people.el, calendar.el, door.el),
      h('div', { class: 'column' }, house.el, inside.el, h('div', { class: 'halves' }, aircon.el, lights.el))),
    attention.sheet);
  return {
    el,
    update() {
      for (const p of parts) p.update();
    },
    show() { for (const p of parts) p.show?.(); },
    hide() { for (const p of parts) p.hide?.(); },
  };
}

// ---- attention.js
// Needs attention: what wants doing or knowing now, in one place at the top of Home (and of the phone's Home).
// Bin and other notices (each clears with two taps), current weather warnings and water leaks, for everyone;
// low batteries and devices that have been offline for a day, for Home Assistant's owner only (or the Devices
// page's `users`). While music plays it shares the row. With nothing to show, the row says so and keeps its place.
// Settings, under pages.home.attention:
//   warnings:      a weather warnings sensor (the BOM's): its `warnings` list gives the current ones, else its count
//   leaks:         each { name, entity }: a water sensor that is on while it sees water
//   batteries:     false to leave out low batteries (the "battery low" sensors of Battery Notes)
//   offline_hours: how long a device the dashboard uses must be unavailable to count as offline (24)
//   ignore:        devices to leave out of the offline list

const ATT_ICONS = {
  warning: 'M12 3 2 20h20zM12 10v4M12 17v.5',
  leak: 'M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z',
  battery: 'M3 8h15v8H3zM18 11h3v2h-3zM6 11h3v2H6z',
  offline: 'M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 12.8a10 10 0 0 1 5-2.7M2 9.3a15 15 0 0 1 4.6-2.9M12 20h.01',
  you: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
};
const ATT_TICK = 'M5 12.5l4.5 4.5L19 7.5';

// Who sees the items that are only for the owner: the Devices page's `users` when set, else Home Assistant's owner.
function ownerOnly(app) {
  const s = app.config.pages.devices;
  if (s && s.users != null) return devicesAllowed(app);
  return Boolean(app.hass?.user?.is_owner);
}

// Every device the dashboard's settings name (not those inside actions), found once per settings.
const ATT_DOMAINS = /^(light|switch|sensor|binary_sensor|media_player|camera|climate|cover|input_boolean|fan|lock|alarm_control_panel|remote|vacuum)\.[a-z0-9_]+$/;
const ATT_SKIP = new Set(['tap', 'on', 'off', 'pause', 'resume', 'start', 'action', 'target', 'data']);
// Each comes with the name the settings give it, where a tile or room names it.
const attSeen = new WeakMap();
function configEntities(config) {
  if (attSeen.has(config)) return attSeen.get(config);
  const out = new Map();
  const walk = (v) => {
    if (typeof v === 'string') { if (ATT_DOMAINS.test(v) && !out.has(v)) out.set(v, null); }
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') {
      // A named tile, room or appliance lends its name to the devices it lists (entity, power, energy...).
      if (typeof v.name === 'string') for (const x of Object.values(v)) if (typeof x === 'string' && ATT_DOMAINS.test(x) && !out.get(x)) out.set(x, v.name);
      for (const [k, x] of Object.entries(v)) if (!ATT_SKIP.has(k)) walk(x);
    }
  };
  walk(config.pages || {});
  const list = [...out].map(([id, name]) => ({ id, name }));
  attSeen.set(config, list);
  return list;
}

// Unavailable (not just unknown) for at least `hours`. Home Assistant restarting resets the clock.
function offlineSince(hass, id, hours = 24) {
  const st = hass?.states[id];
  if (!st || st.state !== 'unavailable') return null;
  const since = Date.parse(st.last_changed);
  return since && Date.now() - since >= hours * 3600000 ? new Date(since) : null;
}

const attName = (hass, id) => hass.states[id]?.attributes.friendly_name || id;
const sinceWords = (date) => {
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0)) / DAY);
  return days < 7 ? `since ${DAYS[date.getDay()]}` : `since ${date.getDate()} ${MONTHS[date.getMonth()].slice(0, 3)}`;
};

// The things to show, besides notices. Each has a key, its words, colour and icon, and what a tap does.
// The owner's two scans run at most once a minute: they read every entity in Home Assistant.
function attentionWatcher(app, settings) {
  const s = settings.attention || {};
  let scanned = -1;
  let owner = { batteries: [], offline: [] };
  function scanOwner() {
    const minute = Math.floor(Date.now() / 60000);
    if (minute === scanned) return owner;
    scanned = minute;
    const { hass } = app;
    const batteries = s.batteries === false ? [] : Object.entries(hass.states)
      .filter(([id, st]) => id.startsWith('binary_sensor.') && st?.attributes?.device_class === 'battery' && st.state === 'on')
      .map(([id]) => ({ id, name: attName(hass, id).replace(/\s*battery\+?\s*low$/i, '').trim() || id }));
    const ignore = new Set(asList(s.ignore));
    const seen = new Set();
    const offline = configEntities(app.config).filter((e) => !ignore.has(e.id)).map((e) => ({ ...e, since: offlineSince(hass, e.id, Number(s.offline_hours) || 24) }))
      .filter((o) => o.since).map((o) => ({ ...o, name: o.name || attName(hass, o.id) }))
      .filter((o) => !seen.has(o.name) && seen.add(o.name)); // one row per named device, not per sensor
    owner = { batteries, offline };
    return owner;
  }

  return function items() {
    const { hass } = app;
    const out = [];
    for (const leak of asList(s.leaks)) {
      if (leak?.entity && hass.states[leak.entity]?.state === 'on') {
        out.push({ key: `l:${leak.entity}`, text: `Water leak: ${leak.name || attName(hass, leak.entity)}`, colour: '#ff9c9c', icon: 'leak', tap: () => app.openHistory(leak.entity) });
      }
    }
    if (s.warnings && !problem(hass, s.warnings)) {
      const list = hass.states[s.warnings].attributes.warnings;
      if (Array.isArray(list)) {
        for (const w of list) {
          if (!w || w.phase === 'cancelled' || Date.parse(w.expiry_time) < Date.now()) continue;
          out.push({ key: `w:${w.id || w.title}`, text: w.title || 'Weather warning', colour: '#ffd39a', icon: 'warning', tap: () => openWeather(app, settings) });
        }
      } else {
        const n = numberOf(hass, s.warnings);
        if (n > 0) out.push({ key: 'w', text: n === 1 ? 'Weather warning' : `${n} weather warnings`, colour: '#ffd39a', icon: 'warning', tap: () => openWeather(app, settings) });
      }
    }
    if (ownerOnly(app)) {
      const { batteries, offline } = scanOwner();
      if (batteries.length) {
        out.push({ key: `b:${batteries.map((b) => b.id).join()}`, you: true, icon: 'battery', group: 'Low batteries', text: batteries.length === 1 ? `Low battery: ${batteries[0].name}` : `${batteries.length} low batteries`,
          rows: batteries.map((b) => ({ text: b.name, note: 'Battery low', id: b.id })) });
      }
      if (offline.length) {
        out.push({ key: `o:${offline.map((o) => o.id).join()}`, you: true, icon: 'offline', group: 'Offline for a day or more', text: offline.length === 1 ? `Offline: ${offline[0].name}` : `${offline.length} devices offline`,
          rows: offline.map((o) => ({ text: o.name, note: `Offline ${sinceWords(o.since)}`, id: o.id })) });
      }
    }
    return out;
  };
}

// A chip for one item. Owner-only items carry a small person, so it's clear others don't see them.
function attentionChip(item, onTap) {
  return h('button', { class: 'notice-chip att-chip', type: 'button', 'data-you': String(Boolean(item.you)), style: item.colour ? `background:${item.colour}` : '', onclick: onTap },
    h('span', { class: 'notice-icon' }, icon(ATT_ICONS[item.icon] || ATT_ICONS.warning, 20)), h('span', {}, item.text), item.you ? h('span', { class: 'att-you', title: 'Only you see this' }, icon(ATT_ICONS.you, 16)) : null);
}

// The list of everything, for the "more" chip and for the owner's batteries and offline devices.
function attentionSheet(app) {
  const list = h('div', { class: 'att-list' });
  const close = () => { shade.hidden = true; };
  const sheet = h('div', { class: 'sheet att-sheet', role: 'dialog', 'aria-label': 'Needs attention' },
    h('div', { class: 'att-sheet-head' }, h('h2', {}, 'Needs attention'), h('button', { class: 'att-close', type: 'button', onclick: close }, 'Close')), list);
  const shade = h('div', { class: 'shade att-shade', hidden: '', onclick: (e) => { if (e.target === shade) close(); } }, sheet);
  return {
    el: shade,
    close,
    open(items, notices) {
      const rows = [];
      const own = items.filter((i) => i.you);
      items = items.filter((i) => !i.you);
      for (const item of items) rows.push(h('button', { class: 'att-row', type: 'button', onclick: () => { close(); item.tap?.(); } }, h('i', { style: `background:${item.colour || '#ffffff'}` }), h('b', {}, item.text)));
      // A notice clears from here too, with two taps as on Home.
      for (const n of notices) {
        let asking = 0;
        const clearButton = h('button', { class: 'att-clear-btn', type: 'button', onclick: async () => {
          if (!asking) { asking = setTimeout(() => { asking = 0; setText(clearButton, 'Clear'); }, 4000); setText(clearButton, 'Tap again'); return; }
          clearTimeout(asking); asking = 0; setText(clearButton, 'Clearing');
          const ok = await runFor(app, n.name, [{ action: 'homeassistant.turn_off', target: { entity_id: n.entity } }]);
          setText(clearButton, ok ? 'Cleared' : 'Clear');
        } }, 'Clear');
        rows.push(h('div', { class: 'att-row' }, h('i', { style: `background:${n.colour || '#ffffff'}` }), h('b', {}, n.name), clearButton));
      }
      for (const item of own) {
        if (item.rows) {
          rows.push(h('p', { class: 'att-group' }, item.group || item.text, item.you ? h('span', { class: 'mute' }, ' · only you see these') : ''));
          for (const r of item.rows) rows.push(h('button', { class: 'att-row', type: 'button', onclick: () => { close(); app.openHistory(r.id, 'info'); } }, h('span', { class: 'att-icon' }, icon(ATT_ICONS[item.icon], 18)), h('b', {}, r.text), h('span', { class: 'mute' }, r.note)));
        } else {
          rows.push(h('button', { class: 'att-row', type: 'button', onclick: () => { close(); item.tap?.(); } }, h('i', { style: `background:${item.colour || '#ffffff'}` }), h('b', {}, item.text)));
        }
      }
      list.replaceChildren(...rows);
      shade.hidden = false;
    },
  };
}

// Home's row. `music` is Home's music card, which moves in here.
function attentionCard(app, settings, music) {
  const watch = attentionWatcher(app, settings);
  const notices = noticesRow(app, settings.notices || []);
  const sheet = attentionSheet(app);
  // Leaks and warnings come before the notices; the owner's batteries and offline devices after them.
  const chips = h('div', { class: 'att-chips' });
  const later = h('div', { class: 'att-chips' });
  const more = h('button', { class: 'notice-chip att-more', type: 'button', hidden: '', onclick: () => sheet.open(items, shownNotices()) });
  const row = h('div', { class: 'att-row-wrap' }, chips, notices.el, later, more);
  const clear = h('div', { class: 'att-clear' }, h('span', { class: 'att-tick' }, icon(ATT_TICK, 18)), 'Nothing needs attention');
  // The list sheet goes over the whole page, so Home places it (`sheet`).
  const el = h('section', { class: 'card att', 'aria-label': 'Needs attention' }, row, music?.el, clear);
  let items = [];
  let drawn = '';
  let fitted = '';
  const shownNotices = () => (settings.notices || []).filter((n) => app.hass.states[n.entity]?.state === 'on');
  const tapFor = (item) => () => (item.rows ? sheet.open([item], []) : item.tap?.());

  // Chips that don't fit are left out, and "+N more" opens the whole list.
  function fit() {
    const all = [...chips.children, ...notices.el.children, ...later.children];
    all.forEach((c) => { c.hidden = false; });
    more.hidden = true;
    const room = row.clientWidth;
    if (!room) return;
    let hiddenCount = 0;
    const over = () => all.some((c) => !c.hidden && c.offsetLeft + c.offsetWidth > room + 1);
    for (let i = all.length - 1; i > 0 && over(); i--) { all[i].hidden = true; hiddenCount++; }
    if (hiddenCount) {
      more.hidden = false;
      setText(more, `+${hiddenCount} more`);
      // Room for the "more" chip too.
      for (let i = all.length - hiddenCount - 1; i > 0 && more.offsetLeft + more.offsetWidth > room + 1; i--) { all[i].hidden = true; hiddenCount++; setText(more, `+${hiddenCount} more`); }
    }
  }

  function update() {
    notices.update();
    music?.update();
    items = watch();
    const key = JSON.stringify(items.map((i) => [i.key, i.text]));
    if (key !== drawn) {
      drawn = key;
      chips.replaceChildren(...items.filter((i) => !i.you).map((item) => attentionChip(item, tapFor(item))));
      later.replaceChildren(...items.filter((i) => i.you).map((item) => attentionChip(item, tapFor(item))));
    }
    const playing = Boolean(music && !music.el.hidden);
    const any = !notices.el.hidden || items.length > 0;
    row.hidden = !any;
    clear.hidden = any || playing;
    setAttr(el, 'data-mode', any && playing ? 'both' : playing ? 'music' : any ? 'items' : 'clear');
    const fitKey = [el.dataset.mode, notices.el.textContent, key, row.clientWidth].join('|');
    if (fitKey !== fitted) { fitted = fitKey; fit(); }
  }
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => { fitted = ''; }).observe(row);
  return { el, sheet: sheet.el, update, show() { music?.show?.(); }, hide() { notices.hide(); sheet.close(); music?.hide?.(); } };
}

// The phone's Home splits it in two. At the top, while there is something in it: notices, leaks and warnings.
// At the bottom, for the owner only: low batteries and devices offline (`devices`), in a card of their own.
function phoneAttention(app, settings) {
  const watch = attentionWatcher(app, settings);
  const notices = noticesRow(app, settings.notices || []);
  const sheet = attentionSheet(app);
  const chips = h('div', { class: 'att-chips' });
  const later = h('div', { class: 'att-chips' });
  const el = h('section', { class: 'ph-card ph-att', 'aria-label': 'Needs attention' }, h('div', { class: 'ph-head' }, h('h2', {}, 'Needs attention')), h('div', { class: 'ph-att-chips' }, chips, notices.el));
  const devices = h('section', { class: 'ph-card ph-att ph-att-you', 'aria-label': 'Devices to check' }, h('div', { class: 'ph-head' }, h('h2', {}, 'Devices to check'), h('span', { class: 'ph-att-note' }, icon(ATT_ICONS.you, 14), 'Only you')), h('div', { class: 'ph-att-chips' }, later));
  let drawn = '';
  function update() {
    notices.update();
    const items = watch();
    const key = JSON.stringify(items.map((i) => [i.key, i.text]));
    const urgent = items.filter((i) => !i.you);
    const own = items.filter((i) => i.you);
    if (key !== drawn) {
      drawn = key;
      const chip = (item) => attentionChip(item, () => (item.rows ? sheet.open([item], []) : item.tap?.()));
      chips.replaceChildren(...urgent.map(chip));
      later.replaceChildren(...own.map(chip));
    }
    el.hidden = notices.el.hidden && !urgent.length;
    devices.hidden = !own.length;
  }
  el.hidden = true;
  devices.hidden = true;
  return { el, devices, sheet: sheet.el, update, hide() { notices.hide(); sheet.close(); } };
}

// ---- lights.js
// The Lights page: the front of the house on its picture, colours and looks, and every room.
const FRONT = { left_up: 'Left up', left_down: 'Left down', right_up: 'Right up', right_down: 'Right down', strip: 'LED strip', plants: 'Plants' };
const PILLARS = ['left_up', 'left_down', 'right_up', 'right_down'];
// Pillar colours cross over: left up matches right down, and left down matches right up.
const PAIRS = [['left_up', 'right_down'], ['left_down', 'right_up']];
// Where each light's button sits on the house picture.
const SPOTS = { left_up: [327, 525], left_down: [327, 645], right_up: [622, 517], right_down: [622, 640], strip: [1100, 520], plants: [1590, 858] };
const SWATCHES = { warm: ['Warm', '#ffd9a0'], white: ['White', '#f4f8ff'], red: ['Red', '#ff3b3b'], green: ['Green', '#1fdc74'], blue: ['Blue', '#3f8cff'], pink: ['Pink', '#ff5fc4'], purple: ['Purple', '#a565ff'] };
const WARM_KELVIN = 2700;
const GOLD = '#ff9a2e';

const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function frontControls(app, front) {
  const usable = (keys) => keys.map((k) => front[k]).filter((id) => id && !problem(app.hass, id));
  const isOn = (id) => app.hass.states[id]?.state === 'on';
  const power = (on, ids) => ({ action: `homeassistant.turn_${on ? 'on' : 'off'}`, target: { entity_id: ids } });
  // Warm uses the bulb's own warm white where it has one.
  const paint = (ids, hex) => {
    const warm = hex === SWATCHES.warm[1];
    const white = warm ? ids.filter((id) => app.hass.states[id].attributes.supported_color_modes?.includes('color_temp')) : [];
    const rest = ids.filter((id) => !white.includes(id));
    return [
      white.length ? { action: 'light.turn_on', target: { entity_id: white }, data: { color_temp_kelvin: WARM_KELVIN } } : null,
      rest.length ? { action: 'light.turn_on', target: { entity_id: rest }, data: { rgb_color: rgbOf(hex) } } : null,
    ].filter(Boolean);
  };
  // Nothing is sent when none of the lights can be reached.
  const run = async (name, steps) => {
    if (!steps.length) return app.toast(`${name} is unavailable`);
    await runFor(app, name, steps);
  };
  return { usable, isOn, power, paint, run };
}

function toggleButton(cls, label, onclick) {
  const state = h('span', { class: 'tile-state' });
  const el = pushButton({ class: cls }, onclick, h('span', { class: 'tile-name' }, label), state);
  return { el, state };
}

// The house picture with a button on each front light.
function lightsScene(app, home, front) {
  const scene = createScene(app, { weather: home.weather, rain: home.rain, pictures: home.pictures, front_lights: front });
  const { isOn, power, run } = frontControls(app, front);
  const spots = Object.entries(SPOTS).filter(([key]) => front[key]).map(([key, [x, y]]) => {
    const dot = h('span', { class: 'dot' });
    const el = pushButton({ class: 'spot', 'aria-label': FRONT[key] }, () => run(FRONT[key], problem(app.hass, front[key]) ? [] : [power(!isOn(front[key]), [front[key]])]), dot);
    el.style.left = `${x / PICTURE.width * 100}%`;
    el.style.top = `${y / PICTURE.height * 100}%`;
    holdHistory(el, front[key]);
    return { key, el, dot };
  });
  scene.house.append(...spots.map((s) => s.el));
  const title = h('h1', { class: 'scene-title' }, 'Lights');
  return {
    el: h('section', { class: 'scene lights-scene', 'aria-label': 'Front lights' }, scene.el, title),
    update() {
      setStyle(title, 'color', scene.update().ink);
      for (const { key, el, dot } of spots) {
        const id = front[key];
        const bad = problem(app.hass, id);
        const on = !bad && isOn(id);
        setAttr(el, 'aria-pressed', on);
        setAttr(el, 'aria-disabled', Boolean(bad) || !app.connected);
        setStyle(dot, 'background', on ? (key === 'plants' ? '#ffe08a' : lightColour(app.hass, id)) : 'transparent');
      }
    },
    show() { scene.show(); },
    hide() { scene.hide(); },
  };
}

// Ready-made looks, colour dots and the three front switches.
function frontCard(app, front) {
  const { usable, isOn, power, paint, run } = frontControls(app, front);
  const all = Object.keys(FRONT);
  const pillars = PILLARS.filter((k) => front[k]);
  const dimmers = (keys) => usable(keys).filter((id) => id.startsWith('light.'));
  const pair = (a, b) => PAIRS.flatMap((keys, i) => (dimmers(keys).length ? paint(dimmers(keys), [a, b][i]) : []));
  const looks = [
    ['Front on', () => [...paint(dimmers([...PILLARS, 'strip']), SWATCHES.warm[1]), ...(usable(['plants']).length ? [power(true, usable(['plants']))] : [])]],
    ['Green, gold', () => pair(SWATCHES.green[1], GOLD)],
    ['Christmas', () => pair(SWATCHES.red[1], SWATCHES.green[1])],
    ['Front off', () => (usable(all).length ? [power(false, usable(all))] : [])],
  ].map(([name, steps]) => pushButton({ class: 'quick look' }, () => run(name, steps()), name));

  let target = pillars.length ? 'pillars' : 'strip';
  const targets = () => (target === 'pillars' ? PILLARS : ['strip']);
  const tabs = [['pillars', 'Pillars', pillars.length], ['strip', 'LED strip', front.strip]].filter((t) => t[2])
    .map(([id, name]) => ({ id, el: pushButton({}, () => { target = id; update(); }, name) }));
  const colours = Object.values(SWATCHES).map(([name, hex]) => {
    const el = pushButton({ class: 'swatch', 'aria-label': name }, () => run(name, dimmers(targets()).length ? paint(dimmers(targets()), hex) : []));
    el.style.background = hex;
    return { hex, el };
  });

  const switches = [['Pillars', PILLARS], ['Plants', ['plants']], ['LED strip', ['strip']]].filter(([, keys]) => keys.some((k) => front[k])).map(([name, keys]) => {
    const button = toggleButton('fav', name, () => run(name, usable(keys).length ? [power(!usable(keys).some(isOn), usable(keys))] : []));
    // The pillars are four lights, so their histories are on the buttons on the picture.
    if (keys.length === 1) holdHistory(button.el, front[keys[0]]);
    return { ...button, keys };
  });

  // A colour is marked when every lamp it applies to is showing it.
  function showing(id, hex) {
    const { state, attributes } = app.hass.states[id];
    if (state !== 'on') return false;
    if (hex === SWATCHES.warm[1] && attributes.color_mode === 'color_temp') return Math.abs(attributes.color_temp_kelvin - WARM_KELVIN) < 200;
    return Array.isArray(attributes.rgb_color) && rgbOf(hex).every((v, i) => Math.abs(v - attributes.rgb_color[i]) <= 12);
  }

  function update() {
    for (const b of looks) setAttr(b, 'aria-disabled', !app.connected);
    for (const t of tabs) setAttr(t.el, 'aria-pressed', t.id === target);
    const ids = dimmers(targets());
    for (const c of colours) {
      setAttr(c.el, 'aria-pressed', ids.length > 0 && ids.every((id) => showing(id, c.hex)));
      setAttr(c.el, 'aria-disabled', !ids.length || !app.connected);
    }
    for (const s of switches) {
      const ids = usable(s.keys);
      const count = s.keys.filter((k) => front[k]).length;
      const on = ids.filter(isOn).length;
      setAttr(s.el, 'aria-pressed', on > 0);
      setAttr(s.el, 'aria-disabled', !ids.length || !app.connected);
      setText(s.state, !ids.length ? UNAVAILABLE : ids.length < count ? `${count - ids.length} unavailable` : on && on < count ? `${on} of ${count} on` : on ? 'On' : 'Off');
    }
  }

  return {
    el: h('section', { class: 'card front', 'aria-label': 'Front of house' }, h('h2', {}, 'Front of house'),
      h('div', { class: 'looks' }, looks),
      h('div', { class: 'colours' }, h('div', { class: 'segments' }, tabs.map((t) => t.el)), colours.map((c) => c.el)),
      h('div', { class: 'switches' }, switches.map((s) => s.el))),
    update,
  };
}

// What "All off" sends for a tile that is on.
function offSteps(tile) {
  if (tile.off) return asList(tile.off);
  if (tile.tap) return asList(tile.tap);
  return [{ action: 'homeassistant.turn_off', target: { entity_id: tile.entity } }];
}

function roomsCard(app, settings, front) {
  const groups = (settings.groups || []).map((g) => ({ name: g.name, tiles: g.tiles.map((t) => ({ config: t, view: createTile(app, t, 'fav') })) }));
  const tiles = groups.flatMap((g) => g.tiles);
  const { usable, isOn, power } = frontControls(app, front);
  const count = h('h2', {});
  let asking = 0;
  let busy = false;
  const stopAsking = () => { clearTimeout(asking); asking = 0; };

  // Takes two taps. Each light is sent on its own, so one failure doesn't stop the rest.
  const allOff = pushButton({ class: 'all-off' }, async () => {
    if (busy) return;
    if (!asking) {
      asking = setTimeout(() => { asking = 0; update(); }, 4000);
      return update();
    }
    stopAsking();
    busy = true;
    update();
    const front_on = usable(Object.keys(FRONT)).filter(isOn);
    if (front_on.length) await runFor(app, 'Front lights', [power(false, front_on)]);
    for (const { config } of tiles) {
      if (config.all_off === false || config.confirm || !config.entity || problem(app.hass, config.entity) || !isOn(config.entity)) continue;
      await runFor(app, config.name, offSteps(config));
    }
    busy = false;
    update();
  });

  function update() {
    setText(count, statusText(app.hass, settings.status));
    setText(allOff, busy ? 'Sending' : asking ? 'Tap again' : 'All off');
    setAttr(allOff, 'aria-disabled', busy || !app.connected);
    for (const { view } of tiles) view.update();
  }

  return {
    el: h('section', { class: 'card rooms-list', 'aria-label': 'Rooms' },
      h('div', { class: 'rooms-head' }, count, allOff),
      groups.map((g) => h('div', { class: 'light-room' }, h('span', {}, g.name), h('div', { class: 'light-tiles' }, g.tiles.map((t) => t.view.el))))),
    update,
    hide() { stopAsking(); tiles.forEach((t) => t.view.stop()); },
  };
}

function lightsPage(app, page, settings) {
  // Settings without a front or groups still show as plain tiles.
  if (!settings.front && !settings.groups) return basicPage(app, page, settings);
  const front = settings.front || {};
  const hasFront = Object.keys(FRONT).some((k) => front[k]);
  const scene = hasFront ? lightsScene(app, app.config.pages.home || {}, front) : null;
  const controls = hasFront ? frontCard(app, front) : null;
  const rooms = roomsCard(app, settings, front);
  const parts = [scene, controls, rooms].filter(Boolean);
  return {
    el: h('section', { class: hasFront ? 'lights' : 'lights only-rooms', 'aria-label': page.name },
      hasFront ? h('div', { class: 'column' }, scene.el, controls.el) : null, rooms.el),
    update() { for (const p of parts) p.update(); },
    show() { for (const p of parts) p.show?.(); },
    hide() { for (const p of parts) p.hide?.(); },
  };
}

// ---- calendar.js
// The Calendar page: a 36 hour timeline, the week with a row for each person, four weeks as a month, and one day in full.
const NOBODY_BG = '#d5dee7';
const INK = '#162231';
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const mondayOf = (date) => addDays(date, -((date.getDay() + 6) % 7));
const sameDay = (a, b) => addDays(a, 0).getTime() === addDays(b, 0).getTime();

// The only part that knows where events come from, so another source can replace it.
// Returns { start, end, allDay, who, what, where, holiday }.
async function loadEvents(app, entity, from, to) {
  const stamp = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} 00:00:00`;
  const result = await app.hass.callService('calendar', 'get_events', { start_date_time: stamp(from), end_date_time: stamp(to) }, { entity_id: entity }, false, true);
  const order = Object.keys(app.config.people || {});
  return result.response[entity].events.map((e) => {
    const event = splitEvent(e.summary, app.config.people || {});
    // Names in row order, so the colours of a shared block line up with its rows.
    event.who.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const allDay = !String(e.start).includes('T');
    return {
      ...event, allDay,
      start: allDay ? parseLocal(e.start) : new Date(e.start),
      end: allDay ? parseLocal(e.end) : new Date(e.end),
      where: e.location || '', about: e.description || '',
    };
  });
}

// A shared holiday calendar covers every state. Keeps national days, observances and the named region.
function holidaysFrom(events, region) {
  return events.filter((e) => !region || !/^public holiday in /i.test(e.about) || e.about.includes(region))
    .map((e) => ({ ...e, who: [], what: e.what.replace(/\s*\(regional holiday\)$/i, ''), where: '', holiday: true }));
}

// Events on one day: all-day ones first, then by start time.
function eventsOn(events, day) {
  const next = addDays(day, 1);
  return events.filter((e) => e.start < next && (e.end > day || e.start >= day))
    .sort((a, b) => (Number(b.allDay) - Number(a.allDay)) || a.start - b.start);
}

const shortTime = (date) => formatTime(date).replace(':00', '');

// When the event runs on this day. `style`: 'start' (just the start), 'line' or 'lines'.
function timeOn(e, day, style) {
  const begins = sameDay(e.start, day);
  const ends = e.end <= addDays(day, 1);
  if (e.allDay || (!begins && !ends)) return 'All day';
  if (!begins) return `Until ${formatTime(e.end)}`;
  if (style === 'start') return shortTime(e.start);
  if (!ends || e.end <= e.start) return formatTime(e.start);
  const from = formatTime(e.start);
  const to = formatTime(e.end);
  if (style === 'lines') return `${from}\nto ${to}`;
  return `${from.slice(-2) === to.slice(-2) ? from.slice(0, -3) : from} to ${to}`;
}

function colourFor(who, people) {
  const names = Object.keys(people);
  if (!who.length || (who.length > 2 && who.length === names.length)) return NOBODY_BG;
  if (who.length === 1) return people[who[0]];
  const part = 100 / who.length;
  return `linear-gradient(${who.map((n, i) => `${people[n]} ${i * part}% ${(i + 1) * part}%`).join(',')})`;
}

// Dark text on light colours and white on dark ones. A block shared by people of both kinds follows the first name, where the text starts.
function inkOn(colour) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(colour).trim());
  if (!m) return INK;
  const hex = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.2 ? '#ffffff' : INK;
}

function inkFor(who, people) {
  if (!who.length || (who.length > 2 && who.length === Object.keys(people).length)) return INK;
  return inkOn(people[who[0]]);
}

const whoText = (who, people) => (who.length > 2 && who.length === Object.keys(people).length ? 'All' : who.join(', '));

// Where one day's events go: a row for each person. Events with no name are left out (the week shows them as a chip).
// People who share events get one block across their rows, if the rows touch and have nothing else.
function dayBlocks(events, names) {
  const rowsOf = (e) => e.who.map((n) => names.indexOf(n)).sort((a, b) => a - b);
  const groups = new Map();
  for (const e of events) {
    const rows = rowsOf(e);
    const key = rows.join();
    if (!groups.has(key)) groups.set(key, { rows, events: [] });
    groups.get(key).events.push(e);
  }
  const all = [...groups.values()];
  const alone = (g) => g.rows.every((r, i) => i === 0 || r === g.rows[i - 1] + 1)
    && all.every((other) => other === g || !other.rows.some((r) => g.rows.includes(r)));
  const blocks = all.filter(alone).map((g) => ({ row: g.rows[0], span: g.rows.length, events: g.events }));
  const split = new Map();
  for (const g of all.filter((x) => !alone(x))) {
    for (const row of g.rows) {
      if (!split.has(row)) split.set(row, { row, span: 1, events: [] });
      split.get(row).events.push(...g.events);
    }
  }
  for (const block of split.values()) block.events = events.filter((e) => block.events.includes(e));
  return [...blocks, ...split.values()];
}

// "Home", "Out" or the name of the zone.
function whereabouts(hass, id) {
  const state = id && hass.states[id]?.state;
  if (!state || state === 'unknown' || state === 'unavailable') return '';
  return state === 'home' ? 'Home' : state === 'not_home' ? 'Out' : state;
}

function calendarPage(app, page, settings) {
  const entity = settings.entity || settings.status?.entity || app.config.pages.home?.calendar;
  if (!entity) return basicPage(app, page, settings);
  const people = app.config.people || {};
  const names = Object.keys(people);
  const weather = settings.weather || app.config.pages.home?.forecast;

  const title = h('h1', {});
  const note = h('span', { class: 'mute' });
  const tabs = ['Timeline', 'Week', 'Month'].map((name) => h('button', { type: 'button', onclick: () => view(name) }, name));
  const timeline = h('div', { class: 'cal-timeline' });
  const week = h('div', { class: 'cal-week' });
  const later = h('div', { class: 'cal-later' });
  const laterFoldText = h('span', {}, 'Later');
  const laterFold = h('button', { class: 'cal-fold', type: 'button', 'aria-expanded': 'false', 'aria-label': 'Show what is later', onclick: () => toggleLater() }, icon(CHEVRON, 22), laterFoldText);
  const weekBody = h('div', { class: 'cal-body', 'data-open': 'false' }, week, laterFold, h('div', { class: 'cal-laterbox' }, later));
  const month = h('div', { class: 'cal-month' });
  const sheet = h('div', { class: 'sheet cal-sheet', role: 'dialog' });
  const shade = h('div', { class: 'shade cal-shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);
  const el = h('section', { class: 'page cal', 'aria-label': page.name },
    h('header', {}, title, note, h('div', { class: 'segments' }, tabs)), timeline, weekBody, month, shade);

  let showing = 'Week';
  let events = null;
  let holidays = [];
  let forecast = [];
  let loaded = 0; // first day of the events held
  let failed = false;
  let version = 0;
  let drawn = '';
  let open = null;
  let otherOpen = null; // the day whose other events are listed
  let laterOpen = false;
  let seen;

  const poll = poller(app, async () => {
    const from = mondayOf(new Date());
    const to = addDays(from, 49);
    try {
      events = await loadEvents(app, entity, from, to);
      loaded = from.getTime();
      failed = false;
    } catch (err) { failed = true; console.warn('Tablet Dashboard:', err); }
    // Holidays are extra: the calendar still shows without them.
    if (settings.holidays) {
      try { holidays = holidaysFrom(await loadEvents(app, settings.holidays.entity, from, to), settings.holidays.region); } catch { /* keep the last ones */ }
    }
    version++;
    update();
    return !failed;
  }, 5 * 60000);

  const sky = poller(app, async () => {
    if (!weather) return true;
    const result = await app.hass.callService('weather', 'get_forecasts', { type: 'daily' }, { entity_id: weather }, false, true);
    forecast = result.response[weather].forecast;
    version++;
    update();
    return true;
  }, 30 * 60000);

  function view(name) {
    showing = name;
    if (app.hass) update();
  }

  function close() { open = null; shade.hidden = true; }

  function toggleLater() {
    laterOpen = !laterOpen;
    drawLaterFold();
  }

  function drawLaterFold() {
    setAttr(weekBody, 'data-open', laterOpen);
    setAttr(laterFold, 'aria-expanded', laterOpen);
    setAttr(laterFold, 'aria-label', laterOpen ? 'Hide what is later' : 'Show what is later');
    setText(laterFoldText, laterOpen ? 'Hide' : 'Later');
  }

  function showDay(day) {
    if (otherOpen != null) { otherOpen = null; update(); }
    open = day.getTime();
    drawSheet();
    shade.hidden = false;
  }

  const allEvents = () => [...(events || []), ...holidays];
  const longDay = (d) => `${LONG_DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;

  function drawSheet() {
    const day = new Date(open);
    const list = eventsOn(allEvents(), day);
    sheet.setAttribute('aria-label', longDay(day));
    sheet.replaceChildren(
      h('h2', {}, longDay(day)),
      h('div', { class: 'cal-list' }, list.length ? list.map((e) => {
        const bar = h('span', { class: 'cal-bar' });
        bar.style.background = colourFor(e.who, people);
        return h('div', { class: 'cal-item' }, bar,
          h('div', {}, h('b', {}, timeOn(e, day, 'line')), e.who.length ? ` ${whoText(e.who, people)}` : '', h('div', {}, e.what), e.where ? h('div', { class: 'mute' }, e.where) : null));
      }) : h('p', { class: 'mute' }, 'No events')),
      h('button', { type: 'button', class: 'strong', onclick: close }, 'Close'),
    );
  }

  function opener(cls, day, label, ...children) {
    return h('button', { class: cls, type: 'button', 'aria-label': label, onclick: () => showDay(day) }, ...children);
  }

  function place(node, row, column, span = 1) {
    node.style.gridRow = span > 1 ? `${row} / span ${span}` : String(row);
    node.style.gridColumn = String(column);
    return node;
  }

  function heat(day) {
    const f = forecast.find((x) => sameDay(new Date(x.datetime), day));
    if (f?.temperature == null) return null;
    const max = Math.round(f.temperature);
    return h('span', { class: 'cal-temp', 'data-heat': max >= 38 ? 'high' : max >= 32 ? 'warm' : 'none' }, `${max}°`);
  }

  function block(b, day, today) {
    const many = b.events.length > 1;
    // More than two to a row go on one line each.
    const tight = b.events.length > b.span * 2;
    const shown = b.events.slice(0, b.span * 3);
    const items = shown.map((e) => {
      const item = h('span', { class: 'cal-event' },
        h('b', {}, timeOn(e, day, many ? 'start' : today ? 'line' : 'lines')), h('span', {}, e.what));
      item.style.background = colourFor(e.who, people);
      item.style.color = inkFor(e.who, people);
      return item;
    });
    const more = b.events.length - shown.length;
    const label = `${longDay(day)}: ${b.events.map((e) => e.what).join(', ')}`;
    return opener(`cal-block${many ? ' many' : ''}${tight ? ' tight' : ''}${b.span > 1 ? ' tall' : ''}`, day, label, items, more ? h('span', { class: 'cal-more' }, `+${more} more`) : null);
  }

  function drawWeek(today) {
    const days = Array.from({ length: 7 }, (_, i) => addDays(today, i));
    const perDay = days.map((d) => eventsOn(allEvents(), d));
    // Events with no name sit in a chip under the day, not in a row of their own.
    const others = perDay.map((list) => list.filter((e) => !e.who.length));
    const chips = others.some((list) => list.length);
    const first = chips ? 3 : 2;
    const rows = Math.max(1, names.length);
    week.style.gridTemplateRows = `62px ${chips ? '34px ' : ''}repeat(${rows},minmax(0,1fr))`;
    week.classList.toggle('roomy', rows <= 4);
    const nodes = [];
    days.forEach((d, i) => {
      const head = opener(`cal-day${i === 0 ? ' today' : ''}`, d, longDay(d),
        h('span', {}, i === 0 ? 'Today' : DAYS[d.getDay()], h('b', {}, String(d.getDate()))), heat(d));
      nodes.push(place(head, 1, i + 2));
      if (others[i].length) nodes.push(place(otherChip(d, others[i], i), 2, i + 2));
      const weekend = d.getDay() === 0 || d.getDay() === 6;
      for (let r = 0; r < rows; r++) nodes.push(place(h('div', { class: weekend ? 'cal-slot weekend' : 'cal-slot' }), r + first, i + 2));
      for (const b of dayBlocks(perDay[i].filter((e) => e.who.length), names)) nodes.push(place(block(b, d, i === 0), b.row + first, i + 2, b.span));
    });
    names.forEach((name, r) => {
      const at = h('span', { class: 'cal-at' });
      const lane = historyTap(app, settings.where?.[name], { class: 'cal-lane' }, h('span', {}, name), at);
      lane.style.background = people[name];
      lane.style.color = inkOn(people[name]);
      lane.dataset.person = name;
      nodes.push(place(lane, r + first, 1));
    });
    week.replaceChildren(...nodes);

    const after = addDays(today, 7);
    const next = allEvents().filter((e) => e.start >= after).sort((a, b) => a.start - b.start).slice(0, 6);
    later.replaceChildren(h('h2', {}, 'Later'), ...(next.length ? next.map((e) => {
      const bar = h('span', { class: 'cal-bar' });
      bar.style.background = colourFor(e.who, people);
      return opener('cal-next', addDays(e.start, 0), `${longDay(e.start)}: ${e.what}`, bar,
        h('span', {}, h('span', {}, h('b', {}, `${DAYS[e.start.getDay()]} ${e.start.getDate()}`), ` ${whoText(e.who, people)}`), h('span', { class: 'cal-what' }, e.what)));
    }) : [h('span', { class: 'mute' }, events ? 'Nothing more in the next 5 weeks' : '')]));
    drawLaterFold();
  }

  // A small chip under the day heading. Tap it to list that day's events with no name.
  function otherChip(day, list, column) {
    const isOpen = otherOpen === day.getTime();
    const chip = h('button', { class: 'cal-other', type: 'button', 'aria-expanded': String(isOpen),
      'aria-label': `${list.length} other ${list.length === 1 ? 'event' : 'events'} on ${longDay(day)}`,
      onclick: () => { otherOpen = isOpen ? null : day.getTime(); update(); } },
      `${list.length} other`, icon(CHEVRON, 14));
    const slot = h('div', { class: `cal-otherslot${isOpen ? ' open' : ''}` }, chip);
    if (isOpen) {
      slot.append(h('div', { class: `cal-pop${column >= 4 ? ' edge' : ''}` }, list.map((e) => h('button', { class: 'cal-event', type: 'button', onclick: () => showDay(day) },
        h('b', {}, timeOn(e, day, 'line')), h('span', {}, e.what)))));
    }
    return slot;
  }

  function drawMonth(today) {
    const first = mondayOf(today);
    const cells = Array.from({ length: 28 }, (_, i) => {
      const day = addDays(first, i);
      const list = eventsOn(allEvents(), day);
      const shown = list.length > 4 ? list.slice(0, 3) : list;
      const isToday = sameDay(day, today);
      const number = day.getDate() === 1 ? `1 ${MONTHS[day.getMonth()].slice(0, 3)}` : String(day.getDate());
      return opener(`cal-cell${isToday ? ' today' : ''}${day < today ? ' past' : ''}${list.length > 2 ? ' busy' : ''}`, day, longDay(day),
        h('span', { class: 'cal-date' }, isToday ? `${number} Today` : number),
        shown.map((e) => {
          const chip = h('span', { class: 'cal-chip' }, e.allDay ? null : h('b', {}, `${timeOn(e, day, 'start')} `), e.what);
          chip.style.background = colourFor(e.who, people);
          chip.style.color = inkFor(e.who, people);
          return chip;
        }),
        list.length > shown.length ? h('span', { class: 'cal-more' }, `+${list.length - shown.length} more`) : null);
    });
    month.replaceChildren(...WEEKDAYS.map((d) => h('span', { class: 'cal-dow' }, d)), ...cells);
  }

  function update() {
    // Ask again as soon as the calendar itself changes, and when a new week starts.
    const stamp = app.hass.states[entity]?.last_updated;
    if (seen !== undefined && stamp !== seen) poll.now();
    seen = stamp ?? null;
    const today = addDays(new Date(), 0);
    if (loaded && loaded !== mondayOf(today).getTime()) { loaded = 0; poll.now(); }

    setText(title, MONTHS[today.getMonth()]);
    setText(note, failed ? (events ? 'Not updating' : UNAVAILABLE) : events ? '' : 'Loading');
    tabs.forEach((t) => setAttr(t, 'aria-pressed', t.textContent === showing));
    weekBody.hidden = showing !== 'Week';
    month.hidden = showing !== 'Month';
    timeline.hidden = showing !== 'Timeline';

    // The timeline moves on with the clock.
    const minute = showing === 'Timeline' ? Math.floor(Date.now() / 60000) : '';
    const key = `${showing} ${today.getTime()} ${version} ${minute} ${otherOpen}`;
    if (key !== drawn) {
      drawn = key;
      if (showing === 'Week') drawWeek(today);
      else if (showing === 'Month') drawMonth(today);
      else drawTimeline(timeline, { app, where: settings.where, events: allEvents(), people, now: new Date(), open: showDay });
      if (open != null) drawSheet();
    }
    for (const lane of el.querySelectorAll('[data-person]')) {
      setText(lane.lastChild, whereabouts(app.hass, settings.where?.[lane.dataset.person]));
    }
  }

  return {
    el, update,
    show() { poll.start(); sky.start(); },
    hide() { poll.stop(); sky.stop(); close(); },
    // Back to this week when nobody has touched it for a while.
    idle() { close(); showing = 'Week'; otherOpen = null; laterOpen = false; },
  };
}

// ---- timeline.js
// The Calendar timeline: the next 36 hours running down the page, with a column for each person.
const TIMELINE_HOURS = 36;
const NIGHT_SCALE = 0.35; // hours from 11 pm to 6 am take less room
const SHORTEST = 1; // the least room a block is given, in daytime hours

const isNight = (hour) => hour >= 23 || hour < 6;

// Starts on the hour, at least an hour back, so something just started is still seen.
// place(time) gives how far down it falls, in daytime hours.
function timeScale(now) {
  const from = new Date(now.getTime() - HOUR);
  from.setMinutes(0, 0, 0);
  const hours = Array.from({ length: TIMELINE_HOURS }, (_, i) => new Date(from.getTime() + i * HOUR));
  const sizes = hours.map((d) => (isNight(d.getHours()) ? NIGHT_SCALE : 1));
  const tops = sizes.reduce((all, size) => [...all, all.at(-1) + size], [0]);
  const total = tops.at(-1);
  const to = new Date(from.getTime() + TIMELINE_HOURS * HOUR);
  const place = (time) => {
    const h = Math.max(0, Math.min(TIMELINE_HOURS, (time - from) / HOUR));
    const i = Math.min(TIMELINE_HOURS - 1, Math.floor(h));
    return tops[i] + (h - i) * sizes[i];
  };
  return { from, to, hours, total, place };
}

// Timed events as blocks. People who share one get a single block when their columns
// touch and nothing else of theirs is on then. Events that clash sit side by side.
function timelineBlocks(events, names, scale) {
  const items = events.map((e) => {
    const top = Math.min(scale.place(e.start), scale.total - SHORTEST);
    return {
      e, top, bottom: Math.max(scale.place(e.end), top + SHORTEST),
      columns: e.who.length ? e.who.map((n) => names.indexOf(n)).sort((a, b) => a - b) : [names.length],
    };
  });
  const clash = (a, b) => a.top < b.bottom - 0.01 && b.top < a.bottom - 0.01;
  const blocks = [];
  for (const item of items) {
    const { columns } = item;
    const joined = columns.every((c, i) => i === 0 || c === columns[i - 1] + 1)
      && !items.some((other) => other !== item && clash(item, other) && other.columns.some((c) => columns.includes(c)));
    if (joined) blocks.push({ ...item, column: columns[0], span: columns.length, lane: 0, lanes: 1 });
    else for (const column of columns) blocks.push({ ...item, column, span: 1, lane: 0, lanes: 1 });
  }
  // Within a column, each run of clashing blocks is shared out into lanes.
  for (let column = 0; column <= names.length; column++) {
    let run = [];
    let ends = [];
    const finish = () => { for (const b of run) b.lanes = ends.length; run = []; ends = []; };
    for (const b of blocks.filter((x) => x.column === column).sort((a, b2) => a.top - b2.top)) {
      if (run.length && b.top >= Math.max(...ends) - 0.01) finish();
      let lane = ends.findIndex((end) => b.top >= end - 0.01);
      if (lane < 0) lane = ends.length;
      ends[lane] = b.bottom;
      b.lane = lane;
      run.push(b);
    }
    finish();
  }
  return blocks;
}

// "today 3:30 pm" is just the time; later days are named.
function whenText(time, now) {
  if (sameDay(time, now)) return shortTime(time);
  return `${sameDay(time, addDays(now, 1)) ? 'tomorrow' : DAYS[time.getDay()]} ${shortTime(time)}`;
}

// Whether someone is free now, and until when. All-day events don't count.
function freeText(events, name, now, to) {
  const mine = events.filter((e) => !e.allDay && e.who.includes(name) && e.end > now).sort((a, b) => a.start - b.start);
  if (mine.length && mine[0].start <= now) {
    let end = mine[0].end;
    for (const e of mine) if (e.start <= end && e.end > end) end = e.end;
    return `Busy until ${whenText(end, now)}`;
  }
  return mine.length && mine[0].start < to ? `Free until ${whenText(mine[0].start, now)}` : 'Free';
}

// Draws into `el`. `open(day)` shows that day in full.
function drawTimeline(el, { app, where, events, people, now, open }) {
  const names = Object.keys(people);
  const scale = timeScale(now);
  const inView = events.filter((e) => e.start < scale.to && (e.end > scale.from || e.start >= scale.from));
  const timed = inView.filter((e) => !e.allDay);
  const allDay = inView.filter((e) => e.allDay);
  const other = inView.some((e) => !e.who.length);
  const columns = names.length + (other ? 1 : 0);
  const percent = (units) => `${(units / scale.total * 100).toFixed(3)}%`;
  const across = (units) => `${(units / Math.max(1, columns) * 100).toFixed(3)}%`;
  const dayName = (d) => (sameDay(d, now) ? 'Today' : sameDay(d, addDays(now, 1)) ? 'Tomorrow' : LONG_DAYS[d.getDay()]);

  const heads = [...names, ...(other ? [null] : [])].map((name) => {
    const head = historyTap(app, where?.[name], { class: 'tl-head' }, h('b', {}, name || 'Other'),
      name ? h('span', { class: 'tl-free' }, freeText(events, name, now, scale.to)) : null,
      name ? h('span', { class: 'tl-at' }) : null);
    head.style.background = name ? people[name] : NOBODY_BG;
    head.style.color = name ? inkOn(people[name]) : INK;
    if (name) head.dataset.person = name;
    return head;
  });

  // All-day events sit above the hours, so they don't hide when someone is free.
  const days = [...new Set(scale.hours.map((d) => addDays(d, 0).getTime()))].map((t) => new Date(t));
  const band = [...names, ...(other ? [null] : [])].map((name) => {
    const chips = days.flatMap((day) => eventsOn(allDay, day)
      .filter((e) => (name ? e.who.includes(name) : !e.who.length))
      .map((e) => ({ e, day })));
    // An event over several days is listed once.
    const once = chips.filter((c, i) => chips.findIndex((x) => x.e === c.e) === i);
    return h('div', { class: 'tl-cell' }, once.slice(0, 2).map(({ e, day }) => {
      const chip = h('button', { class: 'tl-chip', type: 'button', onclick: () => open(day) }, h('b', {}, `${dayName(day)} `), e.what);
      chip.style.background = colourFor(e.who, people);
      chip.style.color = inkFor(e.who, people);
      return chip;
    }), once.length > 2 ? h('button', { class: 'tl-more', type: 'button', onclick: () => open(once[2].day) }, `+${once.length - 2}`) : null);
  });

  const axis = h('div', { class: 'tl-axis' });
  const grid = h('div', { class: 'tl-grid' });
  scale.hours.forEach((time, i) => {
    const hour = time.getHours();
    const top = percent(scale.place(time));
    if (isNight(hour)) {
      const shade = h('div', { class: 'tl-night' });
      shade.style.top = top;
      shade.style.height = percent(NIGHT_SCALE);
      grid.append(shade);
    }
    const midnight = hour === 0;
    if (i && (midnight || (!isNight(hour) && hour % 2 === 0))) {
      const label = h('span', { class: midnight ? 'tl-hour day' : 'tl-hour' }, midnight ? `${DAYS[time.getDay()]} ${time.getDate()}` : shortTime(time));
      const line = h('div', { class: midnight ? 'tl-line day' : 'tl-line' });
      label.style.top = line.style.top = top;
      axis.append(label);
      grid.append(line);
    }
  });
  for (let c = 1; c < columns; c++) {
    const rule = h('div', { class: 'tl-rule' });
    rule.style.left = across(c);
    grid.append(rule);
  }
  for (const b of timelineBlocks(timed, names, scale)) {
    const size = b.bottom - b.top;
    const time = shortTime(b.e.start);
    const node = h('button', { class: size < 1.8 ? 'tl-event short' : 'tl-event', type: 'button', 'aria-label': `${time} ${b.e.what}`, onclick: () => open(addDays(b.e.start < scale.from ? scale.from : b.e.start, 0)) },
      h('b', {}, size < 1.8 ? time : timeOn(b.e, addDays(b.e.start, 0), 'line')), h('span', {}, b.e.what),
      size >= 3 && b.e.where ? h('span', { class: 'tl-where' }, b.e.where) : null);
    // Across a shared block the colours run sideways, to match the columns.
    const colour = colourFor(b.e.who, people);
    node.style.background = b.span > 1 ? colour.replace('linear-gradient(', 'linear-gradient(90deg,') : colour;
    node.style.color = inkFor(b.e.who, people);
    node.style.top = percent(b.top);
    node.style.height = percent(size);
    node.style.left = across(b.column + b.lane * b.span / b.lanes);
    node.style.width = across(b.span / b.lanes);
    grid.append(node);
  }
  const line = h('div', { class: 'tl-now' });
  line.style.top = percent(scale.place(now));
  grid.append(line);

  el.style.setProperty('--columns', Math.max(1, columns));
  el.replaceChildren(h('div', { class: 'tl-row' }, h('span', {}), heads),
    ...(allDay.length ? [h('div', { class: 'tl-row' }, h('span', { class: 'tl-label' }, 'All day'), band)] : []),
    h('div', { class: 'tl-body' }, axis, grid));
}

// ---- energy-data.js
// Numbers behind the Energy page: recorded history, the rest of the day's forecast, and prices.
const SLOT = 5 * 60000; // Home Assistant keeps 5-minute statistics for about 10 days
const POWER = ['solar', 'load', 'buy', 'sell', 'charge', 'discharge'];

const midnight = (time, days = 0) => { const d = new Date(time); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime(); };
const slotOfDay = (time) => { const d = new Date(time); return d.getHours() * 12 + Math.floor(d.getMinutes() / 5); };

function statistics(hass, ids, start, end, period) {
  return hass.callWS({
    type: 'recorder/statistics_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(),
    statistic_ids: [...new Set(ids)], period, types: ['mean'], units: { power: 'kW' },
  });
}

// One day as a list of 5-minute readings. A slot with nothing recorded stays empty.
async function loadDay(hass, s, start, now) {
  const end = midnight(start, 1);
  const rows = await statistics(hass, [...POWER, 'battery'].map((k) => s[k]), start, Math.min(end, now), '5minute');
  const slots = Array.from({ length: Math.round((end - start) / SLOT) }, () => null);
  for (const key of [...POWER, 'battery']) {
    for (const row of rows[s[key]] || []) {
      const i = Math.floor((new Date(row.start).getTime() - start) / SLOT);
      if (row.mean != null && i >= 0 && i < slots.length) (slots[i] ??= {})[key] = row.mean;
    }
  }
  return { start, end, slots };
}

// The last week of house use: the average at each time of day, and each day's total in kWh.
async function loadWeek(hass, s, now) {
  const from = midnight(now, -7);
  const rows = (await statistics(hass, [s.load], from, midnight(now), 'hour'))[s.load] || [];
  const sum = Array(288).fill(0);
  const count = Array(288).fill(0);
  const days = Array.from({ length: 7 }, (_, i) => ({ start: midnight(from, i), kwh: 0, hours: 0 }));
  for (const row of rows) {
    if (row.mean == null) continue;
    const t = new Date(row.start).getTime();
    const first = slotOfDay(t);
    for (let i = first; i < first + 12; i++) { sum[i % 288] += row.mean; count[i % 288]++; }
    const day = days.find((d) => t >= d.start && t < midnight(d.start, 1));
    if (day) { day.kwh += row.mean; day.hours++; }
  }
  return {
    typical: rows.length ? sum.map((v, i) => (count[i] ? v / count[i] : null)) : null,
    // A day with more than a couple of hours missing has no total.
    days: days.map((d) => ({ start: d.start, kwh: d.hours >= 22 ? d.kwh / d.hours * 24 : null })),
  };
}

// Weather as it was, then as forecast: [{ at, condition, rain }], oldest first. `rain` (mm an hour) comes from the
// rain sensor's history, so it is only there for the past, and only with a rain sensor.
async function loadWeather(hass, id, now, rain) {
  if (!id) return [];
  const past = hass.callWS({ type: 'history/history_during_period', start_time: new Date(midnight(now, -1)).toISOString(), end_time: new Date(now).toISOString(), entity_ids: rain ? [id, rain] : [id], minimal_response: true, no_attributes: true, significant_changes_only: false })
    .then((r) => {
      const read = (key) => (r[key] || []).map((x) => ({ at: (x.lu ?? x.lc) * 1000, ...(key === id ? { condition: x.s } : { rain: rainRate(x.s, hass.states[rain]?.attributes.unit_of_measurement) }) }));
      if (!rain) return read(id);
      let last = { rain: 0 };
      return [...read(id), ...read(rain)].sort((a, b) => a.at - b.at).map((x) => (last = { ...last, ...x }));
    });
  const next = hass.callService('weather', 'get_forecasts', { type: 'hourly' }, { entity_id: id }, false, true)
    .then((r) => r.response[id].forecast.map((f) => ({ at: Date.parse(f.datetime), condition: f.condition })).filter((f) => f.at > now));
  const parts = await Promise.all([past, next].map((p) => p.catch(() => [])));
  return parts.flat().filter((w) => CONDITIONS[w.condition]).sort((a, b) => a.at - b.at);
}

function weatherAt(list, time) { // { condition, rain }
  let found = list[0];
  for (const w of list) { if (w.at > time) break; found = w; }
  return { condition: found?.condition, rain: found?.rain };
}

// Power for one moment, with below zero meaning out of the battery or in from the grid.
function flowOf(r) {
  const less = (a, b) => (a == null || b == null ? null : a - b);
  return { solar: r?.solar ?? null, house: r?.load ?? null, battery: less(r?.charge, r?.discharge), grid: less(r?.sell, r?.buy), level: r?.battery ?? null };
}

// kWh over a day so far. Small gaps are filled with the average; big ones mean no answer.
function energyOf(day, key, now) {
  const past = day.slots.slice(0, Math.floor((Math.min(now, day.end) - day.start) / SLOT));
  const known = past.map((r) => r?.[key]).filter((v) => v != null);
  if (!known.length || known.length < past.length * 0.9 - 2) return null;
  return known.reduce((a, b) => a + b, 0) / known.length * past.length * SLOT / HOUR;
}

// Solar forecast in kW at a moment, from half-hour figures given by the forecast sensors.
function solarForecast(hass, ids) {
  const points = (ids || []).slice(0, 3).flatMap((id) => hass.states[id]?.attributes.detailedForecast || [])
    .map((f) => ({ at: Date.parse(f.period_start) + 15 * 60000, kw: f.pv_estimate })).filter((p) => Number.isFinite(p.at) && p.kw != null).sort((a, b) => a.at - b.at);
  return (time) => {
    const i = points.findIndex((p) => p.at >= time);
    if (i < 0) return null;
    const b = points[i];
    const a = points[i - 1];
    return !a || b.at - a.at > HOUR ? (b.at - time > HOUR ? null : b.kw) : a.kw + (b.kw - a.kw) * (time - a.at) / (b.at - a.at);
  };
}

// The forecast's solar for today up to a moment, in kWh, from its half-hour figures.
function solarSoFar(hass, id, now) {
  const list = hass.states[id]?.attributes.detailedForecast;
  if (!Array.isArray(list)) return null;
  let total = 0;
  let any = false;
  for (const f of list) {
    const at = Date.parse(f.period_start);
    if (!Number.isFinite(at) || f.pv_estimate == null || midnight(at) !== midnight(now)) continue;
    any = true;
    total += f.pv_estimate * Math.max(0, Math.min(30 * 60000, now - at)) / HOUR;
  }
  return any ? total : null;
}

// Each solar array's power through today: { id: [[time, value]] }. Arrays without
// recorded statistics are read from the state history instead, in 5-minute steps.
async function loadArrays(hass, arrays, start, now) {
  const ids = [...new Set(arrays.map((a) => a.power || a.entity))];
  const stats = await statistics(hass, ids, start, now, '5minute');
  const out = {};
  const rest = [];
  for (const id of ids) {
    const rows = (stats[id] || []).filter((r) => r.mean != null);
    const unit = hass.states[id]?.attributes.unit_of_measurement;
    const scale = unit === 'W' ? 0.001 : unit === 'MW' ? 1000 : 1; // power is drawn in kW, as the readings above it are
    if (rows.length) out[id] = rows.map((r) => [new Date(r.start).getTime() + SLOT / 2, r.mean * scale]);
    else rest.push(id);
  }
  if (!rest.length) return out;
  const found = await hass.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(now).toISOString(), entity_ids: rest, minimal_response: true, no_attributes: true, significant_changes_only: false });
  for (const id of rest) {
    const unit = hass.states[id]?.attributes.unit_of_measurement;
    const scale = unit === 'W' ? 0.001 : unit === 'MW' ? 1000 : 1;
    const changes = (found[id] || []).map((x) => [(x.lu ?? x.lc) * 1000, Number(x.s)]);
    const points = [];
    let i = 0;
    let value = null;
    for (let t = start + SLOT / 2; t < now; t += SLOT) {
      while (i < changes.length && changes[i][0] <= t) { value = Number.isFinite(changes[i][1]) ? changes[i][1] * scale : null; i++; }
      points.push([t, value]);
    }
    out[id] = points;
  }
  return out;
}

// Runs the battery forward: solar covers the house, then the battery, and the rest goes to the grid.
// The card's own forecast, redone to follow the advice sensor's, so every screen shows the same
// battery. `series` is the sensor's points, each at the end of its half-hour, with the house and
// solar kW it expected when it gives them. Past the last point the battery carries on from it.
function follow(list, series, { level, now, capacity, reserve }) {
  const points = series.filter((p) => p.pct != null && p.at > now);
  if (!points.length || level == null) return list;
  const floor = reserve / capacity * 100;
  const path = [{ at: now, pct: level }, ...points];
  const end = path.at(-1).at;
  let i = 1;
  let own = level;
  let shown = level;
  return list.map((r) => {
    const t = r.at + SLOT;
    while (i < path.length - 1 && path[i].at < t) i++;
    const a = path[i - 1];
    const b = path[i];
    const within = t <= end;
    shown = within ? a.pct + (b.pct - a.pct) * Math.max(0, Math.min(1, (t - a.at) / (b.at - a.at)))
      : Math.max(floor, Math.min(100, shown + r.battery - own));
    own = r.battery;
    const load = (within ? b.load : null) ?? r.load;
    const solar = (within ? b.solar : null) ?? r.solar;
    // Spare solar charges until full and then exports; a shortfall uses the battery down to the reserve, then the grid.
    const spare = solar - load;
    const charge = spare > 0 && shown < 99.5 ? spare : 0;
    const discharge = spare < 0 && shown > floor + 0.5 ? -spare : 0;
    return { ...r, load, solar, charge, discharge, sell: spare > 0 ? spare - charge : 0, buy: spare < 0 ? -spare - discharge : 0, battery: shown };
  });
}

function project({ from, to, level, solarAt, typical, capacity, reserve, standby }) {
  const out = [];
  let stored = level / 100 * capacity;
  for (let at = from; at < to; at += SLOT) {
    const solar = solarAt(at + SLOT / 2);
    const load = typical[slotOfDay(at)];
    if (solar == null || load == null) break;
    const spare = (solar - load - standby) * SLOT / HOUR;
    const next = spare > 0 ? Math.max(stored, Math.min(capacity, stored + spare)) : Math.min(stored, Math.max(reserve, stored + spare));
    const battery = (next - stored) * HOUR / SLOT;
    const grid = solar - load - standby - battery;
    stored = next;
    out.push({ at, solar, load, charge: Math.max(0, battery), discharge: Math.max(0, -battery), sell: Math.max(0, grid), buy: Math.max(0, -grid), battery: stored / capacity * 100 });
  }
  return out;
}

// A price in cents for each half hour of the next 24 hours. `field` is the
// forecast's price: per_kwh is what is paid, spot_per_kwh the wholesale price.
function priceBars(forecasts, now, field = 'spot_per_kwh') {
  const half = 30 * 60000;
  const groups = new Map();
  for (const f of Array.isArray(forecasts) ? forecasts : []) {
    const at = Date.parse(f.start_time);
    if (!(Date.parse(f.end_time) > now) || !(at < now + DAY) || f[field] == null) continue;
    const key = Math.floor(at / half) * half;
    groups.set(key, [...(groups.get(key) || []), f[field] * 100]);
  }
  return [...groups].sort((a, b) => a[0] - b[0]).map(([at, list]) => ({ at, cents: list.reduce((a, b) => a + b, 0) / list.length }));
}

function money(cents) {
  const n = Math.round(cents);
  const sign = n < 0 ? '−' : '';
  return Math.abs(n) >= 100 ? `${sign}$${(Math.abs(n) / 100).toFixed(2)}` : `${sign}${Math.abs(n)}c`;
}

// ---- energy.js
// The Energy page: the house with its energy lines, a replay of the day, and tabs of figures.
const CHART = { width: 704, height: 150, top: 10 };
const ENERGY_TABS = { solar: 'Solar', battery: 'Battery', use: 'Use' };
const PANEL_W = 346; // the tab panel's inside width
const SHEET_W = 536; // a pop-up's inside width
const ARRAY_COLOURS = ['use', 'solar', 'bat', 'mute'];
const BANDS = [[40, 'good', 'Over 40 kWh'], [20, 'fair', '20 to 40 kWh'], [-Infinity, 'low', 'Under 20 kWh']]; // daily solar, kWh

const shortHour = (time) => { const t = new Date(time).getHours(); return `${t % 12 || 12} ${t < 12 ? 'am' : 'pm'}`; };
const kwh = (n) => (n == null ? 'No data' : `${n.toFixed(1)} kWh`);
const kw = (n) => (n == null ? '–' : `${n.toFixed(1)} kW`);
const signed = (n) => `${n > 0.05 ? '+' : n < -0.05 ? '−' : ''}${Math.abs(n).toFixed(1)}`;
// Forecasts are whole numbers: a decimal place claims more than a forecast knows.
const kwhWhole = (n) => (n == null ? 'No data' : `${Math.round(n)} kWh`);
const signedWhole = (n) => { const r = Math.round(n); return `${r > 0 ? '+' : r < 0 ? '−' : ''}${Math.abs(r)}`; };
const round1 = (n) => (n == null ? null : Math.round(n * 10) / 10);
const bandOf = (value) => BANDS.find(([from]) => value >= from);

function figure(app, id, big, small) { return historyTap(app, id, { class: 'en-figure' }, h('div', { class: 'en-big' }, big), h('div', { class: 'mute' }, small)); }
function factRows(app, list) { return h('div', { class: 'en-rows' }, list.map(([name, value, id]) => historyTap(app, id, { class: 'en-row' }, h('span', { class: 'mute' }, name), h('b', {}, value)))); }

// Scales for a small chart over time: x across `width`, y from `low` to `high` up `height`.
function chartScale({ from, to, width, height, low = 0, high, top = 8 }) {
  const x = (t) => (t - from) / (to - from) * width;
  const y = (v) => height - (Math.max(low, Math.min(high, v)) - low) / (high - low) * (height - top);
  // A line through [[time, value]], broken where a value is missing.
  const path = (points) => {
    let d = '';
    let pen = false;
    for (const [t, v] of points) {
      if (v == null || t < from || t > to) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${x(t).toFixed(1)} ${y(v).toFixed(1)}`;
      pen = true;
    }
    return d;
  };
  return { x, y, path };
}

// A smooth line through [[x, y]] points (null breaks it), using monotone curves so it never overshoots.
// With `base`, the shape is closed down to that y, for a filled area.
function smoothPath(points, base) {
  const runs = [];
  let run = [];
  for (const p of points) { if (p) run.push(p); else if (run.length) { runs.push(run); run = []; } }
  if (run.length) runs.push(run);
  let d = '';
  for (const r of runs) {
    if (r.length < 2) continue;
    const n = r.length;
    const slope = r.slice(1).map((p, i) => (p[1] - r[i][1]) / (p[0] - r[i][0]));
    const m = r.map((_p, i) => (i === 0 ? slope[0] : i === n - 1 ? slope[n - 2] : slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2));
    let part = `M${r[0][0].toFixed(1)} ${r[0][1].toFixed(1)}`;
    for (let i = 0; i < n - 1; i++) {
      const dx = (r[i + 1][0] - r[i][0]) / 3;
      part += `C${(r[i][0] + dx).toFixed(1)} ${(r[i][1] + m[i] * dx).toFixed(1)} ${(r[i + 1][0] - dx).toFixed(1)} ${(r[i + 1][1] - m[i + 1] * dx).toFixed(1)} ${r[i + 1][0].toFixed(1)} ${r[i + 1][1].toFixed(1)}`;
    }
    if (base != null) part += `L${r[n - 1][0].toFixed(1)} ${base}L${r[0][0].toFixed(1)} ${base}Z`;
    d += part;
  }
  return d;
}

// Hour labels every `every` hours, kept clear of the edges.
function hourMarks(from, to, every, x, width, y) {
  const out = [];
  for (let t = nextHour(from); t < to; t += HOUR) {
    const at = x(t);
    if (new Date(t).getHours() % every === 0 && at > 24 && at < width - 24) out.push(svg('text', { x: at.toFixed(1), y, class: 'en-axis', 'text-anchor': 'middle' }, shortHour(t)));
  }
  return out;
}

const chartLine = (d, colour, width = 3, dash = '') => (d ? svg('path', { d, fill: 'none', 'stroke-width': width, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': dash || 'none', style: `stroke:${colour}` }) : null);
const keyItem = (cls, colour, text) => { const i = h('i', { class: cls }); if (colour) i.style.background = colour; return h('span', { class: 'adv-key' }, i, text); };

function energyPage(app, page, settings) {
  const home = app.config.pages.home || {};
  const source = home.energy;
  if (!source) return basicPage(app, page, settings);
  const capacity = settings.battery_kwh;
  const state = { day: 'today', at: null, tab: 'solar', battery: 'ahead' }; // at: the moment being replayed, or null for now
  let today = null;
  let yesterday = null;
  let week = null; // { typical, days }
  let weekFor = 0;
  let arrayData = null;
  let whole = false;
  let weather = [];
  let failed = false;
  let version = 0;
  let playing = 0;

  // ---- Data
  const history = poller(app, async () => {
    const now = Date.now();
    const start = midnight(now);
    try {
      const [a, b, c] = await Promise.all([
        loadDay(app.hass, source, start, now),
        whole && yesterday?.start === midnight(now, -1) ? yesterday : loadDay(app.hass, source, midnight(now, -1), now),
        weekFor === start ? week : loadWeek(app.hass, source, now),
      ]);
      [today, yesterday, week, weekFor, failed] = [a, b, c, start, false];
      // Soon after midnight yesterday's last few minutes may not be recorded yet, so read it again next time.
      whole = now - start > 15 * 60000;
    } catch (err) { console.warn('Tablet Dashboard:', err); failed = true; }
    version++;
    update();
    return !failed;
  }, SLOT);
  const skies = poller(app, async () => { weather = await loadWeather(app.hass, home.weather, Date.now(), home.rain); update(); return weather.length > 0 || !home.weather; }, 15 * 60000, 60000);

  const adviceAttrs = () => { const s = app.config.advice; return s && !problem(app.hass, s.entity) ? app.hass.states[s.entity].attributes : null; };

  // The rest of today, and the battery up to 8 am, following the advice sensor's forecast when it has one.
  // Worked out again every 5 minutes or when either forecast changes.
  let ahead = { key: '', list: [], until: 0, made: 0 };
  function forecast() {
    const { hass } = app;
    const now = Date.now();
    const from = Math.floor(now / SLOT) * SLOT;
    const level = numberOf(hass, source.battery);
    const ids = settings.forecast || [];
    const key = JSON.stringify([from, version, level == null ? null : Math.round(level), ids.map((id) => hass.states[id]?.last_updated)]);
    const sensor = hass.states[app.config.advice?.entity];
    if (key === ahead.key && sensor === ahead.sensor) return ahead;
    const eight = [0, 1].map((d) => new Date(midnight(now, d)).setHours(8)).find((t) => t - now > 6 * HOUR) ?? new Date(midnight(now, 1)).setHours(8);
    const typical = week?.typical;
    let list = typical && capacity && level != null && ids.length
      ? project({ from, to: Math.max(eight, midnight(now, 1)), level, solarAt: solarForecast(hass, ids), typical, capacity, reserve: settings.reserve_kwh ?? 0, standby: settings.standby_kw ?? 0.1 }) : [];
    const a = adviceAttrs();
    const series = a ? adviceSeries(a) : [];
    // `later` is the rest of today, after the sensor's own forecast ends.
    if (series.length >= 2) list = follow(list, [...series, ...adviceSeries({ forecast: a.later })], { level, now, capacity, reserve: settings.reserve_kwh ?? 0 });
    // `made` changes each time the list does, so the day chart knows to redraw.
    ahead = { key, sensor, list, until: eight, made: ahead.made + 1 };
    return ahead;
  }

  const dayStart = () => midnight(Date.now(), state.day === 'today' ? 0 : -1);
  const dayEnd = () => midnight(dayStart(), 1);
  const recorded = () => { const d = state.day === 'today' ? today : yesterday; return d?.start === dayStart() ? d : null; };

  // A reading for one moment: recorded, else forecast.
  function reading(time) {
    const now = Date.now();
    if (time > now) { const { list } = forecast(); return list[Math.floor((time - list[0]?.at) / SLOT)] || null; }
    const slots = recorded()?.slots;
    const i = Math.floor((time - dayStart()) / SLOT);
    // The newest few minutes aren't recorded yet.
    return slots?.[i] || (now - time < 4 * SLOT ? slots?.slice(Math.max(0, i - 4), i).reverse().find(Boolean) : null) || null;
  }

  // ---- House
  // Today's totals under the labels on the picture: solar from solar_today unless set, battery from charged_today and discharged_today.
  const totals = { solar: settings.solar_today, charged: settings.charged_today, discharged: settings.discharged_today, ...(settings.today || {}) };
  const scene = createScene(app, { ...home, front_lights: null, today: Object.values(totals).some(Boolean) ? totals : null });
  const when = h('div', { class: 'en-when' });
  const title = h('div', { class: 'scene-title' }, h('h1', {}, page.name), when);

  // ---- Day chart
  const drawing = svg('svg', { class: 'en-chart', viewBox: `0 0 ${CHART.width} 176`, role: 'img', 'aria-label': 'Solar, house use and battery level through the day' });
  const cursor = svg('path', { 'stroke-width': 3, style: 'stroke:var(--ink)' });
  const scrub = h('input', { type: 'range', class: 'scrub', min: 0, step: 1, 'aria-label': 'Time of day', oninput: () => { state.at = dayStart() + scrub.value * SLOT; stop(); } });
  const other = h('button', { class: 'quick', type: 'button', onclick: () => { stop(); pickDay(state.day === 'today' ? 'yesterday' : 'today'); } }, 'Yesterday');
  const play = h('button', { class: 'quick', type: 'button', onclick: () => (playing ? stop() : start()) });
  const nowButton = h('button', { class: 'quick', type: 'button', onclick: () => { stop(); reset(); } }, 'Now');
  const note = h('div', { class: 'en-note mute' });
  // The chart's key opens the history of each line.
  const key = (name, colour, id) => { const dash = h('i', {}); dash.style.background = `var(--${colour})`; return historyTap(app, id, { class: 'en-key', 'aria-label': `${name} history` }, dash, name); };

  function reset() { state.day = 'today'; state.at = null; if (app.hass) update(); }
  function pickDay(day) {
    state.day = day;
    const clock = new Date();
    state.at = day === 'today' ? null : new Date(dayStart()).setHours(clock.getHours(), clock.getMinutes(), 0, 0);
    update();
  }
  function stop() { clearInterval(playing); playing = 0; if (app.hass) update(); }
  // The whole day in about 24 seconds.
  function start() {
    const last = dayEnd() - SLOT;
    if (state.at == null || state.at >= last) state.at = dayStart();
    playing = setInterval(() => {
      if (!app.connected || document.hidden) return stop();
      state.at = Math.min(dayEnd() - SLOT, state.at + SLOT);
      if (state.at >= dayEnd() - SLOT) stop(); else update();
    }, 83);
    update();
  }

  let drawn = '';
  function drawChart() {
    const from = dayStart();
    const to = dayEnd();
    const past = recorded()?.slots || [];
    const next = state.day === 'today' ? forecast().list.filter((r) => r.at < to) : [];
    const id = JSON.stringify([from, version, failed, next.length, state.day === 'today' && ahead.made]);
    if (id === drawn) return;
    drawn = id;
    const x = (t) => (t - from) / (to - from) * CHART.width;
    const all = [...past.filter(Boolean), ...next];
    const most = Math.max(4, ...all.flatMap((r) => [r.solar ?? 0, r.load ?? 0]));
    const y = (v, of) => CHART.height - v / of * (CHART.height - CHART.top);
    const base = CHART.height;
    const line = (points, name, of) => {
      let d = '';
      let pen = false;
      for (const [t, r] of points) {
        const v = r?.[name];
        if (v == null) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'}${x(t).toFixed(1)} ${y(v, of).toFixed(1)}`;
        pen = true;
      }
      return d;
    };
    const before = past.map((r, i) => [from + (i + 0.5) * SLOT, r]);
    // The forecast carries on from the last reading.
    const last = before.filter(([, r]) => r).pop();
    const after = next.length ? [...(last && next[0].at - last[0] < 4 * SLOT ? [last] : []), ...next.map((r) => [r.at + SLOT / 2, r])] : [];
    const parts = [];
    const scale = [];
    const sun = before.filter(([, r]) => r?.solar != null);
    if (sun.length) parts.push(svg('path', { d: `M${x(sun[0][0]).toFixed(1)} ${base}${sun.map(([t, r]) => `L${x(t).toFixed(1)} ${y(r.solar, most).toFixed(1)}`).join('')}V${base}Z`, style: 'fill:var(--solarfill)' }));
    for (let kw = 5; kw < most; kw += 5) {
      parts.push(svg('path', { d: `M0 ${y(kw, most).toFixed(1)}H${CHART.width}`, style: 'stroke:var(--line)' }));
      scale.push(svg('text', { x: 0, y: (y(kw, most) + 5).toFixed(1), class: 'en-axis en-scale' }, `${kw} kW`));
    }
    for (const [name, of, colour] of [['solar', most, 'solar'], ['load', most, 'use'], ['battery', 100, 'bat']]) {
      for (const [points, dash] of [[before, ''], [after, '3 6']]) {
        const d = line(points, name, of);
        if (d) parts.push(svg('path', { d, fill: 'none', 'stroke-width': name === 'battery' ? 3 : 2.5, 'stroke-linejoin': 'round', 'stroke-dasharray': dash || 'none', style: `stroke:var(--${colour})` }));
      }
    }
    parts.push(svg('path', { d: `M0 ${base}H${CHART.width}`, style: 'stroke:var(--line)' }));
    for (const hour of [0, 6, 12, 18, 24]) {
      const t = hour === 24 ? to : new Date(from).setHours(hour);
      parts.push(svg('text', { x: x(t).toFixed(1), y: 171, class: 'en-axis', 'text-anchor': hour === 0 ? 'start' : hour === 24 ? 'end' : 'middle' }, shortHour(t)));
    }
    drawing.replaceChildren(...parts, ...scale, cursor);
    setText(note, failed ? (all.length ? 'History not updating' : 'History unavailable') : all.length ? '' : recorded() ? 'Nothing recorded' : 'Loading');
  }

  // ---- Figures. Each tab gives plain values first, and is only drawn again when they change.
  const missing = (id) => problem(app.hass, id) || 'No data';
  const reservePct = () => (capacity ? (settings.reserve_kwh ?? 0) / capacity * 100 : 0);

  // Recorded battery levels from yesterday morning to now, as [[time, %]].
  function batteryPast(from, every) {
    const out = [];
    for (const day of [yesterday, today]) {
      (day?.slots || []).forEach((r, i) => {
        const t = day.start + (i + 0.5) * SLOT;
        if (t >= from && i % every === 0 && r?.battery != null) out.push([t, round1(r.battery)]);
      });
    }
    return out;
  }

  const TABS = {
    solar: {
      ready: () => settings.solar_today,
      read() {
        const { hass } = app;
        const now = Date.now();
        const ids = settings.forecast || [];
        return {
          now: round1(kilowatts(hass, source.solar)), nowWhy: missing(source.solar),
          made: round1(numberOf(hass, settings.solar_today)), why: missing(settings.solar_today),
          expect: round1(numberOf(hass, ids[0])), soFar: ids[0] ? round1(solarSoFar(hass, ids[0], now)) : null,
          days: ids.slice(1).map((id, i) => ({ id, day: i === 0 ? 'Tomorrow' : DAYS[new Date(midnight(now, i + 1)).getDay()], value: round1(numberOf(hass, id)) })),
          arrays: arrayList(),
        };
      },
      draw({ now, nowWhy, made, why, expect, soFar, days, arrays }) {
        const ids = settings.forecast || [];
        const out = [h('div', { class: 'en-pair' },
          figure(app, source.solar, now == null ? nowWhy : kw(now), 'solar now'),
          figure(app, settings.solar_today, made == null ? why : kwh(made), 'today so far'))];
        if (expect != null) {
          // Today's total as a bar inside the day's forecast, with a mark where the forecast says it should be by now.
          const track = h('span', { class: 'en-track en-progress-track', 'aria-hidden': 'true' });
          const fill = h('span', {});
          fill.style.width = `${Math.min(100, (made ?? 0) / Math.max(expect, 0.1) * 100).toFixed(1)}%`;
          fill.style.background = 'var(--solar)';
          track.append(fill);
          if (soFar != null) { const mark = h('i', { class: 'en-due' }); mark.style.left = `${Math.min(100, soFar / Math.max(expect, 0.1) * 100).toFixed(1)}%`; track.append(mark); }
          const gap = made != null && soFar != null ? made - soFar : null;
          out.push(historyTap(app, ids[0], { class: 'en-progress', 'aria-label': `Forecast ${kwhWhole(expect)} today${gap == null ? '' : `, ${signedWhole(gap)} kWh against forecast so far`}. Forecast history` },
            h('div', { class: 'en-row' }, h('span', { class: 'mute' }, 'Forecast today'), h('b', {}, kwhWhole(expect))), track,
            gap == null ? null : h('div', { class: 'en-row' }, h('span', { class: 'mute' }, 'Against forecast so far'), h('b', { class: gap <= -0.5 ? 'en-behind' : '' }, `${signedWhole(gap)} kWh`))));
        }
        if (days.length) {
          // Bars: tomorrow widest, narrowing further out as the forecast is less certain. Colour by band.
          const H = 140;
          const top = Math.max(50, ...days.map((d) => d.value ?? 0)) * 1.05;
          const widths = [3, 2.4, 1.9, 1.5, 1.2, 1, 0.85];
          const sizes = [20, 18, 16, 15, 14, 13, 13];
          const lines = [20, 40].map((kwhAt) => { const el = h('i', { class: 'en-fc-line', 'aria-hidden': 'true' }); el.style.bottom = `${(30 + kwhAt / top * H).toFixed(1)}px`; return el; });
          out.push(h('h2', {}, 'Solar forecast'), h('div', { class: 'en-fc' }, ...lines, days.map((d, i) => {
            const [, cls, word] = d.value == null ? [0, 'none', 'No forecast'] : bandOf(d.value);
            const bar = h('span', { class: `en-fc-bar band-${cls}`, 'aria-hidden': 'true' });
            bar.style.height = `${d.value == null ? 0 : Math.max(3, d.value / top * H).toFixed(1)}px`;
            const label = h('span', { class: 'en-fc-day' }, i === 0 ? 'Tom' : d.day);
            label.style.fontSize = `${sizes[i] ?? 15}px`;
            const col = historyTap(app, d.id, { class: 'en-fc-col', 'aria-label': `${i === 0 ? 'Tomorrow' : d.day}: ${word}${d.value == null ? '' : `, ${Math.round(d.value)} kWh`}. Forecast history` }, bar, label);
            col.style.flexGrow = String(widths[i] ?? 1);
            return col;
          })), h('p', { class: 'en-band-key mute' }, 'Lines at 20 and 40 kWh'));
        }
        if (arrays.length) {
          out.push(h('button', { type: 'button', class: 'en-more', onclick: () => openSheet('arrays') },
            h('b', {}, 'Arrays'), h('span', { class: 'mute' }, arrays.map((a) => `${a.name} ${a.text}`).join(', ')), icon(ADVICE_CHEVRON, 20)));
        }
        return out;
      },
    },
    battery: {
      ready: () => capacity,
      read() {
        const { hass } = app;
        const now = Date.now();
        const a = adviceAttrs();
        const fromAdvice = a ? adviceSeries(a) : [];
        const { list, until } = forecast();
        const takeover = Date.parse(a?.takeover_at);
        const to = takeover > now + HOUR && takeover < now + 30 * HOUR ? takeover : until;
        const own = list.filter((r) => r.at <= to);
        const ahead = fromAdvice.length >= 2
          ? { level: fromAdvice.map((p) => [p.at, p.pct]), ac: fromAdvice.some((p) => p.ac != null && p.ac !== p.pct) ? fromAdvice.map((p) => [p.at, p.ac]) : [] }
          : { level: own.filter((_r, i) => i % 3 === 0 || i === own.length - 1).map((r) => [r.at + SLOT / 2, round1(r.battery)]), ac: [] };
        const level = numberOf(hass, source.battery);
        const marginAdvice = num(a?.margin_kwh);
        const margin = marginAdvice ?? numberOf(hass, settings.margin);
        const lowest = num(a?.lowest_pct) ?? (ahead.level.length ? Math.min(...ahead.level.map(([, v]) => v).filter((v) => v != null)) : null);
        const lowestAt = a?.lowest_at ? adviceTime(a.lowest_at, now) : null;
        const value = (id, unit) => { const n = numberOf(hass, id); return n == null ? missing(id) : unit === '%' ? `${Math.round(n)}%` : kwh(n); };
        const past = state.battery === 'past';
        return {
          view: state.battery, level: level == null ? null : round1(level), why: missing(source.battery), to, waiting: !week && !failed,
          margin: round1(margin), marginId: marginAdvice != null ? app.config.advice.entity : settings.margin,
          ahead, past: batteryPast(now - (past ? DAY : 3 * HOUR), past ? 2 : 1), now: Math.floor(now / 60000) * 60000,
          facts: [
            lowest != null ? ['Lowest ahead', `${Math.round(lowest)}%${lowestAt ? `, ${lowestAt}` : ''}`, a ? app.config.advice.entity : source.battery] : null,
            ...[['Charged today', settings.charged_today], ['Used today', settings.discharged_today], ['Battery health', settings.health, '%']].filter(([, id]) => id).map(([name, id, unit]) => [name, value(id, unit), id]),
          ].filter(Boolean),
        };
      },
      draw({ view, level, why, to, waiting, margin, marginId, ahead, past, now, facts }) {
        const out = [h('div', { class: 'en-pair' },
          margin == null ? figure(app, source.battery, level == null ? why : `${Math.round(level)}%`, level == null ? '' : `${(level / 100 * capacity).toFixed(1)} kWh stored`)
            : figure(app, marginId, kwh(margin), 'margin above reserve'),
          margin == null ? null : figure(app, source.battery, level == null ? why : `${Math.round(level)}%`, level == null ? '' : `${(level / 100 * capacity).toFixed(1)} kWh stored`))];
        const views = [['ahead', 'Ahead'], ['past', 'Past 24 h']].map(([id, name]) => h('button', { type: 'button', 'aria-pressed': String(view === id), onclick: () => { state.battery = id; update(); } }, name));
        out.push(h('div', { class: 'en-head' }, h('h2', {}, `Battery to ${shortHour(to)}`), h('div', { class: 'segments en-switch' }, views)));
        if (!past.length && !ahead.level.length) { out.push(h('p', { class: 'en-empty mute' }, waiting ? 'Loading' : 'No forecast')); out.push(factRows(app, facts)); return out; }
        const H = 170;
        const from = now - (view === 'past' ? DAY : 3 * HOUR);
        const sc = chartScale({ from, to: Math.max(to, now + HOUR), width: PANEL_W, height: H, high: 100 });
        const reserve = reservePct();
        const parts = [];
        // The reserve, hatched, and the margin above it as a band up to where the forecast bottoms out.
        if (reserve > 0) parts.push(svg('rect', { x: 0, y: sc.y(reserve).toFixed(1), width: PANEL_W, height: (H - sc.y(reserve)).toFixed(1), class: 'en-reserve' }));
        if (margin != null && margin > 0) {
          const topPct = reserve + margin / capacity * 100;
          parts.push(svg('rect', { x: sc.x(now).toFixed(1), y: sc.y(topPct).toFixed(1), width: (PANEL_W - sc.x(now)).toFixed(1), height: (sc.y(reserve) - sc.y(topPct)).toFixed(1), class: 'en-margin' }));
        }
        for (const pct of [20, 40, 60, 80]) {
          parts.push(svg('path', { d: `M0 ${sc.y(pct).toFixed(1)}H${PANEL_W}`, 'stroke-dasharray': '2 5', style: 'stroke:var(--mute);opacity:.6' }));
          parts.push(svg('text', { x: 2, y: (sc.y(pct) - 4).toFixed(1), class: 'en-axis en-scale' }, `${pct}%`));
        }
        parts.push(svg('path', { d: `M0 ${H}H${PANEL_W}`, style: 'stroke:var(--line)' }));
        // Actual solid; forecast dotted, carrying on from now.
        const start = level != null ? [[now, level]] : [];
        parts.push(chartLine(sc.path(past), 'var(--bat)', 3.5));
        parts.push(chartLine(sc.path([...start, ...ahead.ac.filter(([t]) => t > now)]), '#f2a007', 3, '3 6'));
        parts.push(chartLine(sc.path([...start, ...ahead.level.filter(([t]) => t > now)]), 'var(--bat)', 3.5, '3 6'));
        parts.push(svg('path', { d: `M${sc.x(now).toFixed(1)} 0V${H}`, style: 'stroke:var(--ink)', 'stroke-width': 2 }));
        if (level != null) parts.push(svg('circle', { cx: sc.x(now).toFixed(1), cy: sc.y(level).toFixed(1), r: 6, style: 'fill:var(--bat);stroke:var(--card);stroke-width:2px' }));
        const nowX = sc.x(now);
        parts.push(svg('text', { x: nowX.toFixed(1), y: H + 21, class: 'en-axis', 'text-anchor': nowX < 30 ? 'start' : 'middle' }, 'Now'));
        parts.push(...hourMarks(from, to, view === 'past' ? 6 : 3, sc.x, PANEL_W, H + 21).filter((el) => Math.abs(Number(el.getAttribute('x')) - nowX) > 40));
        const words = `Battery ${level == null ? 'unknown' : `${Math.round(level)}%`} now${margin == null ? '' : `, margin ${kwh(margin)} above reserve`}`;
        out.push(historyTap(app, source.battery, { class: 'en-open', 'aria-label': `${words}. Battery history` }, svg('svg', { class: 'en-ahead', viewBox: `0 0 ${PANEL_W} ${H + 28}`, role: 'img', 'aria-label': words }, parts.filter(Boolean))));
        out.push(h('div', { class: 'adv-keys' }, keyItem('k-now', null, 'Actual'), keyItem('k-dot', null, 'Forecast'), ahead.ac.length ? keyItem('k-dot ac', null, 'With air con') : null, margin != null ? keyItem('k-margin', null, 'Margin') : null, keyItem('k-res', null, 'Reserve')));
        out.push(factRows(app, facts));
        return out;
      },
    },
    use: {
      ready: () => true,
      read() {
        const { hass } = app;
        const now = Date.now();
        // Half-hour averages in kW (48 a day); a half hour needs most of its readings.
        const halves = (values) => Array.from({ length: 48 }, (_, i) => {
          const known = values.slice(i * 6, i * 6 + 6).filter((v) => v != null);
          return known.length >= 3 ? Math.round(known.reduce((a, b) => a + b, 0) / known.length * 100) / 100 : null;
        });
        const loads = (day) => (day ? halves(day.slots.map((r) => r?.load)) : []);
        return {
          load: round1(kilowatts(hass, source.load)), why: missing(source.load), waiting: !today && !failed,
          today: today && round1(energyOf(today, 'load', now)), halves: loads(today), before: loads(yesterday), usual: week?.typical ? halves(week.typical) : [],
          days: (week?.days || []).map((d) => ({ day: DAYS[new Date(d.start).getDay()], kwh: round1(d.kwh) })),
        };
      },
      draw({ load, why, waiting, today: made, halves: todayHalves, before, usual, days }) {
        const out = [h('div', { class: 'en-pair' },
          figure(app, source.load, load == null ? why : kw(load), 'house now'),
          figure(app, source.load, waiting ? '–' : kwh(made), 'used today'))];
        // Today's use as a smooth curve, with yesterday faint behind it and the last week's average dashed.
        const H = 130;
        const most = Math.max(1, ...[...todayHalves, ...before, ...usual].filter((v) => v != null));
        const step = PANEL_W / 48;
        const y = (v) => H - v / most * (H - 8);
        const pts = (list) => list.map((v, i) => (v == null ? null : [(i + 0.5) * step, y(v)]));
        const parts = [];
        for (let kwStep = 1; y(kwStep) > 18; kwStep += most > 5 ? 2 : 1) {
          parts.push(svg('path', { d: `M0 ${y(kwStep).toFixed(1)}H${PANEL_W}`, style: 'stroke:var(--line)' }));
          parts.push(svg('text', { x: 2, y: (y(kwStep) - 4).toFixed(1), class: 'en-axis en-scale' }, `${kwStep} kW`));
        }
        const back = smoothPath(pts(before));
        if (back) parts.push(svg('path', { d: back, fill: 'none', 'stroke-width': 1.5, style: 'stroke:var(--mute);opacity:.3' }));
        const usualLine = smoothPath(pts(usual));
        if (usualLine) parts.push(svg('path', { d: usualLine, fill: 'none', 'stroke-width': 2, 'stroke-dasharray': '6 5', style: 'stroke:var(--ink);opacity:.55' }));
        const todayLine = smoothPath(pts(todayHalves));
        if (todayLine) {
          parts.push(svg('path', { d: smoothPath(pts(todayHalves), H), style: 'fill:var(--use);opacity:.2' }));
          parts.push(svg('path', { d: todayLine, fill: 'none', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', style: 'stroke:var(--use)' }));
        }
        parts.push(svg('path', { d: `M0 ${H}H${PANEL_W}`, style: 'stroke:var(--line)' }));
        for (const hr of [0, 6, 12, 18]) parts.push(svg('text', { x: (hr * 2 * step).toFixed(1), y: H + 21, class: 'en-axis', 'text-anchor': hr ? 'middle' : 'start' }, shortHour(new Date(2000, 0, 1, hr))));
        out.push(h('h2', {}, 'Today'),
          historyTap(app, source.load, { class: 'en-open', 'aria-label': 'House use through today, with yesterday and the last week\'s average. House use history' }, svg('svg', { class: 'en-ahead en-use-chart', viewBox: `0 0 ${PANEL_W} ${H + 28}`, role: 'img', 'aria-label': 'House use through today' }, parts)),
          h('div', { class: 'adv-keys' }, keyItem('k-use', null, 'Today'), keyItem('k-avg', null, '7-day average'), keyItem('k-before', null, 'Yesterday')));
        // The last week's daily totals, and today so far.
        const list = [...days.slice(-6), { day: 'Today', kwh: made, today: true }];
        const top = Math.max(1, ...list.map((d) => d.kwh ?? 0));
        out.push(h('h2', {}, 'Each day'), historyTap(app, source.load, { class: 'en-days', 'aria-label': `Daily use: ${list.map((d) => `${d.day} ${d.kwh == null ? 'no data' : kwh(d.kwh)}`).join(', ')}. House use history` },
          list.map((d) => {
            const bar = h('span', { class: `en-column${d.today ? ' now' : ''}`, 'aria-hidden': 'true' });
            bar.style.height = `${Math.round((d.kwh ?? 0) / top * 70)}px`;
            return h('span', { class: 'en-day-column' }, h('b', {}, d.kwh == null ? '–' : `${Math.round(d.kwh)}`), bar, h('span', { class: 'mute' }, d.day));
          })), h('p', { class: 'en-band-key mute' }, 'kWh, today so far'));
        return out;
      },
    },
  };

  // Each array's power now: in kW when a `power` sensor is given, otherwise the array's own reading.
  function arrayList() {
    const { hass } = app;
    return (settings.arrays || []).map((a, i) => {
      const id = a.power || a.entity;
      const own = hass.states[id]?.attributes.unit_of_measurement || '';
      const power = a.power || ['W', 'kW', 'MW'].includes(own); // an array given in W is still shown in kW
      const value = power ? kilowatts(hass, id) : numberOf(hass, id);
      const unit = power ? 'kW' : own;
      return { name: a.name, id, colour: ARRAY_COLOURS[i % ARRAY_COLOURS.length], unit, value: round1(value), text: value == null ? missing(id) : unit === 'kW' ? kw(value) : `${Math.round(value)}${unit}` };
    });
  }

  // ---- Pop-ups: the arrays, and prices.
  const SHEETS = {
    arrays: {
      title: 'Solar arrays',
      read: () => ({ arrays: arrayList(), data: arrayData, from: midnight(Date.now()), now: Math.floor(Date.now() / SLOT) * SLOT }),
      draw({ arrays, data, from, now }) {
        const out = [h('h2', {}, 'Solar arrays')];
        out.push(h('div', { class: 'en-array-now' }, arrays.map((a) => {
          const dash = h('i', {}); dash.style.background = `var(--${a.colour})`;
          return historyTap(app, a.id, { class: 'en-array', 'aria-label': `${a.name} ${a.text}. History` }, h('span', { class: 'en-key-name' }, dash, a.name), h('b', { class: a.value == null ? 'en-none' : 'en-big' }, a.text), h('span', { class: 'mute' }, 'now'));
        })));
        if (!data) { out.push(h('p', { class: 'en-empty mute' }, 'Loading')); return out; }
        const H = 200;
        const to = midnight(from, 1);
        const units = new Set(arrays.map((a) => a.unit));
        const high = Math.max(units.has('%') && units.size === 1 ? 100 : 1, ...arrays.flatMap((a) => (data[a.id] || []).map(([, v]) => v ?? 0)));
        const sc = chartScale({ from, to, width: SHEET_W, height: H, high });
        const parts = [];
        if (units.size === 1) {
          const unit = [...units][0];
          const gap = unit === '%' ? 25 : high > 8 ? 2 : 1;
          for (let v = gap; v < high; v += gap) {
            parts.push(svg('path', { d: `M0 ${sc.y(v).toFixed(1)}H${SHEET_W}`, style: 'stroke:var(--line)' }));
            parts.push(svg('text', { x: 2, y: (sc.y(v) - 4).toFixed(1), class: 'en-axis en-scale' }, `${v} ${unit}`));
          }
        }
        parts.push(svg('path', { d: `M0 ${H}H${SHEET_W}`, style: 'stroke:var(--line)' }));
        for (const a of arrays) parts.push(chartLine(sc.path(data[a.id] || []), `var(--${a.colour})`, 3));
        parts.push(svg('path', { d: `M${sc.x(now).toFixed(1)} 0V${H}`, style: 'stroke:var(--ink)', 'stroke-width': 2 }));
        parts.push(...[0, 6, 12, 18].map((hr) => svg('text', { x: sc.x(new Date(from).setHours(hr)).toFixed(1), y: H + 22, class: 'en-axis', 'text-anchor': hr ? 'middle' : 'start' }, shortHour(new Date(2000, 0, 1, hr)))));
        out.push(h('h2', {}, 'Today'), svg('svg', { class: 'adv-chart', viewBox: `0 0 ${SHEET_W} ${H + 30}`, role: 'img', 'aria-label': 'Each array through today' }, parts.filter(Boolean)));
        const none = arrays.filter((a) => !(data[a.id] || []).some(([, v]) => v != null));
        if (none.length) out.push(h('p', { class: 'adv-when' }, `No history recorded for ${none.map((a) => a.name).join(', ')}`));
        return out;
      },
    },
    prices: {
      title: 'Prices',
      read() {
        const { hass } = app;
        const s = settings.prices;
        const now = Date.now();
        const cents = (id) => { const n = numberOf(hass, id); return n == null ? null : Math.round(n * 1000) / 10; };
        const bars = (id) => (problem(hass, id) ? [] : priceBars(hass.states[id].attributes.forecasts, now, 'per_kwh').map((b) => [b.at, Math.round(b.cents * 10) / 10]));
        const sun = solarForecast(hass, settings.forecast);
        const half = 30 * 60000;
        const solar = [];
        for (let t = Math.ceil(now / half) * half; t <= now + DAY; t += half) solar.push([t, round1(sun(t))]);
        return { buyNow: cents(s.now || s.forecast), sellNow: s.feed_in ? cents(s.feed_in) : null, buy: bars(s.forecast), sell: s.feed_in ? bars(s.feed_in) : [], solar, now: Math.floor(now / half) * half };
      },
      draw({ buyNow, sellNow, buy, sell, solar, now }) {
        const s = settings.prices;
        const out = [h('h2', {}, 'Prices'), h('div', { class: 'en-pair' },
          figure(app, s.now, buyNow == null ? missing(s.now || s.forecast) : money(buyNow), 'buy now, per kWh'),
          s.feed_in ? figure(app, s.feed_in, sellNow == null ? missing(s.feed_in) : money(sellNow), 'feed-in now, per kWh') : null)];
        if (buy.length || sell.length) {
          const H = 210;
          const values = [...buy, ...sell].map(([, v]) => v);
          const highest = buy.length ? buy.reduce((a, b) => (b[1] > a[1] ? b : a)) : null;
          // Spikes are cut off at 80c, so the ordinary prices can still be read.
          const high = Math.max(20, Math.min(80, Math.max(...values)));
          const low = Math.min(0, Math.max(-20, Math.min(...values)));
          const to = now + DAY;
          const sc = chartScale({ from: now, to, width: SHEET_W, height: H, low, high, top: 26 });
          const sunTop = Math.max(2, ...solar.map(([, v]) => v ?? 0));
          const sy = (v) => H - v / sunTop * (H - 26);
          const parts = [];
          const sunny = solar.filter(([, v]) => v != null);
          if (sunny.length) parts.push(svg('path', { d: `M${sc.x(sunny[0][0]).toFixed(1)} ${H}${sunny.map(([t, v]) => `L${sc.x(t).toFixed(1)} ${sy(v).toFixed(1)}`).join('')}L${sc.x(sunny.at(-1)[0]).toFixed(1)} ${H}Z`, style: 'fill:var(--solarfill)' }));
          const gap = high > 40 ? 20 : 10;
          for (let c = Math.ceil(low / gap) * gap; c <= high; c += gap) {
            parts.push(svg('path', { d: `M0 ${sc.y(c).toFixed(1)}H${SHEET_W}`, style: c === 0 ? 'stroke:var(--mute)' : 'stroke:var(--line)' }));
            parts.push(svg('text', { x: 2, y: (sc.y(c) - 4).toFixed(1), class: 'en-axis en-scale' }, money(c)));
          }
          parts.push(svg('text', { x: SHEET_W - 2, y: 16, class: 'en-axis en-scale', 'text-anchor': 'end' }, `Solar, up to ${sunTop.toFixed(1)} kW`));
          const mid = (list) => list.map(([t, v]) => [t + 15 * 60000, v]);
          parts.push(chartLine(sc.path(mid(sell)), 'var(--bat)', 3));
          parts.push(chartLine(sc.path(mid(buy)), 'var(--use)', 3.5));
          if (highest && highest[1] > high) parts.push(svg('text', { x: Math.max(30, Math.min(SHEET_W - 30, sc.x(highest[0]))).toFixed(1), y: 40, class: 'en-mark', 'text-anchor': 'middle' }, money(highest[1])));
          parts.push(...hourMarks(now, to, 6, sc.x, SHEET_W, H + 22));
          parts.push(svg('text', { x: 0, y: H + 22, class: 'en-axis' }, 'Now'));
          out.push(historyTap(app, s.now, { class: 'adv-open', 'aria-label': 'Buy and feed-in prices for the next 24 hours, with the solar forecast. Price history' },
            svg('svg', { class: 'adv-chart', viewBox: `0 0 ${SHEET_W} ${H + 30}`, role: 'img', 'aria-label': 'Prices for the next 24 hours' }, parts.filter(Boolean))),
          h('div', { class: 'adv-keys' }, keyItem('k-line', 'var(--use)', 'Buy'), sell.length ? keyItem('k-line', 'var(--bat)', 'Feed-in') : null, keyItem('', 'var(--solarfill)', 'Solar forecast')));
          const at = (t) => `${formatTime(new Date(t))}${midnight(t) === midnight(Date.now()) ? '' : ` ${DAYS[new Date(t).getDay()]}`}`;
          const facts = [];
          if (highest) facts.push(['Highest buy', `${money(highest[1])}, ${at(highest[0])}`]);
          const cheapest = buy.length ? buy.reduce((a, b) => (b[1] < a[1] ? b : a)) : null;
          if (cheapest) facts.push(['Lowest buy', `${money(cheapest[1])}, ${at(cheapest[0])}`]);
          const best = sell.length ? sell.reduce((a, b) => (b[1] > a[1] ? b : a)) : null;
          if (best) facts.push(['Best feed-in', `${money(best[1])}, ${at(best[0])}`]);
          out.push(h('div', { class: 'adv-rows' }, facts.map(([name, value]) => historyTap(app, s.now, { class: 'adv-row' }, h('span', { class: 'mute' }, name), h('b', {}, value)))));
        } else out.push(h('p', { class: 'en-empty mute' }, 'No forecast'));
        if (s.buy != null || s.sell != null) {
          out.push(h('p', { class: 'adv-when' }, `${s.retailer ? `${s.retailer} ` : 'Your '}rates: ${[s.buy != null ? `buy ${money(s.buy)}` : null, s.sell != null ? `feed-in ${money(s.sell)}` : null].filter(Boolean).join(', ')}, flat`));
        }
        return out;
      },
    },
  };

  const sheetBody = h('div', { class: 'adv-body' });
  const sheet = h('div', { class: 'sheet en-sheet', role: 'dialog' }, sheetBody, h('button', { type: 'button', class: 'strong', onclick: () => closeSheet() }, 'Close'));
  const shade = h('div', { class: 'shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) closeSheet(); } }, sheet);
  let sheetKind = null;
  let sheetDrawn = '';
  const arrayLoad = poller(app, async () => {
    try { arrayData = await loadArrays(app.hass, settings.arrays || [], midnight(Date.now()), Date.now()); } catch (err) { console.warn('Tablet Dashboard:', err); arrayData ??= {}; update(); return false; }
    update();
    return true;
  }, SLOT);
  function openSheet(kind) {
    sheetKind = kind;
    sheetDrawn = '';
    setAttr(sheet, 'aria-label', SHEETS[kind].title);
    shade.hidden = false;
    if (kind === 'arrays') arrayLoad.start();
    update();
  }
  function closeSheet() { sheetKind = null; shade.hidden = true; arrayLoad.stop(); }
  function drawSheet() {
    if (!sheetKind) return;
    const values = SHEETS[sheetKind].read();
    const id = JSON.stringify([sheetKind, values]);
    if (id === sheetDrawn) return;
    sheetDrawn = id;
    sheetBody.replaceChildren(...SHEETS[sheetKind].draw(values).filter(Boolean));
  }

  const tabs = Object.entries(ENERGY_TABS).map(([id, name]) => [id, h('button', { type: 'button', onclick: () => { state.tab = id; update(); } }, name)]);
  const pricesButton = settings.prices ? h('button', { type: 'button', class: 'quick en-prices-button', onclick: () => openSheet('prices') }, 'Prices') : null;
  // Smart AC and energy: what Smart AC wants and why, today's chart and what happened.
  const smartButton = app.thinking ? h('button', { type: 'button', class: 'quick en-prices-button en-smart-button', 'aria-label': 'Smart AC and energy', onclick: () => app.openThinking() }, 'Smart AC', icon(ADVICE_CHEVRON, 20)) : null;
  const panel = h('section', { class: 'card en-panel' });
  const advice = app.config.advice ? adviceLine(app, { full: true, cls: 'card adv-card' }) : null;
  let shown = '';
  const panelHeld = pressGuard(panel);
  function drawPanel() {
    const tab = TABS[state.tab];
    const values = tab.ready() ? tab.read() : null;
    const id = JSON.stringify([state.tab, values]);
    if (id === shown || panelHeld()) return;
    shown = id;
    const groups = [];
    for (const el of values ? tab.draw(values).filter(Boolean) : [h('p', { class: 'en-empty mute' }, 'Not set up')]) {
      // A heading stays with what follows it.
      const last = groups.at(-1)?.lastChild;
      if (last && (last.tagName === 'H2' || last.classList?.contains('en-head'))) groups.at(-1).append(el);
      else groups.push(h('div', { class: el.classList.contains('en-empty') ? 'en-group en-fill' : 'en-group' }, el));
    }
    panel.replaceChildren(...groups);
  }

  function update() {
    const now = Date.now();
    // Past midnight, a replay left open belongs to the wrong day.
    if (state.at != null && (state.at < dayStart() || state.at >= dayEnd())) { clearInterval(playing); playing = 0; state.day = 'today'; state.at = null; }
    const time = state.at ?? now;
    const look = scene.update(state.at == null ? null : { time, ...weatherAt(weather, time), flow: flowOf(reading(time)) });
    setStyle(title, 'color', look.ink);
    setText(when, state.at == null ? `Now, ${formatTime(new Date(now))}` : `${state.day === 'today' ? '' : 'Yesterday, '}${formatTime(new Date(time))}${time > now ? ', forecast' : ''}`);
    drawChart();
    setAttr(cursor, 'd', `M${((time - dayStart()) / (dayEnd() - dayStart()) * CHART.width).toFixed(1)} 0V${CHART.height}`);
    setAttr(scrub, 'max', Math.round((dayEnd() - dayStart()) / SLOT) - 1);
    const spot = String(Math.floor((time - dayStart()) / SLOT));
    if (scrub.value !== spot) scrub.value = spot;
    setAttr(scrub, 'aria-valuetext', formatTime(new Date(time)));
    setAttr(other, 'aria-pressed', state.day !== 'today');
    setAttr(nowButton, 'aria-pressed', state.at == null);
    setText(play, playing ? 'Pause' : 'Play day');
    for (const [id, el] of tabs) setAttr(el, 'aria-pressed', id === state.tab);
    drawPanel();
    drawSheet();
    advice?.update();
  }

  return {
    el: h('section', { class: 'energy', 'aria-label': page.name },
      h('div', { class: 'column' },
        h('section', { class: 'scene lights-scene', 'aria-label': 'House' }, scene.el, title),
        h('section', { class: 'card en-day', 'aria-label': 'Day' },
          h('div', { class: 'en-top' }, key('Solar', 'solar', source.solar), key('House', 'use', source.load), key('Battery', 'bat', source.battery), h('span', { class: 'en-buttons' }, other, play, nowButton)),
          h('div', { class: 'en-plot' }, drawing, note), scrub)),
      h('div', { class: 'column' }, advice?.el, h('div', { class: 'en-tab-row' }, h('div', { class: 'segments en-tabs' }, tabs.map(([, el]) => el)), pricesButton, smartButton), panel), shade),
    update,
    show() { scene.show(); history.start(); skies.start(); },
    hide() { clearInterval(playing); playing = 0; closeSheet(); scene.hide(); history.stop(); skies.stop(); },
    idle() { closeSheet(); state.tab = 'solar'; state.battery = 'ahead'; state.day = 'today'; state.at = null; },
  };
}

// ---- weather.js
// The Weather page: the weather now, the next 24 hours (or a picked day's hours), the next 7 days,
// optional UV, fire danger and warnings chips, and an optional rain radar beside the days.

// Small pictures for each kind of weather, in a 24 x 24 box. Fixed drawings, never anything read from Home Assistant.
const WX_ART = {
  sun: '<circle cx="12" cy="12" r="4.2" fill="#f7b928"/><g stroke="#f7b928" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></g>',
  moon: '<path d="M15.5 3.5a8 8 0 1 0 5 13.5 7 7 0 0 1-5-13.5z" fill="#b9c7e8"/>',
  cloud: '<path d="M7 18.5h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 18.5z" fill="#c3cfdc" stroke="#8b9db1" stroke-width="1.2"/>',
  part: '<circle cx="8.5" cy="8.5" r="3.6" fill="#f7b928"/><g stroke="#f7b928" stroke-width="1.6" stroke-linecap="round"><path d="M8.5 1.8v1.6M1.8 8.5h1.6M3.8 3.8l1.1 1.1M13.2 3.8l-1.1 1.1"/></g><path d="M9 19.5h9a3.6 3.6 0 0 0 .4-7.2 5 5 0 0 0-9.6 1A3.1 3.1 0 0 0 9 19.5z" fill="#d6dfe8" stroke="#8b9db1" stroke-width="1.2"/>',
  partnight: '<path d="M9.5 2.5a5.5 5.5 0 1 0 3.8 9.4 4.8 4.8 0 0 1-3.8-9.4z" fill="#b9c7e8"/><path d="M9 19.5h9a3.6 3.6 0 0 0 .4-7.2 5 5 0 0 0-9.6 1A3.1 3.1 0 0 0 9 19.5z" fill="#c3cfdc" stroke="#8b9db1" stroke-width="1.2"/>',
  rain: '<path d="M7 15h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 15z" fill="#a9b8c8" stroke="#7d8ea3" stroke-width="1.2"/><g stroke="#2f7fd0" stroke-width="1.8" stroke-linecap="round"><path d="M8 17.5l-1 3M12 17.5l-1 3M16 17.5l-1 3"/></g>',
  heavy: '<path d="M7 14h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 14z" fill="#8f9eb0" stroke="#6b7c91" stroke-width="1.2"/><g stroke="#2f7fd0" stroke-width="2" stroke-linecap="round"><path d="M7 16.5l-1.4 4.5M10.5 16.5l-1.4 4.5M14 16.5l-1.4 4.5M17.5 16.5l-1.4 4.5"/></g>',
  storm: '<path d="M7 14h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 14z" fill="#8f9eb0" stroke="#6b7c91" stroke-width="1.2"/><path d="M12.5 14.5 10 19h3l-1.5 3.5" fill="none" stroke="#f7b928" stroke-width="1.9" stroke-linejoin="round"/><g stroke="#2f7fd0" stroke-width="1.7" stroke-linecap="round"><path d="M7.5 16.5l-.8 2.4M17 16.5l-.8 2.4"/></g>',
  fog: '<path d="M7 13h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 13z" fill="#c3cfdc" stroke="#8b9db1" stroke-width="1.2"/><g stroke="#8b9db1" stroke-width="1.8" stroke-linecap="round"><path d="M4 16h16M6 19.5h12"/></g>',
  wind: '<g fill="none" stroke="#8b9db1" stroke-width="1.9" stroke-linecap="round"><path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/></g>',
  snow: '<path d="M7 15h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 15z" fill="#c3cfdc" stroke="#8b9db1" stroke-width="1.2"/><g fill="#7cc0ff"><circle cx="8" cy="19" r="1.4"/><circle cx="12" cy="21" r="1.4"/><circle cx="16" cy="19" r="1.4"/></g>',
};
const WX_PICTURE = {
  sunny: 'sun', 'clear-night': 'moon', partlycloudy: 'part', cloudy: 'cloud', fog: 'fog', rainy: 'rain', pouring: 'heavy',
  lightning: 'storm', 'lightning-rainy': 'storm', windy: 'wind', 'windy-variant': 'wind', hail: 'snow', snowy: 'snow', 'snowy-rainy': 'snow', exceptional: 'cloud',
};
function wxArt(condition, night) {
  const name = WX_PICTURE[condition] || 'cloud';
  return night && name === 'sun' ? 'moon' : night && name === 'part' ? 'partnight' : name;
}
function wxIcon(condition, size, night = false) {
  const el = svg('svg', { class: 'wx-icon', width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true' });
  el.innerHTML = WX_ART[wxArt(condition, night)];
  return el;
}
function wxWords(condition, night = false) {
  const words = night && condition === 'sunny' ? 'clear' : WEATHER[condition] || '';
  return words ? words[0].toUpperCase() + words.slice(1) : '';
}

const COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
// Where the wind comes from, as degrees or a compass word.
function wxBearing(bearing) {
  if (bearing == null || bearing === '') return null;
  const n = Number(bearing);
  if (Number.isFinite(n)) return { word: COMPASS[Math.round(((n % 360) + 360) % 360 / 22.5) % 16], deg: n };
  const i = COMPASS.indexOf(String(bearing).toUpperCase());
  return i < 0 ? { word: String(bearing), deg: null } : { word: COMPASS[i], deg: i * 22.5 };
}
// Points the way the wind is blowing.
function windArrow(deg) {
  return svg('svg', { class: 'wx-arrow', width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    svg('path', { d: 'M12 3l5 16-5-4-5 4z', fill: 'currentColor', transform: `rotate(${deg + 180} 12 12)` }));
}

function wxHourName(time) {
  const hour = new Date(time).getHours();
  return hour === 0 ? '12 am' : hour === 12 ? '12 pm' : hour < 12 ? `${hour} am` : `${hour - 12} pm`;
}

// ---- Chips: UV, fire danger, warnings, or any sensor's state.
const UV_LEVELS = [[11, 'extreme', '#c9a7f5'], [8, 'very high', '#f59a9a'], [6, 'high', '#ffc65c'], [3, 'moderate', '#f7e36b'], [0, 'low', '#9fe0a8']];
const FIRE_COLOURS = { moderate: '#8fd48a', high: '#ffe24d', 'very high': '#ffb347', severe: '#ffb347', extreme: '#ff8a3c', catastrophic: '#d23a3a' };
const CHIP_KINDS = ['uv', 'fire', 'warnings', 'text'];
const CHIP_NAMES = { uv: 'UV', fire: 'Fire danger', warnings: 'Warnings' };

// Text and colour for one chip, or null when there's nothing to show.
function chipLook(hass, chip) {
  const state = hass.states[chip.entity];
  if (!state || problem(hass, chip.entity) || ['unknown', ''].includes(state.state)) return null;
  const kind = chip.kind || 'text';
  const name = chip.name ?? CHIP_NAMES[kind] ?? state.attributes.friendly_name ?? '';
  const words = String(state.state).trim();
  const n = Number(words);
  const low = words.toLowerCase();
  if (kind === 'uv') {
    const level = Number.isFinite(n) ? UV_LEVELS.find(([from]) => n >= from) : UV_LEVELS.find(([, word]) => word === low);
    return level ? { text: `${name} ${Number.isFinite(n) ? `${Math.round(n)} ` : ''}${level[1]}`, colour: level[2] } : { text: `${name} ${words}` };
  }
  if (kind === 'fire') return { text: `${name} ${low}`, colour: FIRE_COLOURS[low], light: low === 'catastrophic' };
  if (kind === 'warnings' && Number.isFinite(n)) return n > 0 ? { text: `${Math.round(n)} warning${n === 1 ? '' : 's'}`, colour: '#ff8a3c' } : { text: 'No warnings' };
  return { text: name ? `${name} ${words}` : words };
}

// ---- Forecast helpers

// Daily forecast, today first, at most 7 days.
function forecastDays(daily, now) {
  const today = midnight(now);
  const days = [];
  for (const f of daily || []) {
    if (f.temperature == null && f.templow == null) continue;
    const away = Math.round((midnight(Date.parse(f.datetime)) - today) / DAY);
    if (!(away >= 0 && away < 7) || days.some((d) => d.away === away)) continue;
    days.push({ away, start: midnight(today, away), f });
  }
  return days.sort((a, b) => a.away - b.away);
}

function isWet(f, chance) { return (f.precipitation_probability ?? 0) >= chance || (f.precipitation ?? 0) >= 1; }

const DESCRIPTION_KEYS = ['detailed_description', 'extended_text', 'description', 'summary', 'short_description', 'short_text'];
function dayDescription(f) {
  for (const key of DESCRIPTION_KEYS) if (typeof f[key] === 'string' && f[key].trim()) return f[key].trim();
  const parts = [wxWords(f.condition)];
  if (f.precipitation_probability >= 5) parts.push(`${Math.round(f.precipitation_probability)}% chance of rain`);
  if (f.precipitation) parts.push(`about ${round1(f.precipitation)} mm`);
  const wind = wxBearing(f.wind_bearing);
  if (f.wind_speed != null) parts.push(`wind ${Math.round(f.wind_speed)} km/h${wind ? ` from the ${wind.word}` : ''}`);
  return `${parts.filter(Boolean).join(', ')}.`;
}

// A value at one moment, in a straight line between the forecast points either side.
function between(points, time, key) {
  let before = null;
  for (const p of points) {
    if (p[key] == null) continue;
    if (p.at === time) return p[key];
    if (p.at < time) before = p;
    else return before ? before[key] + (p[key] - before[key]) * (time - before.at) / (p.at - before.at) : (p.at - time <= 2 * HOUR ? p[key] : null);
  }
  return before && time - before.at <= 2 * HOUR ? before[key] : null;
}

// ---- The page

function weatherPage(app, page, settings) {
  const home = app.config.pages.home || {};
  const nowId = settings.weather || home.weather;
  // Which entity gives which forecast: as set, else whichever of the weather entities says it can.
  // (Some integrations, such as the BOM's, have one entity for daily and another, named ..._hourly, for hourly.)
  const given = [settings.weather, settings.forecast, home.weather, home.forecast].filter(Boolean);
  const able = (bit) => [...given, ...given.map((id) => `${id}_hourly`)].find((id) => app.hass.states[id]?.attributes.supported_features & bit);
  const dailyFrom = () => settings.forecast || home.forecast || able(1) || nowId;
  const hourlyFrom = () => settings.hourly || able(2) || nowId;
  if (!nowId) return basicPage(app, page, settings);
  const hot = settings.hot_day ?? home.hot_day ?? 35;
  const wetChance = settings.rain_chance ?? 30;
  const sunId = app.config.sun || 'sun.sun';
  let daily = [];
  let hourly = [];
  let hourlyFailed = false;
  let forecastStamp = 0; // goes up when either forecast is fetched, so a redraw needn't compare them whole
  let picked = 0; // days from today
  let radarChoice = null; // null: open when there is any chance of rain today; otherwise true or false as tapped

  const fetch = async (id, type) => {
    const result = await app.hass.callService('weather', 'get_forecasts', { type }, { entity_id: id }, false, true);
    return result.response[id]?.forecast || [];
  };
  const dailyPoll = poller(app, async () => { daily = await fetch(dailyFrom(), 'daily'); forecastStamp++; draw(); return true; }, 30 * 60000, 60000);
  const hourlyPoll = poller(app, async () => {
    try { hourly = await fetch(hourlyFrom(), 'hourly'); hourlyFailed = false; forecastStamp++; } catch (err) { console.warn('Tablet Dashboard:', err); hourlyFailed = true; }
    draw();
    return !hourlyFailed;
  }, 30 * 60000, 5 * 60000);

  // ---- Now
  const nowIcon = h('span', { class: 'wx-now-icon' });
  const nowDeg = h('span', {});
  const nowWords = h('span', {});
  const feels = h('span', { class: 'mute' });
  const place = h('span', { class: 'card-note' });
  const facts = h('div', { class: 'wx-facts' });
  const chips = h('div', { class: 'wx-chips' });
  const nowCard = h('section', { class: 'card wx-card wx-nowcard', 'aria-label': 'Weather now' },
    h('div', { class: 'card-head' }, h('h2', {}, 'Now'), app.station ? h('span', { class: 'wx-headright' }, place, h('button', { type: 'button', class: 'quick wx-station', onclick: () => app.openStation() }, 'Station', icon(ADVICE_CHEVRON, 20))) : place),
    h('div', { class: 'wx-nowtop' }, nowIcon, historyTap(app, nowId, { class: 'wx-deg' }, nowDeg), h('div', { class: 'wx-nowwords' }, nowWords, feels)),
    facts, chips);

  // ---- Hours
  const hoursTitle = h('h2', {});
  const key = (cls, text) => h('span', { class: 'wx-key' }, h('i', { class: cls }), text);
  const chart = svg('svg', { class: 'wx-chart', viewBox: '0 0 734 196', role: 'img', 'aria-label': 'Temperature and rain chance by hour' });
  const hoursNote = h('div', { class: 'wx-note', hidden: '' });
  const hoursCard = h('section', { class: 'card wx-card wx-hours', 'aria-label': 'Hours' },
    h('div', { class: 'card-head' }, hoursTitle, h('span', { class: 'wx-keys' }, key('temp', 'Temperature'), key('wet', 'Rain chance'))),
    historyTap(app, nowId, { class: 'wx-plot' }, chart, hoursNote));

  // ---- Days and radar
  const desc = h('div', { class: 'wx-desc' });
  const cols = h('div', { class: 'wx-cols' });
  cols.addEventListener('click', (e) => {
    const day = e.target.closest?.('.wx-col');
    if (!day) return;
    picked = Number(day.dataset.away);
    draw();
  });
  // The radar is either another Home Assistant card (such as a radar map card), given by its settings,
  // or a camera or image entity whose picture is fetched again every few minutes.
  const radarCard = typeof settings.radar === 'object' ? settings.radar : null;
  const radarId = radarCard ? null : settings.radar;
  const radarImg = h('img', { class: 'wx-radar-img', alt: '' });
  const radarWhen = h('span', { class: 'card-note' });
  const radarMissing = h('div', { class: 'wx-note', hidden: '' }, radarCard ? 'Radar card not found' : 'No radar picture');
  radarImg.hidden = true;
  const radarBody = radarCard ? h('div', { class: 'wx-radar-pic wx-radar-card' }, radarMissing)
    : h('button', { class: 'wx-radar-pic', type: 'button', 'aria-label': 'Open the rain radar', onclick: () => app.openHistory(radarId, 'info') }, radarImg, radarMissing);
  const radar = settings.radar ? h('div', { class: 'wx-radar' },
    h('div', { class: 'card-head' }, h('h2', {}, 'Rain radar'), radarWhen), radarBody) : null;
  let hosted = null;
  async function hostRadarCard() {
    if (hosted) return;
    hosted = 'loading';
    const config = { ...radarCard };
    if (!config.height && !config.square_map) config.height = '100%';
    try {
      const helpers = await window.loadCardHelpers?.();
      const el = helpers ? helpers.createCardElement(config) : document.createElement(config.type.replace(/^custom:/, ''));
      if (!helpers) await customElements.whenDefined(el.localName).then(() => el.setConfig(config));
      el.hass = app.hass;
      hosted = el;
      radarBody.replaceChildren(el);
    } catch (err) {
      console.warn('Tablet Dashboard:', err);
      hosted = null;
      radarMissing.hidden = false;
    }
  }
  const foldText = h('span', {}, 'Radar');
  const fold = radar ? h('button', { class: 'wx-fold', type: 'button', onclick: () => { radarChoice = !radarOpen(); draw(); } }, icon(CHEVRON, 22), foldText) : null;
  const weekCard = h('section', { class: 'card wx-card wx-week', 'aria-label': 'Next 7 days' },
    h('div', { class: 'wx-weekmain' },
      h('div', { class: 'card-head' }, h('h2', {}, 'Next 7 days'), h('span', { class: 'card-note' }, 'Tap a day for its hours')),
      desc, cols),
    fold, radar);

  // The radar picture, fetched again every few minutes while it shows. The old one stays until the new one has arrived.
  const loader = new Image();
  const radarPoll = poller(app, async () => {
    if (!radar || !radarOpen()) return true;
    if (radarCard) { await hostRadarCard(); return true; }
    const path = app.hass.states[radarId]?.attributes.entity_picture;
    let ok = false;
    if (path && !problem(app.hass, radarId)) {
      ok = await new Promise((done) => {
        const late = setTimeout(() => done(false), 20000);
        loader.onload = () => { clearTimeout(late); done(true); };
        loader.onerror = () => { clearTimeout(late); done(false); };
        loader.src = app.hass.hassUrl(`${path}${path.includes('?') ? '&' : '?'}time=${Date.now()}`);
      });
    }
    if (ok) { radarImg.src = loader.src; setText(radarWhen, formatTime(new Date())); }
    radarImg.hidden = !ok && !radarImg.getAttribute('src');
    radarMissing.hidden = !radarImg.hidden;
    return ok;
  }, (settings.radar_minutes ?? 5) * 60000, 60000);

  let wet = false;
  function radarOpen() { return Boolean(radar) && (radarChoice ?? wet); }

  // ---- Drawing

  let drawnNow = '';
  function updateNow() {
    const { hass } = app;
    const state = hass.states[nowId];
    const a = state?.attributes || {};
    const now = Date.now();
    const sun = sunTimes(hass, sunId, now);
    const night = hass.states[sunId] ? hass.states[sunId].state === 'below_horizon' : sun.set > sun.rise;
    const temp = a.temperature;
    const bearing = wxBearing(a.wind_bearing);
    const speed = a.wind_speed_unit || 'km/h';
    const rain = settings.rain_today ? numberOf(hass, settings.rain_today) : null;
    const list = [];
    if (a.wind_speed != null) list.push([`Wind, ${speed}`, `${Math.round(a.wind_speed)}${bearing ? ` ${bearing.word}` : ''}`, nowId, bearing?.deg]);
    if (a.wind_gust_speed != null) list.push([`Gusts, ${speed}`, `${Math.round(a.wind_gust_speed)}`, nowId]);
    if (a.humidity != null) list.push(['Humidity', `${Math.round(a.humidity)}%`, nowId]);
    if (settings.rain_today) list.push([settings.rain_today_name || 'Rain today', rain == null ? '–' : `${round1(rain)} ${hass.states[settings.rain_today]?.attributes.unit_of_measurement || 'mm'}`, settings.rain_today]);
    else if (a.uv_index != null) list.push(['UV index', `${Math.round(a.uv_index)}`, nowId]);
    else if (a.dew_point != null) list.push(['Dew point', `${Math.round(a.dew_point)}°`, nowId]);
    list.push(['Sunrise', formatTime(new Date(sun.rise)), sunId], ['Sunset', formatTime(new Date(sun.set)), sunId]);
    const looks = (settings.chips || []).map((c) => [c.entity, chipLook(hass, c)]).filter(([, look]) => look);
    const where = settings.place ?? String(a.friendly_name || '').replace(/\s*(hourly|forecast|weather)\s*$/i, '');
    const condition = conditionNow(app, nowId);
    const drawn = JSON.stringify([state?.state, condition, temp, a.apparent_temperature, night, list, looks, where, problem(hass, nowId)]);
    if (drawn === drawnNow) return;
    drawnNow = drawn;
    nowIcon.replaceChildren(wxIcon(condition, 56, night));
    setText(nowDeg, temp == null ? '–' : `${Math.round(temp)}°`);
    setText(nowWords, problem(hass, nowId) || wxWords(condition, night));
    setText(feels, a.apparent_temperature == null ? '' : `Feels like ${Math.round(a.apparent_temperature)}°`);
    setText(place, where);
    facts.replaceChildren(...list.slice(0, 6).map(([name, value, id, deg]) => historyTap(app, id, { class: 'wx-fact' },
      h('small', {}, name), h('b', {}, value, deg == null ? null : windArrow(deg)))));
    chips.replaceChildren(...looks.map(([id, look]) => historyTap(app, id, { class: `wx-chip${look.colour ? ' coloured' : ''}${look.light ? ' light' : ''}`, style: look.colour ? `background:${look.colour}` : null }, look.text)));
    chips.hidden = !looks.length;
  }

  function drawHours(days) {
    const now = Date.now();
    const today = picked === 0;
    const from = today ? hourStart(now) : midnight(now, picked);
    const to = from + DAY;
    const day = days.find((d) => d.away === picked);
    setText(hoursTitle, today ? 'Next 24 hours' : `${DAYS[new Date(from).getDay()]} ${new Date(from).getDate()}, by the hour`);
    const points = hourly.map((f) => ({ at: Date.parse(f.datetime), t: f.temperature ?? null, r: f.precipitation_probability ?? null, c: f.condition, night: f.is_daytime === false }))
      .filter((p) => Number.isFinite(p.at) && p.at >= from - 3 * HOUR && p.at <= to + 3 * HOUR).sort((a, b) => a.at - b.at);
    const inside = points.filter((p) => p.at >= from && p.at <= to && p.t != null);
    if (inside.length < 2) {
      chart.replaceChildren();
      setText(hoursNote, hourlyFailed ? 'No hourly forecast from Home Assistant' : !hourly.length ? 'Waiting for the hourly forecast' : `The hourly forecast doesn't reach ${day ? DAYS[new Date(day.start).getDay()] : 'that day'} yet`);
      hoursNote.hidden = false;
      return;
    }
    hoursNote.hidden = true;
    const [W, top, bottom, left, right] = [734, 44, 148, 6, 728];
    const temps = points.filter((p) => p.t != null).map((p) => p.t);
    let lo = Math.floor(Math.min(...temps) - 1);
    let hi = Math.ceil(Math.max(...temps) + 1);
    if (hi - lo < 8) { const mid = (hi + lo) / 2; lo = Math.floor(mid - 4); hi = Math.ceil(mid + 4); }
    const x = (t) => left + (right - left) * (t - from) / (to - from);
    const y = (v) => bottom - (bottom - top) * (v - lo) / (hi - lo);
    const parts = [];
    // Rain chance as bars up from the bottom, out of 100%.
    points.forEach((p, i) => {
      if (!(p.r > 0)) return;
      const next = points[i + 1]?.at ?? p.at + HOUR;
      const a = Math.max(left, x(p.at));
      const b = Math.min(right, x(Math.min(next, p.at + 3 * HOUR)));
      if (b - a < 2) return;
      const tall = (bottom - top) * Math.min(100, p.r) / 100;
      parts.push(svg('rect', { class: 'wx-rainbar', x: (a + 1).toFixed(1), y: (bottom - tall).toFixed(1), width: (b - a - 2).toFixed(1), height: tall.toFixed(1), rx: 3 }));
    });
    parts.push(svg('line', { class: 'wx-base', x1: left, x2: right, y1: bottom, y2: bottom }));
    // Temperature, orange where it reaches the hot day mark.
    const heat = y(hot);
    parts.push(svg('defs', {}, svg('linearGradient', { id: 'wx-heat', x1: 0, x2: 0, y1: heat.toFixed(1), y2: (heat + 1).toFixed(1), gradientUnits: 'userSpaceOnUse' },
      svg('stop', { offset: 0, 'stop-color': 'var(--wx-hot)' }), svg('stop', { offset: 1, 'stop-color': 'var(--wx-mild)' }))));
    parts.push(svg('path', { class: 'wx-line', d: smoothPath(points.map((p) => (p.t == null ? null : [x(p.at), y(p.t)]))) }));
    // Every 3 hours: a picture, the temperature, the time and any real chance of rain.
    for (let k = 0; k <= 8; k++) {
      const at = from + k * 3 * HOUR;
      const t = between(points, at, 't');
      if (t == null) continue;
      const near = points.reduce((best, p) => (!best || Math.abs(p.at - at) < Math.abs(best.at - at) ? p : best), null);
      const px = x(at);
      const pic = svg('svg', { x: (px - 13 - (k === 0 ? -13 : k === 8 ? 13 : 0)).toFixed(1), y: 0, width: 26, height: 26, viewBox: '0 0 24 24' });
      pic.innerHTML = WX_ART[wxArt(near.c, near.night)];
      parts.push(pic);
      parts.push(svg('circle', { class: `wx-dot${t >= hot ? ' hot' : ''}`, cx: px.toFixed(1), cy: y(t).toFixed(1), r: 4.5 }));
      const anchor = k === 0 ? 'start' : k === 8 ? 'end' : 'middle';
      parts.push(svg('text', { class: 'wx-temp', x: px.toFixed(1), y: (y(t) - 10).toFixed(1), 'text-anchor': anchor }, `${Math.round(t)}°`));
      parts.push(svg('text', { class: 'wx-time', x: px.toFixed(1), y: bottom + 21, 'text-anchor': anchor }, k === 0 && today ? 'Now' : wxHourName(at)));
      if (k < 8) {
        const chance = Math.max(0, ...points.filter((p) => p.at >= at && p.at < at + 3 * HOUR && p.r != null).map((p) => p.r));
        if (chance >= 10) parts.push(svg('text', { class: 'wx-chance', x: x(at + 1.5 * HOUR).toFixed(1), y: bottom + 42, 'text-anchor': 'middle' }, `${Math.round(chance)}%`));
      }
    }
    chart.replaceChildren(...parts);
  }

  function drawDays(days) {
    if (!days.length) {
      cols.replaceChildren(h('div', { class: 'wx-note' }, daily.length ? 'No forecast days' : 'Waiting for the forecast'));
      setText(desc, '');
      return;
    }
    const highs = days.map((d) => d.f.temperature ?? d.f.templow);
    const lows = days.map((d) => d.f.templow ?? d.f.temperature);
    let low = Math.floor((Math.min(...lows) - 2) / 5) * 5;
    let high = Math.ceil((Math.max(...highs) + 2) / 5) * 5;
    if (high - low < 20) high = low + 20;
    const pos = (t) => (high - t) / (high - low) * 100;
    const marks = [];
    for (let t = Math.ceil(low / 10) * 10; t <= high; t += 10) marks.push(t);
    const axis = h('div', { class: 'wx-axis' }, marks.map((t) => h('span', { style: `top:calc(${pos(t) / 100} * (100% - var(--wx-off)) + var(--wx-top))` }, `${t}°`)));
    cols.replaceChildren(axis, ...days.map((d) => {
      const { f } = d;
      const date = new Date(d.start);
      const hi = f.temperature ?? f.templow;
      const lo = f.templow ?? hi;
      const top = pos(hi);
      const tall = Math.max(2, pos(lo) - top);
      const colour = hi >= hot ? 'var(--wx-hot)' : lo < 15 && hi < 26 ? 'var(--wx-cool)' : 'var(--wx-mild)';
      const foot = lo < 18 ? 'var(--wx-cool)' : 'var(--wx-mild)';
      const chance = f.precipitation_probability;
      const mm = f.precipitation ? `${round1(f.precipitation)} mm` : '';
      return h('button', { class: 'wx-col', type: 'button', 'data-away': d.away, 'aria-pressed': String(d.away === picked),
        'aria-label': `${d.away ? LONG_DAYS[date.getDay()] : 'Today'}, ${f.templow == null ? '' : `${Math.round(lo)} to `}${Math.round(hi)} degrees${chance == null ? '' : `, ${Math.round(chance)}% chance of rain`}` },
        h('span', { class: 'wx-dname' }, d.away ? DAYS[date.getDay()] : 'Today', h('small', {}, d.away ? `${date.getDate()}` : `${DAYS[date.getDay()]} ${date.getDate()}`)),
        wxIcon(f.condition, 38),
        h('span', { class: 'wx-temps' },
          h('span', { class: 'wx-hi', style: `top:calc(${top}% - 24px)` }, `${Math.round(hi)}°`),
          h('span', { class: 'wx-span', style: `top:${top}%;height:${tall}%;background:linear-gradient(${colour},${foot})` }),
          h('span', { class: 'wx-lo', style: `top:calc(${top + tall}% + 6px)` }, f.templow == null ? '' : `${Math.round(lo)}°`)),
        h('span', { class: 'wx-wet' },
          h('span', { class: 'wx-tub' }, h('i', { style: `height:${Math.max(0, Math.min(100, chance ?? 0))}%` })),
          h('b', { class: chance >= wetChance ? 'wet' : '' }, chance == null ? '–' : `${Math.round(chance)}%`),
          h('small', {}, mm || ' ')));
    }));
    const day = days.find((d) => d.away === picked) || days[0];
    const date = new Date(day.start);
    desc.replaceChildren(h('b', {}, day.away ? `${LONG_DAYS[date.getDay()]} ${date.getDate()}: ` : 'Today: '), dayDescription(day.f));
  }

  let drawnDays = '';
  let wasOpen = false;
  function draw() {
    const now = Date.now();
    const days = forecastDays(daily, now);
    if (!days.some((d) => d.away === picked)) picked = 0;
    // The radar opens by itself only on a day with some chance of rain today; otherwise it waits behind Radar.
    const today = days.find((d) => d.away === 0)?.f;
    wet = Boolean(today) && ((today.precipitation_probability ?? 0) > 0 || (today.precipitation ?? 0) > 0);
    const open = radarOpen();
    weekCard.classList.toggle('radar-open', open);
    if (open && !wasOpen) radarPoll.now();
    wasOpen = open;
    if (fold) {
      setAttr(fold, 'aria-expanded', String(open));
      setAttr(fold, 'aria-label', open ? 'Fold away the rain radar' : 'Show the rain radar');
      setText(foldText, open ? 'Hide' : 'Radar');
    }
    const key = JSON.stringify([midnight(now), hourStart(now), picked, forecastStamp, hourlyFailed]);
    if (key === drawnDays) return;
    drawnDays = key;
    drawDays(days);
    drawHours(days);
  }

  return {
    el: h('section', { class: 'page weather', 'aria-label': page.name }, nowCard, hoursCard, weekCard),
    update() { updateNow(); draw(); if (hosted && hosted !== 'loading') hosted.hass = app.hass; },
    show() { dailyPoll.start(); hourlyPoll.start(); radarPoll.start(); },
    hide() { dailyPoll.stop(); hourlyPoll.stop(); radarPoll.stop(); },
    idle() { picked = 0; radarChoice = null; draw(); },
  };
}

// ---- station.js
// The weather station: every weather reading Home Assistant has, side by side, with the last 24 hours on charts.
// It opens from the Station button on the Weather page (a sheet on the tablet, a page of its own on the phone).
// Settings, under pages.weather.station:
//   sources: each a name and its sensors (temperature, feels_like, humidity, dew_point, wind, gust, wind_direction,
//            pressure, rain_today, rain, uv, cloud), or a weather entity (weather:) whose readings come from its attributes.
//   today:   the forecast for today: text, high, low, uv, uv_from, uv_to, fire, rain_chance, rain_amount, warnings.

// [key, name, unit when the entity has none, the weather entity's attribute]
const STATION_MEASURES = [
  ['temperature', 'Temperature', '°C', 'temperature'],
  ['feels_like', 'Feels like', '°C', 'apparent_temperature'],
  ['humidity', 'Humidity', '%', 'humidity'],
  ['dew_point', 'Dew point', '°C', 'dew_point'],
  ['wind', 'Wind', 'km/h', 'wind_speed'],
  ['gust', 'Gusts', 'km/h', 'wind_gust_speed'],
  ['wind_direction', 'Wind from', '', 'wind_bearing'],
  ['pressure', 'Pressure', 'hPa', 'pressure'],
  ['rain_today', 'Rain today', 'mm', null],
  ['rain', 'Rain now', 'mm', null],
  ['uv', 'UV index', '', 'uv_index'],
  ['cloud', 'Cloud cover', '%', 'cloud_coverage'],
];
const STATION_KEYS = STATION_MEASURES.map((m) => m[0]);
// Each chart: its name and the readings on it. The second reading is drawn dashed.
const STATION_CHARTS = [
  ['Temperature', ['temperature', 'feels_like'], 'Dashed: feels like'],
  ['Humidity', ['humidity']],
  ['Wind', ['wind', 'gust'], 'Dashed: gusts'],
  ['Pressure', ['pressure']],
  ['Rain today', ['rain_today'], null, true],
  ['Dew point', ['dew_point']],
];
const STATION_TODAY = ['text', 'high', 'low', 'uv', 'uv_from', 'uv_to', 'fire', 'rain_chance', 'rain_amount', 'warnings'];
// One colour for each source, the same in every chart and in the key.
const STATION_COLOURS = ['#ef7b3a', 'var(--use)', 'var(--bat)', '#8a6df2', '#d9822b'];

// A line chart over time: series [{ points: [[at, value]], colour, dashed }], or columns: [{ at, until, value, colour }].
// Small enough for a card; the y axis has three labels.
function timeChart({ width, height, from, to, series = [], unit = '', zero = false, floor = null, ceiling = null, digits = 0, label = '' }) {
  const left = 40;
  const right = width - 8;
  const top = 10;
  const bottom = height - 24;
  const values = series.flatMap((s) => s.points.map((p) => p[1])).filter((v) => v != null);
  const el = svg('svg', { class: 'tchart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': label });
  if (!values.length) {
    el.append(svg('text', { class: 'tchart-none', x: width / 2, y: height / 2, 'text-anchor': 'middle' }, 'No readings in the last 24 hours'));
    return el;
  }
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (zero) lo = Math.min(0, lo);
  if (floor != null) lo = Math.min(lo, floor);
  if (ceiling != null) hi = Math.max(hi, ceiling);
  const span = hi - lo || 1;
  lo -= zero && lo === 0 ? 0 : span * 0.1;
  hi += span * 0.1;
  const x = (t) => left + (right - left) * (t - from) / (to - from);
  const y = (v) => bottom - (bottom - top) * (v - lo) / (hi - lo);
  const parts = [];
  // Lines at the bottom, middle and top, labelled.
  for (const f of [0, 0.5, 1]) {
    const v = lo + (hi - lo) * f;
    parts.push(svg('line', { class: 'tchart-grid', x1: left, x2: right, y1: y(v).toFixed(1), y2: y(v).toFixed(1) }));
    parts.push(svg('text', { class: 'tchart-y', x: left - 6, y: (y(v) + 5).toFixed(1), 'text-anchor': 'end' }, `${v.toFixed(digits)}${unit}`));
  }
  // A time every 6 hours.
  let first = nextHour(from);
  while (new Date(first).getHours() % 6) first = hourStart(first + 90 * 60000);
  for (let t = first; t <= to; t += 6 * HOUR) {
    const px = x(t);
    if (px < left + 12 || px > right - 12) continue;
    parts.push(svg('line', { class: 'tchart-tick', x1: px.toFixed(1), x2: px.toFixed(1), y1: top, y2: bottom }));
    const hour = new Date(t).getHours();
    parts.push(svg('text', { class: 'tchart-x', x: px.toFixed(1), y: height - 5, 'text-anchor': 'middle' }, hour === 0 ? 'midnight' : hour === 12 ? 'noon' : hour < 12 ? `${hour} am` : `${hour - 12} pm`));
  }
  for (const s of series) {
    const pts = s.points.filter((p) => p[1] != null);
    if (!pts.length) continue;
    // A reading holds until the next one: steps, not curves, so a quiet sensor doesn't look like a slope.
    let d = '';
    pts.forEach(([at, v], i) => {
      const px = x(Math.max(from, at)).toFixed(1);
      const py = y(v).toFixed(1);
      d += i === 0 ? `M${px} ${py}` : `H${px}V${py}`;
    });
    d += `H${x(to).toFixed(1)}`;
    parts.push(svg('path', { class: `tchart-line${s.dashed ? ' dashed' : ''}`, d, style: `stroke:${s.colour}` }));
    const last = pts.at(-1);
    if (!s.dashed) parts.push(svg('circle', { class: 'tchart-dot', cx: x(to).toFixed(1), cy: y(last[1]).toFixed(1), r: 3.5, style: `fill:${s.colour}` }));
  }
  el.replaceChildren(...parts);
  return el;
}

// Readings from Home Assistant's history: { entityId: [[at, value]] }, oldest first. Numbers, or the words for wind direction.
function historySeries(found, ids, attr) {
  const out = {};
  for (const id of ids) {
    out[id] = (found[id] || []).map((x) => {
      const at = (x.lu ?? x.lc ?? Date.parse(x.last_updated ?? x.last_changed) / 1000) * 1000;
      const raw = attr ? (x.a ?? x.attributes ?? {})[attr] : (x.s ?? x.state);
      const n = Number(raw);
      return [at, raw == null || raw === '' || !Number.isFinite(n) ? null : n];
    }).filter((p) => Number.isFinite(p[0]));
  }
  return out;
}

function stationSettings(config) {
  const s = config.pages.weather?.station;
  if (!s || !asList(s.sources).length) return null;
  return { sources: asList(s.sources), today: s.today || {} };
}

function stationSheet(app) {
  const s = stationSettings(app.config);
  if (!s) return null;
  let past = null; // { entityId: [[at, value]] } plus weather entities as `${id}|${attr}`
  let loadedAt = 0;
  let drawn = '';
  let chartsDrawn = '';

  const source = (src, i) => ({ ...src, colour: src.colour || STATION_COLOURS[i % STATION_COLOURS.length], name: src.name || app.hass?.states[src.weather]?.attributes.friendly_name || `Source ${i + 1}` });
  const sources = () => s.sources.map(source);
  // Where a reading comes from: { id, attr } for a weather entity's attribute, { id } for a sensor, or null.
  function whereFrom(src, key) {
    if (src[key]) return { id: src[key] };
    const attr = STATION_MEASURES.find((m) => m[0] === key)?.[3];
    if (src.weather && attr && app.hass.states[src.weather]?.attributes[attr] != null) return { id: src.weather, attr };
    return null;
  }
  // The reading now, as words: "22.5°", "51%", "14 km/h", "SE".
  function reading(src, key) {
    const from = whereFrom(src, key);
    if (!from) return null;
    const state = app.hass.states[from.id];
    if (!state) return { text: 'Not found', id: from.id };
    if (!from.attr && problem(app.hass, from.id)) return { text: '–', id: from.id };
    const raw = from.attr ? state.attributes[from.attr] : state.state;
    const m = STATION_MEASURES.find((x) => x[0] === key);
    if (key === 'wind_direction') {
      const b = wxBearing(raw);
      return { text: b ? b.word : '–', id: from.id, deg: b?.deg };
    }
    const n = Number(raw);
    if (raw == null || raw === '' || raw === 'unknown') return { text: '–', id: from.id };
    if (!Number.isFinite(n)) return { text: String(raw), id: from.id };
    const unitKey = { temperature: 'temperature_unit', feels_like: 'temperature_unit', dew_point: 'temperature_unit', wind: 'wind_speed_unit', gust: 'wind_speed_unit', pressure: 'pressure_unit' }[key];
    const unit = from.attr ? state.attributes[unitKey] || m[2] : state.attributes.unit_of_measurement ?? m[2];
    const digits = ['temperature', 'feels_like', 'dew_point', 'rain_today', 'rain', 'pressure'].includes(key) ? 1 : 0;
    const shown = unit === '°C' || unit === '°F' ? `${n.toFixed(digits)}°` : `${n.toFixed(digits)}${unit === '%' ? '%' : unit ? ` ${unit}` : ''}`;
    return { text: shown, id: from.id, value: n };
  }

  // ---- Now, from each source
  const table = h('div', { class: 'stn-table' });
  const keyRow = h('div', { class: 'stn-keys' });
  // ---- Today's forecast
  const today = h('div', { class: 'stn-today' });
  // ---- Charts
  const charts = h('div', { class: 'stn-charts' });
  const loadNote = h('span', { class: 'card-note' });

  const close = () => { shade.hidden = true; drawn = ''; chartsDrawn = ''; poll.stop(); };
  const body = h('div', { class: 'stn-body' },
    h('div', { class: 'stn-side' },
      h('section', { class: 'stn-card', 'aria-label': 'Now, from each source' }, h('p', { class: 'think-label' }, 'Now, from each source'), table),
      h('section', { class: 'stn-card', 'aria-label': 'Today' }, h('p', { class: 'think-label' }, 'Today'), today)),
    h('div', { class: 'stn-main' },
      h('div', { class: 'stn-mainhead' }, h('p', { class: 'think-label' }, 'Last 24 hours'), keyRow, loadNote),
      charts));
  const sheet = h('div', { class: 'sheet think-sheet stn-sheet', role: 'dialog', 'aria-label': 'Weather station' },
    h('div', { class: 'think-head' },
      h('button', { type: 'button', class: 'think-back', 'aria-label': 'Back', onclick: close }, icon('M15 5l-7 7 7 7', 24), 'Back'),
      h('h2', {}, 'Weather station'), h('button', { type: 'button', class: 'strong', onclick: close }, 'Close')),
    body);
  const shade = h('div', { class: 'shade think-shade stn-shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);

  // The last 24 hours from Home Assistant: sensors as plain readings, weather entities with their attributes.
  async function load() {
    const end = Date.now();
    const from = end - DAY;
    const list = sources();
    const plain = new Set();
    const full = new Set();
    for (const src of list) {
      for (const [, keys] of STATION_CHARTS) {
        for (const key of keys) {
          const where = whereFrom(src, key);
          if (where) (where.attr ? full : plain).add(where.id);
        }
      }
    }
    const ask = (ids, attrs) => (ids.length ? app.hass.callWS({
      type: 'history/history_during_period', start_time: new Date(from).toISOString(), end_time: new Date(end).toISOString(),
      entity_ids: ids, minimal_response: !attrs, no_attributes: !attrs, significant_changes_only: false,
    }) : Promise.resolve({}));
    const [a, b] = await Promise.all([ask([...plain], false), ask([...full], true)]);
    const out = historySeries(a, [...plain]);
    for (const id of full) {
      for (const m of STATION_MEASURES) if (m[3]) out[`${id}|${m[3]}`] = historySeries(b, [id], m[3])[id];
    }
    past = { series: out, from, to: end };
    loadedAt = end;
    drawn = '';
    update();
    return true;
  }
  const poll = poller(app, load, 10 * 60000, 60000);

  function drawTable(list) {
    const rows = STATION_MEASURES.filter(([key]) => list.some((src) => whereFrom(src, key)));
    table.style.setProperty('--stn-cols', list.length);
    table.replaceChildren(
      h('span', { class: 'stn-corner' }),
      ...list.map((src) => h('b', { class: 'stn-src', style: `--c:${src.colour}` }, h('i', {}), h('span', {}, src.name, src.note ? h('small', {}, src.note) : null))),
      ...rows.flatMap(([key, name]) => [
        h('span', { class: 'stn-name' }, name),
        ...list.map((src) => {
          const r = reading(src, key);
          if (!r) return h('span', { class: 'stn-cell none' }, '');
          return historyTap(app, r.id, { class: 'stn-cell' }, r.text, r.deg == null ? null : windArrow(r.deg));
        }),
      ]));
    keyRow.replaceChildren(...list.map((src) => h('span', { class: 'stn-key', style: `--c:${src.colour}` }, h('i', {}), src.name)));
  }

  function drawToday() {
    const t = s.today;
    const { hass } = app;
    const words = (id) => (id && hass.states[id] && !problem(hass, id) && !['unknown', ''].includes(hass.states[id].state) ? String(hass.states[id].state) : null);
    const facts = [];
    const add = (name, text, id) => { if (text) facts.push(historyTap(app, id, { class: 'stn-fact' }, h('small', {}, name), h('b', {}, text))); };
    const deg = (id) => { const n = numberOf(hass, id); return n == null ? null : `${Math.round(n)}°`; };
    add('High', deg(t.high), t.high);
    add('Low', deg(t.low), t.low);
    const chance = numberOf(hass, t.rain_chance);
    add('Rain chance', chance == null ? null : `${Math.round(chance)}%`, t.rain_chance);
    const amount = words(t.rain_amount);
    add('Rain amount', amount == null ? null : `${amount === '0' ? 'None' : `${amount} mm`}`, t.rain_amount);
    const uv = t.uv ? chipLook(hass, { entity: t.uv, kind: 'uv', name: '' }) : null;
    const timeOf = (id) => { const w = words(id); const d = w ? new Date(w) : null; return d && !Number.isNaN(d.getTime()) ? formatTime(d) : null; };
    const uvFrom = timeOf(t.uv_from);
    const uvTo = timeOf(t.uv_to);
    if (uv) facts.push(historyTap(app, t.uv, { class: 'stn-fact stn-tone', style: uv.colour ? `--tone:${uv.colour}` : null }, h('small', {}, 'UV'),
      h('b', {}, uv.text.trim().replace(/^./, (c) => c.toUpperCase())), uvFrom && uvTo ? h('span', { class: 'mute' }, `Protect ${uvFrom} to ${uvTo}`) : null));
    const fire = t.fire ? chipLook(hass, { entity: t.fire, kind: 'fire', name: '' }) : null;
    if (fire) facts.push(historyTap(app, t.fire, { class: 'stn-fact stn-tone', style: fire.colour ? `--tone:${fire.colour}` : null }, h('small', {}, 'Fire danger'), h('b', {}, fire.text.trim().replace(/^./, (c) => c.toUpperCase()))));
    const warn = t.warnings ? chipLook(hass, { entity: t.warnings, kind: 'warnings' }) : null;
    if (warn) facts.push(historyTap(app, t.warnings, { class: `stn-fact${warn.colour ? ' stn-tone' : ''}`, style: warn.colour ? `--tone:${warn.colour}` : null }, h('small', {}, 'Warnings'), h('b', {}, warn.text)));
    const text = words(t.text);
    today.replaceChildren(text ? h('p', { class: 'stn-text' }, text) : null, h('div', { class: 'stn-facts' }, facts));
  }

  function drawCharts(list) {
    const phone = app.stage?.hasAttribute('data-phone');
    const width = phone ? 360 : 330;
    const from = past ? past.from : Date.now() - DAY;
    const to = past ? Math.max(past.to, Date.now()) : Date.now();
    const cards = [];
    for (const [name, keys, note, zero] of STATION_CHARTS) {
      const series = [];
      let first = null;
      let unit = '';
      for (const src of list) {
        keys.forEach((key, k) => {
          const where = whereFrom(src, key);
          if (!where) return;
          first = first || where.id;
          if (!unit) {
            const r = reading(src, key);
            unit = r?.text.match(/°|%/)?.[0] || '';
          }
          const points = past?.series[where.attr ? `${where.id}|${where.attr}` : where.id] || [];
          series.push({ points, colour: src.colour, dashed: k > 0 });
        });
      }
      if (!series.length) continue;
      const usedNote = note && series.some((x) => x.dashed) ? note : null;
      const digits = name === 'Rain today' ? 1 : 0;
      cards.push(historyTap(app, first, { class: 'stn-chart', 'aria-label': `${name}, last 24 hours` },
        h('span', { class: 'stn-charthead' }, h('b', {}, name), usedNote ? h('small', {}, usedNote) : null),
        past ? timeChart({ width, height: 150, from, to, series, unit, zero: Boolean(zero), ceiling: zero ? 1 : null, digits, label: `${name}, last 24 hours` })
          : h('span', { class: 'stn-wait' }, 'Loading the last 24 hours')));
    }
    charts.replaceChildren(...cards);
  }

  function update() {
    if (shade.hidden || !app.hass) return;
    const list = sources();
    const key = JSON.stringify([loadedAt, Math.floor(Date.now() / 60000), list.map((src) => STATION_KEYS.map((k) => { const w = whereFrom(src, k); return w ? [app.hass.states[w.id]?.state, w.attr ? app.hass.states[w.id]?.attributes[w.attr] : null] : null; })),
      STATION_TODAY.map((k) => app.hass.states[s.today[k]]?.state), app.stage?.hasAttribute('data-phone')]);
    if (key === drawn) return;
    drawn = key;
    drawTable(list);
    drawToday();
    // The charts change only with a history reload (and the layout), or every 10 minutes to keep up with now.
    const chartKey = JSON.stringify([loadedAt, Math.floor(Date.now() / 600000), app.stage?.hasAttribute('data-phone')]);
    if (chartKey !== chartsDrawn) { chartsDrawn = chartKey; drawCharts(list); }
    setText(loadNote, past ? `Updated ${formatTime(new Date(loadedAt))}` : '');
  }

  return {
    el: shade,
    open() { shade.hidden = false; drawn = ''; chartsDrawn = ''; body.scrollTop = 0; update(); poll.start(); },
    close,
    update,
  };
}

// ---- aircon.js
// Air con page: the air con itself and Smart AC on the left, then a card per floor (downstairs, then
// upstairs) with its plan, each room's airflow and its groups. Each part is its own card, so they can stack later.
// It uses Home's air con, rooms, plans and comfort settings unless the page gives its own.

const AIR_MODES = [['off', 'Off'], ['cool', 'Cool'], ['heat', 'Heat'], ['fan_only', 'Fan'], ['dry', 'Dry'], ['auto', 'Auto'], ['heat_cool', 'Auto']];
const AIR_DOING = { cool: 'Cooling', heat: 'Heating', fan_only: 'Fan only', dry: 'Drying', auto: 'Auto', heat_cool: 'Auto' };
const AIR_FANS = { low: 'Low', medium: 'Med', middle: 'Med', high: 'High', auto: 'Auto' };
const AIR_TIMERS = [['30 min', 30], ['1 hour', 60], ['2 hours', 120], ['3 hours', 180]];
const AIR_WAIT = 8000; // how long a change shows before giving way to what the device reports

// "7:01 PM" as Smart AC writes it, in the dashboard's own style.
const airClock = (text) => String(text || '').replace(/\s*([AP])M$/i, (m, x) => ` ${x.toLowerCase()}m`);

// A choice shows as made straight away, then gives way to the device once it agrees or the wait is over.
function airPending(changed) {
  let value = null;
  let was;
  let seen;
  let timer = 0;
  return {
    // The pressed value shows until Home Assistant reports it, reports something new, or the wait runs out.
    get: (real) => {
      seen = real;
      if (value != null && (value === real || real !== was)) { value = null; clearTimeout(timer); }
      return value ?? real;
    },
    set(v) {
      value = v;
      was = seen;
      clearTimeout(timer);
      timer = setTimeout(() => { value = null; changed(); }, AIR_WAIT);
      changed();
    },
  };
}

// A bar to drag or tap for an airflow percentage, in steps of 5. It is sent when the finger lifts.
// A drag bar from 0 to `max` in steps of `step`: a damper's airflow in %.
function airBar(app, label, { read, send, enabled, max = 100, step = 5, show = (v) => `${v}%`, off = 'Off', what = 'airflow' }) {
  const fill = h('i', {});
  const text = h('span', {});
  const el = h('div', { class: 'air-bar', role: 'slider', tabindex: '0', 'aria-label': `${label} ${what}`, 'aria-valuemin': '0', 'aria-valuemax': String(max) }, fill, text);
  let wanted = null;
  let timer = 0;
  let dragging = false;
  let start = null; // where the finger went down, to tell a drag along the bar from a scroll past it
  const at = (e) => {
    const box = el.getBoundingClientRect();
    return Math.max(0, Math.min(max, Math.round(((e.clientX - box.left) / box.width) * (max / step)) * step));
  };
  const hold = () => { clearTimeout(timer); timer = setTimeout(() => { wanted = null; update(); }, AIR_WAIT); };
  const go = () => { const v = wanted; hold(); send(v); update(); };
  el.addEventListener('pointerdown', (e) => {
    if (!enabled()) return;
    dragging = true;
    start = { x: e.clientX, y: e.clientY, along: false };
    clearTimeout(timer);
    wanted = at(e);
    haptic(app.host);
    update();
  });
  const drop = () => { dragging = false; start = null; wanted = null; update(); };
  el.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = Math.abs(e.clientX - start.x);
    const dy = Math.abs(e.clientY - start.y);
    // Up or down first: a scroll of the page, not a change. Nothing is sent.
    if (!start.along && dy > 10 && dy > dx) return drop();
    if (!start.along && dx > 6) { start.along = true; el.setPointerCapture?.(e.pointerId); }
    wanted = at(e);
    update();
  });
  el.addEventListener('pointerup', () => { if (dragging) { dragging = false; start = null; go(); } });
  el.addEventListener('pointercancel', drop);
  el.addEventListener('keydown', (e) => {
    const by = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step }[e.key];
    if (!by || !enabled()) return;
    e.preventDefault();
    wanted = Math.max(0, Math.min(max, (wanted ?? read() ?? 0) + by));
    clearTimeout(timer);
    timer = setTimeout(go, 900);
    update();
  });
  function update(word) {
    const value = wanted ?? read();
    setStyle(fill, 'width', `${((value ?? 0) / max) * 100}%`);
    setText(text, value === 0 ? off : (wanted == null && word) || (value == null ? '–' : show(value)));
    setAttr(el, 'aria-valuenow', value ?? 0);
    setAttr(el, 'aria-disabled', !enabled());
  }
  return { el, update, busy: () => wanted != null };
}

// A room's ceiling fan: its speed between a − and a + button, off at 0. It goes through Smart AC's own fan
// script (which turns a fan on, sets its direction and its speed), then marks the fan as set by hand, so
// Smart AC leaves it alone until it hands the fans back in the morning. Two quick taps send one change.
//   fan: { speed: input_number.x, room: master, manual: input_boolean.y, power: input_boolean.z }
function fanSteps(app, room) {
  const f = room.fan;
  const most = f.max ?? 6;
  const ok = () => app.connected && !problem(app.hass, f.speed);
  const step = createStepper({
    read: () => fanSpeed(app.hass, f),
    limits: () => [0, most],
    send: (speed) => {
      const steps = f.set ? asList(f.set).map((s) => ({ ...s, data: { ...(s.data || {}), speed } }))
        : [{ action: 'script.smart_ac_set_fan', data: { room: f.room, speed } }];
      if (f.manual) steps.push({ action: 'input_boolean.turn_on', target: { entity_id: f.manual } });
      return runFor(app, `${room.name} fan`, steps);
    },
    changed: () => update(), wait: 900,
  });
  // At either end a press does nothing, so a tap on − at off never sends.
  const press = (by) => {
    const v = step.value();
    if (!ok() || v == null || (by < 0 && v <= 0) || (by > 0 && v >= most)) return;
    haptic(app.host);
    step.press(by);
  };
  const text = h('span', { 'aria-live': 'polite' });
  const slower = pushButton({ class: 'fan-step', 'aria-label': `${room.name} fan slower` }, () => press(-1), '−');
  const faster = pushButton({ class: 'fan-step', 'aria-label': `${room.name} fan faster` }, () => press(1), '+');
  const el = h('div', { class: 'air-fan', role: 'group', 'aria-label': `${room.name} ceiling fan` }, slower, h('b', {}, fanIcon(), text), faster);
  function update() {
    const v = step.value();
    setText(text, v == null ? '–' : v === 0 ? 'Off' : String(v));
    setAttr(el, 'data-on', v > 0);
    setAttr(slower, 'aria-disabled', !ok() || v == null || v <= 0);
    setAttr(faster, 'aria-disabled', !ok() || v == null || v >= most);
  }
  return { el, update, byHand: () => Boolean(f.manual) && app.hass.states[f.manual]?.state === 'on' };
}

// Humidity worth a mention: outside the comfortable range, [low, high] in %, 30 to 60 unless set.
function humidNote(n, range) {
  if (n == null || !Number.isFinite(Number(n)) || n <= 0) return null;
  const [low, high] = Array.isArray(range) ? range : [30, 60];
  if (n > high) return { text: `Humid ${Math.round(n)}%`, tone: 'wet' };
  if (n < low) return { text: `Dry ${Math.round(n)}%`, tone: 'dry' };
  return null;
}

function airconPage(app, page, settings) {
  const home = app.config.pages.home || {};
  const homeAc = home.aircon || {};
  const entity = settings.entity || homeAc.entity;
  if (!entity) return basicPage(app, page, settings);
  const smart = settings.smart || homeAc.smart || null;
  const houseTemp = settings.temperature || homeAc.temperature;
  const outsideId = settings.outside || home.weather;
  const allRooms = settings.rooms || home.rooms || {};
  const plans = settings.plans || home.plans || {};
  const comfort = settings.comfort ?? home.comfort;
  const target = { entity_id: entity };
  const ac = () => app.hass.states[entity];
  const ready = () => app.connected && !problem(app.hass, entity);

  // ---- Smart AC
  const smartOn = () => Boolean(smart) && app.hass.states[smart.enabled]?.state === 'on';
  const pausedUntil = () => {
    const t = app.hass.states[smart?.paused_until]?.attributes.timestamp * 1000;
    return t > Date.now() ? new Date(t) : null;
  };
  // Dampers Smart AC is leaving alone because they were moved by hand. "Hand back now" does not clear these,
  // and neither do fans set by hand, so `resume_manual` (when set) has its own button.
  const damperHolds = () => asList(app.hass.states[smart?.control]?.attributes?.damper_holds).filter((x) => x?.zone);
  // Like Home: a change to the air con itself pauses Smart AC first. Rooms never do: Home Assistant
  // notices a room changed by hand and leaves just that room alone for a while.
  const change = (step) => runFor(app, 'Air con', [...(smartOn() ? asList(smart.pause) : []), step]);

  // ---- The air con
  const outside = h('span', { class: 'card-note' });
  const status = h('div', { class: 'air-status' });
  const house = historyTap(app, houseTemp, { class: 'air-house', 'aria-label': 'House temperature history' });
  const goal = historyTap(app, entity, { class: 'air-goal', 'aria-label': 'Air con history' });
  const step = createStepper({
    read: () => ac()?.attributes.temperature,
    limits: () => [ac()?.attributes.min_temp ?? 16, ac()?.attributes.max_temp ?? 30],
    send: (value) => change({ action: 'climate.set_temperature', target, data: { temperature: value } }),
    changed: () => update(), wait: 900,
  });
  const by = () => ac()?.attributes.target_temp_step || 1;
  const cooler = pushButton({ class: 'air-step', 'aria-label': 'Cooler' }, () => step.press(-by()), '−');
  const warmer = pushButton({ class: 'air-step', 'aria-label': 'Warmer' }, () => step.press(by()), '+');

  const mode = airPending(() => update());
  const fan = airPending(() => update());
  const modeBox = h('div', { class: 'air-btns air-three' });
  const fanBox = h('div', { class: 'air-btns air-four' });
  let modesDrawn = '';
  let fansDrawn = '';
  let modeButtons = [];
  let fanButtons = [];
  const setMode = (m) => {
    mode.set(m);
    change({ action: 'climate.set_hvac_mode', target, data: { hvac_mode: m } }).then((ok) => { if (ok && m === 'off') app.nightOff?.ask(); });
  };
  const setFan = (f) => {
    fan.set(f);
    change({ action: 'climate.set_fan_mode', target, data: { fan_mode: f } });
  };

  // The off timer: a Home Assistant timer that an automation of the house's own turns the air con off with.
  const timerId = settings.timer;
  const timerButtons = AIR_TIMERS.map(([name, minutes]) => pushButton({ 'data-minutes': minutes }, () => runFor(app, 'Off timer',
    [{ action: 'timer.start', target: { entity_id: timerId }, data: { duration: `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}:00` } }]), name));
  const timerText = h('span', {});
  const timerCancel = pushButton({}, () => runFor(app, 'Off timer', [{ action: 'timer.cancel', target: { entity_id: timerId } }]), 'Cancel');
  const timerRow = h('div', { class: 'air-timer', hidden: '' }, timerText, timerCancel);
  const timerBox = h('div', { class: 'air-btns air-four' }, timerButtons);
  const timerPart = timerId ? h('div', {}, h('p', { class: 'air-label' }, 'Turn off'), timerBox, timerRow) : null;
  if (timerId) holdHistory(timerRow, timerId);

  // A switch that turns Smart AC on or off altogether (its `enabled` entity).
  const smartPending = airPending(() => update());
  const smartSwitch = pushButton({ class: 'air-switch', role: 'switch', 'aria-label': 'Smart AC' }, () => {
    const on = smartPending.get(app.hass.states[smart.enabled]?.state) === 'on';
    smartPending.set(on ? 'off' : 'on');
    runFor(app, 'Smart AC', [{ action: on ? 'homeassistant.turn_off' : 'homeassistant.turn_on', target: { entity_id: smart.enabled } }]);
  }, h('i', {}));
  const smartTitle = h('b', {});
  // Pause, or once paused Hand back…, which opens what Smart AC would do before handing back.
  const smartButton = pushButton({ class: 'air-smart-small' }, () => (pausedUntil() && app.handback ? app.openHandback() : runFor(app, 'Smart AC', asList(pausedUntil() ? smart.resume : smart.pause))));
  const smartLine = h('p', {});
  // Set by hand: a small line, and a small Hand back button that opens what Smart AC would do (app.handback).
  const holdsText = h('span', {});
  const holdsButton = app.handback ? pushButton({ class: 'air-smart-small' }, () => app.openHandback(), 'Hand back…') : null;
  const holdsRow = h('div', { class: 'air-smart-holds', hidden: '' }, holdsText, holdsButton);
  // Why it wants what it wants: the line and a button open Smart AC thinking.
  const whyButton = app.thinking ? h('button', { type: 'button', class: 'air-why', 'aria-label': 'Why', onclick: () => app.openThinking() },
    svg('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'aria-hidden': 'true' },
      svg('circle', { cx: 12, cy: 12, r: 9.5 }), svg('path', { d: 'M9.4 9.3a2.7 2.7 0 1 1 3.8 2.5c-.8.3-1.2 1-1.2 1.8v.5' }), svg('circle', { cx: 12, cy: 17.2, r: 0.6, fill: 'currentColor' }))) : null;
  const smartText = app.thinking ? h('button', { type: 'button', class: 'air-smart-line', onclick: () => app.openThinking() }, smartLine) : smartLine;
  const smartBox = smart ? h('div', { class: 'air-smart' }, h('div', { class: 'air-smart-head' }, h('b', {}, 'Smart AC'), whyButton, smartSwitch), h('div', { class: 'air-smart-top' }, smartTitle, smartButton), smartText, holdsRow) : null;
  // Held off because the windows are probably open: a button to say they're shut.
  const shutButton = pushButton({ class: 'air-smart-small', hidden: '' }, () => runFor(app, 'Smart AC', [{ action: nightNow(app, smart?.plan)?.shut_action }]), 'Windows are shut');
  if (smart) { smartBox.append(shutButton); holdHistory(smartTitle.parentElement, smart.enabled); }

  const changedBy = h('p', { class: 'air-by', hidden: '' }); // who last changed the air con, from the Smart AC log

  const acCard = h('section', { class: 'card air-card air-ac', 'aria-label': 'Air con' },
    h('div', { class: 'card-head' }, h('h2', {}, 'Air con'), outside),
    status, changedBy,
    h('div', { class: 'air-target' }, cooler, h('div', { class: 'air-goalbox' }, goal, house), warmer),
    h('div', {}, h('p', { class: 'air-label' }, 'Mode'), modeBox),
    h('div', {}, h('p', { class: 'air-label' }, 'Fan'), fanBox),
    timerPart, smartBox);

  // What Smart AC would do, from its plan sensor, in one line.
  function planLine(paused) {
    const attrs = app.hass.states[smart.plan]?.attributes;
    const plan = attrs?.plan;
    if (!plan) return '';
    const what = plan.mode === 'off' || !plan.mode ? 'the AC off'
      : plan.mode === 'cool' ? (plan.setpoint != null ? `to cool to ${plan.setpoint}°` : 'to cool')
        : plan.mode === 'heat' ? (plan.setpoint != null ? `to heat to ${plan.setpoint}°` : 'to heat') : `the AC on ${MODES[plan.mode] || plan.mode}`;
    const why = plan.reason ? `: ${plan.reason}` : '';
    const energy = attrs.energy;
    const battery = energy?.proj_pct != null ? `, with the battery at ${Math.round(energy.proj_pct)}% by ${energy.proj_at || 'sunset'}` : '';
    const tier = energy?.tier || plan.tier;
    // Some plans (a bedroom past its night limit) run even while Smart AC is paused.
    return `${paused ? ((plan.safety ?? plan.force) ? 'Even while paused, it wants' : 'When it takes over, it wants') : 'It wants'} ${what}${why}.${tier ? ` Energy is ${tier}${battery}.` : ''}`;
  }

  // ---- Rooms
  const floors = ['down', 'up'].filter((f) => allRooms[f]?.length);
  const rooms = floors.flatMap((f) => allRooms[f]);
  const zoneOff = (room) => {
    const zone = room.zone && app.hass.states[room.zone];
    if (zone) return zone.state === 'off';
    const pos = room.damper && app.hass.states[room.damper]?.attributes.current_position;
    return pos != null && pos === 0;
  };
  const tiles = rooms.map((room) => {
    const temp = historyTap(app, room.temperature, { class: 'air-room-temp', 'aria-label': `${room.name} temperature history` });
    const zonePending = airPending(() => update());
    const note = h('em', {});
    const bar = airBar(app, room.name, {
      read: () => app.hass.states[room.damper]?.attributes.current_position ?? null,
      enabled: () => Boolean(room.damper) && app.connected && !problem(app.hass, room.damper),
      // The bar is the room's on and off too: 0% turns its zone off, anything above turns it back on.
      send: (position) => {
        const zone = room.zone && app.hass.states[room.zone];
        const steps = [{ action: 'cover.set_cover_position', target: { entity_id: room.damper }, data: { position } }];
        if (zone && zone.state !== 'unavailable') {
          const isOff = zonePending.get(zone.state) === 'off';
          const on = (zone.attributes.hvac_modes || []).find((m) => m !== 'off') || 'fan_only';
          if (position === 0 && !isOff) { zonePending.set('off'); steps.push({ action: 'climate.set_hvac_mode', target: { entity_id: room.zone }, data: { hvac_mode: 'off' } }); }
          if (position > 0 && isOff) { zonePending.set(on); steps.unshift({ action: 'climate.set_hvac_mode', target: { entity_id: room.zone }, data: { hvac_mode: on } }); }
        }
        runFor(app, room.name, steps);
      },
    });
    const fan = room.fan ? fanSteps(app, room) : null;
    const el = h('div', { class: 'air-room' }, h('div', { class: 'air-room-top' }, h('b', {}, room.name), temp), bar.el, fan?.el, h('div', { class: 'air-room-foot' }, note));
    function update() {
      const { hass } = app;
      const t = roomTemperature(hass, room);
      const look = roomOutline(t, comfortBand(comfort));
      setText(temp, t != null ? `${t.toFixed(1)}°` : room.temperature ? (problem(hass, room.temperature) || 'No reading') : '');
      setAttr(temp, 'data-none', t == null);
      setStyle(el, 'boxShadow', look ? `inset 0 0 0 ${Math.max(2, look.width)}px ${look.colour}` : '');
      const zone = room.zone && hass.states[room.zone];
      const state = zone ? zonePending.get(zone.state) : null;
      const on = zone ? state !== 'off' : !zoneOff(room);
      setAttr(el, 'data-on', on);
      bar.update(on ? '' : 'Off');
      // Smart AC leaves a damper alone for a while once it has been changed by hand.
      let words = '';
      if (smart && smartOn()) {
        if (room.smart === false) words = 'Smart AC leaves it alone';
        else {
          const name = String(room.smart_name || room.name).toLowerCase();
          const held = asList(hass.states[smart.control]?.attributes.damper_holds).find((x) => String(x?.zone).toLowerCase() === name);
          if (held) words = `Yours until ${airClock(held.until)}`;
        }
      }
      if (fan) {
        fan.update();
        if (!words && fan.byHand()) words = 'Fan set by you';
      }
      setText(note, words);
    }
    return { room, el, update };
  });
  const tileOf = new Map(tiles.map((t) => [t.room, t]));
  const flash = (room) => {
    const tile = tileOf.get(room)?.el;
    if (!tile) return;
    tile.classList.remove('air-flash');
    void tile.offsetWidth;
    tile.classList.add('air-flash');
  };
  // ---- Floors: one card per floor, downstairs on the left, with its plan, its room tiles and its groups.
  // Tiles run left to right as the rooms sit on the plan, two to a row. A room's `tile: wide` takes a whole
  // row and `tile: left` or `tile: right` puts it in that column.
  const plansDrawn = [];
  const tileGrid = (list) => h('div', { class: 'air-grid' }, list.map((t) => {
    const cls = { wide: ' air-wide', left: ' air-left', right: ' air-right-col' }[t.room.tile] || '';
    if (cls) t.el.classList.add(cls.trim());
    return t.el;
  }));
  const across = (room) => {
    const shape = roomShape(room.plan);
    return shape ? shape.reduce((sum, [x]) => sum + x, 0) / shape.length : Infinity;
  };
  const tilesOn = (f) => tiles.filter((t) => allRooms[f].includes(t.room))
    .map((t, i) => [t, i]).sort(([a, i], [b, j]) => across(a.room) - across(b.room) || i - j).map(([t]) => t);

  // ---- Groups: cover groups that move several dampers at once. Each sits on the floor its rooms are on,
  // found from the group's dampers, or set with `floor: up` or `floor: down`.
  const groups = asList(settings.groups).map((g) => {
    const count = h('small', {});
    const bar = airBar(app, g.name, {
      read: () => app.hass.states[g.entity]?.attributes.current_position ?? null,
      enabled: () => app.connected && !problem(app.hass, g.entity),
      send: (position) => runFor(app, g.name, [{ action: 'cover.set_cover_position', target: { entity_id: g.entity }, data: { position } }]),
    });
    const el = h('div', { class: 'air-group' }, h('b', {}, g.name, count), bar.el);
    return {
      g,
      el,
      update() {
        const n = asList(app.hass.states[g.entity]?.attributes.entity_id).length;
        setText(count, n ? `${n} rooms` : '');
        bar.update();
      },
    };
  });
  const groupFloor = (g) => {
    if (floors.includes(g.floor)) return g.floor;
    const members = asList(app.hass?.states[g.entity]?.attributes.entity_id);
    const count = (f) => allRooms[f].filter((r) => r.damper && members.includes(r.damper)).length;
    return floors.reduce((best, f) => (count(f) > count(best) ? f : best), floors[0]);
  };
  const key = (cls, text) => h('span', { class: `key ${cls}` }, h('i', {}), text);
  const keys = h('span', { class: 'card-note air-keys' }, key('cool', 'Cooler'), key('comfy', 'On target'), key('warm', 'Warmer'), key('off', 'Off'));
  const floorCards = floors.map((f, i) => {
    const name = f === 'up' ? 'Upstairs' : 'Downstairs';
    const plan = createFloorPlan(app, name, allRooms[f], plans[f], { comfort, tap: flash, isOff: zoneOff });
    plansDrawn.push(plan);
    const groupBox = h('div', { class: 'air-grid' });
    const card = h('section', { class: 'card air-card air-floor', 'aria-label': name },
      h('div', { class: 'card-head' }, h('h2', {}, name), i === floors.length - 1 ? keys : h('span', { class: 'card-note' }, 'Drag a bar to set airflow')),
      h('div', { class: 'air-floor-plan' }, plan.el),
      tileGrid(tilesOn(f)),
      h('div', { class: 'air-floor-groups' }, h('p', { class: 'air-label' }, 'Groups'), groupBox));
    return { f, card, groupBox };
  });
  let groupsPlaced = '';
  function placeGroups() {
    const where = groups.map((x) => groupFloor(x.g));
    if (where.join() === groupsPlaced) return;
    groupsPlaced = where.join();
    for (const fc of floorCards) {
      const mine = groups.filter((x, i) => where[i] === fc.f).map((x) => x.el);
      fc.groupBox.replaceChildren(...mine);
      fc.groupBox.parentElement.hidden = !mine.length;
    }
  }

  function update() {
    const { hass } = app;
    const bad = problem(hass, entity);
    const real = bad ? 'off' : ac().state;
    const now = mode.get(real);
    const running = !bad && now !== 'off';
    const attrs = bad ? {} : ac().attributes;

    // Outside: a sensor's value, or a weather entity's temperature.
    const out = outsideId ? (outsideId.startsWith('weather.') ? hass.states[outsideId]?.attributes.temperature : numberOf(hass, outsideId)) : null;
    setText(outside, out == null || Number.isNaN(Number(out)) ? '' : `Outside ${Math.round(Number(out))}°`);
    const fanNow = fan.get(attrs.fan_mode);
    setText(status, bad || (!running ? 'Off' : `${AIR_DOING[now] || MODES[now] || now} to ${step.value() ?? '–'}°${fanNow ? `, fan ${(AIR_FANS[fanNow] === 'Med' ? 'medium' : (AIR_FANS[fanNow] || fanNow).toLowerCase())}` : ''}`));
    setAttr(status, 'data-running', running);
    const by = smart?.log ? lastChange(hass.states[smart.log]?.attributes) : '';
    changedBy.hidden = !by;
    setText(changedBy, by);
    setText(goal, bad ? '–' : `${step.value() ?? '–'}°`);
    setText(house, houseTemp ? `House ${degrees(numberOf(hass, houseTemp))}` : '');
    setAttr(acCard, 'data-off', !running);
    for (const b of [cooler, warmer]) setAttr(b, 'aria-disabled', !running || !ready() || step.value() == null);

    // Modes and fan speeds as the air con offers them.
    const has = attrs.hvac_modes || [];
    const offered = AIR_MODES.filter(([m]) => has.includes(m) && !(m === 'heat_cool' && has.includes('auto')));
    const modeKey = offered.map(([m]) => m).join();
    if (modeKey !== modesDrawn) {
      modesDrawn = modeKey;
      modeButtons = offered.map(([m, name]) => pushButton({ 'data-mode': m }, () => setMode(m), name));
      modeBox.replaceChildren(...modeButtons);
    }
    for (const b of modeButtons) {
      setAttr(b, 'aria-pressed', b.dataset.mode === now);
      setAttr(b, 'aria-disabled', !ready());
    }
    const fans = attrs.fan_modes || [];
    if (fans.join() !== fansDrawn) {
      fansDrawn = fans.join();
      fanButtons = fans.map((f) => pushButton({ 'data-fan': f, 'aria-label': `Fan ${f}` }, () => setFan(f), AIR_FANS[f] || f.charAt(0).toUpperCase() + f.slice(1)));
      fanBox.replaceChildren(...fanButtons);
      fanBox.hidden = !fans.length;
    }
    for (const b of fanButtons) {
      setAttr(b, 'aria-pressed', running && b.dataset.fan === fanNow);
      setAttr(b, 'aria-disabled', !running || !ready());
    }

    if (timerId) {
      const timer = hass.states[timerId];
      const ends = timer?.state === 'active' ? new Date(timer.attributes.finishes_at) : null;
      const set = ends && !Number.isNaN(ends.getTime());
      timerBox.hidden = Boolean(set);
      timerRow.hidden = !set;
      if (set) setText(timerText, `Turns off at ${formatTime(ends)}`);
      for (const b of timerButtons) setAttr(b, 'aria-disabled', !running || !app.connected || Boolean(problem(hass, timerId)));
      setAttr(timerCancel, 'aria-disabled', !app.connected);
    }

    if (smart) {
      const on = smartPending.get(hass.states[smart.enabled]?.state) === 'on';
      const until = on ? pausedUntil() : null;
      setAttr(smartBox, 'data-smart', !on ? 'off' : until ? 'paused' : 'on');
      setAttr(smartSwitch, 'aria-checked', on);
      setAttr(smartSwitch, 'aria-disabled', !app.connected || Boolean(problem(hass, smart.enabled)));
      const night = on ? nightNow(app, smart.plan) : null;
      const open = Boolean(until) && night?.windows === 'Open';
      shutButton.hidden = Boolean(until) || !windowsHold(night);
      setAttr(shutButton, 'aria-disabled', !app.connected);
      setText(smartTitle, !on ? 'Off' : until ? `${open ? 'Off' : 'Paused'} until ${formatTime(until)}` : 'In control');
      smartButton.hidden = !on;
      setText(smartButton, until ? (app.handback ? 'Hand back…' : 'Hand back now') : 'Pause');
      setAttr(smartButton, 'aria-disabled', !app.connected);
      setText(smartLine, on ? (open && !hass.states[smart.plan]?.attributes.plan.safety ? `Windows open. Only a bedroom at ${Number(night.safety_limit)}° or more is cooled.` : planLine(Boolean(until))) : 'The air con only changes when you change it.');
      const held = on ? (app.handback ? app.handback.heldNames() : damperHolds().map((x) => `${x.zone} damper`)) : [];
      holdsRow.hidden = !held.length;
      setText(holdsText, held.length ? `Set by you: ${held.join(', ')}` : '');
      // When paused the button above already opens Hand back.
      if (holdsButton) holdsButton.hidden = Boolean(until) || !smart.resume_manual;
    }

    placeGroups();
    tiles.forEach((t) => t.update());
    plansDrawn.forEach((p) => p.update());
    groups.forEach((g) => g.update());
  }

  return {
    el: h('section', { class: 'page air', 'data-floors': floorCards.length, 'aria-label': page.name }, acCard, ...floorCards.map((fc) => fc.card)),
    update,
    show() { plansDrawn.forEach((p) => p.show()); },
    hide() { plansDrawn.forEach((p) => p.hide()); },
  };
}

// ---- thinking.js
// Smart AC's thinking: a sheet over any page with what Smart AC wants now and why, today on a chart,
// and what it planned, did and saw changed by hand. It opens from the Smart AC box on the Air con page,
// the Smart AC line on Home's air con card and the energy advice sheet.
// All of it comes from Home Assistant: the plan sensor (`smart.plan`) for now, and the log sensor
// (`smart.log`, the last 10 of each kind) with Home Assistant's own history of it for earlier.

const THINK_KINDS = { plan: 'Plan', did: 'Smart', you: 'By hand', advice: 'Advice' };
const THINK_FILTERS = [['all', 'All'], ['plan', 'Plans'], ['did', 'Smart'], ['you', 'By hand']];
const THINK_CHART = { width: 640, phoneWidth: 400, height: 170, top: 12, left: 40, right: 40 };
const THINK_HOURS = 12; // the chart reaches back to midnight, and at least this far
const THINK_LIST_HOURS = 24; // the list of what happened reaches back this far
const THINK_POLL = 60000;

// Smart AC's settings, joined from Home's air con card and the Air con page.
function thinkingSettings(config) {
  const home = config.pages.home || {};
  const air = config.pages.aircon || {};
  const smart = { ...(home.aircon?.smart || {}), ...(air.smart || {}) };
  if (!smart.plan && !smart.log) return null;
  const names = {};
  for (const room of ['up', 'down'].flatMap((f) => asList((air.rooms || home.rooms)?.[f]))) {
    if (room?.name && room.smart !== false) names[String(room.smart_name || room.name).toLowerCase()] = room.name;
  }
  return {
    smart, names,
    entity: air.entity || home.aircon?.entity || null,
    temperature: air.temperature || home.aircon?.temperature || null,
    battery: config.advice?.battery || home.energy?.battery || null,
    advice: config.advice?.entity || null,
  };
}

// "12:19 PM" as Smart AC writes it, in the dashboard's own style, and no "House ?°" when it has no reading.
function thinkingText(text) {
  return String(text || '')
    .replace(/^\(practice\)\s*/i, '')
    .replace(/\b(\d{1,2}:\d\d)\s*([AP])M\b/gi, (m, t, x) => `${t} ${x.toLowerCase()}m`)
    .replace(/\bHouse \?°,?\s*(\w?)/g, (m, c) => c.toUpperCase())
    .replace(/(\d+\.\d\d+)°/g, (m, n) => `${Number(n).toFixed(1)}°`)
    .replace(/\s+/g, ' ').trim();
}

// One list from the log sensor's three lists: [{ at, kind, text, practice }], newest first, each once.
function thinkingEntries(attrs, into = new Map()) {
  for (const kind of ['thinking', 'did', 'you']) {
    for (const e of asList(attrs?.[kind])) {
      const at = Date.parse(e?.at);
      if (Number.isNaN(at) || !e.text) continue;
      const k = kind === 'thinking' ? 'plan' : kind;
      const key = `${k}|${Math.round(at / 1000)}|${e.text}`;
      if (!into.has(key)) into.set(key, { at, kind: k, text: thinkingText(e.text), practice: /^\(practice\)/i.test(e.text) });
    }
  }
  return into;
}

// Lines that name who made a change: "Changed by Sam: AC off (was cool 23°, fan low)." The older lines about the
// same change have no name, and may put a change made just after Smart AC's own down to Smart AC, so they give way.
const CHANGED_BY = /^Changed by ([^:]+): (.+)$/;
const SAME_CHANGE = [[/^AC /, /^(AC changed by hand|Turned the AC|Changed the AC)/], [/ damper /, / damper set to .* by hand/], [/ ceiling fan /, / ceiling fan changed by hand/], [/^Smart AC pause/, /^(Paused until|Resumed)/]];
function thinkingNamed(list) {
  const named = list.map((e) => [e, CHANGED_BY.exec(e.text)?.[2]]).filter(([, what]) => what);
  if (!named.length) return list;
  const room = (text) => text.split(/ (?:damper|ceiling fan) /)[0];
  return list.filter((e) => CHANGED_BY.test(e.text) || !named.some(([n, what]) => Math.abs(n.at - e.at) < 12000
    && SAME_CHANGE.some(([a, b], i) => a.test(what) && b.test(e.text) && (i === 0 || i === 3 || room(what) === room(e.text)))));
}

// Who last changed the air con itself, for the Air con page: "Turned off by Sam, 9:41 pm".
function lastChange(attrs) {
  const list = thinkingNamed([...thinkingEntries({ did: attrs?.did, you: attrs?.you }).values()]);
  for (const e of list.sort((a, b) => b.at - a.at)) {
    if (e.practice) continue;
    const by = CHANGED_BY.exec(e.text);
    const ac = by && /^AC (.+?)(?: \(was (.+)\))?\.?$/.exec(by[2]);
    const at = formatTime(new Date(e.at));
    if (ac) return `${ac[1] === 'off' ? 'Turned off' : ac[2] === 'off' ? 'Turned on' : 'Changed'} by ${by[1]}, ${at}`;
    const smart = /^(Turned the AC on|Turned the AC off|Changed the AC)/.exec(e.text)?.[1];
    if (smart) return `${smart.replace(' the AC', '')} by Smart AC, ${at}`;
    if (/^AC changed by hand/.test(e.text)) return `Changed by hand, ${at}`;
  }
  return '';
}

// Plans repeat every few minutes with only the readings changed: one row for each run of the same plan.
// "Wants the AC off: only some rooms off target. House 23.4°, energy tight." -> "Wants the AC off: only some rooms off target."
function thinkingFold(list) {
  const out = [];
  const head = (text) => text.split(/\.\s+House\b/)[0];
  for (const e of list) { // newest first
    const last = out.at(-1);
    // The same line twice within a few seconds is one event written twice.
    if (last && e.kind === last.kind && e.text === last.text && Math.abs((last.from ?? last.at) - e.at) < 5000) continue;
    if (last && e.kind === 'plan' && last.kind === 'plan' && head(e.text) === head(last.text) && e.practice === last.practice) {
      last.count = (last.count || 1) + 1;
      last.from = e.at;
      continue;
    }
    out.push({ ...e });
  }
  return out;
}

// What the AC is doing in plain words: "Cool to 22°", "AC off".
function thinkingWants(plan) {
  if (!plan?.mode || plan.mode === 'off') return 'AC off';
  const to = plan.setpoint != null ? ` to ${plan.setpoint}°` : '';
  return plan.mode === 'cool' ? `Cool${to}` : plan.mode === 'heat' ? `Heat${to}` : `${MODES[plan.mode] || plan.mode}${to}`;
}

function thinkingDuration(hours) {
  if (hours == null || !(hours > 0)) return null;
  const mins = Math.round(hours * 60 / 5) * 5;
  if (mins < 60) return `about ${Math.max(5, mins)} minutes`;
  const h2 = Math.round(hours * 2) / 2;
  return `about ${h2} hour${h2 === 1 ? '' : 's'}`;
}

// The reasons, as rows: [name, text, extra element]. Only those the plan sensor gives.
function thinkingReasons(s, attrs) {
  const plan = attrs?.plan || {};
  const inputs = attrs?.inputs || {};
  const energy = attrs?.energy || {};
  const rows = [];
  const mean = num(plan.mean ?? inputs.all_mean);
  const season = plan.mode === 'heat' || (plan.mode !== 'cool' && plan.season === 'heat') ? 'heat' : 'cool';
  const target = num(season === 'heat' ? plan.heat_target : plan.cool_target);
  if (mean != null) {
    const off = target != null ? mean - target : null;
    const side = off == null ? '' : Math.abs(off) < 0.05 ? `, right on the ${target}° target` : `, which is ${Math.abs(off).toFixed(1)}° ${off > 0 ? 'over' : 'under'} the ${target}° ${season} target`;
    const time = plan.mode && plan.mode !== 'off' ? thinkingDuration(num(energy.est_hours_to_target)) : null;
    rows.push(['House', `${mean.toFixed(1)}°${side}.${time ? ` ${time.replace(/^./, (c) => c.toUpperCase())} to get there.` : ''}`]);
  }
  const zones = inputs.zones && typeof inputs.zones === 'object' ? Object.entries(inputs.zones) : [];
  const votes = plan.votes || {};
  if (zones.length) {
    const nameOf = (z) => s.names[z] || z.replace(/^./, (c) => c.toUpperCase());
    const read = zones.filter(([, z]) => num(z?.temp) != null).sort((a, b) => b[1].temp - a[1].temp);
    const none = zones.filter(([, z]) => num(z?.temp) == null).map(([k]) => nameOf(k));
    const over = (t) => (target == null ? false : season === 'heat' ? t < target : t > target);
    const count = num(votes[season]);
    const needed = num(plan.votes_needed);
    const words = count != null && num(votes.zones) != null
      ? `${count} of ${votes.zones} rooms ${season === 'heat' ? 'under' : 'over'} ${target ?? ''}°.${needed != null ? ` It needs ${needed} to ${season}.` : ''}`
      : `${read.filter(([, z]) => over(z.temp)).length} of ${read.length} rooms ${season === 'heat' ? 'under' : 'over'} target.`;
    const chips = h('span', { class: 'think-rooms' },
      read.map(([k, z]) => h('span', { 'data-over': over(z.temp) ? season : '' }, `${nameOf(k)} ${Number(z.temp).toFixed(1)}°`)),
      none.length ? h('span', {}, `${none.join(', ')}: no sensor`) : null);
    rows.push(['Room vote', words, chips]);
  }
  const soc = num(energy.soc);
  const proj = num(energy.proj_pct);
  if (energy.tier || soc != null) {
    const parts = [];
    if (soc != null) parts.push(`Battery ${Math.round(soc)}% now${proj != null ? ` and ${Math.round(proj)}% by ${energy.proj_at || 'sunset'}${plan.mode && plan.mode !== 'off' ? ' with the AC on' : ''}` : ''}.`);
    const solar = num(energy.solcast_remaining_kwh);
    if (solar != null && energy.solar_hours) parts.push(`${Math.round(solar)} kWh of solar still to come today.`);
    const tier = energy.tier || plan.tier;
    rows.push(['Energy', `${tier ? `${String(tier).replace(/^./, (c) => c.toUpperCase())}. ` : ''}${parts.join(' ')}`.trim()]);
  }
  const outside = num(inputs.outdoor);
  const top = num(inputs.fmax);
  if (outside != null || top != null) rows.push(['Outside', [outside != null ? `${outside.toFixed(1)}° now` : null, top != null ? `${top.toFixed(1)}° top today` : null].filter(Boolean).join(', ') + '.']);
  if (plan.waiting) rows.push(['Waiting', 'Holding off a few minutes first: a start warning, or the AC changed recently.']);
  const missing = asList(inputs.missing);
  if (missing.length) rows.push(['Missing', `${missing.length} sensor${missing.length === 1 ? '' : 's'} not reporting, so ${missing.length === 1 ? 'it is' : 'they are'} left out.`]);
  return rows;
}

// A value at a time from a list of [time, value] changes, oldest first.
function thinkingAt(list, t) {
  let v = null;
  for (const [at, x] of list) { if (at > t) break; v = x; }
  return v;
}

function thinkingChart(app, s, data, from, to, onMark) {
  const { height, top, left, right } = THINK_CHART;
  // Narrower on the phone, so its words stay big enough to read at the phone's width.
  const width = app.stage?.hasAttribute('data-phone') ? THINK_CHART.phoneWidth : THINK_CHART.width;
  const x = (t) => left + (t - from) / (to - from) * (width - left - right);
  const temps = data.temp.filter(([, v]) => v != null);
  const lo = Math.floor(Math.min(21, ...temps.map(([, v]) => v), ...(data.target != null ? [data.target - 1] : [])));
  const hi = Math.ceil(Math.max(26, ...temps.map(([, v]) => v), ...(data.target != null ? [data.target + 1] : [])));
  const yT = (v) => height - (v - lo) / (hi - lo) * (height - top);
  const yB = (v) => height - Math.max(0, Math.min(100, v)) / 100 * (height - top);
  const line = (list, y) => {
    let d = '';
    let pen = false;
    for (const [t, v] of list) {
      if (v == null) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${x(Math.max(from, t)).toFixed(1)} ${y(v).toFixed(1)}`;
      pen = true;
    }
    return d;
  };
  // Changes become steps that run on to now.
  const steps = (list) => {
    const out = [];
    for (const [t, v] of list) { if (out.length) out.push([t, out.at(-1)[1]]); out.push([t, v]); }
    if (out.length) out.push([to, out.at(-1)[1]]);
    return out;
  };
  const parts = [];
  if (data.target != null) {
    parts.push(svg('path', { d: `M${left} ${yT(data.target).toFixed(1)}H${width - right}`, class: 'think-target' }));
  }
  for (let v = Math.ceil(lo / 2) * 2; v <= hi; v += 2) parts.push(svg('text', { x: width - right + 6, y: (yT(v) + 5).toFixed(1), class: 'en-axis' }, `${v}°`));
  for (const v of [50, 100]) parts.push(svg('text', { x: left - 6, y: (yB(v) + (v === 100 ? 10 : 5)).toFixed(1), class: 'en-axis', 'text-anchor': 'end' }, `${v}%`));
  const bat = line(steps(data.battery), yB);
  if (bat) parts.push(svg('path', { d: bat, class: 'think-bat' }));
  const temp = line(steps(data.temp), yT);
  if (temp) parts.push(svg('path', { d: temp, class: 'think-temp' }));
  parts.push(svg('path', { d: `M${left} ${height}H${width - right}`, style: 'stroke:var(--line)' }));
  // When the AC ran, as a bar under the chart.
  const barY = height + 8;
  parts.push(svg('text', { x: left - 6, y: barY + 10, class: 'en-axis', 'text-anchor': 'end' }, 'AC'));
  let on = null;
  const spans = [];
  for (const [t, v] of [...data.ac, [to, null]]) {
    const running = v != null && v !== 'off' && v !== 'unavailable' && v !== 'unknown';
    if (running && on == null) on = Math.max(from, t);
    if (!running && on != null) { spans.push([on, t]); on = null; }
  }
  for (const [a, b] of spans) parts.push(svg('rect', { x: x(a).toFixed(1), y: barY, width: Math.max(3, x(b) - x(a)).toFixed(1), height: 10, rx: 3, class: 'think-ac' }));
  // Markers for what Smart AC did to the AC itself and for changes by hand, each with its row.
  const marks = [];
  for (const e of data.entries) {
    if (e.at < from || e.at > to) continue;
    const label = e.kind === 'you' ? (/^AC changed|^Paused|^Resumed|^Changed by [^:]+: (AC|Smart AC)/.test(e.text) ? 'Hand' : null)
      : e.kind === 'did' ? (/Turned the AC on/.test(e.text) ? 'On' : /Turned the AC off/.test(e.text) ? 'Off' : /Changed the AC/.test(e.text) ? 'Set' : null) : null;
    if (!label) continue;
    if (marks.some((m) => m.label === label && Math.abs(m.at - e.at) < 10 * 60000)) continue;
    marks.push({ at: e.at, label, entry: e });
  }
  marks.sort((a, b) => a.at - b.at);
  let lastX = -99;
  for (const m of marks) {
    const mx = x(m.at);
    const g = svg('g', { class: 'think-mark', 'data-kind': m.label === 'Hand' ? 'you' : 'did', role: 'button', tabindex: '0', 'aria-label': `${m.label} at ${formatTime(new Date(m.at))}` },
      svg('path', { d: `M${mx.toFixed(1)} ${barY + 12}V${height - 14}` }),
      mx - lastX > 26 ? svg('text', { x: mx.toFixed(1), y: height - 18, 'text-anchor': 'middle' }, m.label) : null);
    if (mx - lastX > 26) lastX = mx;
    g.addEventListener('click', () => onMark(m.entry));
    parts.push(g);
  }
  // Now, and the hours.
  parts.push(svg('path', { d: `M${x(to).toFixed(1)} 0V${barY + 10}`, class: 'think-now' }));
  for (let t = threeHourly(from); t <= to; t += 3 * HOUR) {
    if (x(to) - x(t) < 30) continue;
    parts.push(svg('text', { x: x(t).toFixed(1), y: barY + 34, class: 'en-axis', 'text-anchor': 'middle' }, shortHour(t)));
  }
  parts.push(svg('text', { x: x(to).toFixed(1), y: barY + 34, class: 'en-axis', 'text-anchor': 'middle' }, 'Now'));
  const tempNow = temps.at(-1)?.[1];
  const words = `Today: house temperature${tempNow != null ? ` now ${tempNow.toFixed(1)}°` : ''}, battery and when the AC ran`;
  return svg('svg', { class: 'think-chart', viewBox: `0 0 ${width} ${barY + 40}`, role: 'img', 'aria-label': words }, parts);
}

function thinkingSheet(app) {
  const s = thinkingSettings(app.config);
  if (!s) return null;
  let filter = 'all';
  let lit = null; // the entry picked on the chart
  let past = null; // from Home Assistant's history: { entries, temp, battery, ac, advice, from, logKept }
  let drawn = '';
  let busy = false;

  const flags = h('div', { class: 'think-flags' });
  const wantsLabel = h('p', { class: 'think-label' });
  const wants = h('b', {});
  const why = h('span', { class: 'mute' });
  const reasons = h('div', { class: 'think-reasons' });
  const advice = s.advice ? h('button', { type: 'button', class: 'think-advice', onclick: () => { close(); app.openAdvice(); } }) : null;
  const now = h('div', { class: 'think-now-side' }, flags, h('div', {}, wantsLabel, h('div', { class: 'think-wants' }, wants, why)), reasons, advice);

  const chartBox = h('div', { class: 'think-chartbox' });
  const keys = h('div', { class: 'adv-keys' },
    h('span', { class: 'adv-key' }, h('i', { class: 'k-temp' }), 'House temperature'),
    h('span', { class: 'adv-key' }, h('i', { class: 'k-now' }), 'Battery'),
    h('span', { class: 'adv-key' }, h('i', { class: 'k-target' }), 'Target'),
    h('span', { class: 'adv-key' }, h('i', { class: 'k-ac' }), 'AC running'));
  const chips = h('div', { class: 'think-chips' }, THINK_FILTERS.map(([v, name]) => h('button', { type: 'button', 'data-f': v, onclick: () => { filter = v; drawList(); } }, name)));
  const list = h('div', { class: 'think-list' });
  const right = h('div', { class: 'think-right' }, h('div', { class: 'think-chartcard' }, chartBox, keys),
    h('div', { class: 'think-listhead' }, h('p', { class: 'think-label' }, 'What happened'), chips), list);

  const close = () => { shade.hidden = true; drawn = ''; lit = null; poll.stop(); };
  // On the tablet a sheet with Close; on the phone a page of its own, with Back at the top and one column that scrolls.
  const cols = h('div', { class: 'think-cols' }, now, right);
  const sheet = h('div', { class: 'sheet think-sheet', role: 'dialog', 'aria-label': 'Smart AC thinking' },
    h('div', { class: 'think-head' },
      h('button', { type: 'button', class: 'think-back', 'aria-label': 'Back', onclick: close }, icon('M15 5l-7 7 7 7', 24), 'Back'),
      h('h2', {}, 'Smart AC and energy'), h('button', { type: 'button', class: 'strong', onclick: close }, 'Close')),
    cols);
  const shade = h('div', { class: 'shade think-shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);

  const smartOn = () => !s.smart.enabled || app.hass.states[s.smart.enabled]?.state === 'on';
  const pausedUntil = () => {
    const t = app.hass.states[s.smart.paused_until]?.attributes.timestamp * 1000;
    return t > Date.now() ? new Date(t) : null;
  };

  // Home Assistant's history: readings since midnight (or the last 12 hours, if longer) for the chart,
  // and every copy of the log over the last 24 hours for the list.
  let fullCopy = null;
  async function load() {
    const end = Date.now();
    const from = Math.min(midnight(end), end - THINK_HOURS * HOUR);
    const listFrom = Math.min(from, end - THINK_LIST_HOURS * HOUR);
    const plain = [s.temperature, s.battery, s.entity].filter((id) => id && app.hass.states[id]);
    const full = [s.smart.log, s.advice].filter((id) => id && app.hass.states[id]);
    const ask = (ids, attrs) => (ids.length ? app.hass.callWS({
      type: 'history/history_during_period', start_time: new Date(attrs ? listFrom : from).toISOString(), end_time: new Date(end).toISOString(),
      entity_ids: ids, minimal_response: !attrs, no_attributes: !attrs, significant_changes_only: false,
    }) : Promise.resolve({}));
    // The log's 24 hours of copies are large, so they are asked for again only when the log or the
    // advice has changed, or every 10 minutes; the readings for the chart come every minute.
    const stamp = JSON.stringify(full.map((id) => app.hass.states[id]?.last_updated));
    const fresh = !fullCopy || stamp !== fullCopy.stamp || end - fullCopy.at > 10 * 60000;
    const [a, b] = await Promise.all([ask(plain, false), fresh ? ask(full, true) : Promise.resolve(fullCopy.b)]);
    if (fresh) fullCopy = { stamp, at: end, b };
    const changes = (id, read = (x) => x.s) => (a[id] || b[id] || []).map((x) => [(x.lu ?? x.lc) * 1000, read(x)]);
    const number = (x) => { const n = Number(x.s); return Number.isFinite(n) ? n : null; };
    const entries = new Map();
    const copies = b[s.smart.log] || [];
    for (const x of copies) thinkingEntries(x.a, entries);
    // Energy advice: a row each time its advice changed.
    const adviceRows = [];
    let was = null;
    for (const x of b[s.advice] || []) {
      const title = x.a?.title || x.s;
      if (!title || x.s === 'unavailable' || title === was) continue;
      if (was != null) adviceRows.push({ at: (x.lu ?? x.lc) * 1000, kind: 'advice', text: `Energy advice changed to ${title}${x.a?.reason ? `: ${x.a.reason}` : '.'}` });
      was = title;
    }
    past = {
      from, listFrom, entries, advice: adviceRows, logKept: copies.length > 1,
      temp: s.temperature ? changes(s.temperature, number) : [],
      battery: s.battery ? changes(s.battery, number) : [],
      ac: s.entity ? changes(s.entity) : [],
    };
    drawn = '';
    update();
    return true;
  }
  const poll = poller(app, async () => { if (busy) return true; busy = true; try { return await load(); } finally { busy = false; } }, THINK_POLL);

  // Everything to list: the history's copies, the sensor as it is now, and advice changes.
  function allEntries() {
    const map = new Map(past?.entries || []);
    thinkingEntries(app.hass.states[s.smart.log]?.attributes, map);
    const from = past?.listFrom ?? Date.now() - THINK_LIST_HOURS * HOUR;
    return [...thinkingNamed([...map.values()]), ...(past?.advice || [])].filter((e) => e.at >= from).sort((x, y) => y.at - x.at);
  }

  function drawList() {
    for (const b of chips.children) setAttr(b, 'aria-pressed', b.dataset.f === filter);
    const rows = thinkingFold(allEntries().filter((e) => filter === 'all' || e.kind === filter || (filter === 'plan' && e.kind === 'advice')));
    const today = midnight(Date.now());
    let day = null;
    const out = [];
    for (const e of rows) {
      const d = midnight(e.at);
      if (d !== day) { day = d; out.push(h('p', { class: 'think-day' }, d === today ? 'Today' : d === today - DAY ? 'Yesterday' : DAYS[new Date(d).getDay()])); }
      const when = e.count ? `${formatTime(new Date(e.from))} to ${formatTime(new Date(e.at))}` : formatTime(new Date(e.at));
      const by = CHANGED_BY.exec(e.text); // the name goes in the tag
      const row = h('div', { class: 'think-row', 'data-kind': e.kind, 'data-lit': lit && lit.at === e.at && lit.text === e.text ? 'true' : 'false' },
        h('time', {}, formatTime(new Date(e.at)).replace(/ ([ap]m)$/, ' $1')),
        h('span', { class: 'think-tag', 'data-kind': e.kind }, by ? by[1].replace(/^the /, '').replace(/^./, (c) => c.toUpperCase()) : THINK_KINDS[e.kind]),
        h('span', { class: 'think-text' }, e.practice ? h('b', { class: 'think-practice' }, 'Practice ') : null, by ? by[2] : e.text,
          e.count ? h('small', {}, `${e.count} plans the same, ${when}`) : null));
      out.push(row);
    }
    if (!rows.length) out.push(h('p', { class: 'think-empty' }, filter === 'all' ? 'Nothing recorded in the last 24 hours.' : 'None of these in the last 24 hours.'));
    else if (past && !past.logKept && s.smart.log) out.push(h('p', { class: 'think-empty' }, 'Home Assistant keeps only the latest 10 of each here, so earlier ones are missing.'));
    list.replaceChildren(...out);
    const litRow = list.querySelector('[data-lit=true]');
    if (litRow) litRow.scrollIntoView?.({ block: 'nearest' });
  }

  function drawChart() {
    if (!past || (!past.temp.length && !past.battery.length && !past.ac.length)) { chartBox.replaceChildren(h('p', { class: 'think-empty' }, past ? 'No readings to draw.' : 'Loading today…')); return; }
    const plan = app.hass.states[s.smart.plan]?.attributes?.plan || {};
    const target = num(plan.mode === 'heat' || (plan.mode !== 'cool' && plan.season === 'heat') ? plan.heat_target : plan.cool_target);
    const nowT = Date.now();
    const add = (list, id, read) => {
      const v = read(id);
      return id && v != null ? [...list, [nowT, v]] : list;
    };
    const data = {
      target,
      temp: add(past.temp, s.temperature, (id) => numberOf(app.hass, id)),
      battery: add(past.battery, s.battery, (id) => numberOf(app.hass, id)),
      ac: add(past.ac, s.entity, (id) => app.hass.states[id]?.state),
      entries: allEntries(),
    };
    const pick = (e) => { lit = lit && lit.at === e.at && lit.text === e.text ? null : e; filter = 'all'; drawList(); };
    chartBox.replaceChildren(historyTap(app, s.temperature, { class: 'think-open', 'aria-label': 'House temperature history' }, thinkingChart(app, s, data, past.from, nowT, pick)));
    // The markers are inside the history button: a tap on one picks its row instead.
    for (const m of chartBox.querySelectorAll('.think-mark')) m.addEventListener('click', (e) => e.stopPropagation());
  }

  function drawNow() {
    const { hass } = app;
    const attrs = hass.states[s.smart.plan]?.attributes;
    const control = s.smart.control ? hass.states[s.smart.control] : null;
    const on = smartOn();
    const until = on ? pausedUntil() : null;
    const out = [];
    if (control?.state === 'dry_run') out.push(h('div', { class: 'think-flag practice' }, h('span', {}, h('b', {}, 'Practice mode. '), 'Smart AC still plans, but sends nothing to the air con.')));
    if (!on) out.push(h('div', { class: 'think-flag off' }, h('span', {}, h('b', {}, 'Smart AC is off. '), 'The air con only changes when you change it.')));
    else if (until) {
      out.push(h('div', { class: 'think-flag paused' }, h('span', {}, h('b', {}, `Paused until ${formatTime(until)}. `), (attrs?.plan?.safety ?? attrs?.plan?.force) ? `You are in control until then, except that it still runs the AC now: ${attrs.plan.reason || 'a room is past its limit'}.` : 'You are in control until then.'),
        pushButton({}, () => (app.handback ? app.openHandback() : runFor(app, 'Smart AC', asList(s.smart.resume))), app.handback ? 'Hand back…' : 'Hand back now')));
    }
    const holds = asList(control?.attributes?.damper_holds).filter((x) => x?.zone);
    if (holds.length) out.push(h('div', { class: 'think-flag holds' }, h('span', {}, `Left alone by hand: ${holds.map((x) => `${x.zone} damper until ${String(x.until || '').replace(/\s*([AP])M$/i, (m, y) => ` ${y.toLowerCase()}m`)}`).join(', ')}.`),
      !until && s.smart.resume_manual && app.handback ? pushButton({}, () => app.openHandback(), 'Hand back…') : null));
    flags.replaceChildren(...out);
    const plan = attrs?.plan;
    if (!plan) {
      setText(wantsLabel, '');
      setText(wants, problem(hass, s.smart.plan || '') ? 'No plan from Smart AC' : 'No plan yet');
      setText(why, '');
      reasons.replaceChildren();
    } else {
      setText(wantsLabel, !on ? 'If it were on, it would want' : until ? ((plan?.safety ?? plan?.force) ? 'Even while paused, it wants' : 'When it takes over, it wants') : control?.state === 'dry_run' ? 'It would' : 'It wants');
      setText(wants, thinkingWants(plan));
      setText(why, plan.reason ? thinkingText(plan.reason) : '');
      reasons.replaceChildren(...thinkingReasons(s, attrs).map(([name, text, extra]) => h('div', { class: 'think-reason' }, h('b', {}, name), h('span', {}, text, extra || null))));
    }
    if (advice) {
      const a = app.config.advice ? adviceNow(app) : null;
      if (!a) { advice.hidden = true; return; }
      advice.hidden = false;
      const at = a.a || {};
      const lowest = num(at.with_ac_lowest_pct);
      const grid = num(at.with_ac_grid_kwh);
      paintTone(advice, a);
      advice.replaceChildren(h('b', {}, `Energy advice: ${a.title}`), a.reason ? h('span', {}, a.reason) : null,
        lowest != null ? h('span', { class: 'mute' }, `With the air con as usual, the battery would get down to ${Math.round(lowest)}%${grid > 0 ? ` and need ${grid.toFixed(1)} kWh from the grid` : ''}.`) : null);
    }
  }

  function update() {
    if (shade.hidden || !app.hass) return;
    const plan = app.hass.states[s.smart.plan];
    const log = app.hass.states[s.smart.log];
    const key = JSON.stringify([plan?.last_updated ?? plan?.attributes, log?.last_updated ?? log?.attributes, app.hass.states[s.smart.control]?.last_updated, app.hass.states[s.smart.paused_until]?.state, app.hass.states[s.smart.enabled]?.state, s.advice && app.hass.states[s.advice]?.last_updated, app.connected, Math.floor(Date.now() / 60000)]);
    if (key === drawn) return;
    drawn = key;
    drawNow();
    drawChart();
    drawList();
  }

  return {
    el: shade,
    open() { shade.hidden = false; drawn = ''; filter = 'all'; lit = null; list.scrollTop = 0; cols.scrollTop = 0; update(); poll.start(); },
    close,
    update,
  };
}

// ---- handback.js
// Hand back: a sheet that says what Smart AC would do if it were given back control, before anyone taps.
// Two kinds of hand-back: ending the pause (`smart.resume`), which leaves dampers and fans set by hand
// alone, and `smart.resume_manual`, which hands those back too. Shown from the Air con page and from
// Smart AC thinking. Everything comes from the plan sensor (`plan.dampers`, `plan.fans`), so it is
// what Smart AC wants now; it checks again every few minutes.

function handbackSettings(config) {
  const home = config.pages.home || {};
  const air = config.pages.aircon || {};
  const smart = { ...(home.aircon?.smart || {}), ...(air.smart || {}) };
  if (!smart.resume) return null;
  const rooms = ['up', 'down'].flatMap((f) => asList((air.rooms || home.rooms)?.[f])).filter((r) => r?.name);
  return { smart, rooms, entity: air.entity || home.aircon?.entity || null };
}

function handbackSheet(app) {
  const s = handbackSettings(app.config);
  if (!s) return null;
  const body = h('div', { class: 'hb-body' });
  const close = () => { shade.hidden = true; drawn = ''; };
  const sheet = h('div', { class: 'sheet hb-sheet', role: 'dialog', 'aria-label': 'Hand back to Smart AC' },
    h('div', { class: 'hb-head' }, h('h2', {}, 'Hand back to Smart AC'), h('button', { type: 'button', class: 'hb-close', onclick: close }, 'Close')),
    body);
  const shade = h('div', { class: 'shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);
  let drawn = '';

  const st = (id) => (id ? app.hass.states[id] : null);
  const pausedUntil = () => {
    const t = st(s.smart.paused_until)?.attributes.timestamp * 1000;
    return t > Date.now() ? new Date(t) : null;
  };
  const clock = (text) => String(text || '').replace(/\s*([AP])M$/i, (m, x) => ` ${x.toLowerCase()}m`);
  const nameKey = (room) => String(room.smart_name || room.name).toLowerCase();
  const acWords = (mode, setpoint, fan) => {
    if (!mode || mode === 'off') return 'Off';
    const m = MODES[mode] || mode;
    const t = setpoint != null && !['fan_only', 'off'].includes(mode) ? ` ${Number(setpoint)}°` : '';
    return `${m}${t}${fan ? `, fan ${String(fan).replace(/_/g, ' ')}` : ''}`;
  };
  const fanWords = (v) => (v == null ? '–' : Number(v) === 0 ? 'Off' : `Speed ${v}`);

  // Each damper and fan, with what it is now, what Smart AC wants, and whether it is set by hand.
  function things() {
    const plan = st(s.smart.plan)?.attributes?.plan || null;
    const holds = asList(st(s.smart.control)?.attributes?.damper_holds).filter((x) => x?.zone);
    const out = [];
    for (const room of s.rooms) {
      if (room.smart === false) continue;
      if (room.damper) {
        const held = holds.find((x) => String(x.zone).toLowerCase() === nameKey(room));
        const want = asList(plan?.dampers).find((d) => d?.entity === room.damper);
        const zoneOff = room.zone && st(room.zone)?.state === 'off';
        const pos = st(room.damper)?.attributes.current_position;
        const now = zoneOff || pos === 0 ? 'Off' : pos != null ? `${pos}%` : '–';
        const to = want ? (want.pos === 0 ? 'Off' : `${want.pos}%`) : null;
        // Smart AC only moves a damper by 10% or more, or opens a zone that is off.
        const moves = want && pos != null && (Math.abs(pos - want.pos) >= 10 || (want.pos > 0 && zoneOff));
        out.push({ name: `${room.name} damper`, kind: 'damper', held: Boolean(held), until: held?.until, now, to, moves });
      }
      if (room.fan) {
        const want = asList(plan?.fans).find((f) => f?.room === room.fan.room);
        const byHand = (room.fan.manual && st(room.fan.manual)?.state === 'on') || Boolean(want?.manual);
        const cur = want?.current;
        out.push({ name: `${room.name} fan`, kind: 'fan', held: byHand, now: fanWords(cur), to: want ? fanWords(want.speed) : null, moves: want && want.speed !== cur });
      }
    }
    return { plan, list: out };
  }

  const row = (t, why) => h('div', { class: 'hb-row' }, h('span', {}, t.name),
    t.to == null ? h('em', {}, 'Smart AC decides') : t.moves ? h('b', {}, `${t.now} → ${t.to}`) : h('em', {}, `Stays ${t.now}`),
    why ? h('small', {}, why) : null);

  function draw() {
    const { plan, list } = things();
    const until = pausedUntil();
    const held = list.filter((t) => t.held);
    const free = list.filter((t) => !t.held);
    const manual = s.smart.resume_manual && held.length ? asList(s.smart.resume_manual) : null;
    const acOff = !plan || plan.mode === 'off';
    const ac = st(s.entity);
    const out = [];
    const run = (steps) => { close(); runFor(app, 'Smart AC', steps); };
    const go = (label, steps, cls = '') => pushButton({ class: cls, 'aria-disabled': app.connected ? 'false' : 'true' }, () => run(steps), label);

    if (until) {
      const parts = [];
      if (ac && plan) {
        const now = acWords(ac.state, ac.attributes.temperature, ac.state === 'off' ? null : ac.attributes.fan_mode);
        const to = acWords(plan.mode, plan.setpoint, plan.mode === 'off' ? null : plan.fan_mode);
        parts.push(h('div', { class: 'hb-row' }, h('span', {}, 'Air con'), now === to ? h('em', {}, `Stays ${now}`) : h('b', {}, `${now} → ${to}`)));
      }
      if (acOff) parts.push(h('p', { class: 'hb-note' }, 'Dampers stay where they are while the air con is off.'));
      else for (const t of free) parts.push(row(t));
      if (held.length) parts.push(h('p', { class: 'hb-note' }, `Left as you set them: ${held.map((t) => (t.until ? `${t.name} (until ${clock(t.until)})` : t.name)).join(', ')}.`));
      out.push(h('section', { class: 'hb-part' },
        h('div', { class: 'hb-part-head' }, h('h3', {}, 'Hand back now'), go('Hand back', asList(s.smart.resume))),
        h('p', { class: 'hb-lead' }, `Ends the pause (until ${formatTime(until)}). Within 5 minutes Smart AC would:`),
        parts));
    }
    if (manual) {
      const rows = held.map((t) => row(t, t.kind === 'damper' && acOff ? 'Not while the air con is off' : null));
      out.push(h('section', { class: 'hb-part' },
        h('div', { class: 'hb-part-head' }, h('h3', {}, 'Hand back dampers and fans'), go('Hand back', manual)),
        h('p', { class: 'hb-lead' }, until ? `Stops leaving these as you set them. The air con stays paused until ${formatTime(until)}, so they only move then:` : 'Stops leaving these as you set them. Within 5 minutes Smart AC would:'),
        rows));
    }
    if (until && manual) out.push(go('Hand back everything', [...asList(s.smart.resume), ...manual], 'strong hb-all'));
    if (!out.length) out.push(h('p', { class: 'hb-lead' }, 'Smart AC is already in control of the air con, the dampers and the fans.'));
    out.push(h('p', { class: 'hb-note' }, 'From Smart AC\'s plan now. It may change before it next checks.'));
    body.replaceChildren(...out);
  }

  function update() {
    if (shade.hidden || !app.hass) return;
    const key = JSON.stringify([s.smart.plan, s.smart.control, s.smart.paused_until, s.entity, ...s.rooms.flatMap((r) => [r.damper, r.zone, r.fan?.manual])]
      .map((id) => id && st(id)?.last_updated).concat(app.connected, Math.floor(Date.now() / 60000)));
    if (key === drawn) return;
    drawn = key;
    draw();
  }
  function open() { shade.hidden = false; drawn = ''; update(); }
  // Worth offering: paused, or something set by hand.
  function needed() {
    if (!app.hass || st(s.smart.enabled)?.state !== 'on') return false;
    return Boolean(pausedUntil()) || (Boolean(s.smart.resume_manual) && things().list.some((t) => t.held));
  }
  return { el: shade, open, close, update, needed, heldNames: () => (app.hass ? things().list.filter((t) => t.held).map((t) => t.name) : []) };
}

// ---- nightoff.js
// Turning the air con off at night: a small sheet that asks whether to leave it off until morning (the windows
// are open) or only pause Smart AC for 2 hours. It shows only when the plan sensor has a `night` part
// (`plan.night`: on, until, outside, bedroom, windows_open, safety_limit and the three actions) and it is night.
// With no answer it stays off until morning, and Home Assistant may ask on a phone.
function nightNow(app, planId) {
  const plan = app.hass?.states[planId]?.attributes?.plan;
  return plan?.night?.on ? { ...plan.night, season: plan.season } : null;
}
const nightTime = (text) => String(text || '').replace(/\s*([AP])M$/i, (m, x) => ` ${x.toLowerCase()}m`);
const windowsHold = (night) => Boolean(night?.windows_hold && night.shut_action);

function nightOffSheet(app) {
  const air = app.config.pages.aircon || {};
  const smart = { ...(app.config.pages.home?.aircon?.smart || {}), ...(air.smart || {}) };
  if (!smart.plan) return null;
  const heading = h('h2', {});
  const facts = h('p', { class: 'hb-lead' });
  const note = h('p', { class: 'hb-note' });
  const close = () => { shade.hidden = true; };
  const answer = (key) => { const night = nightNow(app, smart.plan); close(); if (night?.[key]) runFor(app, 'Smart AC', [{ action: night[key] }]); };
  const stay = pushButton({ class: 'strong' }, () => answer('off_action'));
  const pause = pushButton({}, () => answer('pause_action'), h('b', {}, 'Pause for 2 hours'), h('small', {}, 'Windows shut. Smart AC takes over again after that.'));
  const sheet = h('div', { class: 'sheet hb-sheet night-sheet', role: 'dialog', 'aria-label': 'Air con off' },
    h('div', { class: 'hb-head' }, heading, h('button', { type: 'button', class: 'hb-close', onclick: close }, 'Close')), facts, stay, pause, note);
  const shade = h('div', { class: 'shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);
  return {
    el: shade, close,
    // Call after the air con was turned off from this screen.
    ask() {
      const night = nightNow(app, smart.plan);
      if (!night?.off_action || !night.until || app.hass.states[smart.enabled]?.state !== 'on') return;
      const until = nightTime(night.until);
      const cooling = night.season !== 'heat';
      setText(heading, `Air con off until ${until}`);
      setText(facts, night.outside != null && night.bedroom != null ? `Outside ${Math.round(night.outside)}°, warmest bedroom ${Math.round(night.bedroom)}°.` : '');
      stay.replaceChildren(h('b', {}, `Off until ${until}`), h('small', {}, cooling ? 'Windows open, or you just want it off.' : 'Leave it off all night.'));
      pause.lastChild.textContent = cooling ? 'Windows shut. Smart AC takes over again after that.' : 'Smart AC takes over again after that.';
      setText(note, cooling && night.safety_limit ? `Either way, a bedroom at ${Number(night.safety_limit)}° or more for 15 minutes is still cooled.` : '');
      shade.hidden = false;
    },
  };
}

// ---- motion.js
// Motion on the floor plans. Each room with a motion sensor is shaded red while it sees movement,
// then stays marked in amber, fading, for a few minutes after. Shown on the Cameras page (tablet
// and phone) while the alarm is armed, or always with `show: always`.

const MOTION_ARMED = ['armed_home', 'armed_away', 'armed_night', 'armed_vacation', 'armed_custom_bypass', 'arming', 'pending', 'triggered'];
const MOTION_FLOORS = [['down', 'Downstairs'], ['up', 'Upstairs']];

// The alarm the panel follows: motion's own `alarm`, else the Cameras page's `alarm`, else its alarm status line.
function motionAlarm(settings) {
  const pick = settings.motion?.alarm || settings.alarm || (settings.status?.type === 'alarm' && settings.status.entity);
  return typeof pick === 'string' ? pick : null;
}

// Is the panel wanted now? Only while the alarm is armed, unless `show: always`.
function motionWanted(hass, motion, alarm) {
  if (!motion) return false;
  if (motion.show === 'always') return true;
  const state = alarm && hass?.states[alarm]?.state;
  return MOTION_ARMED.includes(state);
}

// A room's sensors: one entity or a list.
const motionIds = (room) => asList(room.entity).filter((id) => typeof id === 'string' && id);

// How a room stands: 'now' while any of its sensors is on; 'recent' with `ago` (ms) for `recent`
// minutes after the last one went off; 'quiet'; or 'missing' when none of its sensors can be read.
// An "off" that only dates from Home Assistant starting up isn't movement, so it doesn't count.
function motionState(hass, room, recentMs) {
  const ids = motionIds(room);
  const states = ids.map((id) => hass.states[id]).filter((st) => st && st.state !== 'unavailable' && st.state !== 'unknown');
  if (!states.length) return { look: 'missing' };
  if (states.some((st) => st.state === 'on')) return { look: 'now', at: Date.now() };
  const ended = Math.max(...states.map((st) => Date.parse(st.last_changed) || 0));
  const ago = Date.now() - ended;
  if (ended && ago < recentMs && ended - camHaStart(hass) > 120000) return { look: 'recent', ago, at: ended };
  return { look: 'quiet', at: ended };
}

function motionAgo(ms) {
  const minutes = Math.floor(ms / 60000);
  return minutes < 1 ? 'Just now' : `${minutes} min`;
}

function motionRoom(app, room) {
  const shape = roomShape(room.plan);
  const xs = shape.map((p) => p[0]); const ys = shape.map((p) => p[1]);
  const left = Math.min(...xs); const top = Math.min(...ys);
  const width = Math.max(...xs) - left; const height = Math.max(...ys) - top;
  const inner = shape.map(([x, y]) => [((x - left) * 100) / width, ((y - top) * 100) / height]);
  const edge = svg('polygon', { class: 'motion-edge', 'vector-effect': 'non-scaling-stroke', points: inner.map((p) => p.map((n) => n.toFixed(2)).join(',')).join(' ') });
  const name = h('span', { class: 'motion-name' }, room.name);
  const when = h('span', { class: 'motion-when' });
  const ids = motionIds(room);
  // Tap for the room's motion history (its first sensor).
  const el = h('button', { class: 'motion-room', type: 'button', 'aria-label': room.name, 'data-look': 'quiet', onclick: () => ids[0] && app.openHistory(ids[0]) },
    svg('svg', { class: 'motion-shape', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, edge));
  el.style.cssText = `left:${left}%;top:${top}%;width:${width}%;height:${height}%;clip-path:polygon(${inner.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`;
  // The name and time sit on their own layer, over the middle of the room, so a narrow room's label
  // can spill over its walls instead of being cut off.
  const label = h('span', { class: 'motion-label', 'aria-hidden': 'true' }, name, when);
  label.style.cssText = `left:${left + width / 2}%;top:${top + height / 2}%`;
  return {
    room,
    el,
    label,
    update(recentMs) {
      const s = motionState(app.hass, room, recentMs);
      setAttr(el, 'data-look', s.look);
      setAttr(label, 'data-look', s.look);
      // Amber fades from strong to faint over the `recent` minutes.
      el.style.setProperty('--fade', s.look === 'recent' ? (1 - (s.ago / recentMs) * 0.75).toFixed(2) : '1');
      setText(when, s.look === 'now' ? 'Now' : s.look === 'recent' ? motionAgo(s.ago) : '');
      setAttr(el, 'aria-label', s.look === 'now' ? `${room.name}, movement now` : s.look === 'recent' ? `${room.name}, movement ${motionAgo(s.ago)} ago` : room.name);
      return s;
    },
  };
}

// Both floors, each over its plan picture. `plans.<floor>` may give its own `view` and `picture`;
// either left out comes from Home's `plans`.
function createMotionPlans(app, motion, options = {}) {
  const home = app.config.pages.home || {};
  const recentMs = Math.max(1, Number(motion.recent) || 10) * 60000;
  const floors = MOTION_FLOORS.filter(([f]) => asList(motion[f]).some((r) => r?.plan)).map(([f, title]) => {
    const picture = { ...(home.plans?.[f] || {}), ...(motion.plans?.[f] || {}) };
    const view = picture.view || [0, 0, 100, 100];
    const rooms = asList(motion[f]).filter((r) => r?.plan).map((r) => motionRoom(app, r));
    const img = h('img', { alt: '', draggable: 'false', hidden: '' });
    img.style.cssText = `width:${(10000 / view[2]).toFixed(3)}%;height:${(10000 / view[3]).toFixed(3)}%;left:${(-view[0] * 100 / view[2]).toFixed(3)}%;top:${(-view[1] * 100 / view[3]).toFixed(3)}%`;
    const box = h('div', { class: 'motion-box' }, img, rooms.map((r) => r.el), rooms.map((r) => r.label));
    if (picture.ratio) box.style.aspectRatio = picture.ratio;
    const el = h('div', { class: 'motion-floor' }, box, h('span', { class: 'plan-floor' }, title));
    // `width` (in % of the card) draws a floor smaller than the card, so both floors can share one scale.
    if (Number(picture.width) > 0 && Number(picture.width) < 100) el.style.width = `${Number(picture.width)}%`;
    const load = picture.picture ? poller(app, async () => {
      try {
        img.src = await mediaUrl(app, picture.picture);
        await img.decode();
        if (!picture.ratio) box.style.aspectRatio = ((img.naturalWidth * view[2]) / (img.naturalHeight * view[3])).toFixed(4);
        img.hidden = false;
        return true;
      } catch { return false; }
    }, DAY) : null;
    if (!picture.picture) box.classList.add('no-picture');
    return { el, rooms, load, box };
  });

  const note = h('span', { class: 'card-note' });
  const missing = h('p', { class: 'motion-missing', hidden: '' });
  const el = h('section', { class: `card motion ${options.cls || ''}`.trim(), 'aria-label': 'Motion' },
    h('div', { class: 'card-head' }, h('h2', {}, 'Motion'), note),
    h('div', { class: 'motion-floors' }, floors.map((f) => f.el)), missing);

  return {
    el,
    has: floors.length > 0,
    update() {
      if (!app.hass) return;
      let latest = null;
      let lost = 0;
      const nowRooms = [];
      for (const f of floors) for (const r of f.rooms) {
        const s = r.update(recentMs);
        if (s.look === 'missing') lost++;
        if (s.look === 'now') nowRooms.push(r.room.name);
        else if (s.look === 'recent' && (!latest || s.at > latest.at)) latest = { name: r.room.name, at: s.at };
      }
      // The line under the title: who is moving now, else the latest movement, else Quiet.
      setText(note, nowRooms.length ? `Now: ${nowRooms.join(', ')}` : latest ? `${latest.name} ${motionAgo(Date.now() - latest.at).toLowerCase()}${latest.at < Date.now() - 60000 ? ' ago' : ''}` : 'Quiet');
      setAttr(note, 'data-alert', nowRooms.length > 0);
      missing.hidden = !lost;
      setText(missing, `Dashed: no sensor reading for ${lost === 1 ? '1 room' : `${lost} rooms`}`);
    },
    show() { floors.forEach((f) => f.load?.start()); },
    hide() { floors.forEach((f) => f.load?.stop()); },
  };
}

// ---- cameras.js
// The Cameras page: every camera live at once, each at its own shape and never cropped.
// Tap one for full screen. A floodlight button sits on each camera that has one, and a
// Movement tab slides out today's detections, newest first. The garage door (and, once
// asked for, the alarm) sit in the header. While the alarm is armed, the floor plans show which rooms
// have movement (see motion.js).

const CAM_FLOOD = 'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z';
const CAM_GAP = 10;
const CAM_FRESH = 5 * 60000; // a detection this recent shows in yellow
// What each kind of detection is called, from its entity ID or name. The first that matches wins.
const CAM_KINDS = [['person', 'Person'], ['people', 'Person'], ['visitor', 'Doorbell'], ['doorbell', 'Doorbell'], ['vehicle', 'Vehicle'], ['car', 'Vehicle'], ['animal', 'Animal'], ['pet', 'Animal'], ['dog', 'Animal'], ['package', 'Parcel'], ['motion', 'Movement']];
const CAM_KIND_ICONS = {
  Person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  Vehicle: 'M3 16v-4l2-5h14l2 5v4M3 16h18M7 19a2 2 0 1 0 0-4M17 19a2 2 0 1 0 0-4',
  Animal: 'M5 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM10 6a2 2 0 1 0 0-4M14 6a2 2 0 1 0 0-4M19 10a2 2 0 1 0 0-4M8 20c-2 0-2-3 0-5l4-3 4 3c2 2 2 5 0 5z',
  Doorbell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  Parcel: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',
  Movement: 'M4 12h4l2-6 4 12 2-6h4',
};

const camDetects = (cam) => asList(cam.detect).map((d) => (typeof d === 'string' ? { entity: d } : d));

function camKind(hass, detect) {
  if (detect.name) return detect.name;
  const words = `${detect.entity} ${hass?.states[detect.entity]?.attributes.friendly_name || ''}`.toLowerCase();
  return CAM_KINDS.find(([word]) => words.includes(word))?.[1] || 'Movement';
}

// About when Home Assistant last started: the oldest "last changed" of all its entities, as every
// entity gets that time at a start. Worked out once a minute.
let camStart = { at: 0, worked: 0 };
function camHaStart(hass) {
  if (Date.now() - camStart.worked < 60000) return camStart.at;
  let oldest = Infinity;
  for (const st of Object.values(hass.states)) { const t = Date.parse(st.last_changed); if (t < oldest) oldest = t; }
  camStart = { at: Number.isFinite(oldest) ? oldest : 0, worked: Date.now() };
  return camStart.at;
}

// When a detection last started: now if it is on, otherwise when it last changed (when it ended).
// An "off" that only dates from Home Assistant starting up isn't movement, so it doesn't count.
function camLastSeen(hass, cams) {
  let best = null;
  for (const cam of cams) for (const d of camDetects(cam)) {
    const st = hass.states[d.entity];
    if (!st || st.state === 'unavailable' || !st.last_changed) continue;
    const at = st.state === 'on' ? Date.now() : Date.parse(st.last_changed);
    if (st.state !== 'on' && st.state !== 'off') continue;
    if (st.state === 'off' && at - camHaStart(hass) < 120000) continue;
    if (!best || at > best.at) best = { at, cam };
  }
  return best;
}

// "4 min ago" within the hour, otherwise the time.
function camAgo(at) {
  const minutes = Math.floor((Date.now() - at) / 60000);
  return minutes < 1 ? 'just now' : minutes < 60 ? `${minutes} min ago` : formatTime(new Date(at));
}

// Lays the cameras out in rows that fill the width, each picture at its own shape. A row is as tall as
// its pictures need to fill the width; if all the rows are too tall, everything shrinks together.
// Of every order and every way of splitting it into rows, the one whose smallest camera is biggest wins,
// with a bonus for rows that all have the same mix of wide and standard cameras, so it looks tidy.
// `order` keeps the cameras in the places they were first given, so opening the Movement tab only
// shrinks them. With more than 7 cameras only the given order is tried.
function camPlan(ratios, W, H, order) {
  const ids = Object.keys(ratios);
  const orders = order ? [order] : ids.length > 7 ? [ids] : camPerms(ids);
  const mix = (r) => `${r.length}:${r.filter((id) => ratios[id] > 2).length}`;
  let best = null;
  for (const p of orders) for (let m = 0; m < 1 << (p.length - 1); m++) {
    const rows = [[p[0]]];
    for (let i = 1; i < p.length; i++) if (m >> (i - 1) & 1) rows.push([p[i]]); else rows[rows.length - 1].push(p[i]);
    if (rows.length > 4) continue;
    const heights = rows.map((r) => (W - CAM_GAP * (r.length - 1)) / r.reduce((t, id) => t + ratios[id], 0));
    const gaps = CAM_GAP * (rows.length - 1);
    const scale = Math.min(1, (H - gaps) / heights.reduce((t, x) => t + x, 0));
    const smallest = Math.min(...heights.flatMap((x, i) => rows[i].map((id) => ratios[id] * (x * scale) ** 2)));
    const score = smallest * (rows.every((r) => mix(r) === mix(rows[0])) ? 1.2 : 1);
    if (!best || score > best.score + 1) best = { score, rows, heights: heights.map((x) => x * scale) };
  }
  return best;
}

function camPerms(list) {
  return list.length < 2 ? [list] : list.flatMap((x, i) => camPerms([...list.slice(0, i), ...list.slice(i + 1)]).map((p) => [x, ...p]));
}

// One camera's picture: stills every few seconds, with Home Assistant's own live view laid over them
// once it is ready. `card` replaces the live view with any card, such as a WebRTC camera card.
// The video element inside a camera card, through its shadow roots: a <video> (WebRTC or HLS),
// or the <img> of a motion-JPEG stream.
function camMedia(root, depth = 0) {
  if (!root || depth > 40) return null;
  if (root.tagName === 'VIDEO') return root;
  if (root.tagName === 'IMG' && /camera_proxy_stream/.test(root.src || '')) return root;
  for (const kid of [...(root.shadowRoot ? root.shadowRoot.children : []), ...(root.children || [])]) {
    const found = camMedia(kid, depth + 1);
    if (found) return found;
  }
  return null;
}

// Live cards start one after another, a moment apart, so six streams don't all ask at once.
let camQueue = Promise.resolve();
function camTurn() {
  const turn = camQueue.then(() => new Promise((go) => setTimeout(go, 400)));
  camQueue = turn;
  return turn;
}

function camView(app, cam, seconds, onShape, player) {
  let picture = h('img', { alt: '', draggable: 'false' });
  let loader = h('img', { alt: '', draggable: 'false' });
  const frame = h('span', { class: 'fill' });
  const liveBox = h('span', { class: 'camera-live', 'data-playing': 'false' });
  const note = h('span', { class: 'cam-note', hidden: '' });
  const el = h('span', { class: 'cam-view' }, frame, liveBox, note);
  // The WebRTC Camera card when Home Assistant has it (unless `player: home-assistant`), otherwise
  // Home Assistant's own picture card in live view; `card` on a camera picks any card.
  const liveConfig = () => {
    if (cam.card) return cam.card;
    if (cam.live === false) return null;
    if (player === 'webrtc' || (player !== 'home-assistant' && window.customElements?.get('webrtc-camera'))) {
      return { type: 'custom:webrtc-camera', entity: cam.entity, muted: true, style: 'video{object-fit:contain}' };
    }
    return {
      type: 'picture-entity', entity: cam.entity, camera_view: 'live', show_name: false, show_state: false,
      fit_mode: 'contain', tap_action: { action: 'none' }, hold_action: { action: 'none' },
    };
  };
  let live = null;
  let making = false;
  let on = false;
  let taken = 0;
  let playing = false;
  let madeAt = 0;
  let goodAt = 0;
  let lastTime = -1;
  let tries = 0;
  let watch = 0;

  // Stills carry on underneath until the live video is seen moving, and come back if it stops.
  const poll = poller(app, async () => {
    const path = app.hass.states[cam.entity]?.attributes.entity_picture;
    let ok = false;
    if (path && !problem(app.hass, cam.entity)) {
      ok = await new Promise((done) => {
        const late = setTimeout(() => done(false), 15000);
        loader.onload = () => { clearTimeout(late); done(true); };
        loader.onerror = () => { clearTimeout(late); done(false); };
        loader.src = app.hass.hassUrl(`${path}${path.includes('?') ? '&' : '?'}time=${Date.now()}`);
      });
    }
    if (ok) {
      if (loader.naturalWidth && loader.naturalHeight) onShape(loader.naturalWidth / loader.naturalHeight);
      frame.replaceChildren(loader);
      [picture, loader] = [loader, picture];
      taken = Date.now();
    }
    update();
    return ok;
  }, seconds * 1000, seconds * 1000);

  async function startLive() {
    if (!liveConfig() || live || making) return;
    making = true;
    try {
      const helpers = await window.loadCardHelpers?.();
      // Wait until the camera has its place on the page, so the card starts at its real size.
      for (let i = 0; i < 40 && on && !(el.isConnected && el.clientWidth > 0); i++) await new Promise((go) => setTimeout(go, 250));
      await camTurn();
      if (!helpers || !on || live) return;
      const card = helpers.createCardElement(liveConfig());
      card.hass = app.hass;
      live = card;
      liveBox.replaceChildren(card);
      madeAt = Date.now();
      goodAt = 0;
      lastTime = -1;
      setPlaying(false);
    } catch (err) {
      console.warn('Tablet Dashboard: camera card', err);
    } finally { making = false; }
  }

  function dropLive() {
    liveBox.replaceChildren();
    live = null;
    setPlaying(false);
  }

  function setPlaying(now) {
    if (now === playing && liveBox.dataset.playing === String(now)) return;
    playing = now;
    setAttr(liveBox, 'data-playing', now);
    if (now) poll.stop();
    else if (on) poll.start();
    update();
  }

  // Every 2 seconds: is the live video actually moving?
  // Each video's last new frame, from the browser's frame callback where it has one.
  const frames = new WeakMap();
  function watchFrames(video) {
    if (frames.has(video) || !video.requestVideoFrameCallback) return;
    frames.set(video, 0);
    const seen = () => { frames.set(video, Date.now()); if (video.isConnected) video.requestVideoFrameCallback(seen); };
    video.requestVideoFrameCallback(seen);
  }

  // Every 2 seconds: is the live video actually moving? Once it has played, short pauses keep the
  // video showing; only 20 seconds with no new picture brings the stills back.
  function check() {
    if (!on || !live) return;
    const media = camMedia(live);
    let moving = false;
    if (media?.tagName === 'VIDEO') {
      watchFrames(media);
      const frameAt = frames.get(media) || 0;
      moving = (frameAt && Date.now() - frameAt < 4000)
        || (media.readyState >= 2 && media.currentTime !== lastTime && lastTime >= 0);
      lastTime = media.currentTime;
      if (media.paused && media.readyState >= 2) media.play?.().catch(() => {});
    } else if (media) {
      moving = media.complete && media.naturalWidth > 0;
    }
    if (moving) { goodAt = Date.now(); tries = 0; }
    const since = Date.now() - (goodAt || madeAt);
    setPlaying(moving || (playing && since < 20000));
    // No new picture for 45 seconds: make the card again, less often after each failed go.
    if (since > 45000 * Math.min(4, 1 + tries)) { tries += 1; dropLive(); startLive(); }
  }

  function update() {
    if (live) live.hass = app.hass;
    const bad = problem(app.hass, cam.entity);
    const old = !playing && Date.now() - taken > 60000;
    note.hidden = !bad && !old;
    if (!note.hidden) setText(note, bad || (taken ? `Picture from ${formatTime(new Date(taken))}` : 'No picture yet'));
  }

  // With the screen off or the app in the background, the live video stops; it starts again when seen.
  function goLive() { tries = 0; startLive(); clearInterval(watch); watch = setInterval(check, 2000); }
  function seen() {
    if (!on) return;
    if (document.hidden) { clearInterval(watch); dropLive(); } else goLive();
  }

  return {
    el,
    update,
    start() {
      if (on) return;
      on = true;
      poll.start();
      document.addEventListener('visibilitychange', seen);
      if (!document.hidden) goLive();
    },
    stop() { on = false; poll.stop(); clearInterval(watch); document.removeEventListener('visibilitychange', seen); dropLive(); },
  };
}

function camerasPage(app, page, settings) {
  const cams = asList(settings.cameras).filter((c) => c?.entity);
  if (!cams.length) return basicPage(app, page, settings);
  const seconds = settings.camera_seconds ?? 10;
  const keyOf = (cam) => cam.entity;
  const ratios = {};
  for (const cam of cams) ratios[keyOf(cam)] = Number(store.get(`shape.${cam.entity}`, 0)) || cam.shape || 16 / 9;
  let order = null;
  let logOpen = false;
  let full = null; // the camera open full screen
  let shown = false;

  // ---- Movement: today's detections from Home Assistant's history, plus any that start while the page is open.
  let events = [];
  let loaded = 0;
  const lastOn = {};
  const detects = cams.flatMap((cam) => camDetects(cam).map((d) => ({ ...d, cam })));
  const startOfDay = () => new Date(new Date().setHours(0, 0, 0, 0)).getTime();
  function addEvent(d, at) {
    // A camera's motion sensor fires with its person or vehicle sensor: within a minute, the more telling one stays.
    const kind = camKind(app.hass, d);
    const near = events.find((e) => e.cam === d.cam && Math.abs(e.at - at) < 60000);
    if (near) {
      if (near.kind === 'Movement' && kind !== 'Movement') near.kind = kind;
      return;
    }
    events.push({ cam: d.cam, kind, at });
  }
  const historyPoll = poller(app, async () => {
    const ids = detects.map((d) => d.entity).filter((id) => app.hass.states[id]);
    if (!ids.length) return true;
    const from = startOfDay();
    const found = await app.hass.callWS({
      type: 'history/history_during_period', start_time: new Date(from).toISOString(), end_time: new Date().toISOString(),
      entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false,
    });
    events = [];
    for (const d of detects) {
      for (const x of found[d.entity] || []) {
        const at = (x.lc ?? x.lu) * 1000;
        if (x.s === 'on' && at >= from) addEvent(d, at);
      }
      const st = app.hass.states[d.entity];
      if (st?.state === 'on') lastOn[d.entity] = st.last_changed;
    }
    events.sort((a, b) => b.at - a.at);
    loaded = Date.now();
    drawLog();
    return true;
  }, 15 * 60000, 60000);

  function watchDetections() {
    let added = false;
    for (const d of detects) {
      const st = app.hass.states[d.entity];
      if (st?.state !== 'on' || lastOn[d.entity] === st.last_changed) continue;
      lastOn[d.entity] = st.last_changed;
      if (!loaded) continue;
      addEvent(d, Date.parse(st.last_changed) || Date.now());
      added = true;
    }
    if (added) { events.sort((a, b) => b.at - a.at); drawLog(); }
    // A new day starts with an empty list.
    if (loaded && loaded < startOfDay()) historyPoll.now();
  }

  // ---- Camera tiles
  const tiles = cams.map((cam) => {
    const view = camView(app, cam, seconds, (ratio) => setShape(cam, ratio), settings.player);
    const seen = h('span', { class: 'cam-seen', hidden: '' });
    const flood = cam.floodlight ? floodButton(cam, false) : null;
    const el = h('div', { class: 'cam' },
      h('button', { class: 'cam-open', type: 'button', 'aria-label': `${cam.name || 'Camera'}, full screen`, onclick: () => openFull(cam) }, view.el),
      seen, flood?.el);
    return { cam, view, el, seen, flood };
  });
  const grid = h('div', { class: 'cam-grid' }, tiles.map((t) => t.el));

  function setShape(cam, ratio) {
    const key = keyOf(cam);
    if (!(ratio > 0.2 && ratio < 6) || Math.abs(ratios[key] - ratio) < 0.01) return;
    ratios[key] = ratio;
    store.set(`shape.${cam.entity}`, ratio.toFixed(3));
    order = null;
    layout();
  }

  let size = '';
  function layout() {
    const W = grid.clientWidth;
    const H = grid.clientHeight;
    if (!W || !H) return;
    size = `${W}x${H}`;
    const plan = camPlan(ratios, W, H, order);
    order ??= plan.rows.flat();
    const total = plan.heights.reduce((t, x) => t + x, 0) + CAM_GAP * (plan.rows.length - 1);
    let y = (H - total) / 2;
    plan.rows.forEach((row, i) => {
      const height = plan.heights[i];
      const width = row.reduce((t, id) => t + ratios[id] * height, 0) + CAM_GAP * (row.length - 1);
      let x = (W - width) / 2;
      // Standard cameras on the left, wide ones on the right, so the rows line up.
      for (const id of [...row].sort((a, b) => ratios[a] - ratios[b])) {
        const tile = tiles.find((t) => keyOf(t.cam) === id);
        const w = ratios[id] * height;
        Object.assign(tile.el.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${height}px` });
        x += w + CAM_GAP;
      }
      y += height + CAM_GAP;
    });
  }
  const resized = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { if (`${grid.clientWidth}x${grid.clientHeight}` !== size) layout(); }) : null;
  resized?.observe(grid);

  // ---- Floodlights
  function floodButton(cam, big) {
    const label = big ? h('span', {}) : null;
    const el = h('button', { class: big ? 'cam-flood big' : 'cam-flood', type: 'button', 'aria-label': `${cam.name || 'Camera'} floodlight`, onclick: tap }, icon(CAM_FLOOD, big ? 28 : 26), label);
    holdHistory(el, cam.floodlight);
    let busy = false;
    async function tap() {
      if (busy || !app.connected || problem(app.hass, cam.floodlight)) return;
      busy = true;
      const on = app.hass.states[cam.floodlight].state === 'on';
      update();
      await runFor(app, 'Floodlight', [{ action: `light.turn_${on ? 'off' : 'on'}`, target: { entity_id: cam.floodlight } }]);
      busy = false;
      update();
    }
    function update() {
      const bad = problem(app.hass, cam.floodlight);
      const on = !bad && app.hass.states[cam.floodlight].state === 'on';
      setAttr(el, 'aria-pressed', on);
      setAttr(el, 'aria-disabled', Boolean(bad) || !app.connected);
      if (label) setText(label, bad || (busy ? 'Sending' : `Floodlight ${on ? 'on' : 'off'}`));
    }
    return { el, update };
  }

  // ---- Full screen
  const fullView = h('div', { class: 'fill' });
  const fullSeen = h('span', { class: 'cam-seen', hidden: '' });
  const fullFlood = h('div', {});
  let fullParts = null;
  const step = (by) => { const i = cams.indexOf(full); openFull(cams[(i + by + cams.length) % cams.length]); };
  const fullEl = h('div', { class: 'cam-full', hidden: '', role: 'dialog', 'aria-label': 'Camera' },
    fullView, fullSeen, fullFlood,
    h('button', { class: 'cam-close', type: 'button', onclick: () => closeFull() }, 'Close'),
    cams.length > 1 ? h('button', { class: 'cam-step left', type: 'button', 'aria-label': 'Previous camera', onclick: () => step(-1) }, icon(CHEVRON, 34)) : null,
    cams.length > 1 ? h('button', { class: 'cam-step right', type: 'button', 'aria-label': 'Next camera', onclick: () => step(1) }, icon(CHEVRON, 34)) : null);

  function openFull(cam) {
    if (full === cam) return;
    fullParts?.view.stop();
    full = cam;
    // Only one stream while full screen is open: the grid's stop until it closes.
    for (const t of tiles) t.view.stop();
    const view = camView(app, cam, seconds, (ratio) => setShape(cam, ratio), settings.player);
    const flood = cam.floodlight ? floodButton(cam, true) : null;
    fullParts = { view, flood };
    fullView.replaceChildren(view.el);
    fullFlood.replaceChildren(...(flood ? [flood.el] : []));
    fullEl.hidden = false;
    view.start();
    update();
  }
  function closeFull() {
    if (!full) return;
    fullParts?.view.stop();
    fullParts = null;
    full = null;
    fullEl.hidden = true;
    fullView.replaceChildren();
    if (shown) for (const t of tiles) t.view.start();
    update();
  }

  // ---- Movement tab
  const list = h('div', { class: 'cam-log-list' });
  const logNote = h('span', { class: 'card-note' }, 'Today');
  const logCard = h('section', { class: 'card cam-log', 'aria-label': 'Movement' }, h('div', { class: 'card-head' }, h('h2', {}, 'Movement'), logNote), list);
  const fold = h('button', { class: 'cam-fold', type: 'button', 'aria-label': 'Show movement', onclick: () => { logOpen = !logOpen; drawFold(); } }, icon(CHEVRON, 22), h('span', {}, 'Movement'));
  const logBox = h('div', { class: 'cam-logbox' }, logCard);
  logBox.addEventListener('transitionend', (e) => { if (e.target === logBox) layout(); });
  const hasLog = detects.length > 0;

  function drawFold() {
    setAttr(body, 'data-open', logOpen);
    setAttr(fold, 'aria-label', logOpen ? 'Hide movement' : 'Show movement');
    if (logOpen) drawLog();
    requestAnimationFrame(layout);
  }

  let drawnLog = '';
  function drawLog() {
    const rows = events.slice(0, 40);
    const key = JSON.stringify([loaded > 0, rows.map((e) => [e.cam.entity, e.kind, e.at]), Math.floor(Date.now() / 60000)]);
    if (key === drawnLog) return;
    drawnLog = key;
    if (!rows.length) {
      list.replaceChildren(h('p', { class: 'mute' }, loaded ? 'Nothing yet today' : 'Loading'));
      return;
    }
    list.replaceChildren(...rows.map((e) => h('button', { class: 'cam-event', type: 'button', onclick: () => openFull(e.cam) },
      icon(CAM_KIND_ICONS[e.kind] || CAM_KIND_ICONS.Movement, 26),
      h('span', { class: 'cam-event-what' }, h('b', {}, e.kind), h('span', { class: 'mute' }, e.cam.name || '')),
      h('span', { class: 'mute' }, camAgo(e.at)))));
  }

  // ---- Header: garage door and alarm
  const door = settings.door ? createTile(app, { confirm: true, ...settings.door }, 'fav') : null; // always two taps
  const alarm = typeof settings.alarm === 'string' ? settings.alarm : null;
  const alarmState = h('span', { class: 'cam-alarm-state' });
  let disarmAsk = 0;
  const arm = (mode) => async () => {
    if (!app.connected || problem(app.hass, alarm)) return;
    await runFor(app, 'Alarm', [{ action: `alarm_control_panel.alarm_arm_${mode}`, target: { entity_id: alarm } }]);
  };
  const armButtons = alarm ? ['home', 'away', 'night'].map((mode) => ({ mode, el: h('button', { class: 'cam-arm', type: 'button', onclick: arm(mode) }, ALARM_TEXT[`armed_${mode}`]) })) : [];
  const disarm = alarm ? h('button', { class: 'cam-arm', type: 'button', onclick: async () => {
    if (!app.connected || problem(app.hass, alarm)) return;
    // When the alarm needs a code: Home Assistant's own window has the keypad.
    if (app.hass.states[alarm].attributes.code_format) return app.openHistory(alarm, 'info');
    if (!disarmAsk) { disarmAsk = setTimeout(() => { disarmAsk = 0; update(); }, 4000); return update(); }
    clearTimeout(disarmAsk);
    disarmAsk = 0;
    update();
    await runFor(app, 'Alarm', [{ action: 'alarm_control_panel.alarm_disarm', target: { entity_id: alarm } }]);
  } }) : null;
  if (alarm) holdHistory(alarmState, alarm);
  const alarmBox = alarm ? h('div', { class: 'cam-alarm', 'aria-label': 'Alarm' }, alarmState, armButtons.map((b) => b.el), disarm) : null;

  // ---- Motion on the floor plans, beside the cameras while the alarm is armed.
  const motion = settings.motion ? createMotionPlans(app, settings.motion) : null;
  if (motion && !motion.has) console.warn('Tablet Dashboard: cameras motion has no rooms with a plan');
  const motionBox = motion?.has ? h('div', { class: 'cam-motion', hidden: '' }, motion.el) : null;
  let motionOn = false;
  function drawMotion() {
    if (!motionBox) return;
    const want = motionWanted(app.hass, settings.motion, motionAlarm(settings));
    if (want !== motionOn) {
      motionOn = want;
      motionBox.hidden = !want;
      if (want && shown) motion.show(); else motion.hide();
      requestAnimationFrame(layout);
    }
    if (want) motion.update();
  }

  const body = h('div', { class: 'cam-body', 'data-open': 'false' }, grid, motionBox, hasLog ? fold : null, hasLog ? logBox : null);
  const el = h('section', { class: 'page cams', 'aria-label': page.name },
    h('div', { class: 'cam-head' }, h('h1', {}, page.name), h('div', { class: 'cam-head-right' }, alarmBox, door?.el)),
    body, fullEl);

  function drawSeen(target, cam) {
    const last = events.find((e) => e.cam === cam);
    const today = last && last.at >= startOfDay();
    target.hidden = !today;
    if (!today) return;
    setText(target, `${last.kind} ${camAgo(last.at)}`);
    setAttr(target, 'data-new', Date.now() - last.at < CAM_FRESH);
  }

  function update() {
    if (!app.hass) return;
    watchDetections();
    for (const t of tiles) { t.view.update(); t.flood?.update(); drawSeen(t.seen, t.cam); }
    if (full) { fullParts.view.update(); fullParts.flood?.update(); drawSeen(fullSeen, full); }
    door?.update();
    if (alarm) {
      const state = app.hass.states[alarm]?.state;
      setText(alarmState, STATUS.alarm(app.hass, { entity: alarm }));
      setAttr(alarmState, 'data-alert', ['triggered', 'pending'].includes(state));
      for (const b of armButtons) setAttr(b.el, 'aria-pressed', state === `armed_${b.mode}`);
      disarm.hidden = !state || state === 'disarmed';
      setAttr(disarm, 'data-asking', Boolean(disarmAsk));
      setText(disarm, disarmAsk ? 'Tap again' : 'Disarm');
    }
    if (logOpen) drawLog();
    drawMotion();
  }
  // The fading and the "min" times move on with the clock, not only with Home Assistant.
  const motionTick = motionBox ? poller(app, async () => { drawMotion(); return true; }, 30000) : null;

  return {
    el,
    update,
    show() {
      shown = true;
      if (!full) for (const t of tiles) t.view.start();
      else fullParts?.view.start();
      if (hasLog) historyPoll.start();
      if (motionOn) motion.show();
      motionTick?.start();
      requestAnimationFrame(layout);
    },
    hide() {
      shown = false;
      for (const t of tiles) t.view.stop();
      fullParts?.view.stop();
      historyPoll.stop();
      motion?.hide();
      motionTick?.stop();
      door?.stop();
    },
    // Back to the grid with the Movement tab folded, as after a fresh start.
    idle() {
      closeFull();
      for (const t of tiles) t.view.stop();
      if (logOpen) { logOpen = false; drawFold(); }
    },
  };
}

// ---- music.js
// The Music page: what's playing, where it plays, and the library.
// Two sides play separately. Music Assistant plays on any mix of its speakers, joined together.
// The Echos play through Spotify, on one Echo or one group saved in the Alexa app.
// The side that plays grows and the other fades. Picking a speaker on the faded side asks first,
// then starts the same music there.

const MU_ICONS = {
  shuffle: 'M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3',
  repeat: 'M4 11V9a2 2 0 0 1 2-2h13M16 4l3 3-3 3M20 13v2a2 2 0 0 1-2 2H5M8 20l-3-3 3-3',
  grow: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7',
  shrink: 'M4 14h6v6M10 14l-7 7M20 10h-6V4M14 10l7-7',
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  tick: 'M5 12.5l4.5 4.5L19 7.5',
  browse: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
  x: 'M6 6l12 12M18 6 6 18',
};
const MU_PREV = 'M19 5v14L9 12zM5 5h3v14H5z';
const MU_LIVE = ['playing', 'paused', 'buffering'];
const MU_PLAY_MEDIA = 512; // Spotify only takes music once it is awake on a device
const MU_REPEAT = ['off', 'all', 'one'];
const muSleep = (ms) => new Promise((done) => { setTimeout(done, ms); });

// Spotify's own ID, from a Music Assistant link ("spotify--x://track/ID") or as it is.
function muSpotifyId(uri) {
  if (/^spotify:\w+:\w+$/.test(uri || '')) return uri;
  const m = /^spotify(?:--[\w-]+)?:\/\/(\w+)\/(\w+)$/.exec(uri || '');
  return m ? `spotify:${m[1]}:${m[2]}` : null;
}

// Music Assistant names songs "Artist - Title".
function muSong(text) {
  const at = (text || '').indexOf(' - ');
  return at > 0 ? { name: text.slice(at + 3), artist: text.slice(0, at) } : { name: text || '', artist: '' };
}

function muClock(seconds) {
  if (!(seconds >= 0)) return '';
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// A cover: the name on a colour made from it, with the picture over it when there is one.
function muArt(cls = '') {
  const label = h('span');
  const img = h('img', { alt: '', hidden: '' });
  img.addEventListener('error', () => { img.hidden = true; });
  const el = h('span', { class: `mu-art ${cls}` }, label, img);
  return {
    el,
    set(app, name, image) {
      const hue = [...String(name || '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
      setStyle(el, 'background', `linear-gradient(135deg,hsl(${hue} 62% 46%),hsl(${(hue + 50) % 360} 58% 30%))`);
      setText(label, name || '');
      const url = image ? (image.startsWith('/') ? app.hass.hassUrl(image) : image) : '';
      if (img.dataset.url !== url) {
        img.dataset.url = url;
        img.hidden = !url;
        if (url) img.src = url; else img.removeAttribute('src');
      }
    },
  };
}

// Music Assistant's answer for a song, album, artist or playlist.
function muItem(x) {
  if (!x?.uri) return null;
  const by = asList(x.artists).map((a) => a?.name).filter(Boolean).join(', ');
  return { name: x.name || '', uri: x.uri, type: x.media_type || 'playlist', image: x.image || null, by };
}

function musicPage(app, page, settings) {
  const speakers = asList(settings.assistant?.speakers).filter((s) => s?.entity);
  const echoSettings = settings.echos || {};
  const spotify = echoSettings.spotify || null;
  const groups = asList(echoSettings.groups).map((g) => ({ ...g, echos: asList(g?.echos).filter((e) => e?.entity) })).filter((g) => g.echos.length);
  const echos = groups.flatMap((g) => g.echos);
  const hasMa = speakers.length > 0;
  const hasSp = Boolean(spotify && echos.length);
  if (!hasMa && !hasSp) return basicPage(app, page, settings);
  const known = new Set(speakers.map((s) => s.entity));

  // Everywhere Spotify can play, by the name Alexa gives it: everywhere, each group, each Echo.
  const targets = [];
  if (hasSp && echoSettings.all) targets.push({ kind: 'all', name: echoSettings.all.name || 'Everywhere', source: echoSettings.all.source || echoSettings.all.name || 'Everywhere', members: echos });
  for (const g of groups) targets.push({ kind: 'group', name: g.name, source: g.source || g.name, members: g.echos, group: g });
  for (const g of groups) for (const e of g.echos) targets.push({ kind: 'echo', name: e.name, source: e.source || e.name, members: [e], group: g });

  const st = (id) => app.hass?.states[id];
  const live = (id) => MU_LIVE.includes(st(id)?.state);
  const ownedByMa = (id) => { const a = st(id)?.attributes || {}; return !a.app_id || a.app_id === 'music_assistant'; };
  const maGroups = () => Object.keys(app.hass?.states || {}).filter((id) => id.startsWith('media_player.') && st(id).attributes.mass_player_type === 'group' && asList(st(id).attributes.group_members).length);

  // ---- What is playing now, worked out from Home Assistant on every update.
  let now = { side: null, ma: null, sp: null };
  function readNow() {
    let ma = null;
    if (hasMa) {
      const group = maGroups().find((id) => live(id) && ownedByMa(id) && asList(st(id).attributes.group_members).some((m) => known.has(m)));
      if (group) ma = { ctl: group, set: new Set(asList(st(group).attributes.group_members).filter((m) => known.has(m))) };
      else {
        const on = speakers.map((s) => s.entity).filter((id) => live(id) && ownedByMa(id));
        if (on.length) {
          const ctl = on.find((id) => asList(st(id).attributes.group_members)[0] === id) || on[0];
          ma = { ctl, set: new Set([ctl, ...asList(st(ctl).attributes.group_members).filter((m) => known.has(m))]) };
        }
      }
    }
    let sp = null;
    if (hasSp && live(spotify)) {
      const target = targets.find((t) => t.source === st(spotify).attributes.source);
      if (target) sp = { target };
    }
    let side = ma ? 'ma' : sp ? 'sp' : null;
    if (ma && sp && st(spotify).state === 'playing' && st(ma.ctl).state !== 'playing') side = 'sp';
    now = { side, ma, sp };
  }

  // ---- Choices kept on this device for when nothing plays.
  const saved = (key, fallback) => { try { return JSON.parse(store.get(`music.${key}`, '')) ?? fallback; } catch { return fallback; } };
  const save = (key, value) => store.set(`music.${key}`, JSON.stringify(value));
  const maChoice = () => (now.ma ? now.ma.set : new Set(asList(saved('ma', [])).filter((id) => known.has(id))));
  const echoChoice = () => (now.sp ? now.sp.target : targets.find((t) => t.source === saved('echo', null)) || null);
  const targetSide = () => now.side || (!hasMa ? 'sp' : !hasSp ? 'ma' : saved('side', 'ma') === 'sp' ? 'sp' : 'ma');
  const shuffleWanted = () => saved('shuffle', true) !== false;
  const lastItem = (side) => { const item = saved('last', null); return item && (!side || item.side === side) ? item : null; };

  // ---- Sending to Home Assistant.
  let busy = false;
  async function work(job) {
    if (busy || !app.connected) return;
    busy = true;
    update();
    try { await job(); } catch (err) { console.error('Tablet Dashboard: music', err); app.toast("Music didn't respond"); }
    busy = false;
    update();
  }
  const send = (action, entity, data = {}) => { const [d, s] = action.split('.'); return app.hass.callService(d, s, data, entity ? { entity_id: entity } : undefined, false); };
  const answer = async (action, entity, data = {}) => {
    const [d, s] = action.split('.');
    return (await app.hass.callService(d, s, data, entity ? { entity_id: entity } : undefined, false, true))?.response;
  };
  const browse = (entity, id, type) => app.hass.callWS({ type: 'media_player/browse_media', entity_id: entity, ...(id ? { media_content_id: id, media_content_type: type } : {}) });

  let entry = settings.assistant?.config_entry || null;
  async function maEntry() {
    if (entry) return entry;
    const found = await app.hass.callWS({ type: 'config_entries/get', domain: 'music_assistant' });
    entry = asList(found).find((e) => e.state === 'loaded')?.entry_id || asList(found)[0]?.entry_id || null;
    return entry;
  }

  // ---- Music Assistant speakers: joined to one leader, or a Music Assistant group that has exactly them.
  const groupFor = (set) => (set.size > 1 ? maGroups().find((id) => { const m = asList(st(id).attributes.group_members); return m.length === set.size && m.every((x) => set.has(x)); }) : null);
  async function maJoin(lead, set) {
    const joined = asList(st(lead)?.attributes.group_members).filter((m) => m !== lead);
    for (const m of joined) if (!set.has(m)) await send('media_player.unjoin', m);
    const add = [...set].filter((m) => m !== lead && !joined.includes(m));
    if (add.length) await send('media_player.join', lead, { group_members: add });
  }
  async function maMove(set) {
    const { ctl } = now.ma;
    const group = groupFor(set);
    const lead = group || (set.has(ctl) ? ctl : [...set][0]);
    if (lead !== ctl) {
      for (const m of asList(st(ctl).attributes.group_members)) if (m !== ctl && known.has(m) && !groupFor(new Set([ctl, m]))) await send('media_player.unjoin', m).catch(() => {});
      await send('music_assistant.transfer_queue', lead, { source_player: ctl, auto_play: true });
    }
    if (!group) await maJoin(lead, set);
  }
  async function maStart(item, set) {
    const group = groupFor(set);
    const lead = group || [...set][0];
    if (!group) await maJoin(lead, set);
    await send('media_player.shuffle_set', lead, { shuffle: shuffleWanted() }).catch(() => {});
    await send('music_assistant.play_media', lead, { media_id: item.uri, media_type: item.type, enqueue: 'replace' });
    return true;
  }

  // ---- Spotify on the Echos: wake it on the Echo first, then hand it the music by Spotify's ID.
  async function spotifyReady(target) {
    const ready = () => (st(spotify)?.attributes.supported_features & MU_PLAY_MEDIA) && st(spotify).attributes.source === target.source;
    if (ready()) return true;
    await send('media_player.select_source', spotify, { source: target.source });
    for (let i = 1; i <= 24 && !ready(); i++) {
      await muSleep(500);
      if (i % 4 === 0) await send('homeassistant.update_entity', spotify).catch(() => {});
    }
    return Boolean(st(spotify)?.attributes.supported_features & MU_PLAY_MEDIA);
  }
  let spotifyLists = null; // your Spotify playlists by name, as Spotify knows them
  async function spotifyByName(item) {
    if (!spotifyLists) {
      const root = await browse(spotify);
      const kids = asList(root?.children);
      const lists = kids.find((c) => c.title === 'Playlists') || kids.find((c) => /current_user_playlists/.test(c.media_content_id));
      const found = lists ? await browse(spotify, lists.media_content_id, lists.media_content_type) : null;
      spotifyLists = asList(found?.children).map((c) => ({ name: c.title, id: /spotify:\w+:\w+/.exec(c.media_content_id || '')?.[0] })).filter((c) => c.id);
    }
    const name = item.name.toLowerCase();
    return spotifyLists.find((c) => c.name.toLowerCase() === name)?.id || null;
  }
  // Whether something in the library can play on the Echos: it has to be on Spotify too, by its link or
  // as one of your Spotify playlists of the same name. True, false, or null while that's still being found out.
  let listsAsked = false;
  function askSpotifyLists() {
    if (listsAsked || !hasSp) return;
    listsAsked = true;
    spotifyByName({ name: '' }).catch(() => {}).then(() => drawLibrary());
  }
  function onEchos(item) {
    if (!hasSp || !item?.uri || muSpotifyId(item.uri)) return true;
    if (!spotifyLists) return null;
    const name = item.name.toLowerCase();
    return spotifyLists.some((c) => c.name.toLowerCase() === name);
  }

  async function spStart(item, target) {
    if (!await spotifyReady(target)) { app.toast(`Spotify didn't wake on ${target.name}`); return false; }
    let id = muSpotifyId(item.uri);
    if (!id) id = await spotifyByName(item).catch(() => null);
    if (!id) { app.toast(`${item.name} is only in Music Assistant, so it can't play on the Echos`); return false; }
    await send('media_player.play_media', spotify, { media_content_type: id.split(':')[1], media_content_id: id });
    await send('media_player.shuffle_set', spotify, { shuffle: shuffleWanted() }).catch(() => {});
    return true;
  }

  // A pinned playlist that isn't in the library list yet is found by its name.
  async function findByName(name) {
    const found = await answer('music_assistant.search', null, { config_entry_id: await maEntry(), name, media_type: ['playlist'], limit: 10 });
    const lists = asList(found?.playlists).map(muItem).filter(Boolean);
    return lists.find((x) => x.name.toLowerCase() === name.toLowerCase()) || null;
  }

  // Starts something on a side: the side that plays, or else the one last picked.
  async function startOn(side, item, choice) { // choice: the speakers just picked, when known
    if (!item.uri) item = (await findByName(item.name)) || item;
    if (!item.uri) { app.toast(`Couldn't find ${item.name}`); return false; }
    let ok = false;
    if (side === 'ma') {
      const set = new Set([...(choice || maChoice())].filter((id) => !problem(app.hass, id)));
      if (!set.size) { app.toast('Tick a speaker first'); return false; }
      ok = await maStart(item, set);
    } else {
      const target = choice || echoChoice();
      if (!target) { app.toast('Pick an Echo or a group first'); return false; }
      ok = await spStart(item, target);
    }
    if (ok) {
      save('last', { ...item, side, at: Date.now() });
      save('side', side);
      app.toast(`Starting ${item.name}${item.type === 'playlist' && shuffleWanted() ? ', shuffled' : ''}`);
    }
    return ok;
  }
  const play = (item) => work(async () => {
    if (await startOn(targetSide(), item)) { libOpen = false; clearSearch(); drawLibrary(); }
  });

  // ---- Picking where to play.
  let asking = null; // { to, set } or { to, target }: a move to the other side, waiting for a yes
  function tickSpeaker(id) {
    if (now.side === 'sp') { asking = { to: 'ma', set: new Set([id]), name: speakers.find((s) => s.entity === id).name }; update(); return; }
    asking = null;
    const set = new Set(maChoice());
    if (set.has(id)) set.delete(id); else set.add(id);
    if (now.side === 'ma') {
      if (!set.size) { app.toast("That's the last speaker playing. Pause instead."); return; }
      work(() => maMove(set));
    } else {
      save('ma', [...set]);
      save('side', 'ma');
      update();
    }
  }
  function pickEchos(target) {
    if (now.side === 'ma') { asking = { to: 'sp', target, name: target.name }; update(); return; }
    asking = null;
    if (now.side === 'sp') {
      if (now.sp.target === target) return;
      work(async () => { await send('media_player.select_source', spotify, { source: target.source }); app.toast(`Moving to ${target.name}`); });
      return;
    }
    save('echo', target.source);
    save('side', 'sp');
    update();
  }
  function move() {
    const ask = asking;
    asking = null;
    work(async () => {
      const item = lastItem(now.side);
      if (now.side === 'ma') await send('media_player.media_stop', now.ma.ctl).catch(() => {});
      else if (now.side === 'sp') await send('media_player.media_pause', spotify).catch(() => {});
      if (ask.to === 'ma') save('ma', [...ask.set]); else save('echo', ask.target.source);
      save('side', ask.to);
      if (item) await startOn(ask.to, item, ask.to === 'ma' ? ask.set : ask.target); // the speakers just picked, not the ones still playing
      else app.toast(`Pick a playlist to start it on ${ask.name}`);
    });
  }

  // ---- Volumes: each speaker keeps its own waiting volume, so quick taps go as one change.
  const volumes = new Map();
  const volumeOf = (id) => {
    if (!volumes.has(id)) {
      volumes.set(id, createStepper({
        read: () => { const v = st(id)?.attributes.volume_level; return v == null ? null : Math.round(v * 100); },
        limits: () => [0, 100],
        send: (value) => runFor(app, 'Volume', [{ action: 'media_player.volume_set', target: { entity_id: id }, data: { volume_level: value / 100 } }]),
        changed: () => update(),
        wait: 500,
      }));
    }
    return volumes.get(id);
  };
  function volumeControl(id, withBar) {
    const level = h('b');
    const fill = h('i');
    const bar = withBar ? h('i', { class: 'mu-vb' }, fill) : null;
    const quieter = pushButton({ class: 'mu-sm', 'aria-label': 'Quieter' }, () => volumeOf(id).press(-5), '−');
    const louder = pushButton({ class: 'mu-sm', 'aria-label': 'Louder' }, () => volumeOf(id).press(5), '+');
    const el = h('span', { class: 'mu-sv' }, quieter, bar, level, louder);
    return {
      el,
      update(showBar) {
        const v = volumeOf(id).value();
        setText(level, v == null ? '–' : `${v}%`);
        if (bar) { bar.hidden = !showBar; setStyle(fill, 'width', `${v ?? 0}%`); }
        for (const b of [quieter, louder]) setAttr(b, 'aria-disabled', !app.connected || v == null);
      },
    };
  }
  const playingOn = () => (now.side === 'ma' ? [...now.ma.set] : now.side === 'sp' ? now.sp.target.members.map((e) => e.entity) : []);

  // ---- Now playing: shared by the card and full screen.
  function nowInfo() {
    if (!now.side) return null;
    const id = now.side === 'ma' ? now.ma.ctl : spotify;
    const a = st(id).attributes;
    const last = lastItem(now.side);
    const recent = last && Date.now() - last.at < 12 * 3600000;
    const from = now.side === 'sp' ? a.media_playlist || (recent ? last.name : '') : recent ? last.name : a.media_album_name || '';
    const at = Date.parse(a.media_position_updated_at || '');
    const playing = st(id).state === 'playing';
    const position = a.media_position == null ? null : a.media_position + (playing && at ? (Date.now() - at) / 1000 : 0);
    return {
      id, playing, from, title: a.media_title || '', artist: a.media_artist || '', image: a.entity_picture || null,
      duration: a.media_duration ?? null, position: position == null ? null : Math.min(position, a.media_duration ?? position),
      shuffle: a.shuffle === true, repeat: a.repeat || 'off',
    };
  }
  const whereText = (side) => {
    if (side === 'sp') { const t = echoChoice(); return `${t ? t.name : 'Echos'}, Spotify`; }
    const names = [...maChoice()].map((id) => speakers.find((s) => s.entity === id)?.name).filter(Boolean);
    return `${names.length > 2 ? `${names.length} speakers` : names.join(' + ') || 'No speakers'}, Music Assistant`;
  };
  function sideTag() {
    const text = h('span');
    const eq = h('span', { class: 'mu-eq' }, h('i'), h('i'), h('i'));
    const el = h('span', { class: 'mu-tag' }, eq, text);
    return {
      el,
      update(side, playing) {
        setAttr(el, 'data-side', side || '');
        eq.hidden = !playing;
        setText(text, whereText(side));
      },
    };
  }

  function nowParts(big) {
    const art = muArt(big ? 'big' : '');
    const title = h('span', { class: 'mu-title' });
    const artist = h('span', { class: 'mu-artist' });
    const from = h('span', { class: 'mu-from mute' });
    const tag = sideTag();
    const fill = h('i');
    const pos = h('span');
    const len = h('span');
    const control = (label, path, run, solid) => pushButton({ class: 'round', 'aria-label': label }, () => work(run), solid ? solidIcon(path) : icon(path, 26));
    const shuffle = control('Shuffle', MU_ICONS.shuffle, async () => {
      const info = nowInfo();
      save('shuffle', !info.shuffle);
      await send('media_player.shuffle_set', info.id, { shuffle: !info.shuffle });
    });
    const prev = control('Previous', MU_PREV, () => send('media_player.media_previous_track', nowInfo().id), true);
    const playIcon = solidIcon(PLAY);
    const toggle = pushButton({ class: 'play', 'aria-label': 'Play' }, () => work(() => send('media_player.media_play_pause', nowInfo().id)), playIcon);
    const next = control('Next', NEXT, () => send('media_player.media_next_track', nowInfo().id), true);
    const one = h('b', { class: 'mu-one', hidden: '' }, '1');
    const repeat = control('Repeat', MU_ICONS.repeat, async () => {
      const info = nowInfo();
      await send('media_player.repeat_set', info.id, { repeat: MU_REPEAT[(MU_REPEAT.indexOf(info.repeat) + 1) % MU_REPEAT.length] });
    });
    repeat.append(one);
    const level = h('b');
    const volFill = h('i');
    const all = (by) => () => { for (const id of playingOn()) volumeOf(id).press(by); };
    const quieter = pushButton({ class: 'mu-sm', 'aria-label': 'Quieter everywhere' }, all(-5), '−');
    const louder = pushButton({ class: 'mu-sm', 'aria-label': 'Louder everywhere' }, all(5), '+');
    const text = h('div', { class: 'mu-text' }, title, artist, from, tag.el);
    const progress = h('div', {}, h('div', { class: 'mu-bar' }, fill), h('div', { class: 'mu-times mute' }, pos, len));
    const buttons = h('div', { class: 'mu-ctl' }, shuffle, prev, toggle, next, repeat);
    const volume = h('div', { class: 'mu-vol' }, quieter, h('div', { class: 'mu-bar' }, volFill), louder, level);
    function tick(info) {
      const has = info.duration > 0 && info.position != null;
      setStyle(fill, 'width', has ? `${Math.min(100, (info.position / info.duration) * 100)}%` : '0%');
      setText(pos, has ? muClock(info.position) : '');
      setText(len, has ? muClock(info.duration) : '');
    }
    return {
      art, text, progress, buttons, volume, tick,
      update(info) {
        art.set(app, info.from || info.title, info.image);
        setText(title, info.title || (info.playing ? 'Playing' : 'Paused'));
        setText(artist, info.artist);
        setText(from, info.from ? `From ${info.from}` : '');
        tag.update(now.side, info.playing);
        tick(info);
        setAttr(shuffle, 'aria-pressed', info.shuffle);
        setAttr(repeat, 'aria-pressed', info.repeat !== 'off');
        one.hidden = info.repeat !== 'one';
        setAttr(toggle, 'aria-label', info.playing ? 'Pause' : 'Play');
        setAttr(playIcon.firstChild, 'd', info.playing ? PAUSE : PLAY);
        for (const b of [shuffle, prev, toggle, next, repeat]) setAttr(b, 'aria-disabled', busy || !app.connected);
        const levels = playingOn().map((id) => volumeOf(id).value()).filter((v) => v != null);
        const v = levels.length ? Math.round(levels.reduce((a, b) => a + b, 0) / levels.length) : null;
        setText(level, v == null ? '–' : `${v}%`);
        setStyle(volFill, 'width', `${v ?? 0}%`);
        for (const b of [quieter, louder]) setAttr(b, 'aria-disabled', !app.connected || v == null);
      },
    };
  }

  let full = false;
  const card = nowParts(false);
  const fullButton = pushButton({ class: 'mu-ib', 'aria-label': 'Full screen' }, () => { full = true; update(); }, icon(MU_ICONS.grow, 24));
  const idleBox = h('div', { class: 'mu-idle' }, h('span', { class: 'mute' }, icon(PAGES.find((p) => p.id === 'music').icon, 44)), h('b', {}, 'Nothing playing'), h('span', { class: 'mute' }, 'Pick where to play, then a playlist.'));
  const playBox = h('div', { class: 'mu-np-box' }, h('div', { class: 'mu-np-top' }, card.art.el, card.text, fullButton), card.progress, card.buttons, card.volume);
  const nowCard = h('section', { class: 'mu-card mu-np', 'aria-label': 'Now playing' }, idleBox, playBox);

  // ---- Up next: Music Assistant's next song, then the playlist's songs in order.
  let nextOpen = false;
  let queueNext = null;
  let tracks = { key: '', list: [] };
  let lastTitle = '';
  const queuePoll = poller(app, async () => {
    if (now.side !== 'ma') { queueNext = null; return true; }
    const found = await answer('music_assistant.get_queue', now.ma.ctl);
    const q = found?.[now.ma.ctl];
    const n = q?.next_item;
    queueNext = n ? { ...muSong(n.name), image: n.media_item?.image || null, uri: n.media_item?.uri || null } : null;
    if (n?.media_item?.name) queueNext.name = n.media_item.name;
    drawNext();
    return true;
  }, 30000);
  async function loadTracks(item) {
    const key = item && ['playlist', 'album'].includes(item.type) ? item.uri : '';
    if (tracks.key === key) return;
    tracks = { key, list: [] };
    const via = speakers.find((s) => st(s.entity))?.entity;
    if (!key || !via) return;
    try {
      const found = await browse(via, item.uri, item.type);
      if (tracks.key !== key) return;
      tracks.list = asList(found?.children).map((c) => ({ ...muSong(c.title), image: c.thumbnail || null, uri: c.media_content_id }));
    } catch { /* no list for this one */ }
    drawNext();
  }
  function upNextSongs(info) {
    let rest = tracks.list;
    const at = info?.title ? rest.findIndex((t) => t.name === info.title) : -1;
    if (at >= 0) rest = rest.slice(at + 1);
    else if (info?.title) rest = []; // the song playing isn't in this list, so the list is old
    if (now.side === 'ma' && queueNext) return [queueNext, ...rest.filter((t) => t.name !== queueNext.name)];
    return rest;
  }
  function songRow(song, tap) {
    const art = muArt();
    art.set(app, song.name, song.image);
    const words = h('span', {}, song.name, song.artist ? h('small', {}, song.artist) : null);
    return tap ? pushButton({ class: 'mu-song' }, tap, art.el, words) : h('div', { class: 'mu-song' }, art.el, words);
  }
  function upNext(always) {
    const count = h('span', { class: 'mute' });
    const fold = always ? null : pushButton({ class: 'mu-ib', 'aria-label': 'Open' }, () => { nextOpen = !nextOpen; drawNext(); }, icon(MU_ICONS.up, 24));
    const title = h('h2');
    const note = h('div', { class: 'mu-note' });
    const list = h('div', { class: 'mu-list' });
    const el = h('section', { class: always ? 'mu-un open' : 'mu-card mu-un', 'aria-label': 'Up next' }, h('div', { class: 'mu-head' }, title, count, fold), note, list);
    return {
      el,
      draw() {
        const info = nowInfo();
        el.hidden = !info;
        if (!info) return;
        const open = always || nextOpen;
        el.classList.toggle('open', open);
        const songs = upNextSongs(info);
        setText(title, now.side === 'sp' ? 'In this playlist' : 'Up next');
        setText(count, songs.length ? `${songs.length} song${songs.length === 1 ? '' : 's'}` : '');
        if (fold) {
          setAttr(fold, 'aria-label', open ? 'Fold' : 'Open');
          setAttr(fold.firstChild.firstChild, 'd', open ? MU_ICONS.down : MU_ICONS.up);
          fold.hidden = songs.length < 2;
        }
        const words = !open ? '' : now.side === 'sp' ? "Spotify doesn't share its queue, so this is the playlist in order."
          : tracks.list.length && queueNext ? 'Music Assistant shares only the next song, so after it this is the playlist in order.' : '';
        setText(note, words);
        note.hidden = !words;
        const tap = (song) => (now.side === 'ma' && song.uri ? () => work(() => send('music_assistant.play_media', now.ma.ctl, { media_id: song.uri, media_type: 'track', enqueue: 'play' })) : null);
        const shown = (open ? songs : songs.slice(0, 1));
        const key = `${now.side}|${open}|${shown.map((s) => s.uri || s.name).join('|')}`;
        if (list.dataset.key !== key) {
          list.dataset.key = key;
          list.replaceChildren(...(shown.length ? shown.map((s) => songRow(s, tap(s))) : [h('div', { class: 'mu-note' }, 'Nothing to show yet')]));
        }
      },
    };
  }
  const nextCard = upNext(false);
  const fullNext = upNext(true);
  function drawNext() { nextCard.draw(); if (full) fullNext.draw(); }

  // ---- Full screen.
  const big = nowParts(true);
  const shrink = pushButton({ class: 'mu-ib', 'aria-label': 'Leave full screen' }, () => { full = false; update(); }, icon(MU_ICONS.shrink, 24));
  const fullEl = h('section', { class: 'mu-card mu-full', hidden: '' }, big.art.el,
    h('div', { class: 'mu-full-r' }, h('div', { class: 'mu-head top' }, big.text, shrink), big.progress, big.buttons, big.volume, fullNext.el));

  // ---- Play on: Music Assistant or the Echos.
  const maRows = speakers.map((s) => {
    const tick = h('span', { class: 'mu-tick' }, icon(MU_ICONS.tick, 18));
    const name = pushButton({}, () => tickSpeaker(s.entity), tick, h('span', {}, s.name, s.note ? h('small', {}, s.note) : null));
    const vol = volumeControl(s.entity, true);
    const off = h('span', { class: 'mu-off' });
    return { s, el: h('div', { class: 'mu-spk' }, name, vol.el, off), name, vol, off };
  });
  const sideHead = (cls, name) => { const note = h('span'); return { note, el: h('div', { class: 'mu-side-h' }, h('i', { class: 'mu-dot' }), name, note) }; };
  const maHead = sideHead('ma', 'Music Assistant');
  const maSide = h('div', { class: 'mu-side', 'data-side': 'ma' }, maHead.el, maRows.map((r) => r.el));

  const bars = [];
  const echoButtons = [];
  const bar = (target, cls) => {
    const el = pushButton({ class: `mu-gbar ${cls}`, 'aria-pressed': 'false' }, () => pickEchos(target), target.name, h('b', {}, String(target.members.length)));
    bars.push({ target, el });
    return el;
  };
  const groupBoxes = groups.map((g) => {
    const t = targets.find((x) => x.kind === 'group' && x.group === g);
    const buttons = g.echos.map((e) => {
      const target = targets.find((x) => x.kind === 'echo' && x.members[0] === e);
      const el = pushButton({ class: 'mu-ebtn', 'aria-pressed': 'false' }, () => pickEchos(target), e.name);
      const vol = volumeControl(e.entity, false);
      const cell = h('span', { class: 'mu-cell' }, vol.el);
      echoButtons.push({ e, target, el, vol, cell });
      return { el, cell };
    });
    const style = `grid-template-columns:repeat(${g.echos.length},minmax(0,1fr))`;
    const volRow = h('div', { class: 'mu-evol', style }, buttons.map((b) => b.cell));
    const box = h('div', { class: 'mu-egrp' }, bar(t, ''), h('div', { class: 'mu-ebtns', style }, buttons.map((b) => b.el)), volRow);
    return { g, t, box, volRow };
  });
  const allTarget = targets.find((t) => t.kind === 'all');
  const allBox = h('div', { class: 'mu-eall' }, allTarget ? bar(allTarget, 'top') : null, h('div', { class: 'mu-egrps' }, groupBoxes.map((b) => b.box)));
  const spHead = sideHead('sp', 'Echos');
  const spSide = h('div', { class: 'mu-side', 'data-side': 'sp' }, spHead.el, allBox);
  const askText = h('span');
  const ask = h('div', { class: 'mu-ask', hidden: '' }, askText,
    pushButton({ class: 'no' }, () => { asking = null; update(); }, 'Not now'),
    pushButton({}, () => move(), 'Move'));
  const sides = h('div', { class: 'mu-sides' }, hasMa ? maSide : null, hasMa && hasSp ? h('div', { class: 'mu-or' }, h('b', {}, 'or')) : null, hasSp ? spSide : null);
  if (!(hasMa && hasSp)) sides.classList.add('one');
  const playOn = h('section', { class: 'mu-card mu-po', 'aria-label': 'Play on' },
    h('div', { class: 'mu-head' }, h('h2', {}, 'Play on'), h('span', { class: 'mute' }, hasMa && hasSp ? 'One side at a time' : '')), sides, ask);

  function drawPlayOn() {
    const side = now.side;
    sides.dataset.big = side || '';
    const mine = (s) => (side === s ? 'live' : side ? 'rest' : '');
    for (const [el, s] of [[maSide, 'ma'], [spSide, 'sp']]) { el.classList.toggle('live', mine(s) === 'live'); el.classList.toggle('rest', mine(s) === 'rest'); }
    const maRest = side === 'sp';
    setText(maHead.note, side === 'ma' ? 'Playing' : 'Any mix');
    setText(spHead.note, side === 'sp' ? 'Playing' : 'One at a time');
    const chosen = maChoice();
    for (const r of maRows) {
      const why = problem(app.hass, r.s.entity);
      const on = !maRest && !why && chosen.has(r.s.entity);
      r.el.classList.toggle('on', on);
      setAttr(r.name, 'aria-pressed', on);
      setAttr(r.name, 'aria-disabled', busy || !app.connected || Boolean(why));
      r.vol.el.hidden = !on;
      r.vol.update(side === 'ma');
      r.off.hidden = on;
      setText(r.off, why || 'Off');
    }
    const lit = side === 'ma' ? null : echoChoice();
    const litGroup = lit && lit.kind !== 'echo' ? lit : null;
    allBox.classList.toggle('sel', lit?.kind === 'all');
    for (const b of bars) {
      setAttr(b.el, 'aria-pressed', lit === b.target);
      setAttr(b.el, 'aria-disabled', busy || !app.connected);
    }
    for (const b of groupBoxes) b.box.classList.toggle('sel', lit === b.t);
    for (const b of echoButtons) {
      const on = Boolean(lit?.members.includes(b.e));
      b.el.classList.toggle('ing', on && Boolean(litGroup));
      b.el.classList.toggle('pick', on && !litGroup);
      setAttr(b.el, 'aria-pressed', on && !litGroup);
      setAttr(b.el, 'aria-disabled', busy || !app.connected);
      b.vol.el.hidden = !on;
      b.vol.update(false);
    }
    for (const b of groupBoxes) b.volRow.hidden = !lit || !b.g.echos.some((e) => lit.members.includes(e));
    ask.hidden = !asking;
    if (asking) {
      const what = lastItem(now.side)?.name || 'the music';
      setText(askText, `Move ${what} to ${asking.name}? It stops here and starts again there.`);
    }
  }

  // ---- Library: folded to search and pinned playlists, or open over the right side.
  let libOpen = false;
  let searching = '';
  let results = null;
  let library = { all: [], recent: [] };
  const libraryPoll = poller(app, async () => {
    const config = await maEntry();
    if (!config) return false;
    const get = (order, limit) => answer('music_assistant.get_library', null, { config_entry_id: config, media_type: 'playlist', order_by: order, limit });
    const [all, recent] = await Promise.all([get('name', 500), get('last_played_desc', 12)]);
    library = { all: asList(all?.items).map(muItem).filter(Boolean), recent: asList(recent?.items).map(muItem).filter(Boolean) };
    drawLibrary();
    return true;
  }, 30 * 60000, 60000);
  const pinned = () => asList(settings.pinned).map((name) => library.all.find((x) => x.name.toLowerCase() === String(name).toLowerCase()) || { name: String(name), uri: null, type: 'playlist', image: null });

  const input = h('input', { type: 'search', placeholder: 'Search songs, artists, playlists', enterkeyhint: 'search', autocomplete: 'off' });
  let searchTimer = 0;
  input.addEventListener('focus', () => { libOpen = true; drawLibrary(); });
  input.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(runSearch, 450);
  });
  async function runSearch() {
    const words = input.value.trim();
    searching = words;
    if (!words) { results = null; drawLibrary(); return; }
    try {
      const found = await answer('music_assistant.search', null, { config_entry_id: await maEntry(), name: words, media_type: ['track', 'artist', 'album', 'playlist'], limit: 8 });
      if (searching !== words) return;
      results = { tracks: asList(found?.tracks).map(muItem).filter(Boolean), more: ['artists', 'albums', 'playlists'].flatMap((k) => asList(found?.[k]).map(muItem).filter(Boolean)) };
    } catch (err) { console.warn('Tablet Dashboard: music search', err); results = { tracks: [], more: [], failed: true }; }
    drawLibrary();
  }
  function clearSearch() { clearTimeout(searchTimer); input.value = ''; searching = ''; results = null; input.blur(); }

  const clear = pushButton({ class: 'mu-pill', 'aria-label': 'Clear' }, () => { clearSearch(); drawLibrary(); }, icon(MU_ICONS.x, 22), h('span', {}, 'Clear'));
  const shufflePill = pushButton({ class: 'mu-pill', 'aria-pressed': 'true' }, () => { save('shuffle', !shuffleWanted()); drawLibrary(); }, icon(MU_ICONS.shuffle, 22), h('span', {}, 'Shuffle'));
  const foldPill = pushButton({ class: 'mu-pill' }, () => { libOpen = false; clearSearch(); drawLibrary(); }, icon(MU_ICONS.down, 22), h('span', {}, 'Fold away'));
  const browsePill = pushButton({ class: 'mu-pill strong' }, () => { libOpen = true; drawLibrary(); }, icon(MU_ICONS.browse, 22), h('span', {}, 'Browse'));
  const whereTag = sideTag();
  const where = h('div', { class: 'mu-where' }, h('span', { class: 'mute' }, 'Plays on'), whereTag.el);
  const pins = h('div', { class: 'mu-pins' });
  const body = h('div', { class: 'mu-lib-body' });
  const libCard = h('section', { class: 'mu-card mu-lib', 'aria-label': 'Library' },
    h('div', { class: 'mu-lib-top' }, h('label', { class: 'mu-search' }, icon(MU_ICONS.search, 24), input), clear, shufflePill, foldPill, browsePill), where, pins, body);

  // Anything that can't play on the Echos says so on its cover, and fades while the Echos are picked.
  const noEcho = (item) => hasMa && hasSp && onEchos(item) === false;
  const echoTag = (item) => (noEcho(item) ? h('span', { class: 'mu-only' }, 'Not on Echos') : null);
  const tile = (item, small) => {
    const art = muArt();
    art.set(app, item.name, item.image);
    const tag = echoTag(item);
    if (tag) art.el.append(tag);
    return pushButton({ class: 'mu-tile', 'data-echo': tag ? 'no' : null }, () => play(item), art.el, item.name, small ? h('small', {}, small) : null);
  };
  const pin = (item) => {
    const art = muArt();
    art.set(app, item.name, item.image);
    const tag = echoTag(item);
    if (tag) art.el.append(tag);
    return pushButton({ class: 'mu-pin', 'data-echo': tag ? 'no' : null }, () => play(item), art.el, h('span', {}, item.name));
  };
  const section = (title, note, ...content) => h('div', {}, h('div', { class: 'mu-sec-h' }, h('h2', {}, title), note ? h('span', { class: 'mute' }, note) : null), ...content);
  const KIND = { artist: 'Artist', album: 'Album', playlist: 'Playlist', track: 'Song' };

  function drawLibrary() {
    const open = libOpen || Boolean(searching);
    libCard.classList.toggle('open', open);
    playOn.hidden = open;
    clear.hidden = !searching;
    shufflePill.hidden = !open || Boolean(searching);
    foldPill.hidden = !open || Boolean(searching);
    browsePill.hidden = open;
    setAttr(shufflePill, 'aria-pressed', shuffleWanted());
    where.hidden = !open;
    whereTag.update(targetSide(), false);
    libCard.dataset.side = targetSide();
    if (open) askSpotifyLists();
    const pinList = pinned();
    if (pinList.length) askSpotifyLists();
    const pinKey = `${pinList.map((p) => `${p.name}|${p.image}`).join('|')}|${spotifyLists ? spotifyLists.length : '-'}`;
    if (pins.dataset.key !== pinKey) { pins.dataset.key = pinKey; pins.replaceChildren(...pinList.map(pin)); }
    pins.hidden = open || !pinList.length;
    body.hidden = !open;
    if (!open) return;
    const key = searching ? `s|${searching}|${results ? results.tracks.length + results.more.length : 'wait'}` : `l|${library.all.length}|${library.recent.map((x) => x.uri).join()}|${pinKey}`;
    if (body.dataset.key === key) return;
    body.dataset.key = key;
    if (searching) {
      if (!results) { body.replaceChildren(h('div', { class: 'mu-note' }, 'Searching')); return; }
      if (!results.tracks.length && !results.more.length) { body.replaceChildren(h('div', { class: 'mu-note' }, results.failed ? "Search didn't respond" : `Nothing found for ${searching}`)); return; }
      body.replaceChildren(
        results.tracks.length ? section('Songs', '', h('div', { class: 'mu-res' }, results.tracks.map((t) => songRow({ name: t.name, artist: t.by, image: t.image }, () => play(t))))) : '',
        results.more.length ? section('Artists, albums and playlists', '', h('div', { class: 'mu-row' }, results.more.map((x) => tile(x, KIND[x.type] || '')))) : '',
      );
      return;
    }
    body.replaceChildren(
      pinList.length ? section('Pinned', '', h('div', { class: 'mu-pins' }, pinList.map(pin))) : '',
      library.recent.length ? section('Recently played', '', h('div', { class: 'mu-row' }, library.recent.map((x) => tile(x)))) : '',
      section('Your playlists', library.all.length ? String(library.all.length) : 'Loading', h('div', { class: 'mu-grid' }, library.all.map((x) => tile(x)))),
    );
  }

  // ---- The page.
  const el = h('section', { class: 'page mu', 'aria-label': page.name },
    h('div', { class: 'mu-col' }, nowCard, nextCard.el),
    h('div', { class: 'mu-col' }, playOn, libCard),
    fullEl);

  let ticker = 0;
  let shown = false;
  function update() {
    if (!app.hass) return;
    readNow();
    if (asking && now.side !== (asking.to === 'ma' ? 'sp' : 'ma')) asking = null;
    const info = nowInfo();
    if (!info) full = false;
    idleBox.hidden = Boolean(info);
    playBox.hidden = !info;
    nowCard.classList.toggle('idle', !info);
    if (info) card.update(info);
    setAttr(fullButton, 'aria-disabled', !info);
    fullEl.hidden = !full;
    if (full && info) big.update(info);
    drawPlayOn();
    whereTag.update(targetSide(), false);
    // A new song: ask Music Assistant what comes next, and load the playlist's songs.
    const title = `${now.side}|${info?.title || ''}`;
    if (title !== lastTitle) { lastTitle = title; if (now.side === 'ma') queuePoll.now(); }
    if (shown) loadTracks(now.side ? lastItem(now.side) : null);
    drawNext();
    clearInterval(ticker);
    ticker = info?.playing && shown ? setInterval(() => { const i = nowInfo(); if (!i) return; card.tick(i); if (full) big.tick(i); }, 1000) : 0;
  }

  return {
    el,
    update,
    show() { shown = true; libraryPoll.start(); if (hasMa) queuePoll.start(); drawLibrary(); update(); },
    hide() { shown = false; libraryPoll.stop(); queuePoll.stop(); clearInterval(ticker); ticker = 0; clearTimeout(searchTimer); },
    idle() { full = false; nextOpen = false; libOpen = false; asking = null; clearSearch(); drawLibrary(); update(); },
  };
}

// ---- devices.js
// The Devices page, shown only to the people it names: the IT cupboard (the Pi's processor, temperature and
// memory, and the cupboard's own sensor) with the last 24 hours, and how much energy each plug-in appliance uses.
// Settings, under pages.devices:
//   users:      who sees it, by name ("Alex") or user ID. Without it, only Home Assistant's owner does.
//   it:         readings, each { name, entity, warn? }: warn is a level that turns the reading orange.
//   appliances: each { name, power, energy }: a power sensor (W) and an energy meter that counts up (kWh).

const DEVICES_DAYS = 7;

// Whether the person looking may see the Devices page.
function devicesAllowed(app) {
  const s = app.config.pages.devices;
  const user = app.hass?.user;
  if (!s || !user) return false;
  if (s.users == null) return Boolean(user.is_owner);
  const name = String(user.name || '').trim().toLowerCase();
  return asList(s.users).some((u) => {
    const want = String(u).trim().toLowerCase();
    return want === String(user.id).toLowerCase() || want === name || want === name.split(/\s+/)[0];
  });
}

// "4 W", "1.2 kW"
function devWatts(w) {
  if (w == null) return '–';
  return Math.abs(w) >= 1000 ? `${round1(w / 1000)} kW` : `${Math.round(w)} W`;
}
function devKwh(n) {
  if (n == null) return '–';
  return n >= 10 ? `${Math.round(n)} kWh` : n >= 0.1 ? `${round1(n)} kWh` : n > 0 ? `${Math.round(n * 1000)} Wh` : '0 kWh';
}

function devicesPage(app, page, settings) {
  const phone = () => app.stage?.hasAttribute('data-phone');
  const readings = asList(settings.it);
  const appliances = asList(settings.appliances);

  // ---- IT cupboard: each reading now, and its last 24 hours.
  let itPast = null; // { id: [[at, value]] }
  let itLoaded = 0;
  const itRows = h('div', { class: 'dev-it' });
  const itNote = h('span', { class: 'card-note' });
  const itCard = readings.length ? h('section', { class: 'card dev-card', 'aria-label': 'IT cupboard' },
    h('div', { class: 'card-head' }, h('h2', {}, 'IT cupboard'), itNote), itRows) : null;
  const itPoll = poller(app, async () => {
    const ids = readings.map((r) => r.entity).filter((id) => app.hass.states[id]);
    if (!ids.length) return true;
    const end = Date.now();
    const found = await app.hass.callWS({
      type: 'history/history_during_period', start_time: new Date(end - DAY).toISOString(), end_time: new Date(end).toISOString(),
      entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false,
    });
    itPast = historySeries(found, ids);
    itLoaded = end;
    drawnIt = '';
    drawIt();
    return true;
  }, 5 * 60000, 60000);

  let drawnIt = '';
  const itHeld = pressGuard(itRows);
  function drawIt() {
    if (!itCard) return;
    const { hass } = app;
    const key = JSON.stringify([itLoaded, phone(), readings.map((r) => hass.states[r.entity]?.state)]);
    if (key === drawnIt || itHeld()) return;
    drawnIt = key;
    const to = itLoaded || Date.now();
    itRows.replaceChildren(...readings.map((r) => {
      const state = hass.states[r.entity];
      const n = numberOf(hass, r.entity);
      const unit = state?.attributes.unit_of_measurement || '';
      const shown = problem(hass, r.entity) || (n == null ? '–' : unit === '°C' || unit === '°F' ? `${round1(n)}°` : `${Math.round(n * 10) / 10}${unit === '%' ? '%' : unit ? ` ${unit}` : ''}`);
      const warn = r.warn != null && n != null && n >= r.warn;
      const colour = warn ? '#ef7b3a' : 'var(--use)';
      const isPct = unit === '%';
      const chart = itPast
        ? timeChart({ width: phone() ? 230 : 300, height: 84, from: to - DAY, to, series: [{ points: itPast[r.entity] || [], colour }], unit: unit === '°C' || unit === '°F' ? '°' : isPct ? '%' : '', floor: isPct ? 0 : null, ceiling: isPct ? 20 : null, label: `${r.name}, last 24 hours` })
        : h('span', { class: 'stn-wait' }, 'Loading');
      return historyTap(app, r.entity, { class: `dev-reading${problem(hass, r.entity) ? ' off' : ''}`, 'data-warn': String(warn) },
        h('span', { class: 'dev-figure' }, h('small', {}, r.name), h('b', {}, shown)), chart);
    }));
    setText(itNote, itLoaded ? 'Last 24 hours' : '');
  }

  // ---- Appliance energy: power now, today so far and each of the last 7 days.
  let use = null; // { energyId: { days: [kWh by day, oldest first, today last] } }
  let useLoaded = 0;
  const useRows = h('div', { class: 'dev-use' });
  const useTotal = h('span', { class: 'card-note' });
  const useCard = appliances.length ? h('section', { class: 'card dev-card dev-usecard', 'aria-label': 'Appliance energy' },
    h('div', { class: 'card-head' }, h('h2', {}, 'Appliance energy'), useTotal),
    h('div', { class: 'dev-usehead' }, h('span', {}, 'Device'), h('span', {}, 'Now'), h('span', {}, 'Today'), h('span', {}, `Last ${DEVICES_DAYS} days`)),
    useRows) : null;
  const usePoll = poller(app, async () => {
    const ids = appliances.map((a) => a.energy).filter((id) => id && app.hass.states[id]);
    if (!ids.length) return true;
    const now = Date.now();
    const start = midnight(now, -(DEVICES_DAYS - 1));
    const rows = await app.hass.callWS({
      type: 'recorder/statistics_during_period', start_time: new Date(start).toISOString(), end_time: new Date(now).toISOString(),
      statistic_ids: [...new Set(ids)], period: 'hour', types: ['change', 'state'], units: { energy: 'kWh' },
    });
    use = {};
    for (const id of ids) {
      const days = Array.from({ length: DEVICES_DAYS }, () => 0);
      let any = false;
      let lastState = null;
      for (const row of rows[id] || []) {
        const at = typeof row.start === 'number' ? row.start : Date.parse(row.start);
        const i = Math.round((midnight(at) - start) / DAY);
        if (i >= 0 && i < DEVICES_DAYS && row.change != null) { days[i] += Math.max(0, row.change); any = true; }
        if (row.state != null) lastState = row.state;
      }
      use[id] = { days: any ? days : null, lastState };
    }
    useLoaded = now;
    drawnUse = '';
    drawUse();
    return true;
  }, 15 * 60000, 60000);

  // Today so far: the finished hours from the statistics, plus what the meter has counted since the last of them.
  function todayOf(a) {
    const u = use?.[a.energy];
    if (!u?.days) return null;
    let today = u.days[DEVICES_DAYS - 1];
    const now = numberOf(app.hass, a.energy);
    const unit = app.hass.states[a.energy]?.attributes.unit_of_measurement;
    const kwh = now == null ? null : unit === 'Wh' ? now / 1000 : unit === 'MWh' ? now * 1000 : now;
    if (kwh != null && u.lastState != null && kwh >= u.lastState && kwh - u.lastState < 50) today += kwh - u.lastState;
    return today;
  }

  let drawnUse = '';
  const useHeld = pressGuard(useRows);
  let useDay = 0;
  function drawUse() {
    if (!useCard) return;
    const { hass } = app;
    const key = JSON.stringify([useLoaded, phone(), appliances.map((a) => [hass.states[a.power]?.state, hass.states[a.energy]?.state])]);
    if (key === drawnUse || useHeld()) return;
    drawnUse = key;
    const list = appliances.map((a) => {
      const off = (!a.power || problem(hass, a.power)) && (!a.energy || problem(hass, a.energy));
      const w = a.power ? (() => { const k = kilowatts(hass, a.power); return k == null ? null : k * 1000; })() : null;
      const days = use?.[a.energy]?.days ? [...use[a.energy].days] : null;
      const today = todayOf(a);
      if (days && today != null) days[DEVICES_DAYS - 1] = today;
      return { a, off, w, today, days };
    }).sort((x, y) => (x.off - y.off) || ((y.today ?? -1) - (x.today ?? -1)) || ((y.w ?? -1) - (x.w ?? -1)));
    const top = Math.max(0.05, ...list.map((r) => r.today ?? 0));
    const weekTop = Math.max(0.05, ...list.flatMap((r) => r.days || []));
    const total = list.reduce((sum, r) => sum + (r.today ?? 0), 0);
    setText(useTotal, useLoaded ? `${devKwh(total)} today, all of these` : 'Loading');
    useRows.replaceChildren(...list.map(({ a, off, w, today, days }) => {
      const bars = svg('svg', { class: 'dev-week', viewBox: `0 0 ${DEVICES_DAYS * 14} 30`, 'aria-hidden': 'true', preserveAspectRatio: 'none' },
        ...(days || []).map((v, i) => {
          const tall = v > 0 ? Math.max(1.5, 28 * v / weekTop) : 0;
          return svg('rect', { class: i === DEVICES_DAYS - 1 ? 'today' : '', x: i * 14 + 1.5, y: (30 - tall).toFixed(1), width: 11, height: tall.toFixed(1), rx: 2 });
        }));
      const week = days ? days.reduce((s, v) => s + v, 0) : null;
      return h('div', { class: `dev-row${off ? ' off' : ''}`, 'data-on': String((w ?? 0) >= 1) },
        h('span', { class: 'dev-name' }, a.name, off ? h('small', {}, UNAVAILABLE) : null),
        historyTap(app, a.power, { class: 'dev-now' }, off ? '–' : devWatts(w)),
        historyTap(app, a.energy, { class: 'dev-today' },
          h('span', { class: 'dev-bar' }, h('i', { style: `width:${today == null ? 0 : Math.max(today > 0 ? 2 : 0, 100 * today / top)}%` })),
          h('b', {}, today == null ? '–' : devKwh(today))),
        historyTap(app, a.energy, { class: 'dev-weekcell', 'aria-label': week == null ? 'No history' : `${devKwh(week)} over ${DEVICES_DAYS} days` },
          bars, h('small', {}, week == null ? '' : devKwh(week))));
    }));
  }

  const empty = !itCard && !useCard ? h('div', { class: 'empty' }, icon(page.icon, 44), 'Add "it" or "appliances" under devices in the settings') : null;
  return {
    el: h('section', { class: 'page devices', 'aria-label': page.name }, itCard, useCard, empty),
    update() {
      // A new day: today's figures start again, so ask for them once.
      const day = midnight(Date.now());
      if (useLoaded && midnight(useLoaded) !== day && useDay !== day) { useDay = day; usePoll.now(); }
      drawIt(); drawUse();
    },
    show() { itPoll.start(); usePoll.start(); },
    hide() { itPoll.stop(); usePoll.stop(); },
  };
}

// ---- pages.js
// Every page, in side button order. A page is built the first time it is opened.
// build(app, page, settings) returns { el, update(), show?(), hide?(), idle?() }.
// A page with allowed(app) shows only when that says yes (and needs its settings).
// A page with menu: true has no side button; it opens from the Options sheet (hold Auto).
const PAGES = [
  { id: 'home', name: 'Home', icon: 'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6', build: homePage },
  { id: 'weather', name: 'Weather', icon: 'M7 18h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 18zM8 3.5v1.5M3.5 8H5M4.8 4.8l1 1', build: weatherPage },
  { id: 'calendar', name: 'Calendar', icon: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5', build: calendarPage },
  { id: 'aircon', name: 'Air con', icon: 'M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8a2.5 2.5 0 1 1-2.5 2.5', build: airconPage },
  { id: 'cameras', name: 'Cameras', icon: 'M3 7h12v10H3zM15 11l6-4v10l-6-4', build: camerasPage },
  { id: 'energy', name: 'Energy', icon: 'M13 3 5 14h6l-1 7 8-11h-6z', build: energyPage },
  { id: 'lights', name: 'Lights', icon: 'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z', build: lightsPage },
  { id: 'music', name: 'Music', icon: 'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0', build: musicPage },
  { id: 'devices', name: 'Devices', icon: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4', build: devicesPage, allowed: devicesAllowed, menu: true },
];

// Stands in until a page is built: its title, plus any tiles given in the settings.
function basicPage(app, page, settings) {
  const tiles = (settings.tiles || []).map((t) => createTile(app, t));
  const body = tiles.length
    ? h('div', { class: 'tiles' }, tiles.map((t) => t.el))
    : h('div', { class: 'empty' }, icon(page.icon, 44), 'Not built yet');
  return {
    el: h('section', { class: 'page', 'aria-label': page.name }, h('h1', {}, page.name), body),
    update() { tiles.forEach((t) => t.update()); },
    hide() { tiles.forEach((t) => t.stop()); },
  };
}

// ---- app.js
// The full-screen dashboard: side buttons, pages, light/dark, idle return, connection notice.
const THEMES = { auto: 'Auto', light: 'Light', dark: 'Dark' };
const DESIGN = { width: 1280, height: 800 };

class DashboardApp {
  constructor(config, { onExit, onHistory, onLayout }) {
    this.config = config;
    this.onExit = onExit;
    this.onHistory = onHistory;
    this.onLayout = onLayout;
    this.hass = null;
    this.connected = true;
    this.page = null;
    this.built = {};
    this.theme = store.get('theme', config.theme || 'auto');
    if (!THEMES[this.theme]) this.theme = 'auto';
    this.host = document.createElement('tablet-dashboard-screen');
    this.host.style.cssText = 'position:fixed;inset:0;z-index:7;display:block;overflow:hidden';
    this.root = this.host.attachShadow({ mode: 'open' });
    this.draw();
    this.fit = this.fit.bind(this);
    this.touched = this.touched.bind(this);
    this.systemDark = matchMedia('(prefers-color-scheme: dark)');
    this.applyTheme = this.applyTheme.bind(this);
  }

  draw() {
    this.nav = PAGES.filter((page) => !page.menu).map((page) => {
      const status = h('span', { class: 'nav-status' });
      const el = h('button', { class: 'nav', type: 'button', onclick: () => { haptic(this.host); this.open(page.id); } }, icon(page.icon), h('span', { class: 'nav-name' }, page.name), status);
      holdHistory(el, () => statusEntity(this.hass, this.config.pages[page.id]?.status));
      if (page.allowed) el.hidden = true;
      return { page, el, status };
    });
    this.themeButton = h('button', { class: 'theme', type: 'button', 'aria-label': 'Light, dark or auto. Hold for options.' });
    this.holdForOptions(this.themeButton);
    this.main = h('main');
    this.notice = h('div', { class: 'notice', role: 'status', hidden: '' }, 'No connection to Home Assistant. Showing the last known values.');
    this.toastEl = h('div', { class: 'toast', role: 'status', hidden: '' });
    this.options = this.drawOptions();
    this.advice = this.config.advice ? adviceSheet(this) : null;
    this.thinking = thinkingSheet(this);
    this.station = stationSheet(this);
    this.handback = handbackSheet(this);
    this.nightOff = nightOffSheet(this);
    this.stage = h('div', { class: 'stage' }, h('nav', { 'aria-label': 'Pages' }, this.nav.map((n) => n.el), this.themeButton), this.main, this.notice, this.toastEl, this.advice?.el, this.thinking?.el, this.station?.el, this.handback?.el, this.nightOff?.el, this.options);
    this.root.append(h('style', {}, STYLE), this.stage);
    this.dropHold = watchHolds(this, this.root);
    // Vibrate on every control except the side buttons and theme button, which do their own.
    this.main.addEventListener('click', (e) => {
      const button = e.target.closest?.('button');
      if (button && button.getAttribute('aria-disabled') !== 'true') haptic(this.host);
    });
  }

  holdForOptions(button) {
    let timer = 0;
    let held = false;
    const cancel = () => clearTimeout(timer);
    button.addEventListener('pointerdown', () => {
      held = false;
      cancel();
      timer = setTimeout(() => { held = true; haptic(this.host); this.showMenuPages(); this.options.hidden = false; }, 700);
    });
    for (const type of ['pointerup', 'pointerleave', 'pointercancel']) button.addEventListener(type, cancel);
    button.addEventListener('contextmenu', (e) => e.preventDefault());
    button.addEventListener('click', () => {
      if (held) { held = false; return; }
      haptic(this.host);
      const order = Object.keys(THEMES);
      this.theme = order[(order.indexOf(this.theme) + 1) % order.length];
      store.set('theme', this.theme);
      this.applyTheme();
    });
  }

  drawOptions() {
    const vibration = h('button', { type: 'button' });
    const label = () => setText(vibration, `Vibration: ${store.get('vibration', 'on') === 'on' ? 'On' : 'Off'}`);
    vibration.addEventListener('click', () => {
      store.set('vibration', store.get('vibration', 'on') === 'on' ? 'off' : 'on');
      label();
      haptic(this.host);
    });
    label();
    // Phone or tablet layout on this device: Auto picks by the screen's width.
    const LAYOUTS = { auto: 'Auto', phone: 'Phone', tablet: 'Tablet' };
    const layout = h('button', { type: 'button' });
    const layoutLabel = () => setText(layout, `Layout: ${LAYOUTS[store.get('layout', 'auto')] || 'Auto'}`);
    layout.addEventListener('click', () => {
      const order = Object.keys(LAYOUTS);
      store.set('layout', order[(order.indexOf(store.get('layout', 'auto')) + 1) % order.length]);
      layoutLabel();
      haptic(this.host);
      this.onLayout?.();
    });
    layoutLabel();
    const close = () => { this.options.hidden = true; };
    // Pages without a side button (Devices), each shown only to those it allows.
    this.menuPages = PAGES.filter((p) => p.menu).map((page) => {
      const el = h('button', { type: 'button', hidden: '', onclick: () => { close(); this.open(page.id); } }, page.name);
      return { page, el };
    });
    const sheet = h('div', { class: 'sheet', role: 'dialog', 'aria-label': 'Options' },
      h('h2', {}, 'Options'), this.menuPages.map((m) => m.el), vibration, layout,
      h('button', { type: 'button', onclick: () => location.reload() }, 'Reload'),
      h('button', { type: 'button', onclick: () => { close(); this.onExit(); } }, 'Show Home Assistant menu'),
      h('button', { type: 'button', class: 'strong', onclick: close }, 'Close'),
      h('p', {}, 'History: tap a figure, or hold a button.'),
      h('p', {}, `Version ${VERSION}`));
    return h('div', { class: 'shade', hidden: '', onclick: (e) => { if (e.target === e.currentTarget) close(); } }, sheet);
  }

  // Devices and any other page without a side button: in Options, for those it allows.
  showMenuPages() {
    for (const m of this.menuPages || []) m.el.hidden = m.page.allowed?.(this) === false;
  }

  start() {
    if (this.running) return;
    this.running = true;
    if (!document.getElementById('tablet-dashboard-fonts')) document.head.append(h('style', { id: 'tablet-dashboard-fonts' }, FONTS));
    document.body.append(this.host);
    window.addEventListener('resize', this.fit);
    // The whole window, so that using Home Assistant's history window counts too.
    window.addEventListener('pointerdown', this.touched, true);
    window.addEventListener('keydown', this.touched, true);
    this.systemDark.addEventListener('change', this.applyTheme);
    this.fit();
    this.applyTheme();
    this.touched();
    this.tick();
    this.open(this.page || 'home');
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.built[this.page]?.hide?.();
    window.removeEventListener('resize', this.fit);
    window.removeEventListener('pointerdown', this.touched, true);
    window.removeEventListener('keydown', this.touched, true);
    this.dropHold();
    this.systemDark.removeEventListener('change', this.applyTheme);
    for (const t of ['idleTimer', 'clockTimer', 'lostTimer', 'toastTimer']) { clearTimeout(this[t]); this[t] = 0; }
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.toastEl.hidden = true;
    this.advice?.close();
    this.thinking?.close();
    this.station?.close();
    this.handback?.close();
    this.nightOff?.close();
    this.page = null;
    this.main.replaceChildren();
    this.host.remove();
  }

  // Home Assistant sends a new hass for every change in the house: draw at most once a frame.
  setHass(hass) {
    this.hass = hass;
    if (this.running && !this.frame) this.frame = requestAnimationFrame(() => { this.frame = 0; this.update(); });
  }

  update() {
    if (!this.hass) return;
    this.applyConnection();
    this.applyTheme();
    for (const n of this.nav) {
      setText(n.status, statusText(this.hass, this.config.pages[n.page.id]?.status));
      if (n.page.allowed) n.el.hidden = !n.page.allowed(this);
    }
    this.showMenuPages();
    if (this.page && PAGES.find((p) => p.id === this.page)?.allowed?.(this) === false) this.open('home');
    this.built[this.page]?.update();
    this.advice?.update();
    this.thinking?.update();
    this.station?.update();
    this.handback?.update();
  }

  openAdvice() { if (this.running && this.advice) { this.thinking?.close(); this.advice.open(); } }

  openThinking() { if (this.running && this.thinking) { this.advice?.close(); this.station?.close(); this.thinking.open(); } }

  openHandback() { if (this.running && this.handback) { this.advice?.close(); this.thinking?.close(); this.station?.close(); this.handback.open(); } }

  openStation() { if (this.running && this.station) { this.advice?.close(); this.thinking?.close(); this.station.open(); } }

  // Controls stop straight away; the notice waits 3 seconds so a brief drop doesn't flash.
  applyConnection() {
    this.connected = this.hass.connected !== false;
    if (this.connected) {
      clearTimeout(this.lostTimer);
      this.lostTimer = 0;
      this.notice.hidden = true;
    } else if (!this.lostTimer) {
      this.lostTimer = setTimeout(() => { this.notice.hidden = false; }, 3000);
    }
  }

  applyTheme() {
    const sun = this.hass?.states[this.config.sun || 'sun.sun']?.state;
    const night = sun === 'below_horizon' || (sun !== 'above_horizon' && this.systemDark.matches);
    const dark = this.theme === 'dark' || (this.theme === 'auto' && night);
    setAttr(this.stage, 'data-theme', dark ? 'dark' : 'light');
    setText(this.themeButton, THEMES[this.theme]);
  }

  // Scales the 1280 x 800 design up or down. Spare room goes to the pages, not to black bars.
  fit() {
    const scale = Math.min(innerWidth / DESIGN.width, innerHeight / DESIGN.height) || 1;
    this.stage.style.width = `${innerWidth / scale}px`;
    this.stage.style.height = `${innerHeight / scale}px`;
    this.stage.style.transform = `scale(${scale})`;
  }

  open(id) {
    if (PAGES.find((p) => p.id === id)?.allowed?.(this) === false) id = 'home';
    const changed = this.page !== id || !this.main.firstChild;
    if (changed) {
      if (this.page !== id) this.built[this.page]?.hide?.();
      const page = PAGES.find((p) => p.id === id);
      this.built[id] ??= (page.build || basicPage)(this, page, this.config.pages[id] || {});
      this.page = id;
      this.main.replaceChildren(this.built[id].el);
    }
    for (const n of this.nav) setAttr(n.el, 'aria-current', n.page.id === id ? 'page' : 'false');
    this.update();
    if (changed) this.built[id].show?.();
  }

  touched() {
    clearTimeout(this.idleTimer);
    const minutes = this.config.idle_minutes ?? 5;
    if (minutes > 0) this.idleTimer = setTimeout(() => { this.options.hidden = true; this.advice?.close(); this.thinking?.close(); this.station?.close(); this.handback?.close(); this.nightOff?.close(); this.closeHistory(); this.open('home'); Object.values(this.built).forEach((p) => p.idle?.()); }, minutes * 60000);
  }

  // A sensor's first view already has its chart, and a close button, so it opens there.
  // Anything else opens on the history view, which has no switches on it.
  openHistory(entityId, view = /^(binary_)?sensor\./.test(entityId) ? 'info' : 'history') {
    if (!this.running || !entityId || !this.hass?.states[entityId]) return;
    if (!this.connected) return this.toast('No connection to Home Assistant');
    this.onHistory(entityId, view);
  }

  // Home Assistant closes its window on "back", which it marks in the browser history.
  closeHistory() {
    if (window.history.state?.dialog === 'ha-more-info-dialog') window.history.back();
  }

  // Once a minute, on the minute, for the clock and event times.
  tick() {
    clearTimeout(this.clockTimer);
    this.clockTimer = setTimeout(() => { this.update(); this.tick(); }, 60050 - (Date.now() % 60000));
  }

  toast(text) {
    if (!this.running) return;
    setText(this.toastEl, text);
    this.toastEl.hidden = false;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { this.toastEl.hidden = true; }, 5000);
  }
}

// ---- phone.js
// The phone layout: a top bar, one column of short cards that open for more, and five buttons along the bottom.
// It shows on a narrow screen. "Away" (Home Assistant reached through Nabu Casa or any address that isn't on
// the home network) puts the alarm and cameras first on Home, plays one camera at a time and keeps Music for home.

const PH_CHEV = 'M6 9l6 6 6-6';
const PH_MORE = 'M4 7h16M4 12h16M4 17h16';
const PH_PLAY = 'M8 5l11 7-11 7z';
const PH_LOCK = 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3';
const PH_CLOSE = 'M6 6l12 12M18 6 6 18';
const PH_SOLAR_FULL = 12; // kW that fills the Solar card
const PH_HOUSE_FULL = 8; // kW that fills the House and Grid cards
const PH_HOUR = 36e5;
const PH_BATTERY = 'M3 7h15v10H3zM21 10.5v3M7 10.5v3M10.5 10.5v3';

// Phone or tablet: the choice made on this device in Options, else the screen's width.
function layoutChoice(config) {
  const own = store.get('layout', 'auto');
  if (own === 'phone' || own === 'tablet') return own;
  const width = config.phone?.width ?? 700;
  return width > 0 && window.matchMedia?.(`(max-width: ${width - 0.02}px)`).matches ? 'phone' : 'tablet';
}

// Away unless the address is on the home network: a .local name, a private IP address, or one of `home_hosts`.
function phoneAway(config, host = location.hostname) {
  const name = String(host || '').toLowerCase().replace(/^\[|\]$/g, '');
  const list = (key) => asList(config.phone?.[key]).map((x) => String(x).toLowerCase());
  if (list('home_hosts').includes(name)) return false;
  if (list('away_hosts').includes(name) || name.endsWith('nabu.casa')) return true;
  const local = !name || name === 'localhost' || !name.includes('.') && !name.includes(':')
    || /\.(local|lan|home|internal|localdomain|home\.arpa)$/.test(name)
    // Private addresses: four numbers only (not a name like 10.example.com), and IPv6 only with colons.
    || /^\d+\.\d+\.\d+\.\d+$/.test(name) && /^(10\.|127\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(name)
    || name.includes(':') && /^(::1$|fe80:|fd|fc)/.test(name);
  return !local;
}

// ---- Small parts shared by the phone pages

function phCard(cls, ...children) { return h('section', { class: `ph-card ${cls}`.trim() }, ...children); }

function phHead(title, ...right) { return h('div', { class: 'ph-head' }, h('h2', {}, title), ...right); }

// A card whose top opens and closes the rest. Stays open or closed while the page is kept.
function phFold(cls, head, body, label = '') {
  const word = h('span', { class: 'ph-chev-word' }, label);
  const chev = h('span', { class: 'ph-chev' }, word, icon(PH_CHEV, 18));
  const top = h('button', { class: 'ph-fold-top', type: 'button', 'aria-expanded': 'false', onclick: () => set(top.getAttribute('aria-expanded') !== 'true') }, head, chev);
  const inner = h('div', { class: 'ph-fold-body', hidden: '' }, body);
  const el = phCard(`ph-fold ${cls}`, top, inner);
  function set(open) { setAttr(top, 'aria-expanded', open); inner.hidden = !open; }
  return { el, top, word, set, isOpen: () => !inner.hidden };
}

// A full-width button that goes to another page.
function phGo(app, id, text) { return h('button', { class: 'ph-btn ph-wide', type: 'button', onclick: () => app.open(id) }, text); }

// A pill for a state: tone good, warn, bad or plain, or an own colour.
function phPill(cls = '') { return h('span', { class: `ph-pill ${cls}`.trim() }); }
function paintPill(el, text, tone = 'plain', colour = '') {
  setText(el, text);
  el.hidden = !text;
  setAttr(el, 'data-tone', tone);
  setStyle(el, 'background', colour || '');
  setStyle(el, 'color', colour ? '#162231' : '');
}

// The person's own name in the calendar's people: the first word of their Home Assistant user name.
function phoneMe(app) {
  const first = String(app.hass?.user?.name || '').trim().split(/\s+/)[0].toLowerCase();
  return Object.keys(app.config.people || {}).find((n) => n.toLowerCase() === first) || null;
}

// "Everyone" or "Only me", kept on this device. Events with nobody's name on them stay either way.
function phWho(app) {
  const mine = () => store.get('phone.who', 'all') === 'me' && phoneMe(app);
  const buttons = [['all', 'Everyone'], ['me', 'Only me']].map(([id, name]) => ({ id, el: h('button', { type: 'button', onclick: () => { store.set('phone.who', id); app.update(); } }, name) }));
  const el = h('div', { class: 'ph-seg', role: 'group', 'aria-label': 'Whose events' }, buttons.map((b) => b.el));
  return {
    el,
    mine,
    keep: (events) => { const me = mine(); return me ? events.filter((e) => !e.who.length || e.who.includes(me)) : events; },
    update() {
      el.hidden = !phoneMe(app);
      for (const b of buttons) setAttr(b.el, 'aria-pressed', (mine() ? 'me' : 'all') === b.id);
    },
  };
}

// A round dot in the person's tablet colour with their initials; a shared event splits the dot.
function phDot(who, people) {
  const el = h('span', { class: 'ph-pd' });
  if (!who.length) { el.classList.add('none'); el.setAttribute('aria-hidden', 'true'); return el; } // an empty space, so the name stays in line
  const everyone = who.length > 2 && who.length === Object.keys(people).length;
  el.textContent = everyone ? 'All' : who.map((n) => n.charAt(0)).join('');
  const part = 100 / who.length;
  el.style.background = who.length === 1 ? people[who[0]] || NOBODY_BG
    : `linear-gradient(90deg,${who.map((n, i) => `${people[n] || NOBODY_BG} ${i * part}% ${(i + 1) * part}%`).join(',')})`;
  if (el.textContent.length > 2) el.classList.add('small');
  return el;
}

function phEvent(e, day, people, now = Date.now()) {
  const time = timeOn(e, day, 'lines');
  return h('div', { class: `ph-ev${e.end <= now && !e.allDay ? ' past' : ''}` },
    phDot(e.who, people),
    h('div', { class: 'ph-ev-what' }, h('b', {}, e.what), e.where ? h('small', {}, e.where) : null),
    h('div', { class: 'ph-ev-time' }, time));
}

// Events from now on, today and the next `days` days, kept fresh while the page is open.
function phEvents(app, days, onLoad) {
  const entity = app.config.pages.calendar?.entity || app.config.pages.calendar?.status?.entity || app.config.pages.home?.calendar;
  const holidays = app.config.pages.calendar?.holidays;
  let list = [];
  let failed = false;
  const poll = poller(app, async () => {
    if (!entity) return true;
    const from = addDays(new Date(), 0);
    const to = addDays(from, days + 1);
    try {
      const own = await loadEvents(app, entity, from, to);
      let extra = [];
      if (holidays?.entity) { try { extra = holidaysFrom(await loadEvents(app, holidays.entity, from, to), holidays.region); } catch { /* keep going without */ } }
      list = [...own, ...extra];
      failed = false;
    } catch (err) { console.warn('Tablet Dashboard:', err); failed = true; }
    onLoad();
    return !failed;
  }, 10 * 60000, 60000);
  return { entity, poll, list: () => list, failed: () => failed };
}

// Two taps: the first shows "Tap again", the second runs. Gives up after 4 seconds.
function phConfirm(label, run) {
  let asking = 0;
  let busy = false;
  const el = h('button', { class: 'ph-btn', type: 'button', onclick: tap });
  async function tap() {
    if (busy || el.getAttribute('aria-disabled') === 'true') return;
    if (!asking) { asking = setTimeout(() => { asking = 0; draw(); }, 4000); return draw(); }
    clearTimeout(asking);
    asking = 0;
    busy = true;
    draw();
    try { await run(); } finally { busy = false; draw(); }
  }
  function draw() {
    setText(el, busy ? 'Sending' : asking ? 'Tap again' : label());
    setAttr(el, 'data-asking', Boolean(asking));
  }
  return { el, update: draw, stop() { clearTimeout(asking); asking = 0; draw(); } };
}

// ---- Weather numbers shared by Home and the Weather page

function phWeatherIds(app) {
  const home = app.config.pages.home || {};
  const w = app.config.pages.weather || {};
  const nowId = w.weather || home.weather;
  const given = [w.weather, w.forecast, home.weather, home.forecast].filter(Boolean);
  const able = (bit) => [...given, ...given.map((id) => `${id}_hourly`)].find((id) => app.hass?.states[id]?.attributes.supported_features & bit);
  return {
    nowId,
    daily: () => w.forecast || home.forecast || able(1) || nowId,
    hourly: () => w.hourly || able(2) || nowId,
    hot: w.hot_day ?? home.hot_day ?? 35,
    chance: w.rain_chance ?? 30,
    chips: w.chips || [],
    radar: typeof w.radar === 'string' ? w.radar : null,
  };
}

function phWeatherData(app, onLoad) {
  const ids = phWeatherIds(app);
  let daily = [];
  let hourly = [];
  const get = async (id, type) => {
    const result = await app.hass.callService('weather', 'get_forecasts', { type }, { entity_id: id }, false, true);
    return result.response[id]?.forecast || [];
  };
  const dailyPoll = poller(app, async () => { if (!ids.nowId) return true; daily = await get(ids.daily(), 'daily'); onLoad(); return true; }, 30 * 60000, 60000);
  const hourlyPoll = poller(app, async () => { if (!ids.nowId) return true; hourly = await get(ids.hourly(), 'hourly'); onLoad(); return true; }, 30 * 60000, 5 * 60000);
  // Hourly temperatures as { at, t, r, c, night }, in time order.
  const hours = () => hourly.map((f) => ({ at: Date.parse(f.datetime), t: f.temperature ?? null, r: f.precipitation_probability ?? null, c: f.condition, night: f.is_daytime === false }))
    .filter((p) => Number.isFinite(p.at)).sort((a, b) => a.at - b.at);
  // The highest and lowest of the next 24 hours, with when.
  function range(from = Date.now(), span = 24 * PH_HOUR) {
    const inside = hours().filter((p) => p.t != null && p.at >= from - PH_HOUR && p.at <= from + span);
    if (!inside.length) return null;
    const top = inside.reduce((a, b) => (b.t > a.t ? b : a));
    const low = inside.reduce((a, b) => (b.t < a.t ? b : a));
    return { top, low };
  }
  return {
    ids, hours, range,
    days: () => forecastDays(daily, Date.now()),
    start() { dailyPoll.start(); hourlyPoll.start(); },
    stop() { dailyPoll.stop(); hourlyPoll.stop(); },
  };
}

const phTemp = (t) => (t == null ? '–' : `${Number(t).toFixed(1)}°`);
const phWhen = (at) => formatTime(new Date(at));

// ---- Movement from the cameras' detection sensors, today

function phMovement(app, cams, onChange) {
  let events = [];
  let loaded = 0;
  let askedFor = 0;
  const lastOn = {};
  const detects = cams.flatMap((cam) => asList(cam.detect).map((d) => (typeof d === 'string' ? { entity: d } : d)).map((d) => ({ ...d, cam })));
  const startOfDay = () => new Date(new Date().setHours(0, 0, 0, 0)).getTime();
  function add(d, at) {
    const kind = camKind(app.hass, d);
    const near = events.find((e) => e.cam === d.cam && Math.abs(e.at - at) < 60000);
    if (near) { if (near.kind === 'Movement' && kind !== 'Movement') near.kind = kind; return; }
    events.push({ cam: d.cam, kind, at });
  }
  const poll = poller(app, async () => {
    const ids = detects.map((d) => d.entity).filter((id) => app.hass.states[id]);
    if (!ids.length) return true;
    const from = startOfDay();
    const found = await app.hass.callWS({
      type: 'history/history_during_period', start_time: new Date(from).toISOString(), end_time: new Date().toISOString(),
      entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false,
    });
    events = [];
    for (const d of detects) {
      for (const x of found[d.entity] || []) { const at = (x.lc ?? x.lu) * 1000; if (x.s === 'on' && at >= from) add(d, at); }
      const st = app.hass.states[d.entity];
      if (st?.state === 'on') lastOn[d.entity] = st.last_changed;
    }
    events.sort((a, b) => b.at - a.at);
    loaded = Date.now();
    onChange();
    return true;
  }, 15 * 60000, 60000);
  function watch() {
    let added = false;
    for (const d of detects) {
      const st = app.hass.states[d.entity];
      if (st?.state !== 'on' || lastOn[d.entity] === st.last_changed) continue;
      lastOn[d.entity] = st.last_changed;
      if (!loaded) continue;
      add(d, Date.parse(st.last_changed) || Date.now());
      added = true;
    }
    if (added) { events.sort((a, b) => b.at - a.at); onChange(); }
    // A new day: ask once for today's list (not on every update while that answer is on its way).
    const day = startOfDay();
    if (loaded && loaded < day && askedFor !== day) { askedFor = day; poll.now?.(); }
  }
  return { list: () => events, loaded: () => loaded, has: detects.length > 0, watch, start: () => poll.start(), stop: () => poll.stop() };
}

// Home's battery and grid figures: + into the battery or out to the grid, − the other way. Both show while
// both are flowing; otherwise only the one that is, and the battery when neither is.
function phFlowFigures(buy, sell, charge, discharge) {
  const signed = (into, out) => (into == null && out == null ? null : (into ?? 0) > 0.05 ? into : (out ?? 0) > 0.05 ? -out : 0);
  const battery = signed(charge, discharge);
  const grid = signed(sell, buy);
  const figure = (value, inTone) => ({
    tone: !value ? '' : value < 0 ? 'draw' : inTone,
    text: value == null ? '–' : !value ? '0 kW' : `${value > 0 ? '+' : '−'}${kw(Math.abs(value))}`,
  });
  return {
    battery: { ...figure(battery, 'charge'), show: Boolean(battery) || !grid },
    grid: { ...figure(grid, ''), show: Boolean(grid) },
  };
}

// ---- Home

// The alarm a phone page uses: the Cameras page's `alarm`, else its alarm status line.
function phCameraAlarm(camSettings) {
  const pick = camSettings.alarm || (camSettings.status?.type === 'alarm' && camSettings.status.entity);
  return typeof pick === 'string' ? pick : null;
}

// The alarm card: its state, Home, Away and Night (two taps each) and Disarm (two taps; Home Assistant's
// keypad when it needs a code). `extra` goes under it. Null with neither an alarm nor anything extra.
function phAlarmCard(app, alarm, extra = null) {
  if (!alarm && !extra) return null;
  const alarmState = phPill();
  const arm = (mode) => phConfirm(() => ALARM_TEXT[`armed_${mode}`] || mode, () => runFor(app, 'Alarm', [{ action: `alarm_control_panel.alarm_arm_${mode}`, target: { entity_id: alarm } }]));
  const arms = alarm ? ['home', 'away', 'night'].map((mode) => ({ mode, ...arm(mode) })) : [];
  const disarm = alarm ? phConfirm(() => 'Disarm', async () => {
    if (app.hass.states[alarm].attributes.code_format) return app.openHistory(alarm, 'info');
    await runFor(app, 'Alarm', [{ action: 'alarm_control_panel.alarm_disarm', target: { entity_id: alarm } }]);
  }) : null;
  if (alarm) holdHistory(alarmState, alarm);
  const el = phCard('ph-alarm',
    alarm ? phHead('Alarm', alarmState) : null,
    alarm ? h('div', { class: 'ph-g3 ph-arms' }, arms.map((b) => b.el)) : null,
    disarm ? h('div', { class: 'ph-disarm' }, disarm.el) : null,
    extra);
  return {
    el,
    update() {
      if (!alarm) return;
      const bad = problem(app.hass, alarm);
      const state = bad ? '' : app.hass.states[alarm].state;
      paintPill(alarmState, bad || ALARM_TEXT[state] || state, ['triggered', 'pending'].includes(state) ? 'bad' : state.startsWith('armed') ? 'warn' : 'plain');
      for (const b of arms) { b.update(); setAttr(b.el, 'aria-pressed', state === `armed_${b.mode}`); setAttr(b.el, 'aria-disabled', Boolean(bad) || !app.connected); }
      disarm.update();
      disarm.el.hidden = bad || state === 'disarmed';
      setAttr(disarm.el, 'aria-disabled', Boolean(bad) || !app.connected);
    },
    hide() { arms.forEach((b) => b.stop()); disarm?.stop(); },
  };
}

function phoneHome(app, page, settings) {
  const away = app.away;
  const people = app.config.people || {};
  const parts = [];
  const cards = [];

  // Needs attention first, while there is something in it (the owner's devices card goes last).
  const attention = phoneAttention(app, settings);
  cards.push(attention.el);
  parts.push(attention);

  // Away: the alarm, if it is set up, and a button for every camera.
  if (away) {
    const camSettings = app.config.pages.cameras || {};
    const cams = asList(camSettings.cameras).filter((c) => c?.entity);
    const camButtons = cams.map((cam) => h('button', { class: 'ph-btn ph-cam-go', type: 'button', onclick: () => app.openCamera(cam.entity) }, icon(PH_PLAY, 16), cam.name || cam.entity));
    const camFold = cams.length ? phFold('ph-camfold', h('span', { class: 'ph-fold-title' }, icon(CAM_PAGE_ICON, 20), 'Cameras'), h('div', { class: 'ph-g2' }, camButtons)) : null;
    if (camFold) camFold.el.classList.add('ph-inner');
    const card = phAlarmCard(app, phCameraAlarm(camSettings), camFold?.el);
    if (card) { cards.push(card.el); parts.push(card); }
  }

  // Air con: the target, what it is doing and the house temperature. Opens to each room.
  const ac = settings.aircon;
  if (ac) {
    const smart = phPill();
    const goal = h('span', { class: 'ph-big' });
    const doing = h('span', { class: 'ph-sum-text' });
    const rooms = ['up', 'down'].flatMap((f) => asList(settings.rooms?.[f])).filter((r) => r.temperature);
    const band = comfortBand(settings.comfort);
    const chips = rooms.map((room) => {
      const temp = h('em', {});
      const el = h('button', { class: 'ph-room', type: 'button', onclick: () => app.openHistory(room.temperature) }, room.name, temp);
      return { room, el, temp };
    });
    const fold = phFold('ph-ac',
      h('div', { class: 'ph-fold-main' }, h('div', { class: 'ph-head' }, h('h2', {}, 'Air con'), smart), h('div', { class: 'ph-sum' }, goal, doing)),
      h('div', {}, h('div', { class: 'ph-rooms' }, chips.map((c) => c.el)), phGo(app, 'aircon', 'Air con controls')), rooms.length ? 'Rooms' : '');
    cards.push(fold.el);
    parts.push({
      update() {
        const { hass } = app;
        const bad = problem(hass, ac.entity);
        const state = bad ? '' : hass.states[ac.entity].state;
        const running = !bad && state !== 'off';
        setText(goal, bad ? '–' : running ? `${hass.states[ac.entity].attributes.temperature ?? '–'}°` : 'Off');
        const house = numberOf(hass, ac.temperature);
        setText(doing, bad || [running ? AIR_DOING[state] || MODES[state] || '' : '', `house ${phTemp(house)}`].filter(Boolean).join(' · '));
        setAttr(fold.el, 'data-on', running);
        if (ac.smart) {
          const on = hass.states[ac.smart.enabled]?.state === 'on';
          const until = hass.states[ac.smart.paused_until]?.attributes.timestamp * 1000;
          const paused = on && until > Date.now();
          paintPill(smart, !on ? 'Smart AC off' : paused ? 'Smart AC paused' : 'Smart AC', !on ? 'plain' : paused ? 'warn' : 'good');
        } else smart.hidden = true;
        for (const c of chips) {
          const t = roomTemperature(hass, c.room);
          const look = roomOutline(t, band);
          setText(c.temp, t == null ? '–' : `${t.toFixed(1)}°`);
          setStyle(c.el, 'boxShadow', look ? `inset 0 0 0 ${look.width + 0.5}px ${look.colour}` : '');
        }
      },
    });
  }

  // Weather now, the top and low of the next 24 hours, and tomorrow when opened.
  const wx = phWeatherData(app, () => app.update());
  if (wx.ids.nowId) {
    const uv = phPill();
    const deg = h('span', { class: 'ph-big' });
    const words = h('span', { class: 'ph-sum-text' });
    const pic = h('span', { class: 'ph-wx-icon' });
    const range = h('div', { class: 'ph-range' });
    const tomorrow = h('div', {});
    const chips = h('div', { class: 'ph-chips' });
    const fold = phFold('ph-wx',
      h('div', { class: 'ph-fold-main' }, h('div', { class: 'ph-head' }, h('h2', {}, 'Weather'), uv), h('div', { class: 'ph-sum' }, pic, deg, words), range),
      h('div', {}, tomorrow, chips, phGo(app, 'weather', 'Weather page')));
    cards.push(fold.el);
    let drawn = '';
    parts.push({
      update() {
        const { hass } = app;
        const st = hass.states[wx.ids.nowId];
        const night = hass.states[app.config.sun || 'sun.sun']?.state === 'below_horizon';
        const r = wx.range();
        const days = wx.days();
        const next = days.find((d) => d.away === 1)?.f;
        const looks = wx.ids.chips.map((c) => [c, chipLook(hass, c)]).filter(([, look]) => look);
        const uvLook = looks.find(([c]) => c.kind === 'uv');
        const wet = humidNote(outsideHumidity(hass, app.config.pages?.home || {}), app.config.humidity_range);
        const condition = conditionNow(app, wx.ids.nowId);
        const key = JSON.stringify([wet, st?.state, condition, st?.attributes.temperature, night, r && [r.top.at, r.top.t, r.low.at, r.low.t], next, looks.map(([, l]) => l)]);
        if (key === drawn) return;
        drawn = key;
        pic.replaceChildren(wxIcon(condition, 34, night));
        setText(deg, phTemp(st?.attributes.temperature));
        words.replaceChildren(problem(hass, wx.ids.nowId) || wxWords(condition, night), ...(wet ? [h('span', { class: 'wx-humid', 'data-tone': wet.tone }, wet.text)] : []));
        if (uvLook) paintPill(uv, uvLook[1].text.replace(/^UV (\d+).*/, 'UV $1'), 'own', uvLook[1].colour); else uv.hidden = true;
        range.replaceChildren(...(r ? [
          h('span', {}, 'Top ', h('b', { class: r.top.t >= wx.ids.hot ? 'ph-hot' : '' }, phTemp(r.top.t)), ' ', h('span', { class: 'mute' }, phWhen(r.top.at))),
          h('span', {}, 'Low ', h('b', {}, phTemp(r.low.t)), ' ', h('span', { class: 'mute' }, phWhen(r.low.at))),
        ] : []));
        tomorrow.replaceChildren(...(next ? [h('b', {}, 'Tomorrow '), `${wxWords(next.condition).toLowerCase()}, top `, h('b', { class: next.temperature >= wx.ids.hot ? 'ph-hot' : '' }, phTemp(next.temperature)), next.templow != null ? `, low ${phTemp(next.templow)}` : ''] : []));
        chips.replaceChildren(...looks.map(([c, look]) => historyTap(app, c.entity, { class: 'ph-pill', 'data-tone': look.colour ? 'own' : 'plain', style: look.colour ? `background:${look.colour};color:#162231` : null }, look.text)));
      },
      show() { wx.start(); },
      hide() { wx.stop(); },
    });
  }

  // Energy: the advice, battery level and the three flows. Opens the Energy page.
  const energy = settings.energy;
  if (energy) {
    const advice = phPill();
    const bar = h('i', {});
    const pct = h('b', { class: 'ph-pct' });
    const meter = h('div', { class: 'ph-meter' }, bar);
    const figs = ['Solar', 'House', 'Battery', 'Grid'].map((name) => { const value = h('strong', {}); return { value, el: h('div', { class: 'ph-fig' }, h('b', {}, name), value) }; });
    const reason = h('div', { class: 'ph-note' });
    const el = h('button', { class: 'ph-card ph-energy', type: 'button', onclick: () => app.open('energy') },
      phHead('Energy', advice), h('div', { class: 'ph-meter-row' }, h('span', { class: 'ph-batt', role: 'img', 'aria-label': 'Battery' }, icon(PH_BATTERY, 22)), meter, pct),
      h('div', { class: 'ph-figs' }, figs.map((f) => f.el)), reason);
    cards.push(el);
    parts.push({
      update() {
        const { hass } = app;
        const level = numberOf(hass, energy.battery);
        bar.style.width = `${Math.max(0, Math.min(100, level ?? 0))}%`;
        setText(pct, level == null ? '–' : `${Math.round(level)}%`);
        const charge = kilowatts(hass, energy.charge);
        const discharge = kilowatts(hass, energy.discharge);
        const flow = (charge ?? 0) > 0.05 ? 'in' : (discharge ?? 0) > 0.05 ? 'out' : '';
        setAttr(meter, 'data-flow', flow);
        const buy = kilowatts(hass, energy.buy);
        const sell = kilowatts(hass, energy.sell);
        setText(figs[0].value, kw(kilowatts(hass, energy.solar)));
        setText(figs[1].value, kw(kilowatts(hass, energy.load)));
        const flows = phFlowFigures(buy, sell, charge, discharge);
        for (const [fig, now] of [[figs[2], flows.battery], [figs[3], flows.grid]]) {
          fig.el.hidden = !now.show;
          setText(fig.value, now.text);
          setAttr(fig.value, 'data-tone', now.tone);
        }
        if (app.config.advice) {
          const now = adviceNow(app);
          paintPill(advice, now.title, now.tone, now.colour);
          setText(reason, now.ok ? now.reason : '');
        } else { advice.hidden = true; setText(reason, ''); }
      },
    });
  }

  // People and where they are.
  const where = settings.where || app.config.pages.calendar?.where;
  if (where && Object.keys(where).length) {
    const list = Object.entries(where).map(([name, id]) => {
      const pic = h('img', { alt: '', hidden: '' });
      pic.addEventListener('error', () => { pic.hidden = true; });
      const face = h('i', {}, name.charAt(0), pic);
      face.style.background = people[name] || NOBODY_BG;
      face.style.color = people[name] ? inkOn(people[name]) : '#162231';
      const place = h('span', {});
      const el = h('button', { type: 'button', onclick: () => app.openHistory(id, 'info') }, face, h('b', {}, name), place);
      return { el, id, pic, place };
    });
    cards.push(phCard('ph-people', phHead('People'), h('div', { class: 'ph-ppl' }, list.map((p) => p.el))));
    parts.push({
      update() {
        for (const p of list) {
          setText(p.place, whereabouts(app.hass, p.id) || '–');
          const art = app.hass.states[p.id]?.attributes.entity_picture;
          const url = art ? app.hass.hassUrl(art) : '';
          if (p.pic.dataset.url !== url) { p.pic.dataset.url = url; p.pic.hidden = !url; if (url) p.pic.src = url; else p.pic.removeAttribute('src'); }
        }
      },
    });
  }

  // Today's next event, and all of today when opened.
  const cal = phEvents(app, 0, () => app.update());
  if (cal.entity) {
    const who = phWho(app);
    const next = h('div', {});
    const all = h('div', {});
    const title = h('h2', {});
    const fold = phFold('ph-today', h('div', { class: 'ph-fold-main' }, h('div', { class: 'ph-head' }, title), next), h('div', {}, all, phGo(app, 'calendar', 'Calendar')));
    const empty = h('button', { class: 'ph-card ph-today-empty', type: 'button', onclick: () => app.open('calendar') }, phHead('Today', h('small', {}, 'Calendar')), h('div', { class: 'mute' }));
    cards.push(fold.el, empty);
    let drawn = '';
    parts.push({
      update() {
        const day = addDays(new Date(), 0);
        const now = Date.now();
        const today = who.keep(eventsOn(cal.list(), day));
        const key = JSON.stringify([today.map((e) => [e.what, +e.start, +e.end, e.who]), Math.floor(now / 60000), who.mine(), cal.failed()]);
        if (key === drawn) return;
        drawn = key;
        const left = today.filter((e) => e.allDay || e.end > now);
        const soon = left.find((e) => !e.allDay) || left[0];
        fold.el.hidden = !soon;
        empty.hidden = Boolean(soon);
        setText(empty.lastChild, cal.failed() && !cal.list().length ? 'Calendar unavailable' : left.length < today.length ? 'Nothing more today.' : 'Nothing on today.');
        setText(title, who.mine() ? 'Today, just me' : 'Today');
        setText(fold.word, today.length > 1 ? `All ${today.length}` : '');
        next.replaceChildren(...(soon ? [phEvent(soon, day, people, now)] : []));
        all.replaceChildren(...today.map((e) => phEvent(e, day, people, now)));
      },
      show() { cal.poll.start(); },
      hide() { cal.poll.stop(); },
    });
  }

  // At home only: music, while something plays.
  if (!away && settings.music) {
    const music = musicCard(app, settings);
    music.el.classList.add('ph-music');
    cards.push(music.el);
    parts.push(music);
  }

  // Last, and only for the owner: low batteries and devices that have been offline a day.
  cards.push(attention.devices);

  return {
    el: h('section', { class: 'page ph-page ph-home', 'aria-label': page.name }, cards, attention.sheet),
    update() { for (const p of parts) p.update?.(); },
    show() { for (const p of parts) p.show?.(); },
    hide() { for (const p of parts) p.hide?.(); },
  };
}

const CAM_PAGE_ICON = 'M3 7h12v10H3zM15 11l6-4v10l-6-4';

// ---- Cameras: at home a live view and pictures of the rest; away, pictures that refresh and one live camera at a time.

function phoneCameras(app, page, settings) {
  const cams = asList(settings.cameras).filter((c) => c?.entity);
  const away = app.away;
  const seconds = away ? app.config.phone?.away_camera_seconds ?? 30 : settings.camera_seconds ?? 10;
  let picked = away ? null : cams[0]?.entity ?? null;
  let shown = false;
  let live = null; // { cam, view, flood }

  const viewerBox = h('div', { class: 'ph-viewer-box' });
  const viewerName = h('span', { class: 'ph-cam-name' });
  const closeLive = h('button', { class: 'ph-cam-close', type: 'button', 'aria-label': 'Stop the live view', onclick: () => pick(null) }, icon(PH_CLOSE, 22));
  const floodBox = h('span', {});
  const frameEl = h('div', { class: 'ph-cam-frame' }, viewerBox, viewerName, floodBox, away ? closeLive : null);
  const viewer = phCard('ph-viewer', frameEl);

  const thumbs = cams.map((cam) => {
    const img = h('img', { alt: '', draggable: 'false' });
    const note = h('span', { class: 'ph-cam-note', hidden: '' });
    const el = h('button', { class: 'ph-thumb', type: 'button', 'aria-label': `${cam.name || 'Camera'}, watch live`, onclick: () => pick(cam.entity) },
      img, h('span', { class: 'ph-cam-name' }, cam.name || ''), away ? h('span', { class: 'ph-cam-play' }, icon(PH_PLAY, 22)) : null, note);
    let taken = 0;
    const loader = h('img', { alt: '' });
    const poll = poller(app, async () => {
      const path = app.hass.states[cam.entity]?.attributes.entity_picture;
      if (!path || problem(app.hass, cam.entity)) { note.hidden = false; setText(note, problem(app.hass, cam.entity) || 'No picture'); return false; }
      const ok = await new Promise((done) => {
        const late = setTimeout(() => done(false), 15000);
        loader.onload = () => { clearTimeout(late); done(true); };
        loader.onerror = () => { clearTimeout(late); done(false); };
        loader.src = app.hass.hassUrl(`${path}${path.includes('?') ? '&' : '?'}time=${Date.now()}`);
      });
      if (ok) { img.src = loader.src; taken = Date.now(); }
      const old = !taken || Date.now() - taken > Math.max(60000, seconds * 3000);
      note.hidden = !old;
      if (old) setText(note, taken ? `Picture from ${formatTime(new Date(taken))}` : 'No picture yet');
      return ok;
    }, seconds * 1000, seconds * 1000);
    return { cam, el, poll };
  });

  function floodButton(cam) {
    let busy = false; // a second tap while the first is on its way would turn it straight back
    const el = h('button', { class: 'cam-flood ph-flood', type: 'button', 'aria-label': `${cam.name || 'Camera'} floodlight`, onclick: async () => {
      if (busy || !app.connected || problem(app.hass, cam.floodlight)) return;
      busy = true;
      const on = app.hass.states[cam.floodlight].state === 'on';
      try { await runFor(app, 'Floodlight', [{ action: `light.turn_${on ? 'off' : 'on'}`, target: { entity_id: cam.floodlight } }]); } finally { busy = false; }
    } }, icon(CAM_FLOOD, 24));
    holdHistory(el, cam.floodlight);
    return {
      el,
      update() {
        const bad = problem(app.hass, cam.floodlight);
        setAttr(el, 'aria-pressed', !bad && app.hass.states[cam.floodlight].state === 'on');
        setAttr(el, 'aria-disabled', Boolean(bad) || !app.connected);
      },
    };
  }

  function pick(entity) {
    picked = entity;
    drawLive();
    if (entity) app.main.scrollTo?.({ top: 0, behavior: 'smooth' });
  }

  // The picked camera plays live; its picture leaves the grid.
  function drawLive() {
    const cam = cams.find((c) => c.entity === picked) || null;
    if (live?.cam !== cam) {
      live?.view.stop();
      live = null;
      if (cam) {
        const view = camView(app, cam, Math.min(seconds, 10), (shape) => setStyle(frameEl, 'aspectRatio', String(shape)), settings.player);
        const flood = cam.floodlight ? floodButton(cam) : null;
        live = { cam, view, flood };
        viewerBox.replaceChildren(view.el);
        floodBox.replaceChildren(...(flood ? [flood.el] : []));
        setText(viewerName, cam.name || '');
        if (shown) view.start();
      } else { viewerBox.replaceChildren(); floodBox.replaceChildren(); }
    }
    viewer.hidden = !cam;
    for (const t of thumbs) {
      const out = t.cam === cam;
      t.el.hidden = out;
      if (shown && !out) t.poll.start(); else t.poll.stop();
    }
    update();
  }

  // Movement today.
  const moves = phMovement(app, cams, () => drawLog());
  const logList = h('div', { class: 'ph-moves' });
  const log = phFold('ph-log', h('h2', {}, 'Movement today'), logList);
  if (away) log.set(true);
  log.el.hidden = !moves.has;
  let logKey = '';
  function drawLog() {
    const rows = moves.list().slice(0, 30);
    const key = JSON.stringify([moves.loaded() > 0, Math.floor(Date.now() / 60000), rows.map((e) => [e.cam.entity, e.kind, e.at])]); // the minute: the "ago" times move on
    if (key === logKey) return;
    logKey = key;
    setText(log.word, rows.length ? String(moves.list().length) : '');
    logList.replaceChildren(...(rows.length ? rows.map((e) => h('button', { class: 'ph-move', type: 'button', onclick: () => pick(e.cam.entity) },
      h('span', {}, h('b', {}, e.kind), ' ', h('span', { class: 'mute' }, e.cam.name || '')), h('span', { class: 'mute' }, camAgo(e.at))))
      : [h('div', { class: 'mute' }, moves.loaded() ? 'Nothing yet today' : 'Loading')]));
  }

  // The garage door, two taps.
  const doorTile = settings.door || app.config.pages.home?.door;
  const door = doorTile ? createTile(app, { confirm: true, ...doorTile }, 'fav') : null;
  const doorCard = door ? phCard('ph-door', door.el) : null;

  const note = away ? h('p', { class: 'ph-note' }, `Pictures refresh every ${seconds} seconds. Tap a camera to watch it live, one at a time.`) : null;

  // Motion on the floor plans, at the top while the alarm is armed.
  const alarmId = motionAlarm(settings);
  // The alarm at the top of the page, at home and away.
  const alarmCard = phAlarmCard(app, phCameraAlarm(settings));
  const motion = settings.motion ? createMotionPlans(app, settings.motion, { cls: 'ph-card ph-motion' }) : null;
  const motionEl = motion?.has ? motion.el : null;
  if (motionEl) motionEl.hidden = true;
  let motionOn = false;
  function drawMotion() {
    if (!motionEl) return;
    const want = motionWanted(app.hass, settings.motion, alarmId);
    if (want !== motionOn) { motionOn = want; motionEl.hidden = !want; if (want && shown) motion.show(); else motion.hide(); }
    if (want) motion.update();
  }
  const motionTick = motionEl ? poller(app, async () => { drawMotion(); return true; }, 30000) : null;

  function update() {
    live?.view.update();
    live?.flood?.update();
    door?.update();
    moves.watch();
    drawLog();
    drawMotion();
    alarmCard?.update();
  }

  return {
    el: h('section', { class: 'page ph-page ph-cams', 'aria-label': page.name },
      alarmCard?.el, motionEl,
      cams.length ? [note, viewer, h('div', { class: 'ph-thumbs' }, thumbs.map((t) => t.el)), log.el] : h('div', { class: 'ph-card mute' }, 'No cameras set up'),
      doorCard),
    update,
    show() { shown = true; live?.view.start(); drawLive(); moves.start(); drawLog(); if (motionOn) motion.show(); motionTick?.start(); },
    hide() { shown = false; live?.view.stop(); thumbs.forEach((t) => t.poll.stop()); moves.stop(); door?.stop(); alarmCard?.hide(); motion?.hide(); motionTick?.stop(); if (away) { picked = null; drawLive(); } },
    play(entity) { pick(entity); },
  };
}

// ---- Energy

// The lines between the Energy tiles: their height, one moving dot every so many pixels, and how fast
// the dots go. The lines are short, so the dots go far slower than on the tablet's house picture.
const PH_FLOW_H = 72;
const PH_DOT_GAP = 20;
const PH_PX_PER_KW = 6;

function phoneEnergy(app, page, settings) {
  const home = app.config.pages.home || {};
  const source = home.energy;
  if (!source) return basicPage(app, page, settings);
  const capacity = settings.battery_kwh;
  let today = null;
  let week = null;
  let weekFor = 0;
  let failed = false;
  let version = 0;

  const history = poller(app, async () => {
    const now = Date.now();
    const start = midnight(now);
    try {
      const [a, c] = await Promise.all([loadDay(app.hass, source, start, now), weekFor === start ? week : loadWeek(app.hass, source, now)]);
      [today, week, weekFor, failed] = [a, c, start, false];
    } catch (err) { console.warn('Tablet Dashboard:', err); failed = true; }
    version++;
    update();
    return !failed;
  }, SLOT);

  // The rest of today, worked out the same way as the tablet's Energy page.
  let ahead = { key: '', list: [] };
  function forecast() {
    const { hass } = app;
    const now = Date.now();
    const from = Math.floor(now / SLOT) * SLOT;
    const level = numberOf(hass, source.battery);
    const ids = settings.forecast || [];
    const sensor = hass.states[app.config.advice?.entity];
    const key = JSON.stringify([from, version, level == null ? null : Math.round(level), ids.map((id) => hass.states[id]?.last_updated)]);
    if (key === ahead.key && sensor === ahead.sensor) return ahead.list;
    const eight = [0, 1].map((d) => new Date(midnight(now, d)).setHours(8)).find((t) => t - now > 6 * PH_HOUR) ?? new Date(midnight(now, 1)).setHours(8);
    let list = week?.typical && capacity && level != null && ids.length
      ? project({ from, to: Math.max(eight, midnight(now, 1)), level, solarAt: solarForecast(hass, ids), typical: week.typical, capacity, reserve: settings.reserve_kwh ?? 0, standby: settings.standby_kw ?? 0.1 }) : [];
    const s = app.config.advice;
    const a = s && !problem(hass, s.entity) ? hass.states[s.entity].attributes : null;
    const series = a ? adviceSeries(a) : [];
    if (series.length >= 2) list = follow(list, [...series, ...adviceSeries({ forecast: a.later })], { level, now, capacity, reserve: settings.reserve_kwh ?? 0 });
    ahead = { key, sensor, list };
    return list;
  }

  // The advice, coloured by what it says.
  const adviceTitle = h('h2', {});
  const adviceWhy = h('div', {});
  const adviceCard = app.config.advice ? h('button', { class: 'ph-card ph-advice', type: 'button', onclick: () => app.openAdvice() },
    h('div', { class: 'ph-head' }, adviceTitle, h('span', { class: 'ph-pill' }, 'Advice')), adviceWhy) : null;
  if (adviceCard) holdHistory(adviceCard, app.config.advice.entity);
  const smartLink = app.thinking ? h('button', { class: 'ph-card ph-linkcard', type: 'button', onclick: () => app.openThinking() },
    h('b', {}, 'Smart AC and energy'), h('span', { class: 'mute' }, 'What it wants, today and what happened'), icon(ADVICE_CHEVRON, 22)) : null;

  // Solar, Battery, House and Grid, each filled left to right by how full it is.
  const tile = (name, id) => {
    const value = h('strong', {});
    const small = h('span', {});
    const el = historyTap(app, id, { class: 'ph-tile' }, h('b', {}, name), value, small);
    return { el, value, small };
  };
  const solar = tile('Solar', source.solar);
  const battery = tile('Battery', source.battery);
  const house = tile('House', source.load);
  const grid = tile('Grid', () => ((kilowatts(app.hass, source.sell) ?? 0) > 0.05 ? source.sell : source.buy));
  const gridDay = h('span', { hidden: '' });
  grid.el.append(gridDay);
  // Lines between them, as on the tablet's house picture: solar runs into the middle, then out to the house, battery and grid.
  const spokes = LINES.map((line) => {
    const [x, y] = { solar: ['30%', 0], battery: ['70%', 0], house: ['30%', PH_FLOW_H], grid: ['70%', PH_FLOW_H] }[line.id];
    const ends = line.id === 'solar' ? { x1: x, y1: y, x2: '50%', y2: PH_FLOW_H / 2 } : { x1: '50%', y1: PH_FLOW_H / 2, x2: x, y2: y };
    return { id: line.id, base: svg('line', { ...ends, class: 'ph-wire' }), flow: svg('line', { ...ends, class: 'flow ph-flow', stroke: line.colour }), seconds: 0 };
  });
  const flowLines = svg('svg', { class: 'ph-lines', 'aria-hidden': 'true' }, ...spokes.flatMap((s) => [s.base, s.flow]), svg('circle', { cx: '50%', cy: PH_FLOW_H / 2, r: 7, class: 'ph-hub' }));
  function drawFlows() {
    const now = energyNow(app.hass, source);
    for (const s of spokes) {
      const kw = now[s.id];
      const moving = kw != null && Math.abs(kw) >= 0.05;
      setStyle(s.base, 'opacity', moving ? 0.85 : 0.3);
      setAttr(s.flow, 'data-on', moving);
      if (!moving) { s.seconds = 0; continue; }
      const seconds = PH_DOT_GAP / Math.max(3, Math.min(40, Math.abs(kw) * PH_PX_PER_KW));
      if (!s.seconds || Math.abs(seconds / s.seconds - 1) > 0.1) {
        s.seconds = seconds;
        setStyle(s.flow, 'animationDuration', `${seconds.toFixed(3)}s`);
      }
      setStyle(s.flow, 'animationDirection', kw < 0 ? 'reverse' : 'normal');
    }
  }
  const fill = (t, pct, tone) => {
    const p = Math.max(0, Math.min(100, pct || 0)).toFixed(1);
    setStyle(t.el, 'background', tone ? `linear-gradient(90deg,var(--ph-fill-${tone}) ${p}%,var(--card) ${p}%)` : '');
  };

  // Today: battery %, solar and house kW. Solid is what happened, dotted the forecast.
  const chart = svg('svg', { class: 'ph-chart', viewBox: '0 0 340 156', role: 'img', 'aria-label': 'Battery, solar and house use today. Solid is recorded, dotted is the forecast.' });
  const chartNote = h('div', { class: 'ph-note' });
  const dot = (colour) => { const i = h('i', { class: 'ph-dot' }); i.style.background = colour; return i; };
  const chartCard = phCard('ph-today-chart', phHead('Today', h('small', { class: 'ph-keys' }, dot('var(--bat)'), 'battery %', dot('var(--solar)'), 'solar', dot('var(--low)'), 'house kW')), chart, chartNote);

  // Solar forecast: today and tomorrow, then the next days as bars.
  const fcTop = h('div', { class: 'ph-fc-top' });
  const fcBody = h('div', {});
  const fcFold = phFold('ph-fc', h('div', { class: 'ph-fold-main' }, h('h2', {}, 'Solar forecast'), fcTop), fcBody);
  fcFold.el.hidden = !(settings.forecast || []).length;

  let drawnChart = '';
  function drawChart() {
    const now = Date.now();
    const from = midnight(now);
    const to = midnight(now, 1);
    const past = today?.start === from ? today.slots : [];
    const next = forecast().filter((r) => r.at < to);
    const key = JSON.stringify([from, version, next.length, ahead.key, Math.floor(now / SLOT)]);
    if (key === drawnChart) return;
    drawnChart = key;
    const [W, top, bottom, left, right] = [340, 14, 128, 30, 312];
    const x = (t) => left + (right - left) * (t - from) / (to - from);
    const all = [...past.filter(Boolean), ...next];
    const most = Math.max(4, ...all.flatMap((r) => [r.solar ?? 0, r.load ?? 0]));
    const yk = (v) => bottom - (bottom - top) * v / most;
    const yp = (v) => bottom - (bottom - top) * v / 100;
    const before = past.map((r, i) => [from + (i + 0.5) * SLOT, r]).filter(([t]) => t <= now);
    const last = before.filter(([, r]) => r).pop();
    const after = next.length ? [...(last && next[0].at - last[0] < 4 * SLOT ? [last] : []), ...next.map((r) => [r.at + SLOT / 2, r])] : [];
    const line = (points, name, y) => {
      let d = '';
      let pen = false;
      for (const [t, r] of points) {
        const v = r?.[name];
        if (v == null) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'}${x(t).toFixed(1)} ${y(v).toFixed(1)}`;
        pen = true;
      }
      return d;
    };
    const parts = [];
    for (const pct of [0, 50, 100]) {
      parts.push(svg('path', { d: `M${left} ${yp(pct).toFixed(1)}H${right}`, class: 'ph-grid' }));
      parts.push(svg('text', { x: left - 4, y: (yp(pct) + 4).toFixed(1), class: 'ph-axis', 'text-anchor': 'end' }, `${pct}%`));
      parts.push(svg('text', { x: right + 3, y: (yp(pct) + 4).toFixed(1), class: 'ph-axis' }, `${Math.round(most * pct / 100)}`));
    }
    for (const [name, y, colour, width] of [['solar', yk, 'var(--solar)', 2.5], ['load', yk, 'var(--low)', 2.5], ['battery', yp, 'var(--bat)', 3]]) {
      for (const [points, dash] of [[before, ''], [after, '2 6']]) {
        const d = line(points, name, y);
        if (d) parts.push(svg('path', { d, fill: 'none', 'stroke-width': width, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': dash || 'none', style: `stroke:${colour}` }));
      }
    }
    const nx = x(now);
    parts.push(svg('path', { d: `M${nx.toFixed(1)} ${top - 6}V${bottom}`, class: 'ph-now' }));
    parts.push(svg('text', { x: (nx + 4).toFixed(1), y: top - 2, class: 'ph-axis' }, 'now'));
    for (const hour of [0, 6, 12, 18, 24]) {
      const t = hour === 24 ? to : new Date(from).setHours(hour);
      parts.push(svg('text', { x: x(t).toFixed(1), y: 148, class: 'ph-axis', 'text-anchor': hour === 0 ? 'start' : hour === 24 ? 'end' : 'middle' }, shortHour(t)));
    }
    chart.replaceChildren(...parts);
    setText(chartNote, failed ? (all.length ? 'History not updating' : 'History unavailable') : all.length ? '' : today ? 'Nothing recorded' : 'Loading');
  }

  let drawnFc = '';
  function drawForecast() {
    const { hass } = app;
    const ids = settings.forecast || [];
    if (!ids.length) return;
    const now = Date.now();
    const days = ids.slice(0, 7).map((id, i) => ({ id, name: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAYS[new Date(midnight(now, i)).getDay()], value: round1(numberOf(hass, id)) }));
    const made = settings.solar_today ? round1(numberOf(hass, settings.solar_today)) : null;
    const key = JSON.stringify([days.map((d) => d.value), made]);
    if (key === drawnFc) return;
    drawnFc = key;
    const val = (d) => (d?.value == null ? '–' : `${Math.round(d.value)} kWh`);
    fcTop.replaceChildren(h('span', {}, 'Today ', h('b', {}, val(days[0]))), days[1] ? h('span', {}, 'Tomorrow ', h('b', {}, val(days[1]))) : null);
    const most = Math.max(60, ...days.map((d) => d.value ?? 0));
    fcBody.replaceChildren(
      made != null ? h('div', { class: 'ph-note' }, `${made.toFixed(1)} kWh made so far today.`) : null,
      ...days.map((d) => {
        const bar = h('i', {});
        const band = d.value == null ? null : bandOf(d.value);
        bar.style.width = `${d.value == null ? 0 : Math.max(2, d.value / most * 100).toFixed(1)}%`;
        if (band) bar.classList.add(`band-${band[1]}`);
        return historyTap(app, d.id, { class: 'ph-sb', 'aria-label': `${d.name}: ${val(d)}. Forecast history` }, h('b', {}, d.name), h('span', { class: 'ph-track' }, bar), h('em', {}, d.value == null ? '–' : String(Math.round(d.value))));
      }),
      h('div', { class: 'ph-note' }, 'kWh. Green over 40, yellow 20 to 40, orange under 20.'));
  }

  function update() {
    const { hass } = app;
    if (adviceCard) {
      const now = adviceNow(app);
      paintTone(adviceCard, now);
      setText(adviceTitle, now.title);
      setText(adviceWhy, now.ok ? now.reason : now.reason || '');
    }
    const sun = kilowatts(hass, source.solar);
    setText(solar.value, sun == null ? problem(hass, source.solar) || '–' : kw(sun));
    setText(solar.small, settings.solar_today && numberOf(hass, settings.solar_today) != null ? `${kwh(round1(numberOf(hass, settings.solar_today)))} so far` : '');
    fill(solar, (sun ?? 0) / PH_SOLAR_FULL * 100, 'good');
    const level = numberOf(hass, source.battery);
    const chargeNow = kilowatts(hass, source.charge);
    const dischargeNow = kilowatts(hass, source.discharge);
    const charge = chargeNow ?? 0;
    const discharge = dischargeNow ?? 0;
    setText(battery.value, level == null ? problem(hass, source.battery) || '–' : `${Math.round(level)}%`);
    setText(battery.small, chargeNow == null && dischargeNow == null ? '' : charge > 0.05 ? `Charging ${kw(charge)}` : discharge > 0.05 ? `Using ${kw(discharge)}` : 'Resting');
    fill(battery, level ?? 0, 'good');
    const load = kilowatts(hass, source.load);
    const acId = home.aircon?.entity;
    const acOn = acId && !problem(hass, acId) && hass.states[acId].state !== 'off';
    setText(house.value, load == null ? problem(hass, source.load) || '–' : kw(load));
    const used = numberOf(hass, settings.today?.house);
    setText(house.small, acOn ? `Air con ${(AIR_DOING[hass.states[acId].state] || 'on').toLowerCase()}` : used == null ? '' : `${kwh(round1(used))} today`);
    fill(house, (load ?? 0) / PH_HOUSE_FULL * 100, 'good');
    const buyNow = kilowatts(hass, source.buy);
    const sellNow = kilowatts(hass, source.sell);
    const gridLost = buyNow == null && sellNow == null;
    const buy = buyNow ?? 0;
    const sell = sellNow ?? 0;
    const selling = sell > 0.05;
    const buying = !selling && buy > 0.05;
    setText(grid.value, gridLost ? problem(hass, source.buy) || '–' : kw(selling ? sell : buying ? buy : 0));
    setText(grid.small, selling ? 'Selling to the grid' : buying ? 'Buying from the grid' : '');
    grid.small.hidden = !selling && !buying;
    const totals = gridToday(hass, settings.today);
    gridDay.hidden = !totals;
    setText(gridDay, totals);
    fill(grid, (selling ? sell : buy) / PH_HOUSE_FULL * 100, selling ? 'good' : buying ? 'low' : '');
    drawFlows();
    drawChart();
    drawForecast();
  }

  return {
    el: h('section', { class: 'page ph-page ph-energy-page', 'aria-label': page.name },
      adviceCard, h('div', { class: 'ph-flowgrid' }, h('div', { class: 'ph-g2' }, solar.el, battery.el), flowLines, h('div', { class: 'ph-g2' }, house.el, grid.el)), chartCard, fcFold.el, smartLink),
    update,
    show() { history.start(); },
    hide() { history.stop(); },
  };
}

// ---- Calendar: today and the next two weeks, as a list

function phoneCalendar(app, page, settings) {
  const people = app.config.people || {};
  const who = phWho(app);
  const list = h('div', {});
  const cal = phEvents(app, 14, () => app.update());
  if (!cal.entity) return basicPage(app, page, settings);
  let drawn = '';
  function update() {
    who.update();
    const now = Date.now();
    const start = addDays(new Date(), 0);
    const events = who.keep(cal.list());
    const key = JSON.stringify([events.map((e) => [e.what, +e.start, +e.end, e.who, e.where]), Math.floor(now / 60000), cal.failed()]);
    if (key === drawn) return;
    drawn = key;
    const out = [];
    for (let i = 0; i <= 14; i++) {
      const day = addDays(start, i);
      const on = eventsOn(events, day);
      if (!on.length && i > 1) continue;
      const name = i === 0 ? `Today, ${DAYS[day.getDay()]} ${day.getDate()}` : i === 1 ? `Tomorrow, ${DAYS[day.getDay()]} ${day.getDate()}` : `${DAYS[day.getDay()]} ${day.getDate()}`;
      out.push(h('div', { class: 'ph-dayh' }, name));
      out.push(...(on.length ? on.map((e) => phEvent(e, day, people, now)) : [h('div', { class: 'mute ph-nothing' }, 'Nothing on')]));
    }
    if (cal.failed() && !cal.list().length) out.unshift(h('div', { class: 'mute' }, 'Calendar unavailable'));
    list.replaceChildren(...out);
  }
  return {
    el: h('section', { class: 'page ph-page ph-cal', 'aria-label': page.name }, who.el, phCard('ph-cal-list', list)),
    update,
    show() { cal.poll.start(); },
    hide() { cal.poll.stop(); },
  };
}

// ---- Weather: now, the next 24 hours as a line that changes colour, and 7 days

function phoneWeather(app, page, settings) {
  const wx = phWeatherData(app, () => app.update());
  if (!wx.ids.nowId) return basicPage(app, page, settings);
  const sunId = app.config.sun || 'sun.sun';
  const big = h('div', { class: 'ph-big' });
  const words = h('b', {});
  const extra = h('div', { class: 'mute' });
  const pic = h('span', { class: 'ph-wx-icon big' });
  const topFig = h('div', { class: 'ph-fig' });
  const lowFig = h('div', { class: 'ph-fig' });
  const chips = h('div', { class: 'ph-chips' });
  const nowCard = phCard('ph-wx-now',
    h('div', { class: 'ph-row' }, pic, historyTap(app, wx.ids.nowId, { class: 'ph-big-tap' }, big), h('div', { class: 'ph-wx-words' }, words, extra)),
    h('div', { class: 'ph-g2' }, topFig, lowFig), chips);
  const chart = svg('svg', { class: 'ph-chart ph-wx-chart', viewBox: '0 0 340 172', role: 'img', 'aria-label': 'Temperature over the next 24 hours' });
  const chartNote = h('div', { class: 'ph-note', hidden: '' });
  const hoursCard = phCard('ph-wx-hours', phHead('Next 24 hours'), chart, chartNote);
  const dayList = h('div', {});
  const daysCard = phCard('ph-wx-days', phHead('7 days', h('small', {}, 'low · top')), dayList);
  const radar = wx.ids.radar ? h('button', { class: 'ph-btn ph-wide', type: 'button', onclick: () => app.openHistory(wx.ids.radar, 'info') }, 'Rain radar') : null;
  const station = app.station ? h('button', { class: 'ph-card ph-linkcard', type: 'button', onclick: () => app.openStation() },
    h('b', {}, 'Weather station'), h('span', { class: 'mute' }, 'Every reading, with the last 24 hours'), icon(ADVICE_CHEVRON, 22)) : null;

  // Colour by temperature: cool under 20, mild to 30, warm to the hot mark, hot above.
  const tone = (t) => (t >= wx.ids.hot ? 'var(--ph-hot)' : t >= 24 ? 'var(--ph-mild)' : t >= 20 ? 'var(--ph-mild)' : 'var(--ph-cool)');

  let drawn = '';
  function update() {
    const { hass } = app;
    const st = hass.states[wx.ids.nowId];
    const a = st?.attributes || {};
    const night = hass.states[sunId]?.state === 'below_horizon';
    const hours = wx.hours();
    const days = wx.days();
    const looks = wx.ids.chips.map((c) => [c, chipLook(hass, c)]).filter(([, look]) => look);
    const condition = conditionNow(app, wx.ids.nowId);
    const key = JSON.stringify([st?.state, condition, a.temperature, a.humidity, a.apparent_temperature, night, hours.length && [hours[0].at, hours.length], days.map((d) => d.f), looks.map(([, l]) => l), Math.floor(Date.now() / (15 * 60000))]);
    if (key === drawn) return;
    drawn = key;
    pic.replaceChildren(wxIcon(condition, 48, night));
    setText(big, phTemp(a.temperature));
    setText(words, problem(hass, wx.ids.nowId) || wxWords(condition, night));
    setText(extra, [a.apparent_temperature != null ? `Feels like ${Math.round(a.apparent_temperature)}°` : '', a.humidity != null ? `Humidity ${Math.round(a.humidity)}%` : ''].filter(Boolean).join(' · '));
    const r = wx.range();
    topFig.replaceChildren(h('b', {}, 'Top, next 24 h'), h('strong', { class: r && r.top.t >= wx.ids.hot ? 'ph-hot' : '' }, phTemp(r?.top.t)), h('span', { class: 'mute' }, r ? `about ${phWhen(r.top.at)}` : ''));
    lowFig.replaceChildren(h('b', {}, 'Low, next 24 h'), h('strong', {}, phTemp(r?.low.t)), h('span', { class: 'mute' }, r ? `about ${phWhen(r.low.at)}` : ''));
    chips.replaceChildren(...looks.map(([c, look]) => historyTap(app, c.entity, { class: 'ph-pill', 'data-tone': look.colour ? 'own' : 'plain', style: look.colour ? `background:${look.colour};color:#162231` : null }, look.text)));
    chips.hidden = !looks.length;
    drawHours(hours);
    drawDays(days, hours);
  }

  function drawHours(points) {
    const now = Date.now();
    const from = hourStart(now);
    const to = from + 24 * PH_HOUR;
    const inside = points.filter((p) => p.t != null && p.at >= from - 3 * PH_HOUR && p.at <= to + 3 * PH_HOUR);
    if (inside.filter((p) => p.at >= from && p.at <= to).length < 2) {
      chart.replaceChildren();
      setText(chartNote, points.length ? "The hourly forecast doesn't reach far enough" : 'Waiting for the hourly forecast');
      chartNote.hidden = false;
      return;
    }
    chartNote.hidden = true;
    const [top, bottom, left, right] = [44, 140, 30, 330];
    const temps = inside.map((p) => p.t);
    let lo = Math.floor(Math.min(...temps) - 1);
    let hi = Math.ceil(Math.max(...temps) + 1);
    if (hi - lo < 8) { const mid = (hi + lo) / 2; lo = Math.floor(mid - 4); hi = Math.ceil(mid + 4); }
    const x = (t) => left + (right - left) * (t - from) / (to - from);
    const y = (v) => bottom - (bottom - top) * (v - lo) / (hi - lo);
    const parts = [];
    for (let t = Math.ceil(lo / 5) * 5; t <= hi; t += 5) {
      parts.push(svg('path', { d: `M${left} ${y(t).toFixed(1)}H${right}`, class: 'ph-grid' }));
      parts.push(svg('text', { x: left - 5, y: (y(t) + 4).toFixed(1), class: 'ph-axis', 'text-anchor': 'end' }, `${t}°`));
    }
    // The line's colour follows the temperature: a gradient from top to bottom of the chart.
    const off = (t) => Math.max(0, Math.min(1, (hi - t) / (hi - lo))).toFixed(3);
    const hot = wx.ids.hot;
    parts.push(svg('defs', {}, svg('linearGradient', { id: 'ph-wx-line', gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: y(hi).toFixed(1), y2: y(lo).toFixed(1) },
      svg('stop', { offset: off(hot), 'stop-color': 'var(--ph-hot)' }), svg('stop', { offset: off(hot - 5), 'stop-color': 'var(--ph-mild)' }),
      svg('stop', { offset: off(24), 'stop-color': 'var(--ph-mild)' }), svg('stop', { offset: off(19), 'stop-color': 'var(--ph-cool)' }))));
    parts.push(svg('path', { class: 'ph-wx-line', d: smoothPath(inside.map((p) => [x(p.at), y(p.t)])) }));
    for (let k = 0; k <= 8; k++) {
      const at = from + k * 3 * PH_HOUR;
      const t = between(inside, at, 't');
      if (t == null) continue;
      const near = inside.reduce((best, p) => (!best || Math.abs(p.at - at) < Math.abs(best.at - at) ? p : best), null);
      const px = x(at);
      const anchor = k === 0 ? 'start' : k === 8 ? 'end' : 'middle';
      const art = svg('svg', { x: (px - 11 + (k === 0 ? 11 : k === 8 ? -11 : 0)).toFixed(1), y: 0, width: 22, height: 22, viewBox: '0 0 24 24' });
      art.innerHTML = WX_ART[wxArt(near.c, near.night)];
      parts.push(art);
      parts.push(svg('circle', { cx: px.toFixed(1), cy: y(t).toFixed(1), r: 3.5, class: 'ph-wx-dot', style: `stroke:${tone(t)}` }));
      parts.push(svg('text', { x: px.toFixed(1), y: (y(t) - 8).toFixed(1), class: 'ph-wx-temp', 'text-anchor': anchor }, `${Math.round(t)}°`));
      parts.push(svg('text', { x: px.toFixed(1), y: bottom + 16, class: 'ph-axis', 'text-anchor': anchor }, k === 0 ? 'Now' : wxHourName(at)));
      if (k < 8) {
        const chance = Math.max(0, ...inside.filter((p) => p.at >= at && p.at < at + 3 * PH_HOUR && p.r != null).map((p) => p.r));
        if (chance >= 10) parts.push(svg('text', { x: x(at + 1.5 * PH_HOUR).toFixed(1), y: bottom + 30, class: 'ph-axis ph-rain', 'text-anchor': 'middle' }, `${Math.round(chance)}%`));
      }
    }
    chart.replaceChildren(...parts);
  }

  // Each day's low (overnight, before midday) and top (in the day), with times from the hourly forecast where it reaches.
  function drawDays(days, hours) {
    if (!days.length) { dayList.replaceChildren(h('div', { class: 'mute' }, 'Waiting for the forecast')); return; }
    dayList.replaceChildren(...days.map((d, i) => {
      const start = d.start;
      const inDay = hours.filter((p) => p.t != null && p.at >= start && p.at < start + 24 * PH_HOUR);
      const morning = inDay.filter((p) => p.at < start + 12 * PH_HOUR);
      const day = inDay.filter((p) => p.at >= start + 6 * PH_HOUR && p.at <= start + 21 * PH_HOUR);
      const lowAt = morning.length >= 3 ? morning.reduce((a, b) => (b.t < a.t ? b : a)).at : null;
      const topAt = day.length >= 3 ? day.reduce((a, b) => (b.t > a.t ? b : a)).at : null;
      const f = d.f;
      const rain = f.precipitation_probability ?? null;
      return h('div', { class: 'ph-wd' },
        h('b', {}, i === 0 ? 'Today' : DAYS[new Date(start).getDay()]),
        wxIcon(f.condition, 26),
        h('div', { class: 'ph-wd-tt' },
          h('span', {}, h('b', {}, f.templow == null ? '–' : `${Math.round(f.templow)}°`), lowAt ? h('small', {}, ` ${phWhen(lowAt)}`) : null),
          h('span', {}, h('b', { class: f.temperature >= wx.ids.hot ? 'ph-hot' : '' }, f.temperature == null ? '–' : `${Math.round(f.temperature)}°`), topAt ? h('small', {}, ` ${phWhen(topAt)}`) : null),
          rain != null && rain >= 10 ? h('small', { class: 'ph-wd-rain' }, `${Math.round(rain)}% chance of rain`) : null));
    }));
  }

  return {
    el: h('section', { class: 'page ph-page ph-weather', 'aria-label': page.name }, nowCard, hoursCard, daysCard, radar, station),
    update,
    show() { wx.start(); },
    hide() { wx.stop(); },
  };
}

// ---- More: the other pages, and the garage door

function phoneMore(app, page) {
  const items = ['calendar', 'weather', 'lights', 'music'].map((id) => {
    const p = PHONE_PAGES.find((x) => x.id === id);
    const state = h('span', {});
    const el = h('button', { class: 'ph-more-item', type: 'button', onclick: () => { if (el.getAttribute('aria-disabled') !== 'true') app.open(id); } }, icon(p.icon, 26), h('b', {}, p.name), state);
    return { id, el, state };
  });
  const doorTile = app.config.pages.cameras?.door || app.config.pages.home?.door;
  const door = doorTile ? createTile(app, { confirm: true, ...doorTile }, 'fav') : null;
  return {
    el: h('section', { class: 'page ph-page ph-more', 'aria-label': page.name },
      h('div', { class: 'ph-g2' }, items.map((i) => i.el)),
      door ? phCard('ph-door', door.el) : null,
      h('p', { class: 'ph-note' }, `Hold the ${THEMES[app.theme]} button at the top for options. Version ${VERSION}.`)),
    update() {
      for (const i of items) {
        const off = i.id === 'music' && app.away;
        setAttr(i.el, 'aria-disabled', off);
        setText(i.state, off ? 'Only at home' : statusText(app.hass, app.config.pages[i.id]?.status) || '');
      }
      door?.update();
    },
    hide() { door?.stop(); },
  };
}

// ---- The phone app itself

const PHONE_PAGES = [
  { id: 'home', name: 'Home', build: phoneHome },
  { id: 'aircon', name: 'Air con', build: airconPage },
  { id: 'cameras', name: 'Cameras', build: phoneCameras },
  { id: 'energy', name: 'Energy', build: phoneEnergy },
  { id: 'more', name: 'More', icon: PH_MORE, build: phoneMore },
  { id: 'calendar', name: 'Calendar', build: phoneCalendar },
  { id: 'weather', name: 'Weather', build: phoneWeather },
  { id: 'lights', name: 'Lights', build: lightsPage },
  { id: 'music', name: 'Music', build: musicPage },
  { id: 'devices', name: 'Devices', build: devicesPage, allowed: devicesAllowed },
].map((p) => ({ ...p, icon: p.icon || PAGES.find((x) => x.id === p.id)?.icon }));
const PHONE_NAV = ['home', 'aircon', 'cameras', 'energy', 'more'];

class PhoneApp extends DashboardApp {
  draw() {
    this.away = phoneAway(this.config);
    this.title = h('h1', { class: 'ph-title' });
    const where = h('span', { class: 'ph-where', 'data-away': String(this.away), title: this.away ? 'Reached from outside the home network' : 'On the home network' }, h('i', {}), this.away ? 'Away' : 'Home');
    this.themeButton = h('button', { class: 'theme ph-theme', type: 'button', 'aria-label': 'Light, dark or auto. Hold for options.' });
    this.holdForOptions(this.themeButton);
    this.main = h('main', { class: 'ph-main' });
    this.nav = PHONE_NAV.map((id) => {
      const page = PHONE_PAGES.find((p) => p.id === id);
      const el = h('button', { class: 'ph-nav', type: 'button', onclick: () => { haptic(this.host); this.open(id); } }, icon(page.icon, 24), h('span', {}, page.name));
      return { page, el };
    });
    this.notice = h('div', { class: 'notice', role: 'status', hidden: '' }, 'No connection to Home Assistant. Showing the last known values.');
    this.toastEl = h('div', { class: 'toast', role: 'status', hidden: '' });
    this.options = this.drawOptions();
    this.advice = this.config.advice ? adviceSheet(this) : null;
    this.thinking = thinkingSheet(this);
    this.station = stationSheet(this);
    this.handback = handbackSheet(this);
    this.nightOff = nightOffSheet(this);
    this.stage = h('div', { class: 'stage', 'data-phone': '' },
      h('header', { class: 'ph-top' }, this.title, where, this.themeButton), this.main,
      h('nav', { class: 'ph-bar', 'aria-label': 'Pages' }, this.nav.map((n) => n.el)),
      this.notice, this.toastEl, this.advice?.el, this.thinking?.el, this.station?.el, this.handback?.el, this.nightOff?.el, this.options);
    this.root.append(h('style', {}, STYLE), this.stage);
    this.dropHold = watchHolds(this, this.root);
    this.main.addEventListener('click', (e) => {
      const button = e.target.closest?.('button');
      if (button && button.getAttribute('aria-disabled') !== 'true') haptic(this.host);
    });
  }

  update() {
    if (!this.hass) return;
    this.applyConnection();
    this.applyTheme();
    this.built[this.page]?.update();
    this.advice?.update();
    this.thinking?.update();
    this.station?.update();
    this.handback?.update();
  }

  // A phone stays on the page it was left on.
  touched() { clearTimeout(this.idleTimer); }

  // The phone's own size, no scaling.
  fit() {
    this.stage.style.width = '100%';
    this.stage.style.height = '100%';
    this.stage.style.transform = 'none';
  }

  open(id) {
    let page = PHONE_PAGES.find((p) => p.id === id) || PHONE_PAGES[0];
    if (page.allowed?.(this) === false) page = PHONE_PAGES[0];
    if (page.id === 'music' && this.away) { this.toast('Music is only at home'); return; }
    const changed = this.page !== page.id || !this.main.firstChild;
    if (changed) {
      if (this.page !== page.id) this.built[this.page]?.hide?.();
      this.built[page.id] ??= page.build(this, page, this.config.pages[page.id] || {});
      this.page = page.id;
      this.main.replaceChildren(this.built[page.id].el);
      this.main.scrollTop = 0;
      setText(this.title, page.name);
      setAttr(this.stage, 'data-page', page.id);
    }
    const tab = PHONE_NAV.includes(page.id) ? page.id : 'more';
    for (const n of this.nav) setAttr(n.el, 'aria-current', n.page.id === tab ? 'page' : 'false');
    this.update();
    if (changed) this.built[page.id].show?.();
  }

  // From the cameras list on Home: the Cameras page, with that camera live.
  openCamera(entity) {
    this.open('cameras');
    this.built.cameras?.play?.(entity);
  }
}

// ---- card.js
// The Home Assistant card. It shows the full-screen dashboard, except while the
// Home Assistant dashboard is being edited or its menu has been asked for.
const isBox = (box) => Array.isArray(box) && box.length === 4 && box.every((n) => typeof n === 'number');
const isShape = (shape) => Array.isArray(shape) && shape.length >= 3 && shape.every((p) => Array.isArray(p) && p.length === 2 && p.every((n) => typeof n === 'number'));

function checkHome(home, fail) {
  if (home.rain != null && typeof home.rain !== 'string') fail('home: "rain" must be a rain sensor');
  if (home.door_sound != null && home.door_sound !== false && !(asList(home.door_sound).length && asList(home.door_sound).every((id) => typeof id === 'string'))) fail('home: "door_sound" must be a doorbell sensor, a list of them, or false');
  if (home.camera_card != null && typeof home.camera_card?.type !== 'string') fail('home: "camera_card" must be a card\'s settings with its "type"');
  const need = (group, keys) => {
    if (home[group]) for (const key of keys) if (!home[group][key]) fail(`home: "${group}" needs "${key}"`);
  };
  need('energy', ['solar', 'load', 'buy', 'sell', 'charge', 'discharge', 'battery']);
  need('aircon', ['entity', 'temperature']);
  if (home.aircon?.smart) for (const key of ['enabled', 'paused_until', 'pause', 'resume']) if (!home.aircon.smart[key]) fail(`home: "smart" needs "${key}"`);
  if (home.aircon?.smart) for (const key of ['control', 'plan', 'log']) if (home.aircon.smart[key] != null && typeof home.aircon.smart[key] !== 'string') fail(`home: smart "${key}" must be an entity`);
  if (home.lights && !Array.isArray(home.lights)) fail('home: "lights" must be a list');
  for (const floor of ['up', 'down']) {
    const rooms = home.rooms?.[floor];
    if (rooms && (!Array.isArray(rooms) || rooms.some((r) => !r?.name))) fail(`home: rooms "${floor}" must be a list, each with a "name"`);
    if (rooms?.some((r) => r.plan && !isBox(r.plan) && !isShape(r.plan))) fail(`home: a room's "plan" must be four numbers (left, top, width and height in %) or a list of three or more corners, each [x, y] in %`);
    const plan = home.plans?.[floor];
    if (plan && (!plan.picture || (plan.view && !isBox(plan.view)))) fail(`home: plans "${floor}" needs a "picture", and its "view" must be four numbers`);
  }
  if (home.notices && (!Array.isArray(home.notices) || home.notices.some((n) => !n?.name || !n.entity))) fail('home: "notices" must be a list, each with a "name" and "entity"');
  for (const n of asList(home.notices)) if (n?.icon != null && (typeof n.icon !== 'string' || !(NOTICE_ICONS[n.icon] || /^[a-z]+:\S+$/.test(n.icon)))) fail(`home: notice "${n.name}": "icon" must be ${Object.keys(NOTICE_ICONS).join(', ')} or a Home Assistant icon such as mdi:robot-vacuum`);
  if (home.where && (typeof home.where !== 'object' || Array.isArray(home.where))) fail('home: "where" must give an entity for each name');
  const comfort = home.comfort;
  if (comfort != null && !(typeof comfort === 'number' && comfort > 0) && !(Array.isArray(comfort) && comfort.length === 2 && comfort.every((n) => typeof n === 'number' && n > 0))) fail('home: "comfort" must be a temperature, or two: [low, high]');
  if (home.music) {
    const { players, start } = home.music;
    if (!Array.isArray(players) || players.some((p) => !p?.name || !p.entity)) fail('home: music needs a list of "players", each with a "name" and "entity"');
    if (start && (!start.name || !start.tap || !players.some((p) => p.entity === start.player))) fail('home: music "start" needs "name", "tap" and a "player" from the list');
  }
}

function checkEnergy(energy, fail) {
  if (energy.forecast && !Array.isArray(energy.forecast)) fail('energy: "forecast" must be a list of sensors, today first');
  for (const key of ['arrays', 'devices']) if (energy[key] && (!Array.isArray(energy[key]) || energy[key].some((x) => !x?.name || !x.entity))) fail(`energy: "${key}" must be a list, each with a "name" and "entity"`);
  for (const key of ['battery_kwh', 'reserve_kwh', 'standby_kw']) if (energy[key] != null && !(energy[key] >= 0)) fail(`energy: "${key}" must be a number`);
  if (energy.prices && (!energy.prices.now || !energy.prices.forecast)) fail('energy: "prices" needs "now" and "forecast"');
}

function checkMotion(motion, fail) {
  if (typeof motion !== 'object' || Array.isArray(motion)) return fail('cameras: "motion" must have "down" and/or "up" lists of rooms');
  if (motion.show != null && !['armed', 'always'].includes(motion.show)) fail('cameras: motion "show" must be armed or always');
  if (motion.recent != null && !(motion.recent > 0)) fail('cameras: motion "recent" must be a number of minutes');
  for (const floor of ['up', 'down']) {
    const rooms = motion[floor];
    if (rooms == null) continue;
    if (!Array.isArray(rooms) || rooms.some((r) => !r?.name || !asList(r.entity).length)) fail(`cameras: motion "${floor}" must be a list, each with a "name" and "entity"`);
    else if (rooms.some((r) => !isBox(r.plan) && !isShape(r.plan))) fail(`cameras: motion "${floor}": each room needs a "plan", four numbers (left, top, width and height in %) or a list of corners`);
    const plan = motion.plans?.[floor];
    if (plan?.view && !isBox(plan.view)) fail(`cameras: motion plans "${floor}": "view" must be four numbers`);
  }
}

function checkWeather(weather, fail) {
  const radar = weather.radar;
  if (radar != null && typeof radar !== 'string' && typeof radar?.type !== 'string') fail('weather: "radar" must be a camera or image entity, or a card\'s settings with its "type"');
  for (const key of ['weather', 'forecast', 'hourly', 'rain_today', 'place']) if (weather[key] != null && typeof weather[key] !== 'string') fail(`weather: "${key}" must be ${key === 'place' ? 'a name' : 'an entity'}`);
  for (const key of ['hot_day', 'rain_chance', 'radar_minutes']) if (weather[key] != null && !(weather[key] > 0)) fail(`weather: "${key}" must be a number`);
  const chips = weather.chips;
  if (chips && (!Array.isArray(chips) || chips.some((c) => typeof c?.entity !== 'string'))) fail('weather: "chips" must be a list, each with an "entity"');
  for (const c of chips || []) if (c.kind && !CHIP_KINDS.includes(c.kind)) fail(`weather: chip kind "${c.kind}" is unknown. Use: ${CHIP_KINDS.join(', ')}`);
  const station = weather.station;
  if (station != null) {
    if (typeof station !== 'object' || !Array.isArray(station.sources) || !station.sources.length) fail('weather: "station" needs "sources", a list');
    for (const src of asList(station?.sources)) {
      if (!src || typeof src !== 'object') { fail('weather: each station source must have sensors or a "weather" entity'); continue; }
      for (const [key, value] of Object.entries(src)) {
        if (['name', 'note', 'colour'].includes(key)) continue;
        if (key !== 'weather' && !STATION_KEYS.includes(key)) fail(`weather: station source "${src.name || ''}": "${key}" is unknown. Use: weather, ${STATION_KEYS.join(', ')}`);
        else if (typeof value !== 'string') fail(`weather: station source "${src.name || ''}": "${key}" must be an entity`);
      }
    }
    for (const [key, value] of Object.entries(station?.today || {})) {
      if (!STATION_TODAY.includes(key)) fail(`weather: station today "${key}" is unknown. Use: ${STATION_TODAY.join(', ')}`);
      else if (typeof value !== 'string') fail(`weather: station today "${key}" must be an entity`);
    }
  }
}

function checkDevices(dev, fail) {
  if (dev.users != null && !asList(dev.users).every((u) => typeof u === 'string' && u.trim())) fail('devices: "users" must be a list of names or user IDs');
  if (dev.it != null && (!Array.isArray(dev.it) || dev.it.some((r) => !r?.name || typeof r.entity !== 'string'))) fail('devices: "it" must be a list, each with a "name" and "entity"');
  for (const r of asList(dev.it)) if (r?.warn != null && typeof r.warn !== 'number') fail(`devices: "${r.name}": "warn" must be a number`);
  if (dev.appliances != null && (!Array.isArray(dev.appliances) || dev.appliances.some((a) => !a?.name || (typeof a.power !== 'string' && typeof a.energy !== 'string')))) fail('devices: "appliances" must be a list, each with a "name" and a "power" or "energy" sensor');
}

function checkAircon(air, fail) {
  for (const key of ['entity', 'temperature', 'outside', 'timer']) if (air[key] != null && typeof air[key] !== 'string') fail(`aircon: "${key}" must be an entity`);
  if (air.smart) {
    for (const key of ['enabled', 'paused_until', 'pause', 'resume']) if (!air.smart[key]) fail(`aircon: "smart" needs "${key}"`);
    for (const key of ['control', 'plan', 'log']) if (air.smart[key] != null && typeof air.smart[key] !== 'string') fail(`aircon: smart "${key}" must be an entity`);
    if (air.smart.resume_manual != null && typeof air.smart.resume_manual !== 'object') fail('aircon: smart "resume_manual" must be an action or a list of actions');
  }
  if (air.groups && (!Array.isArray(air.groups) || air.groups.some((g) => !g?.name || typeof g.entity !== 'string'))) fail('aircon: "groups" must be a list, each with a "name" and "entity"');
  if (asList(air.groups).some((g) => g?.floor != null && !['up', 'down'].includes(g.floor))) fail('aircon: a group\'s "floor" can be up or down');
}

function checkRoomControls(rooms, where, fail) {
  for (const room of ['up', 'down'].flatMap((f) => asList(rooms?.[f]))) {
    for (const key of ['zone', 'damper', 'smart_name']) if (room?.[key] != null && typeof room[key] !== 'string') fail(`${where}: room "${room.name}": "${key}" must be ${key === 'smart_name' ? 'a name' : 'an entity'}`);
    if (room?.smart != null && room.smart !== false) fail(`${where}: room "${room.name}": "smart" can only be false`);
    if (room?.tile != null && !['wide', 'left', 'right'].includes(room.tile)) fail(`${where}: room "${room.name}": "tile" can be wide, left or right`);
  }
}

function checkCameras(cams, fail) {
  if (cams.cameras != null && (!Array.isArray(cams.cameras) || cams.cameras.some((c) => typeof c?.entity !== 'string'))) fail('cameras: "cameras" must be a list, each with an "entity"');
  for (const c of cams.cameras || []) {
    const where = `cameras: ${c.name || c.entity}`;
    if (c.floodlight != null && typeof c.floodlight !== 'string') fail(`${where}: "floodlight" must be an entity`);
    if (c.card != null && typeof c.card?.type !== 'string') fail(`${where}: "card" must be a card's settings with its "type"`);
    if (c.shape != null && !(c.shape > 0)) fail(`${where}: "shape" must be a number (width / height)`);
    if (asList(c.detect).some((d) => typeof (d?.entity ?? d) !== 'string')) fail(`${where}: "detect" must be a list of entities`);
  }
  if (cams.alarm != null && typeof cams.alarm !== 'string') fail('cameras: "alarm" must be an alarm entity');
  if (cams.player != null && !['webrtc', 'home-assistant'].includes(cams.player)) fail('cameras: "player" must be webrtc or home-assistant');
  if (cams.camera_seconds != null && !(cams.camera_seconds > 0)) fail('cameras: "camera_seconds" must be a number');
}

function checkMusic(music, fail) {
  const ma = music.assistant;
  if (ma != null) {
    if (!Array.isArray(ma.speakers) || ma.speakers.some((s) => !s?.name || typeof s.entity !== 'string')) fail('music: assistant needs a list of "speakers", each with a "name" and "entity"');
    if (ma.config_entry != null && typeof ma.config_entry !== 'string') fail('music: assistant "config_entry" must be Music Assistant\'s entry ID');
  }
  const ec = music.echos;
  if (ec != null) {
    if (typeof ec.spotify !== 'string') fail('music: echos needs "spotify", the Spotify entity');
    if (!Array.isArray(ec.groups) || ec.groups.some((g) => !g?.name || !Array.isArray(g.echos))) fail('music: echos needs a list of "groups", each with a "name" and a list of "echos"');
    for (const g of ec.groups) if (g.echos.some((e) => !e?.name || typeof e.entity !== 'string')) fail(`music: every Echo in "${g.name}" needs a "name" and "entity"`);
    if (ec.all != null && typeof ec.all !== 'object') fail('music: echos "all" must have a "name" and "source"');
  }
  if (music.pinned != null && (!Array.isArray(music.pinned) || music.pinned.some((p) => typeof p !== 'string'))) fail('music: "pinned" must be a list of playlist names');
}

// The Cameras side button shows the latest movement unless it is given something else.
function withCameras(pages) {
  const c = pages.cameras;
  if (!Array.isArray(c?.cameras)) return pages;
  if (!Object.hasOwn(c, 'status')) return { ...pages, cameras: { ...c, status: { type: 'movement', cameras: c.cameras } } };
  if (c.status?.type === 'movement' && !c.status.cameras) return { ...pages, cameras: { ...c, status: { ...c.status, cameras: c.cameras } } };
  return pages;
}

// The Weather page and its side button work from Home's weather settings until it has its own.
function withWeather(pages) {
  const entity = pages.weather?.weather || pages.home?.weather;
  if (!entity || (pages.weather && Object.hasOwn(pages.weather, 'status'))) return pages;
  return { ...pages, weather: { ...pages.weather, status: { type: 'weather', entity } } };
}

function checkConfig(config) {
  const fail = (text) => { throw new Error(text); };
  const given = config.pages || {};
  if (typeof given !== 'object' || Array.isArray(given)) fail('"pages" must be a list of page names with settings under each');
  const pages = withCameras(withWeather(given));
  if (config.theme && !THEMES[config.theme]) fail('"theme" must be auto, light or dark');
  if (config.idle_minutes != null && !(config.idle_minutes >= 0)) fail('"idle_minutes" must be a number');
  if (config.people_order != null && !Array.isArray(config.people_order)) fail('"people_order" must be a list of names');
  const phone = config.phone;
  if (phone != null && (typeof phone !== 'object' || Array.isArray(phone))) fail('"phone" must have settings under it');
  if (phone?.width != null && !(phone.width >= 0)) fail('phone: "width" must be a number of pixels (0 means never)');
  for (const key of ['home_hosts', 'away_hosts']) if (phone?.[key] != null && asList(phone[key]).some((x) => typeof x !== 'string')) fail(`phone: "${key}" must be a list of addresses`);
  if (phone?.away_camera_seconds != null && !(phone.away_camera_seconds > 0)) fail('phone: "away_camera_seconds" must be a number');
  for (const [id, page] of Object.entries(pages)) {
    if (!PAGES.some((p) => p.id === id)) fail(`Unknown page "${id}". Use: ${PAGES.map((p) => p.id).join(', ')}`);
    const status = page?.status;
    if (status) {
      if (!Object.hasOwn(STATUS, status.type)) fail(`${id}: unknown status type "${status.type}". Use: ${Object.keys(STATUS).join(', ')}`);
      const need = STATUS_NEEDS[status.type];
      if (need === 'entity' && typeof status.entity !== 'string') fail(`${id}: status needs "entity"`);
      if (need === 'entities' && !Array.isArray(status.entities)) fail(`${id}: status needs a list of "entities"`);
      if (need === 'cameras' && !Array.isArray(status.cameras)) fail(`${id}: a movement status needs the page's "cameras"`);
    }
    if (page?.tiles && !Array.isArray(page.tiles)) fail(`${id}: "tiles" must be a list`);
    if (id === 'home' && page) checkHome(page, fail);
    if (id === 'calendar') {
      if (page?.where && (typeof page.where !== 'object' || Array.isArray(page.where))) fail('calendar: "where" must give an entity for each name');
      if (page?.holidays && !page.holidays.entity) fail('calendar: "holidays" needs an "entity"');
    }
    if (id === 'energy' && page) checkEnergy(page, fail);
    if (id === 'cameras' && page?.motion) checkMotion(page.motion, fail);
    if (id === 'weather' && page) checkWeather(page, fail);
    if (id === 'aircon' && page) checkAircon(page, fail);
    if (id === 'cameras' && page) checkCameras(page, fail);
    if (id === 'music' && page) checkMusic(page, fail);
    if (id === 'devices' && page) checkDevices(page, fail);
    if ((id === 'aircon' || id === 'home') && page?.rooms) checkRoomControls(page.rooms, id, fail);
    const grouped = id === 'lights' ? page?.groups : null;
    if (grouped && (!Array.isArray(grouped) || grouped.some((g) => !g?.name || !Array.isArray(g.tiles)))) fail('lights: "groups" must be a list, each with a "name" and "tiles"');
    const roomTiles = (grouped || []).flatMap((g) => g.tiles);
    if (roomTiles.some((t) => t?.assumed && !t.entity)) fail('lights: an "assumed" tile needs an "entity"');
    for (const tile of [page?.tiles, roomTiles, id === 'home' ? page?.lights : null, id === 'home' || id === 'cameras' ? page?.door : null].flatMap(asList)) {
      if (!tile?.name) fail(`${id}: every tile needs a "name"`);
      if (!tile.entity && !tile.tap) fail(`${id}, ${tile.name}: needs an "entity" or a "tap" action`);
      if (Boolean(tile.on) !== Boolean(tile.off)) fail(`${id}, ${tile.name}: give both "on" and "off"`);
      if (tile.on && !tile.entity) fail(`${id}, ${tile.name}: "on" and "off" need an "entity" to show which applies`);
      for (const step of [tile.tap, tile.on, tile.off].flatMap(asList)) {
        if (!/^\w+\.\w+$/.test(step?.action || '')) fail(`${id}, ${tile.name}: each step needs an "action" such as light.turn_on`);
      }
    }
  }
  let advice = null;
  if (config.advice) {
    const a = config.advice;
    if (typeof a.entity !== 'string') fail('advice: needs "entity"');
    if (a.states && (typeof a.states !== 'object' || Array.isArray(a.states))) fail('advice: "states" must give a label and colour for each state');
    if (a.battery_kwh != null && !(a.battery_kwh > 0)) fail('advice: "battery_kwh" must be a number');
    // The battery shown in the detail comes from the Energy settings unless given here.
    advice = { ...a, battery: a.battery || pages.home?.energy?.battery || null, battery_kwh: a.battery_kwh ?? pages.energy?.battery_kwh ?? null };
  }
  return { ...config, people: inOrder(config.people, config.people_order), pages, advice };
}

// People in the order of `people_order`, then any others as given. Saving the settings through some tools
// sorts names alphabetically, and only a list keeps its order.
function inOrder(people, order) {
  if (!people || !order) return people;
  const names = [...asList(order).filter((n) => Object.hasOwn(people, n)), ...Object.keys(people)];
  return Object.fromEntries([...new Set(names)].map((n) => [n, people[n]]));
}

class TabletDashboardCard extends HTMLElement {
  setConfig(config) {
    this.checked = checkConfig(config);
    this.build();
  }

  // The phone layout on a narrow screen (or when chosen in Options), the tablet layout otherwise.
  build() {
    const layout = layoutChoice(this.checked);
    const App = layout === 'phone' ? PhoneApp : DashboardApp;
    this.layout = layout;
    this.app?.stop();
    this.app = new App(this.checked, {
      onExit: () => this.exit(),
      onHistory: (entityId, view) => this.moreInfo(entityId, view),
      onLayout: () => this.relayout(),
    });
    if (this._hass) this.app.setHass(this._hass);
    this.watchWidth();
    this.refresh();
  }

  relayout() { if (this.checked && layoutChoice(this.checked) !== this.layout) this.build(); }

  watchWidth() {
    this.widthQuery?.removeEventListener?.('change', this.onWidth);
    const width = this.checked.phone?.width ?? 700;
    this.onWidth ??= () => this.relayout();
    this.widthQuery = width > 0 ? window.matchMedia?.(`(max-width: ${width - 0.02}px)`) : null;
    this.widthQuery?.addEventListener?.('change', this.onWidth);
  }

  set hass(hass) {
    this._hass = hass;
    this.app?.setHass(hass);
    this.refresh();
  }

  get hass() { return this._hass; }

  // Home Assistant sets one or the other while editing.
  set preview(value) { this._preview = value; this.refresh(); }
  get preview() { return this._preview; }
  set editMode(value) { this._editMode = value; this.refresh(); }
  get editMode() { return this._editMode; }

  // Off the page, the card stops listening for the screen width, so it never builds itself while hidden.
  connectedCallback() {
    if (this.checked && this.app) { this.watchWidth(); this.relayout(); }
    this.refresh();
  }
  disconnectedCallback() {
    this.exited = false;
    clearTimeout(this.returnTimer);
    this.widthQuery?.removeEventListener?.('change', this.onWidth);
    this.widthQuery = null;
    this.app?.stop();
  }

  // Asked from the card itself: the screen sits outside Home Assistant, which wouldn't hear it.
  moreInfo(entityId, view) {
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId, view }, bubbles: true, composed: true }));
  }

  // Comes back by itself, so a wall tablet isn't left on the Home Assistant menu.
  exit() {
    this.exited = true;
    clearTimeout(this.returnTimer);
    this.returnTimer = setTimeout(() => { this.exited = false; this.refresh(); }, 5 * 60000);
    this.refresh();
  }

  refresh() {
    if (!this.app) return;
    const full = this.isConnected && this._hass && !this._preview && !this._editMode && !this.exited;
    if (full) this.app.start(); else this.app.stop();
    this.drawPlaceholder(full);
  }

  drawPlaceholder(full) {
    if (full) { if (this.firstChild) this.replaceChildren(); return; }
    if (this.firstChild) return;
    const open = h('button', { type: 'button', style: 'font:inherit;padding:12px 18px;border:0;border-radius:10px;cursor:pointer;background:var(--primary-color);color:var(--text-primary-color)', onclick: () => { this.exited = false; this.refresh(); } }, 'Open full screen');
    this.append(h('ha-card', { style: 'display:block;padding:20px' }, h('p', { style: 'margin:0 0 14px' }, `Tablet Dashboard ${VERSION}`), open));
  }

  getCardSize() { return 4; }
  static getStubConfig() { return { pages: { home: { status: { type: 'clock' } } } }; }
}

if (!customElements.get('tablet-dashboard')) {
  customElements.define('tablet-dashboard', TabletDashboardCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'tablet-dashboard', name: 'Tablet Dashboard', description: 'Full-screen dashboard for a wall tablet' });
}

})();
