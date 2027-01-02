(function(global){
"use strict";
global.RNToolModules=global.RNToolModules||{};
global.RNToolModules["merger"]=function(root,adapter){
const realDocument=global.document;
const style=realDocument.createElement("style");style.textContent="\n:host{--border:var(--line);--accent:var(--green);--tint:var(--pale)}*{box-sizing:border-box}.rn-tool-content{margin:0}header.site{background:var(--ink);color:white;padding:20px 30px}h1{font-size:24px;margin:0}main{max-width:1450px;margin:auto;padding:22px 24px 50px;display:grid;gap:14px}h2{font-size:18px;margin:0 0 8px}h3{font-size:15px;margin:0}section.panel{background:white;border:1px solid var(--border);border-radius:2px;padding:16px;min-width:0}button,input,select,textarea{font:inherit;color:inherit}button{border:1px solid var(--border);border-radius:2px;background:var(--paper);padding:7px 11px;cursor:pointer;font-weight:600}button:hover{background:var(--pale)}button.primary{background:var(--accent-text);color:white;border-color:var(--accent-text)}button:disabled{opacity:.45;cursor:not-allowed}input:not([type=checkbox]),select,textarea{border:1px solid var(--border);border-radius:2px;padding:7px 9px;background:var(--paper);max-width:100%;min-width:0}input[type=checkbox]{accent-color:var(--accent-text);width:16px;height:16px;vertical-align:middle;cursor:pointer}label{display:inline-flex;gap:7px;align-items:center}textarea{width:100%;min-height:120px;resize:vertical;line-height:1.55}.muted{font-size:12px;color:var(--muted);margin:6px 0}.status{font-size:13px;white-space:pre-wrap;margin:7px 0 0}.error{color:var(--qc-red)}.actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.split{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.file{border:1px solid var(--border);padding:10px;margin:8px 0;border-radius:2px}.sheets{display:flex;gap:14px;flex-wrap:wrap;margin-top:6px}.sheet{border:1px solid var(--border);border-radius:2px;margin-top:12px;overflow:hidden}.sheet-head{padding:11px;background:var(--pale);overflow-wrap:anywhere}.sheet-body{padding:11px;display:grid;gap:9px}.filters input{max-width:240px}.filters select{max-width:200px}.scroll{overflow:auto;max-height:420px;border:1px solid var(--border);border-radius:2px}table{border-collapse:separate;border-spacing:0;width:100%;font-size:12px;text-align:left;font-variant-numeric:tabular-nums;white-space:nowrap}th,td{padding:6px 9px;border-bottom:1px solid var(--line);border-right:1px solid var(--line)}thead th{position:sticky;top:0;background:var(--pale);z-index:1}tbody tr:nth-child(even){background:var(--soft)}tbody tr.assigned,tbody tr.assigned td{background:var(--cell-line-bg,var(--pale))}td:first-child,th:first-child{position:sticky;left:0;z-index:1}tbody tr:not(.assigned):nth-child(odd){background:var(--paper)}tbody tr td:first-child{background:inherit}thead th:first-child{background:var(--pale);z-index:2}td.badge{font-weight:650;color:var(--accent-text)}.order-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.order-grid label{display:block;font-weight:600}.order-grid textarea{display:block;margin-top:5px;font-weight:400}#summary{font-weight:600}.mapping{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.mapping input{width:74px}.mapping select{max-width:200px}.preview{background:var(--soft);padding:8px;border-radius:2px}.preview summary{cursor:pointer}.small{font-size:12px}details summary{cursor:pointer;font-weight:600}.count{font-size:12px;color:var(--muted);font-weight:400} .page{display:flex;align-items:center;gap:8px} @container (max-width:650px){main{padding:12px 8px}.order-grid{grid-template-columns:1fr}header.site{padding:14px 15px}section.panel{padding:11px}}\ntr.qc-warning td,tr.qc-warning td:first-child,tr.qc-warning .badge{color:var(--qc-red)!important}\n.qc-reason{font-size:11px;font-weight:600;white-space:normal;min-width:120px;max-width:210px}\n.qc-legend{color:var(--qc-red);font-size:12px;margin:6px 0}\n/* Shared filters remain in view while the imported sheets scroll. */\n.filter-workspace{display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr);gap:14px;align-items:start;margin-top:12px}\n.filter-workspace:has(#global-filters[hidden]){grid-template-columns:minmax(0,1fr)}\n#global-filters{position:sticky;top:12px;z-index:10;min-width:0;max-height:calc(100vh - 24px);overflow:auto;padding:12px;background:var(--soft);border:1px solid var(--border);border-radius:2px}\n#global-filters[hidden]{display:none}\n#global-filters h3{margin-bottom:10px}\n#global-filters .filters{display:grid;grid-template-columns:minmax(0,1fr);gap:9px}\n#global-filters .filters input,#global-filters .filters select,#global-filters .filters button{width:100%;max-width:100%;min-width:0}\n#global-filters .filters label{display:grid;gap:4px;min-width:0;font-weight:600}\n.table-stack,#tables,.sheet,.sheet-body,.scroll{min-width:0;max-width:100%}\n.sheet-body{grid-template-columns:minmax(0,1fr)}\n#tables>.sheet:first-child{margin-top:0}\n@container (max-width:850px){\n .filter-workspace{grid-template-columns:minmax(0,1fr);gap:10px}\n #global-filters{top:0;padding:9px;max-height:45vh;box-shadow:0 3px 7px #0001}\n #global-filters h3{margin-bottom:6px}\n #global-filters .filters{grid-template-columns:repeat(2,minmax(0,1fr));align-items:end;gap:6px}\n #global-filters .filters label{display:grid;grid-template-columns:minmax(0,1fr);gap:3px;font-size:12px}\n #global-filters .filters input{grid-column:1/-1}\n}\n@container (max-width:480px){\n #global-filters .filters{grid-template-columns:repeat(2,minmax(0,1fr))}\n #global-filters .filters label{min-width:0}\n #global-filters h3{font-size:14px}\n}\n/* Experiment grouping and export. */\n.filter-select{min-width:0;border:1px solid var(--border);border-radius:2px;background:white;padding:6px 8px}\n.filter-select summary{font-size:13px;overflow-wrap:anywhere}\n.filter-select .filter-list{max-height:150px;overflow:auto;margin-top:6px;display:grid;gap:3px}\n#global-filters .filter-select label{display:flex;align-items:center;font-weight:400;overflow-wrap:anywhere}\n#global-filters .filter-select input[type=checkbox]{width:16px;flex:0 0 16px}\n#global-filters .filter-select button{font-size:12px;padding:3px 6px}\n.experiment-actions{display:grid;gap:6px;border-top:1px solid var(--border);padding-top:10px;margin-top:3px}\n.experiment-actions input,.experiment-actions button{width:100%}\n.order-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n.export-group{border-top:1px solid var(--border);padding:9px 0;overflow-wrap:anywhere}\n@container (max-width:850px){.experiment-actions{grid-column:1/-1;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center}.experiment-actions input{grid-column:1/-1}.order-grid{grid-template-columns:1fr}}\n#global-filters .rename-panel{grid-column:1/-1;min-width:0}\n#global-filters .rename-panel .rename-body{display:grid;gap:6px;margin-top:6px}\n#global-filters button{white-space:nowrap;font-size:13px;padding:7px 6px}\n#global-filters .experiment-actions button{min-width:0}\n@container (max-width:480px){#global-filters button{font-size:12px;padding:7px 4px}}\n.pool-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0}\n.pool-box{border:1px solid var(--border);border-radius:2px;padding:10px;min-width:0}\n.pool-box .pool-list{max-height:190px;overflow:auto;display:grid;gap:4px;margin-top:8px}\n.pool-box label{display:flex;align-items:center;overflow-wrap:anywhere;min-width:0;font-weight:400}\n.pool-box label input{flex:0 0 16px}\n.pool-box button{padding:4px 8px;font-size:12px;white-space:nowrap}\n.pool-preview{max-height:260px;margin:10px 0}\n.pool-preview table{white-space:normal}\n.pool-preview th,.pool-preview td{overflow-wrap:anywhere}\n.pool-preview tbody td:first-child{position:sticky;left:0;z-index:1;background:inherit}\n.pool-preview thead th:first-child{position:sticky;top:0;left:0;z-index:3;background:var(--pale)}\n#grouping-panel{scroll-margin-top:12px}\n#grouping-panel .actions button{white-space:nowrap}\n#grouping-content[hidden]{display:none}\n@container (max-width:650px){.pool-grid{grid-template-columns:minmax(0,1fr)}.pool-box .pool-list{max-height:150px}}\n.pool-preview tbody tr.pool-assigned td{color:var(--assigned-navy);font-weight:600}\n.pool-preview tbody tr.pool-replicate-warning td{color:var(--qc-red);font-weight:600}\n.sample-edit-button{display:block;width:100%;text-align:left;padding:0;border:0;border-radius:2px;background:transparent;color:inherit;font:inherit;font-weight:inherit;cursor:text;white-space:nowrap}\n.sample-edit-button:hover,.sample-edit-button:focus-visible{outline:1px solid var(--accent);outline-offset:3px;background:transparent}\ntd .sample-edit-input{font:inherit;padding:2px 4px;min-width:90px;width:100%;max-width:none}\n#global-filters #auto-assign{width:100%;margin-bottom:4px}\n#auto-assign-status{display:block;overflow-wrap:anywhere;margin:0 0 8px}\n.filter-heading{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:13px}\n#global-filters .filter-heading button{width:auto;padding:3px 7px;min-width:38px}\n#global-filters .filter-select .filter-list{max-height:120px;overflow:auto}\n#global-filters .filter-select .qc-options{max-height:none}\n#global-filters .filter-select label{cursor:pointer;gap:6px}\n#global-filters .filter-select input[type=radio]{accent-color:var(--accent-text);width:16px;height:16px;flex:0 0 16px;margin:0}\n.history-actions button{color:var(--ink)}\n@container (max-width:850px){#global-filters .filters{align-items:start}#global-filters .rename-panel{grid-column:1/-1}#global-filters .experiment-actions{grid-template-columns:1fr 1fr}}\n/* Compact accordion keeps the sidebar short at normal zoom. */\n#global-filters .filters{gap:6px}\n#global-filters #auto-assign-status:empty{display:none}\n#global-filters h3{margin:3px 0 6px}\n#global-filters details.filter-select{padding:6px 8px}\n#global-filters details.filter-select summary{cursor:pointer;font-size:13px;line-height:1.5}\n#global-filters details.filter-select[open] summary{margin-bottom:6px}\n#global-filters details.filter-select .filter-heading{justify-content:flex-end}\n#global-filters .experiment-actions{margin:0;padding-top:6px;gap:4px}\n#global-filters .filter-select .filter-list{max-height:clamp(65px,18vh,140px)}\n#global-filters .filter-select .qc-options{max-height:none}\n@container (max-width:850px){#global-filters{max-height:65vh}}\n.pool-preview tbody tr td:first-child{background:inherit}\n.sample-edit-button{background:transparent;color:inherit}\n\n\n\n:host{color-scheme:light;--ink:#202020;--muted:#626262;--line:#d6d6d6;--paper:#ffffff;--base:#f3f3f3;--green:#303030;--accent-text:#333333;--pale:#e9e9e9;--gold:#777777;--surface:#ffffff;--soft:#f7f7f7;--hover-line:#a6a6a6;--primary-hover:#505050;--focus:#626262;--mast:#151515;--mast-ink:#ffffff;--mast-status:#dddddd;--mast-warning:#ffffff;--selected-border:#9b9b9b;--progress-track:#dedede;--progress-fill:#777777;--well-border:#bcbcbc;--well-focus:#525252;--danger-hover-ink:#303030;--danger-hover-bg:#e9e9e9;--danger-hover-border:#aaaaaa;--danger-text:#333333;--danger:#424242;--danger-hover:#646464;--backdrop:#18181870;--shadow:#18181826;--conflict:#777777;--radius:2px;font:14px/1.55 \"Notebook Sans\",\"Noto Sans KR\",\"Noto Sans CJK KR\",\"Apple SD Gothic Neo\",sans-serif;color:var(--ink);background:var(--base)}\n:host([data-theme=dark]){color-scheme:dark;--ink:#ededed;--muted:#bababa;--line:#515151;--paper:#343434;--base:#282828;--green:#595959;--accent-text:#e1e1e1;--pale:#484848;--gold:#bdbdbd;--surface:#2e2e2e;--soft:#3b3b3b;--hover-line:#858585;--primary-hover:#6a6a6a;--focus:#d2d2d2;--mast:#242424;--mast-ink:#f4f4f4;--mast-status:#d5d5d5;--mast-warning:#f2f2f2;--selected-border:#929292;--progress-track:#505050;--progress-fill:#bcbcbc;--well-border:#767676;--well-focus:#e1e1e1;--danger-hover-ink:#ffffff;--danger-hover-bg:#515151;--danger-hover-border:#aaaaaa;--danger-text:#eeeeee;--danger:#535353;--danger-hover:#686868;--backdrop:#00000080;--shadow:#00000055;--conflict:#b0b0b0;}\n\n:host{--page:var(--base);--field:var(--surface);--shade:var(--soft);--border:var(--line);--accent:var(--green);--accent-hover:var(--primary-hover);--accent-border:var(--selected-border);--tint:var(--pale);--warm:var(--pale);--warning:#b00020;--qc-red:#b00020;--assigned-navy:#16366f}\n:host([data-theme=dark]){--warning:#ff9696;--qc-red:#ff9696;--assigned-navy:#a8c8ff}\n.rn-tool-content{margin:0;background:var(--base);color:var(--ink);font:14px/1.55 \"Notebook Sans\",\"Noto Sans KR\",\"Noto Sans CJK KR\",\"Apple SD Gothic Neo\",sans-serif}\nbutton,input,select,textarea{font:inherit;color:inherit}\nbutton,select,input:not([type=checkbox]):not([type=radio]):not([type=file]),textarea{border-radius:2px}\nbutton:hover:not(:disabled){background:var(--pale);border-color:var(--hover-line);color:var(--ink)}\nbutton.primary,:is(#add-experiment,#legacy-analyse){background:var(--green);color:#fff;border-color:var(--accent-text)}\nbutton.primary:hover:not(:disabled),:is(#add-experiment,#legacy-analyse):hover:not(:disabled){background:var(--primary-hover);color:#fff}\nh1{font-size:27.5px;font-weight:700;letter-spacing:normal}\nh2{font-size:18px;font-weight:700;letter-spacing:normal}\nh3{font-size:15.4px;font-weight:700}\ntextarea{font-family:inherit}\n:focus-visible{outline:2px solid var(--focus);outline-offset:2px}\n.rn-merger header.site{background:var(--mast);color:var(--mast-ink)}\n.rn-merger tbody tr.assigned,.rn-merger tbody tr.assigned td{background:var(--cell-line-bg,var(--pale));color:#202020}\n:host([data-theme=dark]) .rn-merger tbody tr.assigned,:host([data-theme=dark]) .rn-merger tbody tr.assigned td{background:color-mix(in srgb,var(--cell-line-bg,var(--pale)) 23%,var(--paper));color:var(--ink)}\n.rn-merger tr.qc-warning td,.rn-merger tr.qc-warning td:first-child,.rn-merger tr.qc-warning .badge{color:var(--qc-red)!important}\n.rn-merger .pool-preview tbody tr.pool-assigned td{color:var(--assigned-navy)}\n.rn-merger .pool-preview tbody tr.pool-replicate-warning td{color:var(--qc-red)}\n.rn-analysis h1{color:var(--ink)}\n.rn-analysis main>nav.tabs{background:transparent;border:0;border-bottom:1px solid var(--line);width:100%;padding:0 0 8px;margin-bottom:15px;border-radius:0}\n.rn-analysis .tabs [aria-selected=true]{background:var(--green);color:#fff;border-color:var(--accent-text)}\n.rn-analysis .graph-card svg{background:#fff;color:#111;font-family:Arial,Helvetica,sans-serif;fill:#111}\n.rn-analysis .graph-point:focus .graph-visible-dot,.rn-analysis .graph-point:hover .graph-visible-dot{stroke:#111;stroke-width:2.6}\n.rn-analysis .calc td.ct-invalid,.rn-analysis .calc td.ct-spread,.rn-analysis .calc td.ct-spread-high{color:var(--qc-red)!important}\n.rn-analysis .ct-spread,.rn-analysis .ct-spread-high{color:var(--qc-red)}\n\n:host{display:block;min-width:0;container-type:inline-size;background:transparent;font:inherit;color:inherit}\n.rn-tool-content{min-width:0;max-width:100%;font:inherit;margin:0;background:transparent;color:var(--ink)}\n.rn-tool-content main{width:100%;max-width:none;margin:0;padding:0;min-width:0;display:block}\n.rn-tool-content .panel{border:1px solid var(--line);background:var(--paper);border-radius:2px;min-width:0}\n.rn-tool-content main>section.panel,.rn-tool-content main>details.panel{margin-bottom:13px}\n.rn-tool-content .panel h2{font-size:18px}\n.rn-tool-content header.site,.rn-tool-content .analysis-history-header{color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:2px;padding:17px;display:flex;align-items:center;justify-content:space-between;gap:9px;flex-wrap:wrap;margin:0 0 13px}\n.rn-tool-content header.site h1,.rn-tool-content .analysis-history-header h1{font:700 23.1px/1.55 \"Notebook Sans\",\"Noto Sans KR\",\"Noto Sans CJK KR\",\"Apple SD Gothic Neo\",sans-serif;letter-spacing:normal;color:var(--ink);margin:0}\n.rn-tool-content header.site .actions,.rn-tool-content .analysis-history-header .actions{margin:0;gap:7px}\n.rn-tool-content button,.rn-tool-content .rn-download{font:inherit;box-sizing:border-box;border-radius:2px}\n.rn-tool-content header.site button,.rn-tool-content .analysis-history-header button,.rn-tool-content .rn-download{font:inherit;color:var(--ink);background:var(--paper);padding:7px 11px;border:1px solid var(--line);border-radius:2px;min-height:0}\n.rn-tool-content .rn-download{display:inline-block;text-decoration:none;cursor:pointer;white-space:nowrap;background:var(--green);color:#fff;border-color:var(--accent-text)}\n.rn-tool-content .rn-download:hover{background:var(--primary-hover);color:#fff}\n.rn-tool-content button:disabled{opacity:.5}\n:host([data-theme=dark]) .rn-tool-content .filter-select{background:var(--paper)}\n.rn-tool-content .scroll{max-width:100%;overscroll-behavior:contain}\n.rn-tool-content #matched-assignments label{grid-template-rows:auto auto;gap:3px;align-content:start}\n.rn-tool-content #matched-assignments span{min-height:0;line-height:1.3;-webkit-line-clamp:2}\n.rn-tool-content #matched-assignments select{height:auto;min-height:35px;max-height:none;margin:0}\n#excel-export-dialog{width:100%;box-sizing:border-box;padding:11px;margin:8px 0 10px;background:var(--surface);border:1px solid var(--line);border-radius:2px}\n#excel-export-form{display:grid;gap:6px}#excel-export-form input{width:100%;max-width:480px;font:inherit}\n#excel-export-form .actions{justify-content:flex-start;gap:7px}\n@container (max-width:900px){.rn-tool-content header.site,.rn-tool-content .analysis-history-header{padding:13px}}\n\n.rn-merger #global-filters{top:12px;max-height:calc(100dvh - 24px)}\n.rn-merger .filter-workspace{grid-template-columns:minmax(180px,220px) minmax(0,1fr)}\n.rn-merger .filter-workspace:has(#global-filters[hidden]){grid-template-columns:minmax(0,1fr)}\n@container (max-width:620px){.rn-merger .filter-workspace{grid-template-columns:minmax(0,1fr)}.rn-merger #global-filters{position:static;max-height:none}}\n";
const container=realDocument.createElement("div");container.innerHTML="<div class=\"rn-tool-content rn-merger\">\n<header class=\"site split\"><h1>qPCR Raw Data Merger</h1><div class=\"actions history-actions\"><button id=\"undo\" type=\"button\" disabled title=\"Ctrl or Command + Z\">Undo</button><button id=\"redo\" type=\"button\" disabled title=\"Ctrl or Command + Y\">Redo</button></div></header>\n<main>\n<section class=\"panel\"><div class=\"split\"><h2>Import Results</h2><button id=\"clear\" type=\"button\">Clear All</button></div>\n<label>Excel files <input type=\"file\" id=\"files\" multiple accept=\".xls,.xlsx,.csv,.tsv\"></label>\n<p class=\"muted\">Select files and worksheets. Data stays in this browser.</p>\n<div id=\"fileList\"></div><div class=\"actions\"><button id=\"import\" class=\"primary\" disabled>Import Selected Sheets</button></div><p id=\"fileStatus\" class=\"status\" role=\"status\"></p>\n</section>\n<section class=\"panel\"><h2>1. Select Wells &amp; Assign Cell Line</h2><p class=\"muted\">Check the wells to include, then assign a cell line. Only checked, assigned wells are used below.</p><p class=\"qc-legend\">Red = invalid Ct, result error, incomplete/ambiguous original pair, or Ct difference ≥ 0.5. Flags do not exclude wells.</p><div class=\"filter-workspace\"><div id=\"global-filters\" hidden>\n<button id=\"auto-assign\" class=\"primary\" type=\"button\" title=\"Split original sample names at the first underscore\">Auto Assign</button>\n<span id=\"auto-assign-status\" class=\"count\" role=\"status\"></span>\n<h3>Filters — All Files</h3>\n<div class=\"actions filters\">\n<input id=\"filter-search\" type=\"search\" placeholder=\"Search wells / samples\" aria-label=\"Search all files\">\n<details class=\"filter-select\" id=\"filter-gene\" name=\"sidebar-options\"><summary id=\"gene-heading\">All Genes</summary><div class=\"filter-heading\"><button type=\"button\" id=\"gene-all\">All</button></div><div class=\"filter-list\" id=\"gene-list\"></div></details>\n<details class=\"filter-select\" id=\"filter-sample\" name=\"sidebar-options\"><summary id=\"sample-heading\">All Samples</summary><div class=\"filter-heading\"><button type=\"button\" id=\"sample-all\">All</button></div><div class=\"filter-list\" id=\"sample-list\"></div></details>\n<details class=\"filter-select\" id=\"filter-cellLine\" name=\"sidebar-options\"><summary id=\"cellLine-heading\">All Cell Lines</summary><div class=\"filter-heading\"><button type=\"button\" id=\"cellLine-all\">All</button></div><div class=\"filter-list\" id=\"cellLine-list\"></div></details>\n<details class=\"filter-select\" id=\"filter-qc\" name=\"sidebar-options\"><summary id=\"qc-heading\">QC: All rows</summary><div class=\"filter-list qc-options\">\n<label><input type=\"radio\" name=\"qc-filter\" value=\"all\" checked>All rows</label>\n<label><input type=\"radio\" name=\"qc-filter\" value=\"flagged\">Flagged only</label>\n<label><input type=\"radio\" name=\"qc-filter\" value=\"exclude\">Exclude flagged</label></div></details>\n<button id=\"filter-reset\" type=\"button\">Reset Filters</button>\n<div class=\"experiment-actions\"><button id=\"select-all-filtered\" type=\"button\" title=\"Toggle all filtered wells across files\">Select Filtered</button><span class=\"count\" id=\"all-selection-count\">0 selected</span></div>\n<details class=\"filter-select rename-panel\" name=\"sidebar-options\"><summary>Rename Sample</summary><div class=\"rename-body\"><input id=\"sample-name\" placeholder=\"New Sample Name\" aria-label=\"New sample name\"><button type=\"button\" id=\"rename-sample\" disabled>Rename Selected</button><button type=\"button\" id=\"restore-sample\" disabled>Restore Name</button></div></details>\n</div></div><div class=\"table-stack\"><div id=\"tables\"></div><p id=\"empty\" class=\"muted\">No tables imported.</p></div></div></section>\n<section class=\"panel\" id=\"grouping-panel\">\n <div class=\"split\"><h2>2. Group Experiments</h2><span id=\"pool-summary\" class=\"count\">0 selected, assigned wells</span></div>\n <p id=\"pool-empty\" class=\"muted\">Check wells and assign a cell line above to make them available here.</p>\n <div id=\"grouping-content\" hidden>\n <div class=\"actions\"><button id=\"pool-reset\" type=\"button\">Reset Choices</button></div>\n <div class=\"pool-grid\">\n <div class=\"pool-box\"><div class=\"split\"><h3>Sample Name</h3><button id=\"pool-all-sample\" type=\"button\">All</button></div><div class=\"pool-list\" id=\"pool-sample\"></div></div>\n <div class=\"pool-box\"><div class=\"split\"><h3>Cell Line</h3><button id=\"pool-all-assigned\" type=\"button\">All</button></div><div class=\"pool-list\" id=\"pool-assigned\"></div></div>\n <div class=\"pool-box\"><div class=\"split\"><h3>Gene</h3><button id=\"pool-all-gene\" type=\"button\">All</button></div><div class=\"pool-list\" id=\"pool-gene\"></div></div>\n </div>\n <div id=\"pool-match-count\" class=\"status\" role=\"status\"></div><p class=\"muted\"><span style=\"color:var(--assigned-navy)\">Navy = assigned</span> · <span style=\"color:var(--qc-red)\">Red = not one complete 2-well pair</span></p>\n <div class=\"scroll pool-preview\"><table><thead><tr><th>Sample Name</th><th>Cell Line</th><th>Gene</th><th>Experiment</th><th>Wells</th></tr></thead><tbody id=\"pool-preview\"></tbody></table></div>\n <div class=\"actions\"><input id=\"experiment-name\" list=\"experiment-names\" placeholder=\"Experiment Name\" aria-label=\"Experiment name\"><datalist id=\"experiment-names\"></datalist><button id=\"assign-experiment\" type=\"button\" class=\"primary\" disabled>Add to Experiment</button><button id=\"unassign-experiment\" type=\"button\" disabled>Unassign Matches</button></div>\n <p class=\"status\" id=\"pool-status\" role=\"status\"></p>\n </div>\n </section>\n <section class=\"panel\"><div class=\"split\"><h2>3. Sort Order</h2><button id=\"resetOrder\">Reset Order</button></div><div class=\"order-grid\">\n<label>Cell Line Order<textarea id=\"cellLines\" spellcheck=\"false\"></textarea></label><label>Gene Order<textarea id=\"genes\" spellcheck=\"false\"></textarea></label><label>Sample Order<textarea id=\"samples\" spellcheck=\"false\"></textarea></label></div>\n<p class=\"muted\">One name per line. Cell Line Order sets worksheet order; Gene, then Sample sets row order.</p>\n</section>\n<section class=\"panel\"><div class=\"split\"><div><h2>4. Export</h2><div id=\"summary\">0 rows · 0 cell lines</div></div></div><p class=\"muted\">One Excel file per experiment, one worksheet per cell line. Only checked wells assigned to an experiment are exported.</p><div id=\"export-groups\"></div><p class=\"status\" id=\"exportStatus\" role=\"status\"></p></section>\n</main>\n</div>";
style.textContent += '\n.export-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}';
root.append(style,...container.childNodes);
const document={getElementById:id=>root.getElementById(id),createElement:realDocument.createElement.bind(realDocument),createElementNS:realDocument.createElementNS.bind(realDocument),createTextNode:realDocument.createTextNode.bind(realDocument),addEventListener:root.addEventListener.bind(root),body:realDocument.body};

var QPCRExcel=(()=>{var _i=Object.create;var Te=Object.defineProperty;var Ei=Object.getOwnPropertyDescriptor;var Ti=Object.getOwnPropertyNames;var bi=Object.getPrototypeOf,gi=Object.prototype.hasOwnProperty;var xi=(a=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(a,{get:(n,e)=>(typeof require<"u"?require:n)[e]}):a)(function(a){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+a+'" is not supported')});var H=(a,n)=>()=>{try{return n||a((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}},mi=(a,n)=>{for(var e in n)Te(a,e,{get:n[e],enumerable:!0})},We=(a,n,e,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let d of Ti(n))!gi.call(a,d)&&d!==e&&Te(a,d,{get:()=>n[d],enumerable:!(r=Ei(n,d))||r.enumerable});return a};var je=(a,n,e)=>(e=a!=null?_i(bi(a)):{},We(n||!a||!a.__esModule?Te(e,"default",{value:a,enumerable:!0}):e,a)),wi=a=>We(Te({},"__esModule",{value:!0}),a);var ce=H(G=>{"use strict";var Ni=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";function Ai(a,n){return Object.prototype.hasOwnProperty.call(a,n)}G.assign=function(a){for(var n=Array.prototype.slice.call(arguments,1);n.length;){var e=n.shift();if(e){if(typeof e!="object")throw new TypeError(e+"must be non-object");for(var r in e)Ai(e,r)&&(a[r]=e[r])}}return a};G.shrinkBuf=function(a,n){return a.length===n?a:a.subarray?a.subarray(0,n):(a.length=n,a)};var pi={arraySet:function(a,n,e,r,d){if(n.subarray&&a.subarray){a.set(n.subarray(e,e+r),d);return}for(var f=0;f<r;f++)a[d+f]=n[e+f]},flattenChunks:function(a){var n,e,r,d,f,h;for(r=0,n=0,e=a.length;n<e;n++)r+=a[n].length;for(h=new Uint8Array(r),d=0,n=0,e=a.length;n<e;n++)f=a[n],h.set(f,d),d+=f.length;return h}},Ii={arraySet:function(a,n,e,r,d){for(var f=0;f<r;f++)a[d+f]=n[e+f]},flattenChunks:function(a){return[].concat.apply([],a)}};G.setTyped=function(a){a?(G.Buf8=Uint8Array,G.Buf16=Uint16Array,G.Buf32=Int32Array,G.assign(G,pi)):(G.Buf8=Array,G.Buf16=Array,G.Buf32=Array,G.assign(G,Ii))};G.setTyped(Ni)});var Ke=H((Ea,qe)=>{"use strict";function ki(a,n,e,r){for(var d=a&65535|0,f=a>>>16&65535|0,h=0;e!==0;){h=e>2e3?2e3:e,e-=h;do d=d+n[r++]|0,f=f+d|0;while(--h);d%=65521,f%=65521}return d|f<<16|0}qe.exports=ki});var $e=H((Ta,Qe)=>{"use strict";function Di(){for(var a,n=[],e=0;e<256;e++){a=e;for(var r=0;r<8;r++)a=a&1?3988292384^a>>>1:a>>>1;n[e]=a}return n}var Si=Di();function Ci(a,n,e,r){var d=Si,f=r+e;a^=-1;for(var h=r;h<f;h++)a=a>>>8^d[(a^n[h])&255];return a^-1}Qe.exports=Ci});var et=H((ba,Je)=>{"use strict";var be=30,yi=12;Je.exports=function(n,e){var r,d,f,h,v,w,u,l,k,T,_,I,x,p,g,D,C,b,E,S,N,m,o,y,A;r=n.state,d=n.next_in,y=n.input,f=d+(n.avail_in-5),h=n.next_out,A=n.output,v=h-(e-n.avail_out),w=h+(n.avail_out-257),u=r.dmax,l=r.wsize,k=r.whave,T=r.wnext,_=r.window,I=r.hold,x=r.bits,p=r.lencode,g=r.distcode,D=(1<<r.lenbits)-1,C=(1<<r.distbits)-1;e:do{x<15&&(I+=y[d++]<<x,x+=8,I+=y[d++]<<x,x+=8),b=p[I&D];t:for(;;){if(E=b>>>24,I>>>=E,x-=E,E=b>>>16&255,E===0)A[h++]=b&65535;else if(E&16){S=b&65535,E&=15,E&&(x<E&&(I+=y[d++]<<x,x+=8),S+=I&(1<<E)-1,I>>>=E,x-=E),x<15&&(I+=y[d++]<<x,x+=8,I+=y[d++]<<x,x+=8),b=g[I&C];i:for(;;){if(E=b>>>24,I>>>=E,x-=E,E=b>>>16&255,E&16){if(N=b&65535,E&=15,x<E&&(I+=y[d++]<<x,x+=8,x<E&&(I+=y[d++]<<x,x+=8)),N+=I&(1<<E)-1,N>u){n.msg="invalid distance too far back",r.mode=be;break e}if(I>>>=E,x-=E,E=h-v,N>E){if(E=N-E,E>k&&r.sane){n.msg="invalid distance too far back",r.mode=be;break e}if(m=0,o=_,T===0){if(m+=l-E,E<S){S-=E;do A[h++]=_[m++];while(--E);m=h-N,o=A}}else if(T<E){if(m+=l+T-E,E-=T,E<S){S-=E;do A[h++]=_[m++];while(--E);if(m=0,T<S){E=T,S-=E;do A[h++]=_[m++];while(--E);m=h-N,o=A}}}else if(m+=T-E,E<S){S-=E;do A[h++]=_[m++];while(--E);m=h-N,o=A}for(;S>2;)A[h++]=o[m++],A[h++]=o[m++],A[h++]=o[m++],S-=3;S&&(A[h++]=o[m++],S>1&&(A[h++]=o[m++]))}else{m=h-N;do A[h++]=A[m++],A[h++]=A[m++],A[h++]=A[m++],S-=3;while(S>2);S&&(A[h++]=A[m++],S>1&&(A[h++]=A[m++]))}}else if((E&64)===0){b=g[(b&65535)+(I&(1<<E)-1)];continue i}else{n.msg="invalid distance code",r.mode=be;break e}break}}else if((E&64)===0){b=p[(b&65535)+(I&(1<<E)-1)];continue t}else if(E&32){r.mode=yi;break e}else{n.msg="invalid literal/length code",r.mode=be;break e}break}}while(d<f&&h<w);S=x>>3,d-=S,x-=S<<3,I&=(1<<x)-1,n.next_in=d,n.next_out=h,n.avail_in=d<f?5+(f-d):5-(d-f),n.avail_out=h<w?257+(w-h):257-(h-w),r.hold=I,r.bits=x}});var ft=H((ga,rt)=>{"use strict";var tt=ce(),le=15,it=852,at=592,nt=0,Oe=1,ot=2,Oi=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],Ri=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],Bi=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],Fi=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];rt.exports=function(n,e,r,d,f,h,v,w){var u=w.bits,l=0,k=0,T=0,_=0,I=0,x=0,p=0,g=0,D=0,C=0,b,E,S,N,m,o=null,y=0,A,X=new tt.Buf16(le+1),te=new tt.Buf16(le+1),fe=null,Ee=0,L,q,ie;for(l=0;l<=le;l++)X[l]=0;for(k=0;k<d;k++)X[e[r+k]]++;for(I=u,_=le;_>=1&&X[_]===0;_--);if(I>_&&(I=_),_===0)return f[h++]=1<<24|64<<16|0,f[h++]=1<<24|64<<16|0,w.bits=1,0;for(T=1;T<_&&X[T]===0;T++);for(I<T&&(I=T),g=1,l=1;l<=le;l++)if(g<<=1,g-=X[l],g<0)return-1;if(g>0&&(n===nt||_!==1))return-1;for(te[1]=0,l=1;l<le;l++)te[l+1]=te[l]+X[l];for(k=0;k<d;k++)e[r+k]!==0&&(v[te[e[r+k]]++]=k);if(n===nt?(o=fe=v,A=19):n===Oe?(o=Oi,y-=257,fe=Ri,Ee-=257,A=256):(o=Bi,fe=Fi,A=-1),C=0,k=0,l=T,m=h,x=I,p=0,S=-1,D=1<<I,N=D-1,n===Oe&&D>it||n===ot&&D>at)return 1;for(;;){L=l-p,v[k]<A?(q=0,ie=v[k]):v[k]>A?(q=fe[Ee+v[k]],ie=o[y+v[k]]):(q=96,ie=0),b=1<<l-p,E=1<<x,T=E;do E-=b,f[m+(C>>p)+E]=L<<24|q<<16|ie|0;while(E!==0);for(b=1<<l-1;C&b;)b>>=1;if(b!==0?(C&=b-1,C+=b):C=0,k++,--X[l]===0){if(l===_)break;l=e[r+v[k]]}if(l>I&&(C&N)!==S){for(p===0&&(p=I),m+=T,x=l-p,g=1<<x;x+p<_&&(g-=X[x+p],!(g<=0));)x++,g<<=1;if(D+=1<<x,n===Oe&&D>it||n===ot&&D>at)return 1;S=C&N,f[S]=I<<24|x<<16|m-h|0}}return C!==0&&(f[m+C]=l-p<<24|64<<16|0),w.bits=I,0}});var Vt=H(j=>{"use strict";var z=ce(),Pe=Ke(),K=$e(),Li=et(),de=ft(),Ui=0,Rt=1,Bt=2,lt=4,Pi=5,ge=6,oe=0,Mi=1,Zi=2,W=-2,Ft=-3,Me=-4,Gi=-5,st=8,Lt=1,ut=2,ct=3,dt=4,ht=5,vt=6,_t=7,Et=8,Tt=9,bt=10,we=11,J=12,Re=13,gt=14,Be=15,xt=16,mt=17,wt=18,Nt=19,xe=20,me=21,At=22,pt=23,It=24,kt=25,Dt=26,Fe=27,St=28,Ct=29,F=30,Ze=31,Vi=32,Yi=852,Xi=592,Hi=15,zi=Hi;function yt(a){return(a>>>24&255)+(a>>>8&65280)+((a&65280)<<8)+((a&255)<<24)}function Wi(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new z.Buf16(320),this.work=new z.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function Ut(a){var n;return!a||!a.state?W:(n=a.state,a.total_in=a.total_out=n.total=0,a.msg="",n.wrap&&(a.adler=n.wrap&1),n.mode=Lt,n.last=0,n.havedict=0,n.dmax=32768,n.head=null,n.hold=0,n.bits=0,n.lencode=n.lendyn=new z.Buf32(Yi),n.distcode=n.distdyn=new z.Buf32(Xi),n.sane=1,n.back=-1,oe)}function Pt(a){var n;return!a||!a.state?W:(n=a.state,n.wsize=0,n.whave=0,n.wnext=0,Ut(a))}function Mt(a,n){var e,r;return!a||!a.state||(r=a.state,n<0?(e=0,n=-n):(e=(n>>4)+1,n<48&&(n&=15)),n&&(n<8||n>15))?W:(r.window!==null&&r.wbits!==n&&(r.window=null),r.wrap=e,r.wbits=n,Pt(a))}function Zt(a,n){var e,r;return a?(r=new Wi,a.state=r,r.window=null,e=Mt(a,n),e!==oe&&(a.state=null),e):W}function ji(a){return Zt(a,zi)}var Ot=!0,Le,Ue;function qi(a){if(Ot){var n;for(Le=new z.Buf32(512),Ue=new z.Buf32(32),n=0;n<144;)a.lens[n++]=8;for(;n<256;)a.lens[n++]=9;for(;n<280;)a.lens[n++]=7;for(;n<288;)a.lens[n++]=8;for(de(Rt,a.lens,0,288,Le,0,a.work,{bits:9}),n=0;n<32;)a.lens[n++]=5;de(Bt,a.lens,0,32,Ue,0,a.work,{bits:5}),Ot=!1}a.lencode=Le,a.lenbits=9,a.distcode=Ue,a.distbits=5}function Gt(a,n,e,r){var d,f=a.state;return f.window===null&&(f.wsize=1<<f.wbits,f.wnext=0,f.whave=0,f.window=new z.Buf8(f.wsize)),r>=f.wsize?(z.arraySet(f.window,n,e-f.wsize,f.wsize,0),f.wnext=0,f.whave=f.wsize):(d=f.wsize-f.wnext,d>r&&(d=r),z.arraySet(f.window,n,e-r,d,f.wnext),r-=d,r?(z.arraySet(f.window,n,e-r,r,0),f.wnext=r,f.whave=f.wsize):(f.wnext+=d,f.wnext===f.wsize&&(f.wnext=0),f.whave<f.wsize&&(f.whave+=d))),0}function Ki(a,n){var e,r,d,f,h,v,w,u,l,k,T,_,I,x,p=0,g,D,C,b,E,S,N,m,o=new z.Buf8(4),y,A,X=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!a||!a.state||!a.output||!a.input&&a.avail_in!==0)return W;e=a.state,e.mode===J&&(e.mode=Re),h=a.next_out,d=a.output,w=a.avail_out,f=a.next_in,r=a.input,v=a.avail_in,u=e.hold,l=e.bits,k=v,T=w,m=oe;e:for(;;)switch(e.mode){case Lt:if(e.wrap===0){e.mode=Re;break}for(;l<16;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}if(e.wrap&2&&u===35615){e.check=0,o[0]=u&255,o[1]=u>>>8&255,e.check=K(e.check,o,2,0),u=0,l=0,e.mode=ut;break}if(e.flags=0,e.head&&(e.head.done=!1),!(e.wrap&1)||(((u&255)<<8)+(u>>8))%31){a.msg="incorrect header check",e.mode=F;break}if((u&15)!==st){a.msg="unknown compression method",e.mode=F;break}if(u>>>=4,l-=4,N=(u&15)+8,e.wbits===0)e.wbits=N;else if(N>e.wbits){a.msg="invalid window size",e.mode=F;break}e.dmax=1<<N,a.adler=e.check=1,e.mode=u&512?bt:J,u=0,l=0;break;case ut:for(;l<16;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}if(e.flags=u,(e.flags&255)!==st){a.msg="unknown compression method",e.mode=F;break}if(e.flags&57344){a.msg="unknown header flags set",e.mode=F;break}e.head&&(e.head.text=u>>8&1),e.flags&512&&(o[0]=u&255,o[1]=u>>>8&255,e.check=K(e.check,o,2,0)),u=0,l=0,e.mode=ct;case ct:for(;l<32;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}e.head&&(e.head.time=u),e.flags&512&&(o[0]=u&255,o[1]=u>>>8&255,o[2]=u>>>16&255,o[3]=u>>>24&255,e.check=K(e.check,o,4,0)),u=0,l=0,e.mode=dt;case dt:for(;l<16;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}e.head&&(e.head.xflags=u&255,e.head.os=u>>8),e.flags&512&&(o[0]=u&255,o[1]=u>>>8&255,e.check=K(e.check,o,2,0)),u=0,l=0,e.mode=ht;case ht:if(e.flags&1024){for(;l<16;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}e.length=u,e.head&&(e.head.extra_len=u),e.flags&512&&(o[0]=u&255,o[1]=u>>>8&255,e.check=K(e.check,o,2,0)),u=0,l=0}else e.head&&(e.head.extra=null);e.mode=vt;case vt:if(e.flags&1024&&(_=e.length,_>v&&(_=v),_&&(e.head&&(N=e.head.extra_len-e.length,e.head.extra||(e.head.extra=new Array(e.head.extra_len)),z.arraySet(e.head.extra,r,f,_,N)),e.flags&512&&(e.check=K(e.check,r,_,f)),v-=_,f+=_,e.length-=_),e.length))break e;e.length=0,e.mode=_t;case _t:if(e.flags&2048){if(v===0)break e;_=0;do N=r[f+_++],e.head&&N&&e.length<65536&&(e.head.name+=String.fromCharCode(N));while(N&&_<v);if(e.flags&512&&(e.check=K(e.check,r,_,f)),v-=_,f+=_,N)break e}else e.head&&(e.head.name=null);e.length=0,e.mode=Et;case Et:if(e.flags&4096){if(v===0)break e;_=0;do N=r[f+_++],e.head&&N&&e.length<65536&&(e.head.comment+=String.fromCharCode(N));while(N&&_<v);if(e.flags&512&&(e.check=K(e.check,r,_,f)),v-=_,f+=_,N)break e}else e.head&&(e.head.comment=null);e.mode=Tt;case Tt:if(e.flags&512){for(;l<16;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}if(u!==(e.check&65535)){a.msg="header crc mismatch",e.mode=F;break}u=0,l=0}e.head&&(e.head.hcrc=e.flags>>9&1,e.head.done=!0),a.adler=e.check=0,e.mode=J;break;case bt:for(;l<32;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}a.adler=e.check=yt(u),u=0,l=0,e.mode=we;case we:if(e.havedict===0)return a.next_out=h,a.avail_out=w,a.next_in=f,a.avail_in=v,e.hold=u,e.bits=l,Zi;a.adler=e.check=1,e.mode=J;case J:if(n===Pi||n===ge)break e;case Re:if(e.last){u>>>=l&7,l-=l&7,e.mode=Fe;break}for(;l<3;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}switch(e.last=u&1,u>>>=1,l-=1,u&3){case 0:e.mode=gt;break;case 1:if(qi(e),e.mode=xe,n===ge){u>>>=2,l-=2;break e}break;case 2:e.mode=mt;break;case 3:a.msg="invalid block type",e.mode=F}u>>>=2,l-=2;break;case gt:for(u>>>=l&7,l-=l&7;l<32;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}if((u&65535)!==(u>>>16^65535)){a.msg="invalid stored block lengths",e.mode=F;break}if(e.length=u&65535,u=0,l=0,e.mode=Be,n===ge)break e;case Be:e.mode=xt;case xt:if(_=e.length,_){if(_>v&&(_=v),_>w&&(_=w),_===0)break e;z.arraySet(d,r,f,_,h),v-=_,f+=_,w-=_,h+=_,e.length-=_;break}e.mode=J;break;case mt:for(;l<14;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}if(e.nlen=(u&31)+257,u>>>=5,l-=5,e.ndist=(u&31)+1,u>>>=5,l-=5,e.ncode=(u&15)+4,u>>>=4,l-=4,e.nlen>286||e.ndist>30){a.msg="too many length or distance symbols",e.mode=F;break}e.have=0,e.mode=wt;case wt:for(;e.have<e.ncode;){for(;l<3;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}e.lens[X[e.have++]]=u&7,u>>>=3,l-=3}for(;e.have<19;)e.lens[X[e.have++]]=0;if(e.lencode=e.lendyn,e.lenbits=7,y={bits:e.lenbits},m=de(Ui,e.lens,0,19,e.lencode,0,e.work,y),e.lenbits=y.bits,m){a.msg="invalid code lengths set",e.mode=F;break}e.have=0,e.mode=Nt;case Nt:for(;e.have<e.nlen+e.ndist;){for(;p=e.lencode[u&(1<<e.lenbits)-1],g=p>>>24,D=p>>>16&255,C=p&65535,!(g<=l);){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}if(C<16)u>>>=g,l-=g,e.lens[e.have++]=C;else{if(C===16){for(A=g+2;l<A;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}if(u>>>=g,l-=g,e.have===0){a.msg="invalid bit length repeat",e.mode=F;break}N=e.lens[e.have-1],_=3+(u&3),u>>>=2,l-=2}else if(C===17){for(A=g+3;l<A;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}u>>>=g,l-=g,N=0,_=3+(u&7),u>>>=3,l-=3}else{for(A=g+7;l<A;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}u>>>=g,l-=g,N=0,_=11+(u&127),u>>>=7,l-=7}if(e.have+_>e.nlen+e.ndist){a.msg="invalid bit length repeat",e.mode=F;break}for(;_--;)e.lens[e.have++]=N}}if(e.mode===F)break;if(e.lens[256]===0){a.msg="invalid code -- missing end-of-block",e.mode=F;break}if(e.lenbits=9,y={bits:e.lenbits},m=de(Rt,e.lens,0,e.nlen,e.lencode,0,e.work,y),e.lenbits=y.bits,m){a.msg="invalid literal/lengths set",e.mode=F;break}if(e.distbits=6,e.distcode=e.distdyn,y={bits:e.distbits},m=de(Bt,e.lens,e.nlen,e.ndist,e.distcode,0,e.work,y),e.distbits=y.bits,m){a.msg="invalid distances set",e.mode=F;break}if(e.mode=xe,n===ge)break e;case xe:e.mode=me;case me:if(v>=6&&w>=258){a.next_out=h,a.avail_out=w,a.next_in=f,a.avail_in=v,e.hold=u,e.bits=l,Li(a,T),h=a.next_out,d=a.output,w=a.avail_out,f=a.next_in,r=a.input,v=a.avail_in,u=e.hold,l=e.bits,e.mode===J&&(e.back=-1);break}for(e.back=0;p=e.lencode[u&(1<<e.lenbits)-1],g=p>>>24,D=p>>>16&255,C=p&65535,!(g<=l);){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}if(D&&(D&240)===0){for(b=g,E=D,S=C;p=e.lencode[S+((u&(1<<b+E)-1)>>b)],g=p>>>24,D=p>>>16&255,C=p&65535,!(b+g<=l);){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}u>>>=b,l-=b,e.back+=b}if(u>>>=g,l-=g,e.back+=g,e.length=C,D===0){e.mode=Dt;break}if(D&32){e.back=-1,e.mode=J;break}if(D&64){a.msg="invalid literal/length code",e.mode=F;break}e.extra=D&15,e.mode=At;case At:if(e.extra){for(A=e.extra;l<A;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}e.length+=u&(1<<e.extra)-1,u>>>=e.extra,l-=e.extra,e.back+=e.extra}e.was=e.length,e.mode=pt;case pt:for(;p=e.distcode[u&(1<<e.distbits)-1],g=p>>>24,D=p>>>16&255,C=p&65535,!(g<=l);){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}if((D&240)===0){for(b=g,E=D,S=C;p=e.distcode[S+((u&(1<<b+E)-1)>>b)],g=p>>>24,D=p>>>16&255,C=p&65535,!(b+g<=l);){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}u>>>=b,l-=b,e.back+=b}if(u>>>=g,l-=g,e.back+=g,D&64){a.msg="invalid distance code",e.mode=F;break}e.offset=C,e.extra=D&15,e.mode=It;case It:if(e.extra){for(A=e.extra;l<A;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}e.offset+=u&(1<<e.extra)-1,u>>>=e.extra,l-=e.extra,e.back+=e.extra}if(e.offset>e.dmax){a.msg="invalid distance too far back",e.mode=F;break}e.mode=kt;case kt:if(w===0)break e;if(_=T-w,e.offset>_){if(_=e.offset-_,_>e.whave&&e.sane){a.msg="invalid distance too far back",e.mode=F;break}_>e.wnext?(_-=e.wnext,I=e.wsize-_):I=e.wnext-_,_>e.length&&(_=e.length),x=e.window}else x=d,I=h-e.offset,_=e.length;_>w&&(_=w),w-=_,e.length-=_;do d[h++]=x[I++];while(--_);e.length===0&&(e.mode=me);break;case Dt:if(w===0)break e;d[h++]=e.length,w--,e.mode=me;break;case Fe:if(e.wrap){for(;l<32;){if(v===0)break e;v--,u|=r[f++]<<l,l+=8}if(T-=w,a.total_out+=T,e.total+=T,T&&(a.adler=e.check=e.flags?K(e.check,d,T,h-T):Pe(e.check,d,T,h-T)),T=w,(e.flags?u:yt(u))!==e.check){a.msg="incorrect data check",e.mode=F;break}u=0,l=0}e.mode=St;case St:if(e.wrap&&e.flags){for(;l<32;){if(v===0)break e;v--,u+=r[f++]<<l,l+=8}if(u!==(e.total&4294967295)){a.msg="incorrect length check",e.mode=F;break}u=0,l=0}e.mode=Ct;case Ct:m=Mi;break e;case F:m=Ft;break e;case Ze:return Me;case Vi:default:return W}return a.next_out=h,a.avail_out=w,a.next_in=f,a.avail_in=v,e.hold=u,e.bits=l,(e.wsize||T!==a.avail_out&&e.mode<F&&(e.mode<Fe||n!==lt))&&Gt(a,a.output,a.next_out,T-a.avail_out)?(e.mode=Ze,Me):(k-=a.avail_in,T-=a.avail_out,a.total_in+=k,a.total_out+=T,e.total+=T,e.wrap&&T&&(a.adler=e.check=e.flags?K(e.check,d,T,a.next_out-T):Pe(e.check,d,T,a.next_out-T)),a.data_type=e.bits+(e.last?64:0)+(e.mode===J?128:0)+(e.mode===xe||e.mode===Be?256:0),(k===0&&T===0||n===lt)&&m===oe&&(m=Gi),m)}function Qi(a){if(!a||!a.state)return W;var n=a.state;return n.window&&(n.window=null),a.state=null,oe}function $i(a,n){var e;return!a||!a.state||(e=a.state,(e.wrap&2)===0)?W:(e.head=n,n.done=!1,oe)}function Ji(a,n){var e=n.length,r,d,f;return!a||!a.state||(r=a.state,r.wrap!==0&&r.mode!==we)?W:r.mode===we&&(d=1,d=Pe(d,n,e,0),d!==r.check)?Ft:(f=Gt(a,n,e,e),f?(r.mode=Ze,Me):(r.havedict=1,oe))}j.inflateReset=Pt;j.inflateReset2=Mt;j.inflateResetKeep=Ut;j.inflateInit=ji;j.inflateInit2=Zt;j.inflate=Ki;j.inflateEnd=Qi;j.inflateGetHeader=$i;j.inflateSetDictionary=Ji;j.inflateInfo="pako inflate (from Nodeca project)"});var zt=H(se=>{"use strict";var Ne=ce(),Yt=!0,Xt=!0;try{String.fromCharCode.apply(null,[0])}catch{Yt=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{Xt=!1}var he=new Ne.Buf8(256);for(ee=0;ee<256;ee++)he[ee]=ee>=252?6:ee>=248?5:ee>=240?4:ee>=224?3:ee>=192?2:1;var ee;he[254]=he[254]=1;se.string2buf=function(a){var n,e,r,d,f,h=a.length,v=0;for(d=0;d<h;d++)e=a.charCodeAt(d),(e&64512)===55296&&d+1<h&&(r=a.charCodeAt(d+1),(r&64512)===56320&&(e=65536+(e-55296<<10)+(r-56320),d++)),v+=e<128?1:e<2048?2:e<65536?3:4;for(n=new Ne.Buf8(v),f=0,d=0;f<v;d++)e=a.charCodeAt(d),(e&64512)===55296&&d+1<h&&(r=a.charCodeAt(d+1),(r&64512)===56320&&(e=65536+(e-55296<<10)+(r-56320),d++)),e<128?n[f++]=e:e<2048?(n[f++]=192|e>>>6,n[f++]=128|e&63):e<65536?(n[f++]=224|e>>>12,n[f++]=128|e>>>6&63,n[f++]=128|e&63):(n[f++]=240|e>>>18,n[f++]=128|e>>>12&63,n[f++]=128|e>>>6&63,n[f++]=128|e&63);return n};function Ht(a,n){if(n<65534&&(a.subarray&&Xt||!a.subarray&&Yt))return String.fromCharCode.apply(null,Ne.shrinkBuf(a,n));for(var e="",r=0;r<n;r++)e+=String.fromCharCode(a[r]);return e}se.buf2binstring=function(a){return Ht(a,a.length)};se.binstring2buf=function(a){for(var n=new Ne.Buf8(a.length),e=0,r=n.length;e<r;e++)n[e]=a.charCodeAt(e);return n};se.buf2string=function(a,n){var e,r,d,f,h=n||a.length,v=new Array(h*2);for(r=0,e=0;e<h;){if(d=a[e++],d<128){v[r++]=d;continue}if(f=he[d],f>4){v[r++]=65533,e+=f-1;continue}for(d&=f===2?31:f===3?15:7;f>1&&e<h;)d=d<<6|a[e++]&63,f--;if(f>1){v[r++]=65533;continue}d<65536?v[r++]=d:(d-=65536,v[r++]=55296|d>>10&1023,v[r++]=56320|d&1023)}return Ht(v,r)};se.utf8border=function(a,n){var e;for(n=n||a.length,n>a.length&&(n=a.length),e=n-1;e>=0&&(a[e]&192)===128;)e--;return e<0||e===0?n:e+he[a[e]]>n?e:n}});var jt=H((wa,Wt)=>{"use strict";Wt.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}});var Kt=H((Na,qt)=>{"use strict";qt.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}});var $t=H((Aa,Qt)=>{"use strict";function ea(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}Qt.exports=ea});var ei=H((pa,Jt)=>{"use strict";function ta(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}Jt.exports=ta});var ii=H(_e=>{"use strict";var ue=Vt(),ve=ce(),Ae=zt(),P=jt(),Ge=Kt(),ia=$t(),aa=ei(),ti=Object.prototype.toString;function re(a){if(!(this instanceof re))return new re(a);this.options=ve.assign({chunkSize:16384,windowBits:0,to:""},a||{});var n=this.options;n.raw&&n.windowBits>=0&&n.windowBits<16&&(n.windowBits=-n.windowBits,n.windowBits===0&&(n.windowBits=-15)),n.windowBits>=0&&n.windowBits<16&&!(a&&a.windowBits)&&(n.windowBits+=32),n.windowBits>15&&n.windowBits<48&&(n.windowBits&15)===0&&(n.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new ia,this.strm.avail_out=0;var e=ue.inflateInit2(this.strm,n.windowBits);if(e!==P.Z_OK)throw new Error(Ge[e]);if(this.header=new aa,ue.inflateGetHeader(this.strm,this.header),n.dictionary&&(typeof n.dictionary=="string"?n.dictionary=Ae.string2buf(n.dictionary):ti.call(n.dictionary)==="[object ArrayBuffer]"&&(n.dictionary=new Uint8Array(n.dictionary)),n.raw&&(e=ue.inflateSetDictionary(this.strm,n.dictionary),e!==P.Z_OK)))throw new Error(Ge[e])}re.prototype.push=function(a,n){var e=this.strm,r=this.options.chunkSize,d=this.options.dictionary,f,h,v,w,u,l=!1;if(this.ended)return!1;h=n===~~n?n:n===!0?P.Z_FINISH:P.Z_NO_FLUSH,typeof a=="string"?e.input=Ae.binstring2buf(a):ti.call(a)==="[object ArrayBuffer]"?e.input=new Uint8Array(a):e.input=a,e.next_in=0,e.avail_in=e.input.length;do{if(e.avail_out===0&&(e.output=new ve.Buf8(r),e.next_out=0,e.avail_out=r),f=ue.inflate(e,P.Z_NO_FLUSH),f===P.Z_NEED_DICT&&d&&(f=ue.inflateSetDictionary(this.strm,d)),f===P.Z_BUF_ERROR&&l===!0&&(f=P.Z_OK,l=!1),f!==P.Z_STREAM_END&&f!==P.Z_OK)return this.onEnd(f),this.ended=!0,!1;e.next_out&&(e.avail_out===0||f===P.Z_STREAM_END||e.avail_in===0&&(h===P.Z_FINISH||h===P.Z_SYNC_FLUSH))&&(this.options.to==="string"?(v=Ae.utf8border(e.output,e.next_out),w=e.next_out-v,u=Ae.buf2string(e.output,v),e.next_out=w,e.avail_out=r-w,w&&ve.arraySet(e.output,e.output,v,w,0),this.onData(u)):this.onData(ve.shrinkBuf(e.output,e.next_out))),e.avail_in===0&&e.avail_out===0&&(l=!0)}while((e.avail_in>0||e.avail_out===0)&&f!==P.Z_STREAM_END);return f===P.Z_STREAM_END&&(h=P.Z_FINISH),h===P.Z_FINISH?(f=ue.inflateEnd(this.strm),this.onEnd(f),this.ended=!0,f===P.Z_OK):(h===P.Z_SYNC_FLUSH&&(this.onEnd(P.Z_OK),e.avail_out=0),!0)};re.prototype.onData=function(a){this.chunks.push(a)};re.prototype.onEnd=function(a){a===P.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=ve.flattenChunks(this.chunks)),this.chunks=[],this.err=a,this.msg=this.strm.msg};function Ve(a,n){var e=new re(n);if(e.push(a,!0),e.err)throw e.msg||Ge[e.err];return e.result}function na(a,n){return n=n||{},n.raw=!0,Ve(a,n)}_e.Inflate=re;_e.inflate=Ve;_e.inflateRaw=na;_e.ungzip=Ve});var ai=H(pe=>{(function(a){a.parser=function(i,t){return new e(i,t)},a.SAXParser=e,a.SAXStream=l,a.createStream=w,a.MAX_BUFFER_LENGTH=64*1024;var n=["comment","sgmlDecl","textNode","tagName","doctype","procInstName","procInstBody","entity","attribName","attribValue","cdata","script"];a.EVENTS=["text","processinginstruction","sgmldeclaration","doctype","comment","opentagstart","attribute","opentag","closetag","opencdata","cdata","closecdata","error","end","ready","script","opennamespace","closenamespace"];function e(i,t){if(!(this instanceof e))return new e(i,t);var c=this;d(c),c.q=c.c="",c.bufferCheckPosition=a.MAX_BUFFER_LENGTH,c.encoding=null,c.opt=t||{},c.opt.lowercase=c.opt.lowercase||c.opt.lowercasetags,c.looseCase=c.opt.lowercase?"toLowerCase":"toUpperCase",c.opt.maxEntityCount=c.opt.maxEntityCount||512,c.opt.maxEntityDepth=c.opt.maxEntityDepth||4,c.entityCount=c.entityDepth=0,c.tags=[],c.closed=c.closedRoot=c.sawRoot=!1,c.tag=c.error=null,c.strict=!!i,c.noscript=!!(i||c.opt.noscript),c.state=o.BEGIN,c.strictEntities=c.opt.strictEntities,c.ENTITIES=c.strictEntities?Object.create(a.XML_ENTITIES):Object.create(a.ENTITIES),c.attribList=[],c.opt.xmlns&&(c.ns=Object.create(x)),c.opt.unquotedAttributeValues===void 0&&(c.opt.unquotedAttributeValues=!i),c.trackPosition=c.opt.position!==!1,c.trackPosition&&(c.position=c.line=c.column=0),A(c,"onready")}Object.create||(Object.create=function(i){function t(){}t.prototype=i;var c=new t;return c}),Object.keys||(Object.keys=function(i){var t=[];for(var c in i)i.hasOwnProperty(c)&&t.push(c);return t});function r(i){for(var t=Math.max(a.MAX_BUFFER_LENGTH,10),c=0,s=0,O=n.length;s<O;s++){var U=i[n[s]].length;if(U>t)switch(n[s]){case"textNode":q(i);break;case"cdata":L(i,"oncdata",i.cdata),i.cdata="";break;case"script":L(i,"onscript",i.script),i.script="";break;default:ae(i,"Max buffer length exceeded: "+n[s])}c=Math.max(c,U)}var M=a.MAX_BUFFER_LENGTH-c;i.bufferCheckPosition=M+i.position}function d(i){for(var t=0,c=n.length;t<c;t++)i[n[t]]=""}function f(i){q(i),i.cdata!==""&&(L(i,"oncdata",i.cdata),i.cdata=""),i.script!==""&&(L(i,"onscript",i.script),i.script="")}e.prototype={end:function(){Ye(this)},write:hi,resume:function(){return this.error=null,this},close:function(){return this.write(null)},flush:function(){f(this)}};var h;try{h=xi("stream").Stream}catch{h=function(){}}h||(h=function(){});var v=a.EVENTS.filter(function(i){return i!=="error"&&i!=="end"});function w(i,t){return new l(i,t)}function u(i,t){if(i.length>=2){if(i[0]===255&&i[1]===254)return"utf-16le";if(i[0]===254&&i[1]===255)return"utf-16be"}return i.length>=3&&i[0]===239&&i[1]===187&&i[2]===191?"utf8":i.length>=4?i[0]===60&&i[1]===0&&i[2]===63&&i[3]===0?"utf-16le":i[0]===0&&i[1]===60&&i[2]===0&&i[3]===63?"utf-16be":"utf8":t?"utf8":null}function l(i,t){if(!(this instanceof l))return new l(i,t);h.apply(this),this._parser=new e(i,t),this.writable=!0,this.readable=!0;var c=this;this._parser.onend=function(){c.emit("end")},this._parser.onerror=function(s){c.emit("error",s),c._parser.error=null},this._decoder=null,this._decoderBuffer=null,v.forEach(function(s){Object.defineProperty(c,"on"+s,{get:function(){return c._parser["on"+s]},set:function(O){if(!O)return c.removeAllListeners(s),c._parser["on"+s]=O,O;c.on(s,O)},enumerable:!0,configurable:!1})})}l.prototype=Object.create(h.prototype,{constructor:{value:l}}),l.prototype._decodeBuffer=function(i,t){if(this._decoderBuffer&&(i=Buffer.concat([this._decoderBuffer,i]),this._decoderBuffer=null),!this._decoder){var c=u(i,t);if(!c)return this._decoderBuffer=i,"";this._parser.encoding=c,this._decoder=new TextDecoder(c)}return this._decoder.decode(i,{stream:!t})},l.prototype.write=function(i){if(typeof Buffer=="function"&&typeof Buffer.isBuffer=="function"&&Buffer.isBuffer(i))i=this._decodeBuffer(i,!1);else if(this._decoderBuffer){var t=this._decodeBuffer(Buffer.alloc(0),!0);t&&(this._parser.write(t),this.emit("data",t))}return this._parser.write(i.toString()),this.emit("data",i),!0},l.prototype.end=function(i){if(i&&i.length&&this.write(i),this._decoderBuffer){var t=this._decodeBuffer(Buffer.alloc(0),!0);t&&(this._parser.write(t),this.emit("data",t))}else if(this._decoder){var c=this._decoder.decode();c&&(this._parser.write(c),this.emit("data",c))}return this._parser.end(),!0},l.prototype.on=function(i,t){var c=this;return!c._parser["on"+i]&&v.indexOf(i)!==-1&&(c._parser["on"+i]=function(){var s=arguments.length===1?[arguments[0]]:Array.apply(null,arguments);s.splice(0,0,i),c.emit.apply(c,s)}),h.prototype.on.call(c,i,t)};var k=/^\[CDATA\[$/i,T=/^DOCTYPE$/i,_="http://www.w3.org/XML/1998/namespace",I="http://www.w3.org/2000/xmlns/",x={xml:_,xmlns:I},p=/[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,g=/[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/,D=/[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,C=/[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;function b(i){return i===" "||i===`
`||i==="\r"||i==="	"}function E(i){return i==='"'||i==="'"}function S(i){return i===">"||b(i)}function N(i,t){return i.test(t)}function m(i,t){return!N(i,t)}var o=0;a.STATE={BEGIN:o++,BEGIN_WHITESPACE:o++,TEXT:o++,TEXT_ENTITY:o++,OPEN_WAKA:o++,SGML_DECL:o++,SGML_DECL_QUOTED:o++,DOCTYPE:o++,DOCTYPE_QUOTED:o++,DOCTYPE_DTD:o++,DOCTYPE_DTD_QUOTED:o++,COMMENT_STARTING:o++,COMMENT:o++,COMMENT_ENDING:o++,COMMENT_ENDED:o++,CDATA:o++,CDATA_ENDING:o++,CDATA_ENDING_2:o++,PROC_INST:o++,PROC_INST_BODY:o++,PROC_INST_ENDING:o++,OPEN_TAG:o++,OPEN_TAG_SLASH:o++,ATTRIB:o++,ATTRIB_NAME:o++,ATTRIB_NAME_SAW_WHITE:o++,ATTRIB_VALUE:o++,ATTRIB_VALUE_QUOTED:o++,ATTRIB_VALUE_CLOSED:o++,ATTRIB_VALUE_UNQUOTED:o++,ATTRIB_VALUE_ENTITY_Q:o++,ATTRIB_VALUE_ENTITY_U:o++,CLOSE_TAG:o++,CLOSE_TAG_SAW_WHITE:o++,SCRIPT:o++,SCRIPT_ENDING:o++},a.XML_ENTITIES=Object.assign(Object.create(null),{amp:"&",gt:">",lt:"<",quot:'"',apos:"'"}),a.ENTITIES=Object.assign(Object.create(null),{amp:"&",gt:">",lt:"<",quot:'"',apos:"'",AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,aelig:230,agrave:224,aring:229,atilde:227,auml:228,ccedil:231,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,iacute:237,icirc:238,igrave:236,iuml:239,ntilde:241,oacute:243,ocirc:244,ograve:242,oslash:248,otilde:245,ouml:246,szlig:223,thorn:254,uacute:250,ucirc:251,ugrave:249,uuml:252,yacute:253,yuml:255,copy:169,reg:174,nbsp:160,iexcl:161,cent:162,pound:163,curren:164,yen:165,brvbar:166,sect:167,uml:168,ordf:170,laquo:171,not:172,shy:173,macr:175,deg:176,plusmn:177,sup1:185,sup2:178,sup3:179,acute:180,micro:181,para:182,middot:183,cedil:184,ordm:186,raquo:187,frac14:188,frac12:189,frac34:190,iquest:191,times:215,divide:247,OElig:338,oelig:339,Scaron:352,scaron:353,Yuml:376,fnof:402,circ:710,tilde:732,Alpha:913,Beta:914,Gamma:915,Delta:916,Epsilon:917,Zeta:918,Eta:919,Theta:920,Iota:921,Kappa:922,Lambda:923,Mu:924,Nu:925,Xi:926,Omicron:927,Pi:928,Rho:929,Sigma:931,Tau:932,Upsilon:933,Phi:934,Chi:935,Psi:936,Omega:937,alpha:945,beta:946,gamma:947,delta:948,epsilon:949,zeta:950,eta:951,theta:952,iota:953,kappa:954,lambda:955,mu:956,nu:957,xi:958,omicron:959,pi:960,rho:961,sigmaf:962,sigma:963,tau:964,upsilon:965,phi:966,chi:967,psi:968,omega:969,thetasym:977,upsih:978,piv:982,ensp:8194,emsp:8195,thinsp:8201,zwnj:8204,zwj:8205,lrm:8206,rlm:8207,ndash:8211,mdash:8212,lsquo:8216,rsquo:8217,sbquo:8218,ldquo:8220,rdquo:8221,bdquo:8222,dagger:8224,Dagger:8225,bull:8226,hellip:8230,permil:8240,prime:8242,Prime:8243,lsaquo:8249,rsaquo:8250,oline:8254,frasl:8260,euro:8364,image:8465,weierp:8472,real:8476,trade:8482,alefsym:8501,larr:8592,uarr:8593,rarr:8594,darr:8595,harr:8596,crarr:8629,lArr:8656,uArr:8657,rArr:8658,dArr:8659,hArr:8660,forall:8704,part:8706,exist:8707,empty:8709,nabla:8711,isin:8712,notin:8713,ni:8715,prod:8719,sum:8721,minus:8722,lowast:8727,radic:8730,prop:8733,infin:8734,ang:8736,and:8743,or:8744,cap:8745,cup:8746,int:8747,there4:8756,sim:8764,cong:8773,asymp:8776,ne:8800,equiv:8801,le:8804,ge:8805,sub:8834,sup:8835,nsub:8836,sube:8838,supe:8839,oplus:8853,otimes:8855,perp:8869,sdot:8901,lceil:8968,rceil:8969,lfloor:8970,rfloor:8971,lang:9001,rang:9002,loz:9674,spades:9824,clubs:9827,hearts:9829,diams:9830}),Object.keys(a.ENTITIES).forEach(function(i){var t=a.ENTITIES[i],c=typeof t=="number"?String.fromCharCode(t):t;a.ENTITIES[i]=c});for(var y in a.STATE)a.STATE[a.STATE[y]]=y;o=a.STATE;function A(i,t,c){i[t]&&i[t](c)}function X(i){var t=i&&i.match(/(?:^|\s)encoding\s*=\s*(['"])([^'"]+)\1/i);return t?t[2]:null}function te(i){return i?i.toLowerCase().replace(/[^a-z0-9]/g,""):null}function fe(i,t){let c=te(i),s=te(t);return!c||!s?!0:s==="utf16"?c==="utf16le"||c==="utf16be":c===s}function Ee(i,t){if(!(!i.strict||!i.encoding||!t||t.name!=="xml")){var c=X(t.body);c&&!fe(i.encoding,c)&&R(i,"XML declaration encoding "+c+" does not match detected stream encoding "+i.encoding.toUpperCase())}}function L(i,t,c){i.textNode&&q(i),A(i,t,c)}function q(i){i.textNode=ie(i.opt,i.textNode),i.textNode&&A(i,"ontext",i.textNode),i.textNode=""}function ie(i,t){return i.trim&&(t=t.trim()),i.normalize&&(t=t.replace(/\s+/g," ")),t}function ae(i,t){return q(i),i.trackPosition&&(t+=`
Line: `+i.line+`
Column: `+i.column+`
Char: `+i.c),t=new Error(t),i.error=t,A(i,"onerror",t),i}function Ye(i){return i.sawRoot&&!i.closedRoot&&R(i,"Unclosed root tag"),i.state!==o.BEGIN&&i.state!==o.BEGIN_WHITESPACE&&i.state!==o.TEXT&&ae(i,"Unexpected end"),q(i),i.c="",i.closed=!0,A(i,"onend"),e.call(i,i.strict,i.opt),i}function R(i,t){if(typeof i!="object"||!(i instanceof e))throw new Error("bad call to strictFail");i.strict&&ae(i,t)}function ui(i){i.strict||(i.tagName=i.tagName[i.looseCase]());var t=i.tags[i.tags.length-1]||i,c=i.tag={name:i.tagName,attributes:{}};i.opt.xmlns&&(c.ns=t.ns),i.attribList.length=0,L(i,"onopentagstart",c)}function ke(i,t){var c=i.indexOf(":"),s=c<0?["",i]:i.split(":"),O=s[0],U=s[1];return t&&i==="xmlns"&&(O="xmlns",U=""),{prefix:O,local:U}}function De(i){if(i.strict||(i.attribName=i.attribName[i.looseCase]()),i.attribList.indexOf(i.attribName)!==-1||i.tag.attributes.hasOwnProperty(i.attribName)){i.attribName=i.attribValue="";return}if(i.opt.xmlns){var t=ke(i.attribName,!0),c=t.prefix,s=t.local;if(c==="xmlns")if(s==="xml"&&i.attribValue!==_)R(i,"xml: prefix must be bound to "+_+`
Actual: `+i.attribValue);else if(s==="xmlns"&&i.attribValue!==I)R(i,"xmlns: prefix must be bound to "+I+`
Actual: `+i.attribValue);else{var O=i.tag,U=i.tags[i.tags.length-1]||i;O.ns===U.ns&&(O.ns=Object.create(U.ns)),O.ns[s]=i.attribValue}i.attribList.push([i.attribName,i.attribValue])}else i.tag.attributes[i.attribName]=i.attribValue,L(i,"onattribute",{name:i.attribName,value:i.attribValue});i.attribName=i.attribValue=""}function ne(i,t){if(i.opt.xmlns){var c=i.tag,s=ke(i.tagName);c.prefix=s.prefix,c.local=s.local,c.uri=c.ns[s.prefix]||"",c.prefix&&!c.uri&&(R(i,"Unbound namespace prefix: "+JSON.stringify(i.tagName)),c.uri=s.prefix);var O=i.tags[i.tags.length-1]||i;c.ns&&O.ns!==c.ns&&Object.keys(c.ns).forEach(function(ze){L(i,"onopennamespace",{prefix:ze,uri:c.ns[ze]})});for(var U=0,M=i.attribList.length;U<M;U++){var V=i.attribList[U],Y=V[0],Q=V[1],Z=ke(Y,!0),$=Z.prefix,vi=Z.local,He=$===""?"":c.ns[$]||"",ye={name:Y,value:Q,prefix:$,local:vi,uri:He};$&&$!=="xmlns"&&!He&&(R(i,"Unbound namespace prefix: "+JSON.stringify($)),ye.uri=$),i.tag.attributes[Y]=ye,L(i,"onattribute",ye)}i.attribList.length=0}i.tag.isSelfClosing=!!t,i.sawRoot=!0,i.tags.push(i.tag),L(i,"onopentag",i.tag),t||(!i.noscript&&i.tagName.toLowerCase()==="script"?i.state=o.SCRIPT:i.state=o.TEXT,i.tag=null,i.tagName=""),i.attribName=i.attribValue="",i.attribList.length=0}function Se(i){if(!i.tagName){R(i,"Weird empty close tag."),i.textNode+="</>",i.state=o.TEXT;return}if(i.script){if(i.tagName!=="script"){i.script+="</"+i.tagName+">",i.tagName="",i.state=o.SCRIPT;return}L(i,"onscript",i.script),i.script=""}var t=i.tags.length,c=i.tagName;i.strict||(c=c[i.looseCase]());for(var s=c;t--;){var O=i.tags[t];if(O.name!==s)R(i,"Unexpected close tag");else break}if(t<0){R(i,"Unmatched closing tag: "+i.tagName),i.textNode+="</"+i.tagName+">",i.state=o.TEXT;return}i.tagName=c;for(var U=i.tags.length;U-- >t;){var M=i.tag=i.tags.pop();i.tagName=i.tag.name,L(i,"onclosetag",i.tagName);var V={};for(var Y in M.ns)V[Y]=M.ns[Y];var Q=i.tags[i.tags.length-1]||i;i.opt.xmlns&&M.ns!==Q.ns&&Object.keys(M.ns).forEach(function(Z){var $=M.ns[Z];L(i,"onclosenamespace",{prefix:Z,uri:$})})}t===0&&(i.closedRoot=!0),i.tagName=i.attribValue=i.attribName="",i.attribList.length=0,i.state=o.TEXT}function ci(i){var t=i.entity,c=t.toLowerCase(),s,O="";return i.ENTITIES[t]?i.ENTITIES[t]:i.ENTITIES[c]?i.ENTITIES[c]:(t=c,t.charAt(0)==="#"&&(t.charAt(1)==="x"?(t=t.slice(2),s=parseInt(t,16),O=s.toString(16)):(t=t.slice(1),s=parseInt(t,10),O=s.toString(10))),t=t.replace(/^0+/,""),isNaN(s)||O.toLowerCase()!==t||s<0||s>1114111||!di(s)?(R(i,"Invalid character entity"),"&"+i.entity+";"):String.fromCodePoint(s))}function di(i){return i===9||i===10||i===13||i>=32&&i<=55295||i>=57344&&i<=65533||i>=65536&&i<=1114111}function Xe(i,t){t==="<"?(i.state=o.OPEN_WAKA,i.startTagPosition=i.position):b(t)||(R(i,"Non-whitespace before first tag."),i.textNode=t,i.state=o.TEXT)}function Ce(i,t){var c="";return t<i.length&&(c=i.charAt(t)),c}function hi(i){var t=this;if(this.error)throw this.error;if(t.closed)return ae(t,"Cannot write after close. Assign an onready handler.");if(i===null)return Ye(t);typeof i=="object"&&(i=i.toString());for(var c=0,s="";s=Ce(i,c++),t.c=s,!!s;)switch(t.trackPosition&&(t.position++,s===`
`?(t.line++,t.column=0):t.column++),t.state){case o.BEGIN:if(t.state=o.BEGIN_WHITESPACE,s==="\uFEFF")continue;Xe(t,s);continue;case o.BEGIN_WHITESPACE:Xe(t,s);continue;case o.TEXT:if(t.sawRoot&&!t.closedRoot){for(var U=c-1;s&&s!=="<"&&s!=="&";)s=Ce(i,c++),s&&t.trackPosition&&(t.position++,s===`
`?(t.line++,t.column=0):t.column++);t.textNode+=i.substring(U,c-1)}s==="<"&&!(t.sawRoot&&t.closedRoot&&!t.strict)?(t.state=o.OPEN_WAKA,t.startTagPosition=t.position):(!b(s)&&(!t.sawRoot||t.closedRoot)&&R(t,"Text data outside of root node."),s==="&"?t.state=o.TEXT_ENTITY:t.textNode+=s);continue;case o.SCRIPT:s==="<"?t.state=o.SCRIPT_ENDING:t.script+=s;continue;case o.SCRIPT_ENDING:s==="/"?t.state=o.CLOSE_TAG:(t.script+="<"+s,t.state=o.SCRIPT);continue;case o.OPEN_WAKA:if(s==="!")t.state=o.SGML_DECL,t.sgmlDecl="";else if(!b(s))if(N(p,s))t.state=o.OPEN_TAG,t.tagName=s;else if(s==="/")t.state=o.CLOSE_TAG,t.tagName="";else if(s==="?")t.state=o.PROC_INST,t.procInstName=t.procInstBody="";else{if(R(t,"Unencoded <"),t.startTagPosition+1<t.position){var O=t.position-t.startTagPosition;s=new Array(O).join(" ")+s}t.textNode+="<"+s,t.state=o.TEXT}continue;case o.SGML_DECL:if(t.sgmlDecl+s==="--"){t.state=o.COMMENT,t.comment="",t.sgmlDecl="";continue}t.doctype&&t.doctype!==!0&&t.sgmlDecl?(t.state=o.DOCTYPE_DTD,t.doctype+="<!"+t.sgmlDecl+s,t.sgmlDecl=""):k.test(t.sgmlDecl+s)?(L(t,"onopencdata"),t.state=o.CDATA,t.sgmlDecl="",t.cdata=""):T.test(t.sgmlDecl+s)?(t.state=o.DOCTYPE,(t.doctype||t.sawRoot)&&R(t,"Inappropriately located doctype declaration"),t.doctype="",t.sgmlDecl=""):s===">"?(L(t,"onsgmldeclaration",t.sgmlDecl),t.sgmlDecl="",t.state=o.TEXT):(E(s)&&(t.state=o.SGML_DECL_QUOTED),t.sgmlDecl+=s);continue;case o.SGML_DECL_QUOTED:s===t.q&&(t.state=o.SGML_DECL,t.q=""),t.sgmlDecl+=s;continue;case o.DOCTYPE:s===">"?(t.state=o.TEXT,L(t,"ondoctype",t.doctype),t.doctype=!0):(t.doctype+=s,s==="["?t.state=o.DOCTYPE_DTD:E(s)&&(t.state=o.DOCTYPE_QUOTED,t.q=s));continue;case o.DOCTYPE_QUOTED:t.doctype+=s,s===t.q&&(t.q="",t.state=o.DOCTYPE);continue;case o.DOCTYPE_DTD:s==="]"?(t.doctype+=s,t.state=o.DOCTYPE):s==="<"?(t.state=o.OPEN_WAKA,t.startTagPosition=t.position):E(s)?(t.doctype+=s,t.state=o.DOCTYPE_DTD_QUOTED,t.q=s):t.doctype+=s;continue;case o.DOCTYPE_DTD_QUOTED:t.doctype+=s,s===t.q&&(t.state=o.DOCTYPE_DTD,t.q="");continue;case o.COMMENT:s==="-"?t.state=o.COMMENT_ENDING:t.comment+=s;continue;case o.COMMENT_ENDING:s==="-"?(t.state=o.COMMENT_ENDED,t.comment=ie(t.opt,t.comment),t.comment&&L(t,"oncomment",t.comment),t.comment=""):(t.comment+="-"+s,t.state=o.COMMENT);continue;case o.COMMENT_ENDED:s!==">"?(R(t,"Malformed comment"),t.comment+="--"+s,t.state=o.COMMENT):t.doctype&&t.doctype!==!0?t.state=o.DOCTYPE_DTD:t.state=o.TEXT;continue;case o.CDATA:for(var U=c-1;s&&s!=="]";)s=Ce(i,c++),s&&t.trackPosition&&(t.position++,s===`
`?(t.line++,t.column=0):t.column++);t.cdata+=i.substring(U,c-1),s==="]"&&(t.state=o.CDATA_ENDING);continue;case o.CDATA_ENDING:s==="]"?t.state=o.CDATA_ENDING_2:(t.cdata+="]"+s,t.state=o.CDATA);continue;case o.CDATA_ENDING_2:s===">"?(t.cdata&&L(t,"oncdata",t.cdata),L(t,"onclosecdata"),t.cdata="",t.state=o.TEXT):s==="]"?t.cdata+="]":(t.cdata+="]]"+s,t.state=o.CDATA);continue;case o.PROC_INST:s==="?"?t.state=o.PROC_INST_ENDING:b(s)?t.state=o.PROC_INST_BODY:t.procInstName+=s;continue;case o.PROC_INST_BODY:if(!t.procInstBody&&b(s))continue;s==="?"?t.state=o.PROC_INST_ENDING:t.procInstBody+=s;continue;case o.PROC_INST_ENDING:if(s===">"){let Q={name:t.procInstName,body:t.procInstBody};Ee(t,Q),L(t,"onprocessinginstruction",Q),t.procInstName=t.procInstBody="",t.state=o.TEXT}else t.procInstBody+="?"+s,t.state=o.PROC_INST_BODY;continue;case o.OPEN_TAG:N(g,s)?t.tagName+=s:(ui(t),s===">"?ne(t):s==="/"?t.state=o.OPEN_TAG_SLASH:(b(s)||R(t,"Invalid character in tag name"),t.state=o.ATTRIB));continue;case o.OPEN_TAG_SLASH:s===">"?(ne(t,!0),Se(t)):(R(t,"Forward-slash in opening tag not followed by >"),t.state=o.ATTRIB);continue;case o.ATTRIB:if(b(s))continue;s===">"?ne(t):s==="/"?t.state=o.OPEN_TAG_SLASH:N(p,s)?(t.attribName=s,t.attribValue="",t.state=o.ATTRIB_NAME):R(t,"Invalid attribute name");continue;case o.ATTRIB_NAME:s==="="?t.state=o.ATTRIB_VALUE:s===">"?(R(t,"Attribute without value"),t.attribValue=t.attribName,De(t),ne(t)):b(s)?t.state=o.ATTRIB_NAME_SAW_WHITE:N(g,s)?t.attribName+=s:R(t,"Invalid attribute name");continue;case o.ATTRIB_NAME_SAW_WHITE:if(s==="=")t.state=o.ATTRIB_VALUE;else{if(b(s))continue;R(t,"Attribute without value"),t.tag.attributes[t.attribName]="",t.attribValue="",L(t,"onattribute",{name:t.attribName,value:""}),t.attribName="",s===">"?ne(t):N(p,s)?(t.attribName=s,t.state=o.ATTRIB_NAME):(R(t,"Invalid attribute name"),t.state=o.ATTRIB)}continue;case o.ATTRIB_VALUE:if(b(s))continue;E(s)?(t.q=s,t.state=o.ATTRIB_VALUE_QUOTED):(t.opt.unquotedAttributeValues||ae(t,"Unquoted attribute value"),t.state=o.ATTRIB_VALUE_UNQUOTED,t.attribValue=s);continue;case o.ATTRIB_VALUE_QUOTED:if(s!==t.q){s==="&"?t.state=o.ATTRIB_VALUE_ENTITY_Q:t.attribValue+=s;continue}De(t),t.q="",t.state=o.ATTRIB_VALUE_CLOSED;continue;case o.ATTRIB_VALUE_CLOSED:b(s)?t.state=o.ATTRIB:s===">"?ne(t):s==="/"?t.state=o.OPEN_TAG_SLASH:N(p,s)?(R(t,"No whitespace between attributes"),t.attribName=s,t.attribValue="",t.state=o.ATTRIB_NAME):R(t,"Invalid attribute name");continue;case o.ATTRIB_VALUE_UNQUOTED:if(!S(s)){s==="&"?t.state=o.ATTRIB_VALUE_ENTITY_U:t.attribValue+=s;continue}De(t),s===">"?ne(t):t.state=o.ATTRIB;continue;case o.CLOSE_TAG:if(t.tagName)s===">"?Se(t):N(g,s)?t.tagName+=s:t.script?(t.script+="</"+t.tagName+s,t.tagName="",t.state=o.SCRIPT):(b(s)||R(t,"Invalid tagname in closing tag"),t.state=o.CLOSE_TAG_SAW_WHITE);else{if(b(s))continue;m(p,s)?t.script?(t.script+="</"+s,t.state=o.SCRIPT):R(t,"Invalid tagname in closing tag."):t.tagName=s}continue;case o.CLOSE_TAG_SAW_WHITE:if(b(s))continue;s===">"?Se(t):R(t,"Invalid characters in closing tag");continue;case o.TEXT_ENTITY:case o.ATTRIB_VALUE_ENTITY_Q:case o.ATTRIB_VALUE_ENTITY_U:var M,V;switch(t.state){case o.TEXT_ENTITY:M=o.TEXT,V="textNode";break;case o.ATTRIB_VALUE_ENTITY_Q:M=o.ATTRIB_VALUE_QUOTED,V="attribValue";break;case o.ATTRIB_VALUE_ENTITY_U:M=o.ATTRIB_VALUE_UNQUOTED,V="attribValue";break}if(s===";"){var Y=ci(t);t.opt.unparsedEntities&&!Object.values(a.XML_ENTITIES).includes(Y)?((t.entityCount+=1)>t.opt.maxEntityCount&&ae(t,"Parsed entity count exceeds max entity count"),(t.entityDepth+=1)>t.opt.maxEntityDepth&&ae(t,"Parsed entity depth exceeds max entity depth"),t.entity="",t.state=M,t.write(Y),t.entityDepth-=1):(t[V]+=Y,t.entity="",t.state=M)}else N(t.entity.length?C:D,s)?t.entity+=s:(R(t,"Invalid character in entity name"),t[V]+="&"+t.entity+s,t.entity="",t.state=M);continue;default:throw new Error(t,"Unknown state: "+t.state)}return t.position>=t.bufferCheckPosition&&r(t),t}String.fromCodePoint||(function(){var i=String.fromCharCode,t=Math.floor,c=function(){var s=16384,O=[],U,M,V=-1,Y=arguments.length;if(!Y)return"";for(var Q="";++V<Y;){var Z=Number(arguments[V]);if(!isFinite(Z)||Z<0||Z>1114111||t(Z)!==Z)throw RangeError("Invalid code point: "+Z);Z<=65535?O.push(Z):(Z-=65536,U=(Z>>10)+55296,M=Z%1024+56320,O.push(U,M)),(V+1===Y||O.length>s)&&(Q+=i.apply(null,O),O.length=0)}return Q};Object.defineProperty?Object.defineProperty(String,"fromCodePoint",{value:c,configurable:!0,writable:!0}):String.fromCodePoint=c})()})(typeof pe>"u"?pe.sax={}:pe)});var ha={};mi(ha,{openWorkbook:()=>da,rowsToTsv:()=>si});var fi=je(ii()),li=je(ai()),ni=new TextDecoder("utf-8"),oa=50*1024*1024,oi=35*1024*1024,ra=100*1024*1024;function B(a,n){if(!a)throw Error(n)}function fa(a){let n=new Uint8Array(a),e=new DataView(n.buffer,n.byteOffset,n.byteLength),r=T=>e.getUint16(T,!0),d=T=>e.getUint32(T,!0);B(n.length<=oa,"Workbook exceeds 50 MB."),B(n.length>=22,"Invalid Excel workbook.");let f=-1;for(let T=n.length-22;T>=Math.max(0,n.length-65557);T--)if(d(T)===101010256&&T+22+r(T+20)===n.length){f=T;break}B(f>=0,"Invalid ZIP / Excel workbook. Save as .xlsx in Excel."),B(r(f+4)===0&&r(f+6)===0,"Multi-volume ZIP is not supported.");let h=r(f+10),v=d(f+12),w=d(f+16);B(h!==65535&&w!==4294967295&&v!==4294967295&&w+v<=f,"ZIP64 or invalid workbook is not supported.");let u=new Map,l=w;for(let T=0;T<h;T++){B(l+46<=w+v&&d(l)===33639248,"Invalid workbook directory.");let _=r(l+8),I=r(l+10),x=d(l+20),p=d(l+24),g=r(l+28),D=r(l+30),C=r(l+32),b=d(l+42);B(l+46+g+D+C<=w+v,"Invalid workbook entry.");let E=ni.decode(n.subarray(l+46,l+46+g));B(!u.has(E),"Duplicate workbook entry."),u.set(E,{flags:_,method:I,compressed:x,expanded:p,local:b}),l+=46+g+D+C}let k=0;return{has:T=>u.has(T),text(T){let _=u.get(T);B(_,"Missing Excel workbook part: "+T);let{flags:I,method:x,compressed:p,expanded:g,local:D}=_;B(!(I&1),"Encrypted workbook is not supported."),B(g<=oi&&k+g<=ra,"Workbook expands beyond the safe import limit."),B(D+30<=n.length&&d(D)===67324752,"Invalid workbook entry header.");let C=D+30+r(D+26)+r(D+28);B(C+p<=w,"Invalid workbook entry data.");let b=n.subarray(C,C+p),E;if(x===0)E=b;else if(x===8){let S=new fi.Inflate({raw:!0,chunkSize:65536}),N=[],m=0;S.onData=y=>{m+=y.length,B(m<=g&&m<=oi,"Unexpected workbook expansion."),N.push(y)},S.push(b,!0),B(!S.err&&S.ended,"Invalid compressed Excel data."),E=new Uint8Array(m);let o=0;for(let y of N)E.set(y,o),o+=y.length}else throw Error("Unsupported workbook compression.");return B(E.length===g,"Unexpected workbook entry length."),k+=g,ni.decode(E)}}}var ri=a=>a.split(":").at(-1);function Ie(a,n){B(!/<!DOCTYPE/i.test(a),"Workbook DTD is not supported.");let e=li.default.parser(!0,{trim:!1,normalize:!1,xmlns:!1});e.onopentag=r=>n.open?.(ri(r.name),r.attributes),e.onclosetag=r=>n.close?.(ri(r)),e.ontext=e.oncdata=r=>n.text?.(r),e.onerror=r=>{throw Error("Invalid workbook XML: "+r.message.split(`
`)[0])},e.write(a).close()}function la(a,n){B(!/^[a-z]+:/i.test(n),"External worksheet links are not supported.");let e=(n.startsWith("/")?n.slice(1):a+"/"+n).split("/"),r=[];for(let d of e)d===".."?(B(r.length,"Invalid workbook relationship."),r.pop()):d&&d!=="."&&r.push(d);return r.join("/")}function sa(a){let n=[],e=!1,r=!1,d=0,f="";return Ie(a,{open(h){h==="si"&&(e=!0,f=""),h==="rPh"&&d++,h==="t"&&e&&!d&&(r=!0)},text(h){r&&(f+=h)},close(h){h==="t"&&(r=!1),h==="rPh"&&d--,h==="si"&&(n.push(f),e=!1)}}),n}function ua(a){let n=/^([A-Z]+)[0-9]+$/i.exec(a||"")?.[1];return n?[...n.toUpperCase()].reduce((e,r)=>e*26+r.charCodeAt(0)-64,0)-1:null}function ca(a,n){let e=[],r=null,d=0,f=null,h="",v=0,w=0;return Ie(a,{open(u,l){if(u==="row")d=Number(l.r)||d+1,B(Number.isInteger(d)&&d>0&&d<=1e5,"Worksheet has too many rows (limit 100,000)."),r=[];else if(u==="c"&&r){let k=ua(l.r)??r.length;B(k>=0&&k<512,"Worksheet exceeds 512 data columns."),f={col:k,type:l.t||"n",value:"",inline:"",formula:!1,hasValue:!1,phonetic:0}}else f&&u==="rPh"?f.phonetic++:f&&u==="f"?f.formula=!0:f&&u==="v"?(h="value",f.hasValue=!0):f&&u==="t"&&!f.phonetic&&(h="inline")},text(u){f&&h&&(f[h]+=u)},close(u){if((u==="v"||u==="t")&&(h=""),u==="rPh"&&f&&f.phonetic--,u==="c"&&f){B(++w<=5e5,"Worksheet exceeds 500,000 cells.");let l=f.type==="inlineStr"?f.inline:f.value;if(f.type==="s"){let k=Number(l);B(l!==""&&Number.isInteger(k)&&k>=0&&k<n.length,"Invalid shared string index."),l=n[k]}f.type==="b"&&(l=l==="1"?"TRUE":"FALSE"),f.formula&&(!f.hasValue||f.value==="")&&v++,l!==""&&(r[f.col]={value:l,type:f.type}),f=null}u==="row"&&r&&(e[d-1]=r,r=null)}}),{rows:e,noCache:v}}function si(a){let n=e=>{let r=String(e??"");return/["\t\r\n]/.test(r)?'"'+r.replace(/"/g,'""')+'"':r};return Array.from(a,e=>Array.from(e||[],n).join("	")).join(`
`)}function da(a){let n=fa(a),e=new Map,r=[];Ie(n.text("xl/_rels/workbook.xml.rels"),{open(f,h){f==="Relationship"&&h.TargetMode!=="External"&&e.set(h.Id,{path:la("xl",h.Target),type:h.Type})}}),Ie(n.text("xl/workbook.xml"),{open(f,h){if(f==="sheet"){let v=e.get(h["r:id"]||h.id);v?.type?.endsWith("/worksheet")&&r.push({name:h.name,path:v.path,hidden:h.state&&h.state!=="visible"})}}}),B(r.length,"No worksheet found in workbook.");let d=null;return{sheets:r,read(f){let h=r[f];if(B(h,"Select a valid worksheet."),d===null){let u=[...e.values()].find(l=>l.type?.endsWith("/sharedStrings"))?.path||"xl/sharedStrings.xml";d=n.has(u)?sa(n.text(u)):[]}let{rows:v,noCache:w}=ca(n.text(h.path),d);return{rows:v,noCache:w}}}}return wi(ha);})();
/*! Bundled license information:

sax/lib/sax.js:
  (*! http://mths.be/fromcodepoint v0.1.0 by @mathias *)
*/



/* Local BIFF8 / OLE Compound File reader for Excel 97–2003 (.xls). */
const QPCRLegacyExcel=(()=>{
 const fail=(ok,msg)=>{if(!ok)throw Error(msg)};
 const u16=(b,i)=>new DataView(b.buffer,b.byteOffset,b.byteLength).getUint16(i,true);
 const u32=(b,i)=>new DataView(b.buffer,b.byteOffset,b.byteLength).getUint32(i,true);
 const f64=(b,i)=>new DataView(b.buffer,b.byteOffset,b.byteLength).getFloat64(i,true);
 const uni=b=>new TextDecoder('utf-16le').decode(b);
 const latin=b=>{let out='';for(let i=0;i<b.length;i+=4096)out+=String.fromCharCode(...b.subarray(i,i+4096));return out};
 const concat=parts=>{const result=new Uint8Array(parts.reduce((n,b)=>n+b.length,0));let at=0;for(const b of parts){result.set(b,at);at+=b.length}return result};
 const FREE=0xffffffff,END=0xfffffffe, MAX=50*1024*1024;
 function compound(bytes){
  fail(bytes.length>=512&&bytes.length<=MAX,'Invalid or oversized XLS file.');
  fail([0xd0,0xcf,0x11,0xe0,0xa1,0xb1,0x1a,0xe1].every((v,i)=>bytes[i]===v),'Not a standard Excel 97–2003 workbook. Save as .xlsx in Excel.');
  const version=u16(bytes,26),size=2**u16(bytes,30),mini=2**u16(bytes,32),cutoff=u32(bytes,56);
  fail((version===3&&size===512||version===4&&size===4096)&&mini===64&&u16(bytes,28)===0xfffe,'Unsupported XLS container.');
  const sectorCount=Math.floor(bytes.length/size)-1;
  function sector(id){fail(Number.isInteger(id)&&id>=0&&id<sectorCount,'Invalid XLS sector.');return bytes.subarray((id+1)*size,(id+2)*size)}
  const fatSectors=[],fatCount=u32(bytes,44);
  fail(fatCount<=sectorCount,'Invalid XLS FAT.');
  for(let i=0;i<109&&fatSectors.length<fatCount;i++){const id=u32(bytes,76+i*4);if(id!==FREE)fatSectors.push(id)}
  let dif=u32(bytes,68),difCount=u32(bytes,72);fail(difCount<=sectorCount,'Invalid XLS DIFAT.');
  const seenDif=new Set();
  for(let n=0;n<difCount;n++){fail(!seenDif.has(dif),'Cyclic XLS DIFAT.');seenDif.add(dif);const sec=sector(dif);for(let i=0;i<size/4-1&&fatSectors.length<fatCount;i++){const id=u32(sec,i*4);if(id!==FREE)fatSectors.push(id)}dif=u32(sec,size-4)}
  fail(fatSectors.length===fatCount,'Incomplete XLS FAT.');
  const fat=[];for(const id of fatSectors){const sec=sector(id);for(let i=0;i<size;i+=4)fat.push(u32(sec,i))}
  function chain(start,allocation,getSector,limit=MAX){
   const chunks=[],seen=new Set();let id=start,total=0;
   while(id!==END&&id!==FREE){fail(id<allocation.length&&!seen.has(id),'Invalid or cyclic XLS sector chain.');seen.add(id);const sec=getSector(id);total+=sec.length;fail(total<=limit,'XLS data exceeds the safe import limit.');chunks.push(sec);id=allocation[id]}
   return concat(chunks)
  }
  const directory=chain(u32(bytes,48),fat,sector),entries=[];
  for(let p=0;p+128<=directory.length;p+=128){const b=directory.subarray(p,p+128),length=u16(b,64),type=b[66];if(!type||length<2||length>64)continue;entries.push({name:uni(b.subarray(0,length-2)),type,start:u32(b,116),size:u32(b,120)+(version===4?u32(b,124)*4294967296:0)})}
  const root=entries.find(e=>e.type===5),workbook=entries.find(e=>e.type===2&&/^(Workbook|Book)$/i.test(e.name));
  fail(root&&workbook&&workbook.size<=MAX,'Workbook stream not found or too large.');
  if(workbook.size>=cutoff)return chain(workbook.start,fat,sector).subarray(0,workbook.size);
  const miniFatBytes=chain(u32(bytes,60),fat,sector),miniFat=[];for(let i=0;i+4<=miniFatBytes.length;i+=4)miniFat.push(u32(miniFatBytes,i));
  const miniData=chain(root.start,fat,sector).subarray(0,root.size);
  return chain(workbook.start,miniFat,id=>{fail(id*mini+mini<=miniData.length,'Invalid XLS mini-sector.');return miniData.subarray(id*mini,(id+1)*mini)}).subarray(0,workbook.size)
 }
 function records(b,start){
  const recs=[];let p=start;
  while(p+4<=b.length){const id=u16(b,p),length=u16(b,p+2);fail(p+4+length<=b.length,'Truncated XLS record.');recs.push({id,data:b.subarray(p+4,p+4+length)});p+=4+length;if(id===0x000a)break}
  fail(recs.length&&recs.at(-1).id===0x000a,'Incomplete XLS stream.');return recs
 }
 // SST strings may continue in a new BIFF record; character-width flag is repeated only when character data continues.
 function stringsFromSegments(segments,skip,count){
  let si=0,pos=skip;
  function advance(){while(si<segments.length&&pos>=segments[si].length){si++;pos=0}fail(si<segments.length,'Truncated XLS text.')}
  const byte=()=>{advance();return segments[si][pos++]};
  const word=()=>byte()|byte()<<8;
  const dword=()=>((byte()|byte()<<8|byte()<<16|byte()<<24)>>>0);
  function skipBytes(n){fail(n<=MAX,'Oversized XLS string.');while(n){advance();const take=Math.min(n,segments[si].length-pos);pos+=take;n-=take}}
  function read(){const n=word(),flags=byte(),rich=flags&8?word():0,ext=flags&4?dword():0;let wide=!!(flags&1),s='';
   for(let i=0;i<n;i++){
    if(pos>=segments[si].length){si++;pos=0;fail(si<segments.length&&segments[si].length,'Truncated XLS character data.');wide=!!(segments[si][pos++]&1)}
    fail(pos+(wide?2:1)<=segments[si].length,'Invalid XLS string boundary.');
    let code=segments[si][pos++];if(wide)code|=segments[si][pos++]<<8;s+=String.fromCharCode(code)
   }
   skipBytes(rich*4+ext);return s
  }
  fail(count<=500000,'Too many XLS strings.');return Array.from({length:count},read)
 }
 const errorNames={0:'#NULL!',7:'#DIV/0!',15:'#VALUE!',23:'#REF!',29:'#NAME?',36:'#NUM!',42:'#N/A',43:'#GETTING_DATA'};
 function rk(n){let v;if(n&2)v=n>>2;else{const b=new Uint8Array(8);new DataView(b.buffer).setUint32(4,n&0xfffffffc,true);v=f64(b,0)}return n&1?v/100:v}
 function readSheet(b,s,shared){
  const rs=records(b,s.offset),rows=[];let noCache=0,cellCount=0,pendingString=null;
  function set(r,c,value,type){fail(r<65536&&c<256&&++cellCount<=500000,'XLS worksheet is too large.');if(value===''||value==null)return;(rows[r]??=[])[c]={value:String(value),type}}
  function put(d,value,type){set(u16(d,0),u16(d,2),value,type)}
  function num(d,value){if(!Number.isFinite(value))throw Error('Invalid XLS numeric cell.');put(d,value,'n')}
  for(let i=0;i<rs.length;i++){
   const {id,data:d}=rs[i];
   if(id===0x0203&&d.length>=14)num(d,f64(d,6));
   else if(id===0x027e&&d.length>=10)num(d,rk(u32(d,6)));
   else if(id===0x00bd&&d.length>=12){const r=u16(d,0),first=u16(d,2),last=u16(d,d.length-2);fail(4+(last-first+1)*6+2===d.length,'Invalid XLS MULRK.');for(let c=first;c<=last;c++){const n=rk(u32(d,6+(c-first)*6));fail(Number.isFinite(n),'Invalid XLS numeric cell.');set(r,c,n,'n')}}
   else if(id===0x00fd&&d.length>=10){const ix=u32(d,6);fail(ix<shared.length,'Invalid XLS shared string.');put(d,shared[ix],'s')}
   else if((id===0x0204||id===0x00d6)&&d.length>=9){const seg=[d.subarray(6)];while(rs[i+1]?.id===0x003c)seg.push(rs[++i].data);put(d,stringsFromSegments(seg,0,1)[0],'s')}
   else if(id===0x0205&&d.length>=8){put(d,d[7]?(errorNames[d[6]]||'#VALUE!'):(d[6]?'TRUE':'FALSE'),d[7]?'e':'b')}
   else if(id===0x0006&&d.length>=14){if(u16(d,12)!==0xffff)num(d,f64(d,6));else{switch(d[6]){case 0:pendingString={r:u16(d,0),c:u16(d,2)};break;case 1:put(d,d[8]?'TRUE':'FALSE','b');break;case 2:put(d,errorNames[d[8]]||'#VALUE!','e');break;case 3:break;default:noCache++}}}
   else if(id===0x0207&&pendingString){const seg=[d];while(rs[i+1]?.id===0x003c)seg.push(rs[++i].data);set(pendingString.r,pendingString.c,stringsFromSegments(seg,0,1)[0],'s');pendingString=null}
  }
  if(pendingString)noCache++;
  return {rows,noCache}
 }
 function openWorkbook(buffer){
  const bytes=new Uint8Array(buffer),b=compound(bytes),global=records(b,0);
  fail(global[0].id===0x0809&&u16(global[0].data,0)===0x0600,'Only Excel 97–2003 (BIFF8) XLS is supported. Save older files as .xlsx.');
  const sheets=[];let shared=[];
  for(let i=0;i<global.length;i++){const {id,data:d}=global[i];if(id===0x002f)throw Error('Password-protected XLS is not supported.');
   if(id===0x0085&&d.length>=8&&d[5]===0){const n=d[6],wide=!!(d[7]&1);fail(8+n*(wide?2:1)<=d.length,'Invalid XLS sheet name.');sheets.push({offset:u32(d,0),name:wide?uni(d.subarray(8,8+n*2)):latin(d.subarray(8,8+n)),hidden:d[4]!==0})}
   if(id===0x00fc&&d.length>=8){const count=u32(d,4),segments=[d];while(global[i+1]?.id===0x003c)segments.push(global[++i].data);shared=stringsFromSegments(segments,8,count)}
  }
  fail(sheets.length,'No worksheets in XLS file.');
  return {sheets,read(i){fail(sheets[i],'Select a valid worksheet.');return readSheet(b,sheets[i],shared)}}
 }
 return {openWorkbook}
})();



function workbookText(value) {
  return String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function workbookColumn(index) {
  let letters = "";
  for (let value = index + 1; value > 0; value = Math.floor((value - 1) / 26))
    letters = String.fromCharCode(65 + (value - 1) % 26) + letters;
  return letters;
}

// Store the small OOXML package directly so the downloaded HTML can export offline.
function workbookZip(files, mime="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
  const encoder = new TextEncoder();
  const table = Uint32Array.from({length: 256}, (_, value) => {
    for (let i = 0; i < 8; i++) value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0);
    return value;
  });
  const chunks = [], directory = [];
  let offset = 0;
  for (const [path, text] of files) {
    const name = encoder.encode(path), body = typeof text==="string"?encoder.encode(text):text;
    let crc = 0xffffffff;
    for (const byte of body) crc = (crc >>> 8) ^ table[(crc ^ byte) & 255];
    crc = (crc ^ 0xffffffff) >>> 0;
    const local = new Uint8Array(30 + name.length);
    const central = new Uint8Array(46 + name.length);
    const l = new DataView(local.buffer), c = new DataView(central.buffer);
    l.setUint32(0, 0x04034b50, true);
    l.setUint16(4, 20, true);
    l.setUint16(6, 0x0800, true);
    l.setUint16(12, 33, true);
    l.setUint32(14, crc, true);
    l.setUint32(18, body.length, true);
    l.setUint32(22, body.length, true);
    l.setUint16(26, name.length, true);
    local.set(name, 30);
    c.setUint32(0, 0x02014b50, true);
    c.setUint16(4, 20, true);
    c.setUint16(6, 20, true);
    c.setUint16(8, 0x0800, true);
    c.setUint16(14, 33, true);
    c.setUint32(16, crc, true);
    c.setUint32(20, body.length, true);
    c.setUint32(24, body.length, true);
    c.setUint16(28, name.length, true);
    c.setUint32(42, offset, true);
    central.set(name, 46);
    chunks.push(local, body);
    directory.push(central);
    offset += local.length + body.length;
  }
  const end = new Uint8Array(22);
  const e = new DataView(end.buffer);
  e.setUint32(0, 0x06054b50, true);
  e.setUint16(8, directory.length, true);
  e.setUint16(10, directory.length, true);
  e.setUint32(12, directory.reduce((sum, entry) => sum + entry.length, 0), true);
  e.setUint32(16, offset, true);
  return new Blob([...chunks, ...directory, end], {type:mime});
}

"use strict";
const $=id=>document.getElementById(id);
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
function button(txt,fn){const n=el('button',txt);n.type='button';n.addEventListener('click',fn);return n}
let pending=[],tables=[],serial=0,generation=0;
const val=c=>c==null?'':typeof c==='object'?c.value:String(c);
const norm=x=>String(x??'').normalize('NFKC').toLowerCase().replace(/[с]/g,'c').replace(/[т]/g,'t').replace(/[\s_.,:/()\[\]\-\u200B-\u200D\u2060\uFEFF]/g,'');
const alias={
 gene:new Set(['target','targetname','targetid','gene','genename','detector','detectorname','assay','assayname','타겟']),
 sample:new Set(['sample','samplename','sampleid','samplelabel','sampleidentifier','샘플','샘플명']),
 well:new Set(['wellposition','well','wellid','wellnumber','wellno','웰'])
};
function locate(row,kind){const keys=(row||[]).map(c=>norm(val(c))); if(kind==='well'&&keys.includes('wellposition'))return keys.indexOf('wellposition');return keys.findIndex(k=>alias[kind].has(k))}
function isOriginalSampleColumn(t,d){return d.index===t.columns?.sample||alias.sample.has(norm(d.label))||norm(d.label)==='originalsamplename'}
function resultColumns(t){return t.defs.filter(d=>!isOriginalSampleColumn(t,d))}
function detectHeader(rows){return rows.findIndex(r=>r&&Object.keys(alias).every(k=>locate(r,k)>=0))}
const ctAliases=new Set(['ct','cq','cp','ctvalue','cqvalue','cpvalue','ctcq','cqct','cyclethreshold','thresholdcycle','quantificationcycle','crossingpoint','rawct','ctraw','rawcq','cqraw','ctresult','cqresult','ctcyclethreshold','cyclethresholdct','ctthresholdcycle','cqquantificationcycle','quantificationcyclecq']);
function findCt(row){const keys=(row||[]).map(c=>norm(val(c)));const exact=keys.findIndex(key=>['ct','cq','cp'].includes(key));return exact>=0?exact:keys.findIndex(key=>ctAliases.has(key))}
const qcIdentity=x=>String(x??'').normalize('NFKC').replace(/[\u200B-\u200D\u2060\uFEFF]/g,'').replace(/\s+/g,' ').trim();
function validCt(raw){
 const s=String(raw??'').normalize('NFKC').replace(/[\u200B-\u200D\u2060\uFEFF]/g,'').trim();
 if(!/^(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(s))return null;
 const n=Number(s.replace(',','.'));return Number.isFinite(n)&&n>0?n:null
}
const errorToken=/^(?:#(?:NULL!|DIV\/0!|VALUE!|REF!|NAME\?|NUM!|N\/A|GETTING_DATA|SPILL!|CALC!)|undetermined|undet\.?|not[ _-]?determined|no[ _-]?(?:ct|cq|cp)|n\/a|error|failed|invalid)$/i;
function qcReasonsForRow(t,r){
 const reasons=[];
 if(t.ctIndex>=0){const raw=val(r.raw[t.ctIndex]).trim();
  if(validCt(raw)===null)reasons.push('Ct: '+(raw||'Missing'));
 }
 for(const d of t.defs){const c=r.raw[d.index],v=val(c).normalize("NFKC").trim();if(d.index!==t.ctIndex&&(c?.type==='e'||errorToken.test(v)))reasons.push(d.label+': '+v)}
 return reasons
}
// Define technical replicate membership once on import from original labels, within one source table only.
function initializeOriginalPairs(t){
 const groups=new Map();
 for(const r of t.rows){
  const original=qcIdentity(r.originalSample??r.sample),gene=qcIdentity(r.gene);
  const key=original&&gene?JSON.stringify([original,gene]):JSON.stringify(['unidentified',r.sourceRow]);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r)
 }
 let ordinal=0;
 for(const group of groups.values()){
  if(group.length===2&&qcIdentity(group[0].originalSample??group[0].sample)&&qcIdentity(group[0].gene)){
   const id='T'+t.id+'-P'+(++ordinal);
   for(const r of group){r.replicateSet=id;r.replicateOrdinal=ordinal;r.replicateIssue=''}
  }else{
   // Do not guess which two wells pair when identical original labels occur more than twice.
   for(const r of group){r.replicateSet='T'+t.id+'-P'+(++ordinal);r.replicateOrdinal=ordinal;r.replicateIssue=group.length>2?'Original replicate pairing ambiguous ('+group.length+' wells)':qcIdentity(r.originalSample??r.sample)&&qcIdentity(r.gene)?'Original replicate missing (1 well)':''}
  }
 }
}
function originalPairs(t){
 if(t.rows.some(r=>!r.replicateSet))initializeOriginalPairs(t);
 const pairs=new Map();for(const r of t.rows){if(!pairs.has(r.replicateSet))pairs.set(r.replicateSet,[]);pairs.get(r.replicateSet).push(r)}return pairs
}
function qualityFlags(all){
 const flags=new Map();
 for(const t of all){
  for(const pair of originalPairs(t).values()){
   const reasons=new Set();
   for(const r of pair){for(const reason of qcReasonsForRow(t,r))reasons.add(reason);if(r.replicateIssue)reasons.add(r.replicateIssue)}
   if(pair.length===2&&t.ctIndex>=0){
    const cts=pair.map(r=>validCt(val(r.raw[t.ctIndex])));
    if(cts.every(v=>v!==null)){
     const diff=Math.abs(cts[0]-cts[1]);if(diff>=0.5-1e-10)reasons.add('Ct range '+Number(diff.toFixed(6))+' (≥ 0.5)')
    }
   }
   if(reasons.size)for(const r of pair)flags.set(r,new Set(reasons))
  }
 }
 return flags
}
let qcFlags=new Map();
 const sharedFilter={query:'',gene:null,sample:null,cellLine:null,qc:'all'},tableDraws=new Map();
const cellLineColors=new Map(),cellLinePalette=['#e0ecfa','#e0efe4','#ede5f8','#f7f0d5','#def0f2','#efe5d8','#e8eed6','#e5e7fa','#d7ede6','#e6ebef','#f5eadc','#eae2f0'];
function cellLineColor(name){if(!cellLineColors.has(name)){const index=cellLineColors.size;cellLineColors.set(name,cellLinePalette[index]||'hsl('+ (42+((index-12)*137.508)%248).toFixed(1)+' 42% '+(85+(index%3)*3)+'%)')}return cellLineColors.get(name)}
const qcLabel=(flags,r)=>[...(flags.get(r)||[])].join('; ');
function parseDelimited(text,delimiter){
 const rows=[];let row=[],field='',quoted=false;
 for(let i=0;i<text.length;i++){let c=text[i];if(c==='"'&&(quoted||!field)){if(quoted&&text[i+1]==='"'){field+='"';i++}else quoted=!quoted}
 else if(!quoted&&(c===delimiter||c==='\n'||c==='\r')){row.push({value:field,type:'str'});field='';if(c!==delimiter){rows.push(row);row=[];if(c==='\r'&&text[i+1]==='\n')i++}}
 else field+=c}
 if(quoted)throw Error('Unclosed quoted field.');if(field||row.length){row.push({value:field,type:'str'});rows.push(row)}return rows;
}
function columnDefinitions(row,width){const seen=new Map();return Array.from({length:width},(_,i)=>{const label=val(row[i]).trim()||'Column '+workbookColumn(i);const count=(seen.get(label)||0)+1;seen.set(label,count);return {label,key:JSON.stringify([label,count]),index:i}})}
function parseResults(rows,headerIndex,columns){
 if(!rows[headerIndex])throw Error('Choose a valid header row.');
 const required=['well','gene','sample'].map(k=>columns[k]);if(required.some(i=>!Number.isInteger(i)||i<0)||new Set(required).size!==3)throw Error('Choose distinct Well, Gene and Sample columns.');
 const ctIndex=columns.ct==null?findCt(rows[headerIndex]):columns.ct;if(ctIndex>=0&&required.includes(ctIndex))throw Error('Choose a separate raw Ct column.');
 const header=rows[headerIndex],width=rows.slice(headerIndex+1).reduce((w,r)=>Math.max(w,r?.length||0),Math.max(header.length,...Object.values(columns).map(i=>i+1)));
 const defs=columnDefinitions(header,width),result=[];let skipped=0;
 for(let i=headerIndex+1;i<rows.length;i++){
  const raw=rows[i];if(!raw||!raw.some(c=>val(c).trim()))continue;
  const well=val(raw[columns.well]).trim(),gene=val(raw[columns.gene]).trim(),sample=val(raw[columns.sample]).trim();
  if(!/^(?:[A-Z]+\s*\d+|\d+(?:\.0+)?)$/i.test(well)){skipped++;continue}
  result.push({sourceRow:i+1,well,gene,sample,originalSample:sample,raw,assigned:'',experiment:'',checked:false});
 }
 if(!result.length)throw Error('No well rows found. Check header and column settings.');
 return {defs,result,skipped,ctIndex};
}
function refreshPending(){
 const wrap=$('fileList');wrap.replaceChildren();
 for(const f of pending){const card=el('div',undefined,'file');card.append(el('h3',f.name));const list=el('div',undefined,'sheets');
 for(const s of f.sheets){const l=el('label'),cb=el('input');cb.type='checkbox';cb.checked=s.selected;cb.disabled=s.imported;cb.addEventListener('change',()=>{s.selected=cb.checked;refreshImportButton()});l.append(cb,document.createTextNode(s.name+(s.imported?' (imported)':s.hidden?' (hidden)':'')));list.append(l)}card.append(list);wrap.append(card)}
 refreshImportButton();
}
function refreshImportButton(){$('import').disabled=!pending.some(f=>f.sheets.some(s=>s.selected&&!s.imported))}
$('files').addEventListener('change',async()=>{
 const files=[...$('files').files],g=++generation;const errors=[];$('fileStatus').textContent='Reading files…';
 for(const f of files){try{if(f.size>50*1024*1024)throw Error('File exceeds 50 MB.');
 const ext=f.name.split('.').pop().toLowerCase();
 if(ext==='xlsx'||ext==='xls'){const reader=ext==='xls'?QPCRLegacyExcel:QPCRExcel;const book=reader.openWorkbook(await f.arrayBuffer());const visible=book.sheets.map((s,i)=>({...s,i})).filter(s=>!s.hidden);const chosen=visible.find(s=>/^results?$/i.test(s.name.trim()))?.i??visible[0]?.i??0;
 if(g!==generation)return;pending.push({name:f.name,sheets:book.sheets.map((s,i)=>({...s,i,selected:i===chosen})),read:s=>book.read(s.i)})}
 else if(ext==='csv'||ext==='tsv'){const text=(await f.text()).replace(/^\uFEFF/,'');if(g!==generation)return;pending.push({name:f.name,sheets:[{i:0,name:'Results',selected:true}],read:()=>({rows:parseDelimited(text,ext==='tsv'?'\t':','),noCache:0})})}
 else throw Error('Use .xls, .xlsx, .csv or .tsv.');
 }catch(e){errors.push(f.name+': '+e.message)}}
 if(g!==generation)return;$('files').value='';refreshPending();$('fileStatus').textContent=errors.join('\n')||'Choose worksheets to import.';
});
$('import').addEventListener('click',()=>{
 rememberHistory(); const messages=[];for(const f of pending)for(const s of f.sheets.filter(s=>s.selected&&!s.imported)){try{
 const d=f.read(s);if(d.noCache)throw Error(d.noCache+' formula cells have no cached values. Open and save in Excel first.');
 const h=detectHeader(d.rows),t={id:++serial,file:f.name,sheet:s.name,rawRows:d.rows,headerIndex:h<0?0:h,rows:[],defs:[],skipped:0,page:0,cellLine:'',error:''};
 if(h>=0){try{applyMapping(t,h,Object.fromEntries(Object.keys(alias).map(k=>[k,locate(d.rows[h],k)])))}catch(e){t.error=e.message}}else t.error='Choose the Results header row and columns.';
 tables.push(t);s.imported=true;s.selected=false;
 }catch(e){messages.push(f.name+' / '+s.name+': '+e.message)}}
 refreshPending();renderTables();refreshOrders();$('fileStatus').textContent=messages.join('\n')||'Selected worksheets imported.';
});
function applyMapping(t,h,cols){const parsed=parseResults(t.rawRows,h,cols);t.headerIndex=h;t.columns={...cols,ct:parsed.ctIndex};t.ctIndex=parsed.ctIndex;t.rows=parsed.result;initializeOriginalPairs(t);t.defs=parsed.defs;t.skipped=parsed.skipped;t.error='';t.page=0}
function unique(arr){return [...new Set(arr.filter(Boolean))]}
function filtered(t){const {query,gene,sample,cellLine,qc}=sharedFilter,q=query.toLowerCase().trim();return t.rows.filter(r=>(qc==="flagged"?qcFlags.has(r):qc==="exclude"?!qcFlags.has(r):true)&&(gene===null||gene.includes(r.gene))&&(sample===null||sample.includes(r.sample))&&(cellLine===null||cellLine.includes(cellLineKey(r)))&&(!q||[r.well,r.gene,r.sample,r.assigned,r.experiment].some(v=>String(v||'').toLowerCase().includes(q))))}
function checkedCount(t){return t.rows.filter(r=>r.checked).length}
function field(label,node){const l=el('label');l.append(document.createTextNode(label),node);return l}
function options(sel,values,all,selected){sel.replaceChildren();const opt=el('option',all);opt.value='';sel.append(opt);for(const v of values){const o=el('option',v);o.value=v;sel.append(o)}sel.value=selected}
function resetSharedFilters(){Object.assign(sharedFilter,{query:'',gene:null,sample:null,cellLine:null,qc:'all'})}
function reconcileChoice(choice,values){if(choice===null)return null;const kept=choice.filter(v=>values.includes(v));return choice.length&&!kept.length?null:kept}
function choiceChecked(choice,value){return choice===null||choice.includes(value)}
function toggleChoice(choice,values,value,checked){const chosen=choice===null?[...values]:choice;const next=checked?unique([...chosen,value]):chosen.filter(v=>v!==value);return next.length===values.length&&values.length?null:next}
function toggleAllChoice(choice,values){return choice===null||values.length&&values.every(v=>choice.includes(v))?[]:null}
function cellLineKey(r){return r.assigned?'c:'+r.assigned:'u'}
function filterValues(kind,rows=tables.flatMap(t=>t.rows)){return unique(rows.map(r=>kind==='cellLine'?cellLineKey(r):r[kind]))}
function updateMultiFilter(kind,values){
 const labels={gene:'Genes',sample:'Samples',cellLine:'Cell Lines'},list=$(kind+'-list');
 sharedFilter[kind]=reconcileChoice(sharedFilter[kind],values);
 const updateLabel=()=>{const chosen=sharedFilter[kind];$(kind+'-heading').textContent=chosen===null?'All '+labels[kind]:labels[kind]+' ('+chosen.length+')'};updateLabel();
 const scroll=list.scrollTop;list.replaceChildren();
 for(const value of values){const cb=el('input');cb.type='checkbox';cb.checked=choiceChecked(sharedFilter[kind],value);cb.addEventListener('change',()=>{rememberHistory();sharedFilter[kind]=toggleChoice(sharedFilter[kind],values,value,cb.checked);updateLabel();applySharedFilters()});const l=el('label');l.append(cb,document.createTextNode(kind==='cellLine'?(value==='u'?'Unassigned':value.slice(2)):value));list.append(l)}
 list.scrollTop=scroll;
}
function refreshGlobalFilters(){
 const rows=tables.flatMap(t=>t.rows),experiments=unique(rows.map(r=>r.experiment));
 $('global-filters').hidden=!rows.length;$('filter-search').value=sharedFilter.query;
 for(const k of ['gene','sample','cellLine'])updateMultiFilter(k,filterValues(k,rows));
 const names=$('experiment-names');names.replaceChildren();for(const name of experiments){const op=el('option');op.value=name;names.append(op)}
 for(const radio of $('filter-qc').querySelectorAll('input[type=radio]'))radio.checked=radio.value===sharedFilter.qc;updateQCHeading();
}
function updateQCHeading(){$('qc-heading').textContent='QC: '+({all:'All rows',flagged:'Flagged only',exclude:'Exclude flagged'}[sharedFilter.qc]||'All rows')}
function clearExcludedChecks(){if(sharedFilter.qc==='exclude')for(const t of tables)for(const r of t.rows)if(qcFlags.has(r))r.checked=false}
function applySharedFilters(){clearExcludedChecks();for(const t of tables){t.page=0;tableDraws.get(t)?.()}}
$('filter-search').addEventListener('input',e=>{sharedFilter.query=e.target.value;applySharedFilters()});
for(const k of ['gene','sample','cellLine'])$(k+'-all').addEventListener('click',()=>{rememberHistory();sharedFilter[k]=toggleAllChoice(sharedFilter[k],filterValues(k));refreshGlobalFilters();applySharedFilters()});
function selectedAcrossFiles(){return tables.flatMap(t=>t.rows.filter(r=>r.checked))}
function splitOriginalSampleName(value){
 const name=String(value??'').trim(),idx=name.indexOf('_');
 if(idx<=0)return null;
 const cellLine=name.slice(0,idx).trim(),sample=name.slice(idx+1).trim();
 return cellLine&&sample?{cellLine,sample}:null
}
function autoAssignPlan(){
 const selected=selectedAcrossFiles(),scope=selected.length?selected:tables.flatMap(t=>t.rows);
 const applicable=scope.filter(r=>sharedFilter.qc!=='exclude'||!qcFlags.has(r));
 const changes=[],skipped={manual:0,pattern:0,qc:scope.length-applicable.length};
 for(const r of applicable){
  if(r.assigned||r.experiment||r.sample!==r.originalSample){skipped.manual++;continue}
  const parsed=splitOriginalSampleName(r.originalSample??r.sample);
  if(!parsed){skipped.pattern++;continue}
  changes.push({r,...parsed})
 }
 return {changes,skipped,scope:selected.length?'selected wells':'all imported wells'}
}
function applyAutoAssign(plan){
 if(plan.changes.length)rememberHistory(); for(const {r,cellLine,sample} of plan.changes){r.assigned=cellLine;r.sample=sample}
 renderTables();refreshOrders()
}
$('auto-assign').addEventListener('click',()=>{
 const plan=autoAssignPlan(),n=plan.changes.length,{manual,pattern,qc}=plan.skipped;
 if(!n){$('auto-assign-status').textContent='No matching unassigned wells.';return}
 const examples=unique(plan.changes.map(({r,cellLine,sample})=>r.originalSample+' → '+cellLine+' / '+sample)).slice(0,5);
 if(!confirm('Auto Assign '+n+' '+plan.scope+'?\n\n'+examples.join('\n')+'\n\nExisting assignments and renamed samples are kept.'))return;
 applyAutoAssign(plan);
 $('auto-assign-status').textContent=n+' assigned'+(manual?' · '+manual+' already assigned/renamed':'')+(pattern?' · '+pattern+' no valid underscore':'')+(qc?' · '+qc+' QC excluded':'')
});

function updateToggleButton(btn,rows){btn.disabled=!rows.length;btn.textContent=rows.length&&rows.every(r=>r.checked)?'Deselect Filtered':'Select Filtered'}
function toggleFilteredRows(rows){if(!rows.length)return;rememberHistory();const select=!rows.every(r=>r.checked);for(const r of rows)r.checked=select}
function updateSelectionCount(){const n=selectedAcrossFiles().length;$('all-selection-count').textContent=n+' selected';$('rename-sample').disabled=!n;$('restore-sample').disabled=!n;updateToggleButton($('select-all-filtered'),tables.flatMap(filtered))}

$('select-all-filtered').addEventListener('click',()=>{toggleFilteredRows(tables.flatMap(filtered));applySharedFilters()});

function renameSelectedSamples(name){
 if(selectedAcrossFiles().length)rememberHistory(); for(const r of selectedAcrossFiles()){if(r.originalSample===undefined)r.originalSample=r.sample;r.sample=name===null?r.originalSample:name}renderTables();refreshOrders()
}
$('rename-sample').addEventListener('click',()=>{const input=$('sample-name'),name=input.value.trim();if(!name){input.focus();return}const selected=selectedAcrossFiles();if(unique(selected.map(r=>r.sample)).length>1&&!confirm('Rename all selected sample names to '+name+'?'))return;renameSelectedSamples(name);input.value=''});
$('restore-sample').addEventListener('click',()=>renameSelectedSamples(null));
$('filter-qc').addEventListener('change',e=>{const mode=e.target.value;if(!['all','flagged','exclude'].includes(mode))return;if(mode!==sharedFilter.qc)rememberHistory();sharedFilter.qc=mode;updateQCHeading();applySharedFilters()});
$('filter-reset').addEventListener('click',()=>{rememberHistory();resetSharedFilters();refreshGlobalFilters();applySharedFilters()});
function renderTables(){const displaySchema=commonDisplaySchema(tables);qcFlags=qualityFlags(tables);refreshGlobalFilters();clearExcludedChecks();tableDraws.clear();$('tables').replaceChildren();$('empty').hidden=tables.length>0;for(const t of tables)$('tables').append(renderTable(t,displaySchema));refreshExperimentPool();refreshSummary()}
function technicalRenameGroup(t,r){
 return originalPairs(t).get(r.replicateSet)||[r]
}
function renameTechnicalGroup(group,name){
 for(const r of group){if(r.originalSample===undefined)r.originalSample=r.sample;r.sample=name}
}
function editableSampleCell(t,r){
 const td=el('td',undefined,'badge'),btn=button(r.sample||'—',startEdit);btn.className='sample-edit-button';btn.title='Click to rename this technical replicate set';btn.setAttribute('aria-label','Edit sample name '+r.sample);td.append(btn);
 function startEdit(){
  const input=el('input');input.type='text';input.className='sample-edit-input';input.value=r.sample;input.setAttribute('aria-label','Sample Name');input.autocomplete='off';
  let done=false;td.replaceChildren(input);input.focus();input.select();
  function finish(save){
   if(done)return;done=true;const value=input.value.trim();
   if(!save||!value||value===r.sample){td.replaceChildren(btn);if(!save)btn.focus({preventScroll:true});return}
   const group=technicalRenameGroup(t,r);
   if(r.replicateIssue&& !confirm(r.replicateIssue+'. Rename this well only?')){td.replaceChildren(btn);return}
   rememberHistory();renameTechnicalGroup(group,value);
   const scrollPositions=Array.from($('tables').querySelectorAll('.scroll')).map(node=>[node.scrollLeft,node.scrollTop]);
   renderTables();refreshOrders();
   Array.from($('tables').querySelectorAll('.scroll')).forEach((node,i)=>{if(scrollPositions[i]){node.scrollLeft=scrollPositions[i][0];node.scrollTop=scrollPositions[i][1]}})
  }
  input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();finish(true)}else if(e.key==='Escape'&&!e.isComposing){e.preventDefault();finish(false)}});
  input.addEventListener('blur',()=>finish(true))
 }
 return td
}
function renderTable(t,displaySchema){
 const card=el('article',undefined,'sheet'),head=el('div',undefined,'sheet-head split'),title=el('h3',t.file+' / '+t.sheet),body=el('div',undefined,'sheet-body');
 head.append(title,button('Remove',()=>{rememberHistory();tables=tables.filter(x=>x!==t);renderTables();refreshOrders()}));card.append(head,body);
 const map=el('details',undefined,'preview');map.open=!t.rows.length||t.ctIndex<0;map.append(el('summary','Column Setup'));const maprow=el('div',undefined,'mapping');
 const header=el('input');header.type='number';header.min=1;header.max=t.rawRows.length;header.value=t.headerIndex+1;maprow.append(field('Header Row',header));
 const selectors={};for(const k of ['well','gene','sample','ct']){selectors[k]=el('select');maprow.append(field(k[0].toUpperCase()+k.slice(1),selectors[k]))}
 function updateColumns(){const row=t.rawRows[Number(header.value)-1]||[];for(const k of Object.keys(selectors)){const sel=selectors[k];sel.replaceChildren();Array.from(row).forEach((c,i)=>{const opt=el('option',workbookColumn(i)+' · '+val(c));opt.value=i;sel.append(opt)});if(k==='ct'){const opt=el('option','Not detected');opt.value='-1';sel.prepend(opt)}const idx=k==='ct'?findCt(row):locate(row,k);sel.value=String(Number(header.value)-1===t.headerIndex&&t.columns?.[k]!=null?t.columns[k]:idx)}}
 header.addEventListener('change',updateColumns);updateColumns();maprow.append(button('Apply',()=>{try{const cols=Object.fromEntries(Object.entries(selectors).map(([k,s])=>[k,s.value===''?-1:Number(s.value)]));const h=Number(header.value)-1;const sameRows=t.rows.length&&h===t.headerIndex&&['well','gene','sample'].every(k=>cols[k]===t.columns?.[k]);if(sameRows){if(cols.ct>=0&&['well','gene','sample'].some(k=>cols[k]===cols.ct))throw Error('Choose a separate raw Ct column.');rememberHistory();t.ctIndex=cols.ct;t.columns.ct=cols.ct;}else{if(t.rows.some(r=>r.assigned||r.experiment||r.sample!==r.originalSample)&&!confirm('Applying a new mapping clears cell line, experiment and sample-name changes in this table. Continue?'))return;rememberHistory();applyMapping(t,h,cols);}renderTables();refreshOrders()}catch(e){mappingStatus.textContent=e.message;mappingStatus.className='status error'}}));map.append(maprow);const mappingStatus=el('p',t.error,'status error');map.append(mappingStatus);body.append(map);
 if(!t.rows.length)return card;
 const displayColumns=displaySchema.fields.map(d=>({label:d.label,index:displaySchema.mapping.get(t).get(d.key)}));
 // Keep a well identifier available even if one instrument exports only its position.
 if(displaySchema.needsWellIdentifier)displayColumns.unshift({label:'Selected Well',wellIdentifier:true});
 if(t.ctIndex<0)body.append(el('p','QC unavailable for Ct differences: select the raw Ct column in Column Setup (not Ct Mean).','qc-legend'));else body.append(el('p','QC raw Ct: '+workbookColumn(t.ctIndex)+' · '+(t.defs.find(d=>d.index===t.ctIndex)?.label||'Ct'),'muted'));
 const action=el('div',undefined,'actions'),line=el('input');line.placeholder='Cell Line';line.value=t.cellLine;line.addEventListener('input',()=>t.cellLine=line.value);
 const choices=el('span',undefined,'count');
 const assign=button('Assign Selected',()=>{const name=line.value.trim();if(!name){alert('Enter a cell line.');line.focus();return}const selected=filtered(t).filter(r=>r.checked);if(!selected.length)return;if(selected.some(r=>r.assigned&&r.assigned!==name)&&!confirm('Change the cell line for already assigned selected wells in this filter?'))return;rememberHistory();for(const r of selected)r.assigned=name;t.cellLine="";renderTables();refreshOrders()});assign.className='primary';
 const toggle=button('Select Filtered',()=>{toggleFilteredRows(filtered(t));draw()});action.append(toggle,line,assign,button('Unassign Selected',()=>{const selected=filtered(t).filter(r=>r.checked&&r.assigned);if(!selected.length)return;rememberHistory();for(const r of selected){r.assigned='';r.experiment=''}renderTables();refreshOrders()}),choices);body.append(action);
 const scroll=el('div',undefined,'scroll'),matrix=el('table'),thead=el('thead'), tr=el('tr');['Select','Sample Name','Cell Line','QC',...displayColumns.map(d=>d.label)].forEach(x=>tr.append(el('th',x)));thead.append(tr);matrix.append(thead);const tbody=el('tbody');matrix.append(tbody);scroll.append(matrix);body.append(scroll);
 const pager=el('div',undefined,'split'),nav=el('div',undefined,'page'),status=el('span',undefined,'count'),pageLabel=el('span'),prev=button('‹',()=>{t.page--;draw()}),next=button('›',()=>{t.page++;draw()});nav.append(prev,pageLabel,next);pager.append(status,nav);body.append(pager);
 const PAGE=100;
 function counts(){updateToggleButton(toggle,filtered(t));choices.textContent=checkedCount(t)+' selected';assign.disabled=!filtered(t).some(r=>r.checked);status.textContent=t.rows.filter(r=>r.assigned).length+' / '+t.rows.length+' assigned · '+t.rows.filter(r=>qcFlags.has(r)).length+' QC flagged'+(t.skipped?' · '+t.skipped+' non-well rows skipped':'');refreshExperimentPool();refreshOrders()}
 function draw(){const rows=filtered(t),pages=Math.max(1,Math.ceil(rows.length/PAGE));t.page=Math.max(0,Math.min(t.page,pages-1));tbody.replaceChildren();for(const r of rows.slice(t.page*PAGE,(t.page+1)*PAGE)){
 const tr=el('tr');if(r.assigned){tr.classList.add('assigned');tr.style.setProperty('--cell-line-bg',cellLineColor(r.assigned))}if(qcFlags.has(r)){tr.classList.add('qc-warning');tr.title=qcLabel(qcFlags,r)}const td=el('td'),cb=el('input');cb.type='checkbox';cb.checked=r.checked;cb.setAttribute('aria-label','Select well '+r.well);cb.addEventListener('change',()=>{rememberHistory();r.checked=cb.checked;counts()});td.append(cb);tr.append(td,editableSampleCell(t,r),el('td',r.assigned,'badge'),el('td',qcLabel(qcFlags,r),'qc-reason'));for(const def of displayColumns)tr.append(el('td',def.wellIdentifier?r.well:val(r.raw[def.index])));tbody.append(tr)}
 if(!rows.length){const tr=el('tr'),td=el('td','No matching wells.');td.colSpan=displayColumns.length+4;tr.append(td);tbody.append(tr)}
 pageLabel.textContent=(t.page+1)+' / '+pages;prev.disabled=t.page===0;next.disabled=t.page>=pages-1;counts()}
 tableDraws.set(t,draw);draw();return card;
}
function assignedRows(all=tables){return all.flatMap(t=>t.rows.filter(r=>r.checked&&r.assigned).map(r=>({t,r})))}
const poolChoices={sample:null,assigned:null,gene:null};
function resetPoolChoices(){for(const k of Object.keys(poolChoices))poolChoices[k]=null}
function poolBase(){return assignedRows()}
function poolMatches(base=poolBase()){return base.filter(({r})=>Object.keys(poolChoices).every(k=>poolChoices[k]===null||poolChoices[k].includes(r[k])))}
function refreshPoolPreview(){
 const matched=poolMatches(),groups=new Map();
 // Display counts by the current condition; retain original pair IDs for QC and rename.
 for(const {t,r} of matched){
  if(!r.replicateSet)originalPairs(t);
  const key=JSON.stringify([r.sample,r.assigned,r.gene]);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push({t,r})
 }
 const body=$('pool-preview');body.replaceChildren();
 for(const entries of groups.values()){
  const {r}=entries[0],count=entries.length;
  const sets=new Set(entries.map(({r})=>r.replicateSet));
  const experiments=[...new Set(entries.map(({r})=>r.experiment||'—'))];
  const issues=[...new Set(entries.map(({r})=>r.replicateIssue).filter(Boolean))];
  const tr=el('tr');
  tr.title=[...new Set(entries.map(({t,r})=>t.file+' / '+t.sheet+' · '+r.replicateSet))].join('\n');
  if(entries.every(({r})=>r.experiment))tr.classList.add('pool-assigned');
  if(count!==2||sets.size!==1||issues.length){
   tr.classList.add('pool-replicate-warning');
   tr.title+='\nExpected one complete 2-well pair; found '+count+' selected wells'+(issues.length?' · '+issues.join('; '):'')
  }
  for(const value of [r.sample,r.assigned,r.gene,experiments.join(', '),String(count)])tr.append(el('td',value));
  body.append(tr)
 }
 if(!groups.size){const tr=el('tr'),td=el('td','No matching wells');td.colSpan=5;tr.append(td);body.append(tr)}
 const setCount=new Set(matched.map(({r})=>r.replicateSet)).size;
 $('pool-match-count').textContent=setCount+(setCount===1?' set':' sets');
 $('assign-experiment').disabled=!matched.length;$('unassign-experiment').disabled=!matched.some(({r})=>r.experiment)
}
function refreshExperimentPool(){
 const all=assignedRows(),base=poolBase();
 $('pool-summary').textContent=all.length+' selected, assigned wells · '+all.filter(({r})=>!r.experiment).length+' without experiment';
 $('pool-empty').hidden=!!all.length;$('grouping-content').hidden=!all.length;
 for(const k of Object.keys(poolChoices)){
  const values=unique(base.map(({r})=>r[k])),list=$('pool-'+k);
  poolChoices[k]=reconcileChoice(poolChoices[k],values);list.replaceChildren();
  for(const value of values){const cb=el('input');cb.type='checkbox';cb.checked=choiceChecked(poolChoices[k],value);
   cb.addEventListener('change',()=>{rememberHistory();poolChoices[k]=toggleChoice(poolChoices[k],values,value,cb.checked);refreshPoolPreview()});
   const l=el('label');l.append(cb,document.createTextNode(value));list.append(l)
  }
  if(!values.length)list.append(el('span','No values','muted'));
 }
 refreshPoolPreview()
}
function changeExperimentForMatches(name){
 const matched=poolMatches();if(!matched.length)return 0;
 rememberHistory();for(const {r} of matched)r.experiment=name;
 resetPoolChoices();renderTables();refreshOrders();
 return matched.length
}
for(const k of Object.keys(poolChoices))$('pool-all-'+k).addEventListener('click',()=>{rememberHistory();poolChoices[k]=toggleAllChoice(poolChoices[k],unique(poolBase().map(({r})=>r[k])));refreshExperimentPool()});
$('pool-reset').addEventListener('click',()=>{rememberHistory();resetPoolChoices();refreshExperimentPool()});

$('assign-experiment').addEventListener('click',()=>{
 const input=$('experiment-name'),name=input.value.trim();if(!name){input.focus();return}
 const matches=poolMatches();if(matches.some(({r})=>r.experiment&&r.experiment!==name)&&!confirm('Move matching wells to '+name+'?'))return;
 const count=changeExperimentForMatches(name);$('pool-status').textContent=count+' wells added to '+name+'.';input.value=''
});
$('unassign-experiment').addEventListener('click',()=>{if(!confirm('Remove matching wells from their experiments?'))return;const count=changeExperimentForMatches('');$('pool-status').textContent=count+' wells removed from experiments.'});

const undoStack=[],redoStack=[],HISTORY_LIMIT=60;
const copyChoices=obj=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,Array.isArray(v)?[...v]:v]));
function captureHistory(){
 return {tables:tables.map(t=>({t,props:{...t,columns:t.columns?{...t.columns}:undefined,rows:[...t.rows]},fields:t.rows.map(r=>[r,r.sample,r.originalSample,r.assigned,r.experiment,r.checked])})),
 pending:[...pending],sheets:pending.flatMap(f=>f.sheets.map(s=>[s,s.selected,s.imported])),
 filters:copyChoices(sharedFilter),pool:copyChoices(poolChoices),orders:['cellLines','genes','samples'].map(id=>$(id).value),
 colors:[...cellLineColors]};
}
function updateHistoryButtons(){$('undo').disabled=!undoStack.length;$('redo').disabled=!redoStack.length}
function rememberHistory(state=captureHistory()){undoStack.push(state);if(undoStack.length>HISTORY_LIMIT)undoStack.shift();redoStack.length=0;updateHistoryButtons()}
function restoreHistory(state){
 tables=state.tables.map(({t,props,fields})=>{Object.assign(t,props,{rows:[...props.rows],columns:props.columns?{...props.columns}:undefined});for(const [r,sample,originalSample,assigned,experiment,checked] of fields)Object.assign(r,{sample,originalSample,assigned,experiment,checked});return t});
 pending=[...state.pending];for(const [sheet,selected,imported] of state.sheets)Object.assign(sheet,{selected,imported});
 Object.assign(sharedFilter,copyChoices(state.filters));Object.assign(poolChoices,copyChoices(state.pool));cellLineColors.clear();for(const [k,v] of state.colors)cellLineColors.set(k,v);
 for(const [i,id] of ['cellLines','genes','samples'].entries())$(id).value=state.orders[i];
 $('auto-assign-status').textContent='';$('pool-status').textContent='';$('exportStatus').textContent='';
 refreshPending();renderTables();for(const [i,id] of ['cellLines','genes','samples'].entries())$(id).value=state.orders[i];refreshSummary();updateHistoryButtons()
}
function undoEdit(){if(!undoStack.length)return;redoStack.push(captureHistory());restoreHistory(undoStack.pop())}
function redoEdit(){if(!redoStack.length)return;undoStack.push(captureHistory());restoreHistory(redoStack.pop())}
$('undo').addEventListener('click',undoEdit);$('redo').addEventListener('click',redoEdit);
document.addEventListener('keydown',e=>{
 if(!(e.ctrlKey||e.metaKey)||e.altKey||e.isComposing)return;
 const key=e.key.toLowerCase();if(key!=='z'&&key!=='y')return;
 const target=e.target;if(target?.isContentEditable||target?.tagName==='TEXTAREA'||target?.tagName==='INPUT'&&!['checkbox','radio','button'].includes(target.type))return;
 e.preventDefault();e.stopPropagation();if(key==='y'||e.shiftKey)redoEdit();else undoEdit()
});
for(const id of ['cellLines','genes','samples']){
 const input=$(id);let before;
 input.addEventListener('focus',()=>{before=input.value});
 input.addEventListener('change',()=>{if(before!==undefined&&before!==input.value){const state=captureHistory();state.orders[['cellLines','genes','samples'].indexOf(id)]=before;rememberHistory(state)}before=input.value})
}
function orderValues(text){return unique(text.split(/\r?\n/).map(x=>x.trim()))}
function refreshOrders(reset=false){const rows=assignedRows();for(const [id,k] of [['cellLines','assigned'],['genes','gene'],['samples','sample']]){const used=unique(rows.map(x=>x.r[k]));const before=reset?[]:orderValues($(id).value);$(id).value=unique([...before.filter(v=>used.includes(v)),...used]).join('\n')}refreshSummary()}
$('resetOrder').addEventListener('click',()=>{rememberHistory();refreshOrders(true)});
function exportCandidates(){return assignedRows().filter(({r})=>r.experiment)}
function currentExportRows(){return exportCandidates()}
function experimentGroups(entries){const groups=new Map();for(const entry of entries){const name=entry.r.experiment||'Experiment 1';if(!groups.has(name))groups.set(name,[]);groups.get(name).push(entry)}return groups}
function refreshSummary(){
 updateSelectionCount();
 const all=assignedRows(),candidates=exportCandidates(),rows=currentExportRows(),groups=experimentGroups(rows),unassigned=all.length-candidates.length;
 $('summary').textContent=groups.size+' experiment(s) · '+rows.length+' rows'+(unassigned?' · '+unassigned+' without experiment (not exported)':'');
 const wrap=$('export-groups');wrap.replaceChildren();const used=new Set();for(const [name,entries] of groups){const item=el('div',undefined,'export-group split'),info=el('div');info.append(el('strong',name),el('div',entries.length+' rows · '+unique(entries.map(({r})=>r.assigned)).length+' cell lines','muted'));const link=el('a','Export Excel','rn-download');link.href='#';link.download=safeExperimentFilename(name,used);link.addEventListener('click',event=>{try{const current=experimentGroups(currentExportRows()).get(name);if(!current?.length)throw Error('No exportable rows.');prepareDownload(link,workbookFor(current));$('exportStatus').textContent='Excel file ready: '+link.download;}catch(error){event.preventDefault();$('exportStatus').textContent=error.message;}});const save=el('button','Save to OneDrive','primary');save.type='button';save.addEventListener('click',async()=>{
      save.disabled=true;$('exportStatus').textContent='Saving to qPCR/Merged…';
      try{const current=experimentGroups(currentExportRows()).get(name);if(!current?.length)throw Error('No exportable rows.');
        const saved=await adapter.saveExport(link.download,workbookFor(current));$('exportStatus').textContent='Saved: '+saved.path;
      }catch(error){$('exportStatus').textContent='Not saved: '+error.message+' You can still use Export Excel.';}finally{save.disabled=false;}
    });const actions=el('div',undefined,'actions export-actions');actions.append(save,link);item.append(info,actions);wrap.append(item)}
}
$('clear').addEventListener('click',()=>{if((tables.length||pending.length)&&!confirm('Clear all imported data?'))return;generation++;undoStack.length=0;redoStack.length=0;updateHistoryButtons();pending=[];tables=[];resetSharedFilters();resetPoolChoices();$('pool-status').textContent='';$('auto-assign-status').textContent='';cellLineColors.clear();$('files').value='';$('genes').value='';$('samples').value='';$('cellLines').value='';$('experiment-name').value='';$('sample-name').value='';$('fileStatus').textContent='';$('exportStatus').textContent='';refreshPending();renderTables()});
function orderedGroups(entries,geneOrder,sampleOrder,cellLineOrder=[]){
 const groups=new Map(),genes=unique([...geneOrder,...entries.map(x=>x.r.gene)]),samples=unique([...sampleOrder,...entries.map(x=>x.r.sample)]);
 const gr=new Map(genes.map((x,i)=>[x,i])),sr=new Map(samples.map((x,i)=>[x,i]));
 for(const name of unique([...cellLineOrder,...entries.map(e=>e.r.assigned)]))if(entries.some(e=>e.r.assigned===name))groups.set(name,[]);for(const entry of entries)groups.get(entry.r.assigned).push(entry)
 for(const rows of groups.values())rows.sort((a,b)=>(gr.get(a.r.gene)??genes.length)-(gr.get(b.r.gene)??genes.length)||(sr.get(a.r.sample)??samples.length)-(sr.get(b.r.sample)??samples.length)||a.t.id-b.t.id||(a.r.replicateOrdinal??a.r.sourceRow)-(b.r.replicateOrdinal??b.r.sourceRow)||a.r.sourceRow-b.r.sourceRow);
 return groups;
}
function uniqueSheetName(name,used){const base=name.replace(/[\[\]:*?/\\]/g,'_').replace(/^'+|'+$/g,'').trim().slice(0,31)||'Cell Line';let candidate=base;for(let i=2;used.has(candidate.toLowerCase());i++){const end=' ('+i+')';candidate=base.slice(0,31-end.length)+end}used.add(candidate.toLowerCase());return candidate}
// Export-only schema normalization: preserve original rows, values and replicate IDs.
const exportColumnAliases=[
 ['Well','Well Number','Well No.'],['Well Position','Well Location'],['Omit'],
 ['Target Name','Target','Gene Name','Gene','Detector Name','Detector','Assay Name'],
 ['Task'],['Reporter'],['Quencher'],
 ['Ct','CT','Ct Value','Cq','Cp','Cq Value','Ct Result','Cycle Threshold'],
 ['Ct Mean','Mean Ct','Average Ct','Avg Ct','Cq Mean','Mean Cq','Cp Mean'],
 ['Ct SD','Ct Std Dev','Ct Standard Deviation','Cq SD','Cp SD'],
 ['Ct SE','Ct Standard Error','Cq SE'],
 ['RQ','Relative Quantity'],['RQ Min','RQ Minimum'],['RQ Max','RQ Maximum'],
 ['ΔCt','Delta Ct','dCt'],['ΔCt Mean','Delta Ct Mean','Mean Delta Ct'],['ΔCt SE','Delta Ct SE'],['ΔCt SD','Delta Ct SD'],
 ['ΔΔCt','Delta Delta Ct','ddCt'],
 ['Quantity'],['Quantity Mean','Mean Quantity'],['Quantity SD','Quantity Std Dev'],
 ['Y-Intercept','Y Intercept'],['R²','R^2','R(superscript 2)','R Square','R Squared'],['Slope'],['Efficiency'],
 ['Automatic Ct Threshold','Auto Ct Threshold'],['Ct Threshold'],
 ['Automatic Baseline','Auto Baseline'],['Baseline Start','Baseline Start Cycle'],['Baseline End','Baseline End Cycle'],
 ['Amp Status','Amplification Status'],['Comments','Comment'],
 ['Tm1','Tm 1'],['Tm2','Tm 2'],['Tm3','Tm 3'],['Tm4','Tm 4'],
 ['HIGHSD','HIGH SD'],['NOAMP','NO AMP'],['EXPFAIL','EXP FAIL'],['THOLDFAIL','THOLD FAIL'],['MTP']
];
const exportAliasMap=new Map(exportColumnAliases.flatMap(([label,...aliases])=>[label,...aliases].map(a=>[norm(a),label])));
const exportRank=new Map(exportColumnAliases.map(([label],i)=>[label,i]));
function exportColumnIdentity(t,d){
 const label=d.label;
 if(d.index===t.columns?.gene)return {base:'Target Name',label:'Target Name'};
 if(d.index===t.ctIndex&&t.ctIndex>=0)return {base:'Ct',label:'Ct'};
 const canonical=exportAliasMap.get(norm(label));
 if(canonical)return {base:canonical,label:canonical};
 // Unrecognized labels match only by case and whitespace, not by guessed meaning.
 return {base:'raw:'+label.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase(),label}
}
function alignedExportSchema(tables){
 const definitions=new Map(),mapping=new Map();
 for(const t of tables){
  const seen=new Map(),columns=new Map();
  const defs=resultColumns(t).filter(d=>norm(d.label)!=='experiment');
  // If aliases collide within one source, prioritize its explicitly mapped raw Ct and target.
  const priority=d=>d.index===t.ctIndex||d.index===t.columns?.gene?0:1;
  defs.sort((a,b)=>priority(a)-priority(b)||a.index-b.index);
  for(const d of defs){
   const {base,label}=exportColumnIdentity(t,d),count=(seen.get(base)||0)+1;
   seen.set(base,count);
   const key=JSON.stringify([base,count]);
   columns.set(key,d.index);
   if(!definitions.has(key))definitions.set(key,{key,label:count===1?label:label+' ('+count+')',rank:exportRank.get(base)??Infinity,base,count})
  }
  mapping.set(t,columns)
 }
 const fields=[...definitions.values()].sort((a,b)=>
  a.rank===b.rank?a.base.localeCompare(b.base)||a.count-b.count:a.rank-b.rank);
 return {fields,mapping}
}
// UI only: intersect populated fields across successfully imported result tables.
function commonDisplaySchema(all){
 const sources=all.filter(t=>t.rows.length),schema=alignedExportSchema(sources);
 const fields=schema.fields.filter(f=>sources.every(t=>{
  const index=schema.mapping.get(t).get(f.key);
  return index!==undefined&&t.rows.some(r=>String(val(r.raw[index])??'').trim()!=='')
 }));
 const needsWellIdentifier=sources.some(t=>!fields.some(f=>schema.mapping.get(t).get(f.key)===t.columns?.well));
 return {fields,mapping:schema.mapping,needsWellIdentifier}
}
function makeWorkbook(entries,geneOrder,sampleOrder,cellLineOrder=[],exportFlags=qcFlags,schemaEntries=entries){
 if(!entries.length)throw Error('No assigned rows.');
 const groups=orderedGroups(entries,geneOrder,sampleOrder,cellLineOrder);
 const schema=alignedExportSchema(new Set([...schemaEntries,...entries].map(x=>x.t)));
 const keys=schema.fields.map(d=>d.key),headings=['Sample Name','Cell Line'],labels=new Set(headings.map(norm));
 for(const {label} of schema.fields){const original=norm(label)==='cellline'?'Original '+label:label;let uniqueLabel=original,i=2;while(labels.has(norm(uniqueLabel)))uniqueLabel=original+' ('+(i++)+')';labels.add(norm(uniqueLabel));headings.push(uniqueLabel)}
 for(const base of ['Source File','Source Sheet','Source Row','QC Flag','Technical Replicate Set']){let label=base,i=2;while(labels.has(norm(label)))label=base+' ('+(i++)+')';labels.add(norm(label));headings.push(label)}
 const decl='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main',rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships',pkg='http://schemas.openxmlformats.org/package/2006/relationships';
 const files=[],sheetTags=[],relations=[],overrides=[],used=new Set();
 const cell=(c,j,i,header=false,red=false)=>{
  const value=val(c),type=typeof c==='object'&&c?c.type:'str';
  const start='<c r="'+workbookColumn(j+1)+(i+2)+'"'+(header?' s="1"':red?' s="2"':'');if(value==='')return red?start+'/>':'';
  if(type==='n'&&/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(value)&&Number.isFinite(Number(value)))return start+'><v>'+value+'</v></c>';
  if(type==='b')return start+' t="b"><v>'+(value==='TRUE'?'1':'0')+'</v></c>';
  if(type==='e')return start+' t="e"><v>'+workbookText(value)+'</v></c>';
  return start+' t="inlineStr"><is><t xml:space="preserve">'+workbookText(value)+'</t></is></c>';
 };
 let id=0;
 for(const [name,entries] of groups){id++;if(entries.length>=1048575||headings.length>=16384)throw Error('Excel worksheet size limit exceeded.');
 const sheet=uniqueSheetName(name,used),path='worksheets/sheet'+id+'.xml';const rows=[headings];
 for(const {t,r} of entries){const map=schema.mapping.get(t);rows.push([r.sample,r.assigned,...keys.map(k=>r.raw[map.get(k)]),t.file,t.sheet,{value:String(r.sourceRow),type:'n'},qcLabel(exportFlags,r),r.replicateSet])}
 const data=rows.map((row,i)=>'<row r="'+(i+2)+'">'+row.map((c,j)=>cell(c,j,i,i===0,i>0&&exportFlags.has(entries[i-1].r))).join('')+'</row>').join('');
 const widths=headings.map((h,j)=>'<col min="'+(j+2)+'" max="'+(j+2)+'" width="'+Math.min(40,Math.max(13,h.length+3))+'" customWidth="1"/>').join('');
 const range='B2:'+workbookColumn(headings.length)+(rows.length+1);
 files.push(['xl/'+path,decl+'<worksheet xmlns="'+ns+'"><dimension ref="'+range+'"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+widths+'</cols><sheetData>'+data+'</sheetData><autoFilter ref="'+range+'"/></worksheet>']);
 sheetTags.push('<sheet name="'+workbookText(sheet)+'" sheetId="'+id+'" r:id="rId'+id+'"/>');
 relations.push('<Relationship Id="rId'+id+'" Type="'+rel+'/worksheet" Target="'+path+'"/>');
 overrides.push('<Override PartName="/xl/'+path+'" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>')
 }
 relations.push('<Relationship Id="rIdStyles" Type="'+rel+'/styles" Target="styles.xml"/>');
 files.push(['xl/styles.xml',decl+'<styleSheet xmlns="'+ns+'"><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><sz val="11"/><color rgb="FFB00020"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE9E6E1"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>']);
 files.push(['[Content_Types].xml',decl+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+overrides.join('')+'</Types>']);
 files.push(['_rels/.rels',decl+'<Relationships xmlns="'+pkg+'"><Relationship Id="rId1" Type="'+rel+'/officeDocument" Target="xl/workbook.xml"/></Relationships>']);
 files.push(['xl/workbook.xml',decl+'<workbook xmlns="'+ns+'" xmlns:r="'+rel+'"><bookViews><workbookView/></bookViews><sheets>'+sheetTags.join('')+'</sheets></workbook>']);
 files.push(['xl/_rels/workbook.xml.rels',decl+'<Relationships xmlns="'+pkg+'">'+relations.join('')+'</Relationships>']);
 return workbookZip(files)
}
function safeExperimentFilename(name,used=new Set()){
 const base=name.replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_').replace(/^\.+|[ .]+$/g,'').trim().slice(0,100)||'Experiment';
 const clean=/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(base)?'_'+base:base;
 let stem=clean;for(let i=2;used.has(stem.toLowerCase());i++)stem=clean+' ('+i+')';used.add(stem.toLowerCase());return 'qPCR_'+stem+'_MH_data_merged.xlsx'
}
function workbookFor(entries){return makeWorkbook(entries,orderValues($('genes').value),orderValues($('samples').value),orderValues($('cellLines').value),qcFlags,currentExportRows())}
function prepareDownload(link,blob){const url=URL.createObjectURL(blob);link.href=url;setTimeout(()=>{if(link.href===url)link.href='#';URL.revokeObjectURL(url)},60000)}

};
})(window);
