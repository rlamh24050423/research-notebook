(function(global){
"use strict";
global.RNToolModules=global.RNToolModules||{};
global.RNToolModules["analysis"]=function(root,adapter){
const realDocument=global.document;
const style=realDocument.createElement("style");style.textContent="\n\n*{box-sizing:border-box}\n.rn-tool-content{margin:0;background:var(--page);color:var(--ink);font:14px/1.45 -apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif}\nmain{max-width:1400px;margin:auto;padding:32px 24px 48px}\nh1,h2,h3,p{margin:0}\nh1{font-size:clamp(26px,3vw,34px);line-height:1.15;letter-spacing:-.038em;margin-bottom:18px;color:var(--accent-hover)}\nh2{font-size:17px;line-height:1.3;letter-spacing:-.015em}\nh3{font-size:14px;line-height:1.25;overflow-wrap:anywhere}\nbutton,select,input,textarea{font:inherit;color:inherit}\nbutton,select{min-height:35px;padding:5px 11px;background:var(--field);border:1px solid var(--border);border-radius:2px}\nbutton{cursor:pointer}\nbutton:hover:not(:disabled){background:var(--tint);border-color:var(--accent-border);color:var(--accent-hover)}\n:is(#add-experiment,#legacy-analyse){background:var(--accent);border-color:var(--accent);color:var(--field);font-weight:650}\n:is(#add-experiment,#legacy-analyse):hover:not(:disabled){background:var(--accent-hover);border-color:var(--accent-hover);color:var(--field)}\nbutton:disabled{cursor:default;opacity:.55}\nbutton:focus-visible,select:focus-visible,input:focus-visible,textarea:focus-visible,summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\ninput,textarea{background:var(--field);border:1px solid var(--border);border-radius:2px;padding:7px 9px;width:100%;min-width:0}\ntextarea{display:block;resize:vertical;font:12px/1.45 ui-monospace,monospace;tab-size:4}\n.tabs{display:flex;gap:4px;align-items:center;margin-bottom:14px;min-width:0}\n.tabs button{border:1px solid transparent;border-radius:2px;background:transparent;padding-inline:12px;font-weight:600;color:var(--muted);white-space:nowrap}\n.tabs [aria-selected=\"true\"]{color:var(--accent-hover);background:var(--tint);border-color:var(--accent-border)}\nmain>nav.tabs{width:max-content;max-width:100%;padding:4px;background:var(--warm);border:1px solid var(--border);border-radius:2px;margin-bottom:20px}\n@container (max-width:420px){main>nav.tabs{width:100%}main>nav.tabs button{flex:1;padding-inline:5px;min-width:0}}\n.panel,.target{border:1px solid var(--border);border-radius:2px;background:var(--surface);min-width:0}\n.panel{padding:16px}\n.input-grid{display:grid;grid-template-columns:minmax(150px,200px) minmax(0,1fr);align-items:start;gap:12px}\n.target-entry textarea{min-height:128px;margin-top:9px}\n.section-heading,.actions,.control-settings,.control-strip{display:flex;align-items:center;flex-wrap:wrap;gap:8px}\n.section-heading{justify-content:space-between;margin-bottom:8px}\n.sample-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,225px),1fr));gap:8px}\n.sample-card{border:1px solid var(--border);border-radius:2px;padding:8px;background:var(--shade)}\n.sample-card label{display:grid;gap:3px;font-size:12px;font-weight:600}\n.name-field{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:5px;margin-bottom:7px}\n.name-field button{font-size:12px;min-height:30px}\n.sample-card textarea{min-height:66px;font-weight:400}\n.count,.status{color:var(--muted);font-size:12px}\n.count{display:block;margin-top:4px}\n.status{margin-top:7px;overflow-wrap:anywhere}\n.status:empty{display:none}\n.invalid,.problem{color:var(--warning)}\n.legacy{margin-bottom:12px}\n.import-tables{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:8px;margin:8px 0}\n.import-table{padding:7px;border:1px solid var(--border);border-radius:2px;min-width:0}\n.import-table header{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;min-height:27px}\n.import-table label{font-weight:650;font-size:12px}\n.import-table button{min-height:25px;font-size:12px}\n.import-table textarea{min-height:76px}\n.import-mapping{margin-top:6px;font-size:12px;color:var(--muted)}\n.import-mapping .mapping-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:5px;margin-top:5px}\n.import-mapping .mapping-fields label{display:grid;gap:3px}\n.import-match-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:5px 9px;margin-top:6px;max-height:290px;overflow:auto}\n.import-match-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:6px;background:var(--shade);padding:5px 7px;border-radius:2px}\n.import-match-row span{overflow-wrap:anywhere;color:var(--ink)}\n.import-match-row small{display:block;color:var(--muted)}\n.import-match-row select{width:100%;min-width:0}\n.import-mapping input[type=\"checkbox\"]{width:auto;margin:4px 3px 0 0;accent-color:var(--accent)}\nsummary{cursor:pointer;font-weight:600}\n.control-panel{margin-bottom:13px}\n.control-settings{align-items:end;gap:10px}\n.control-settings label{display:grid;gap:3px;font-size:12px;font-weight:600;min-width:0}\n.control-settings select{max-width:min(300px,72vw);font-weight:400}\n.control-strip{margin:9px 0 0;align-items:flex-end}\n.control-tabs{margin:0;flex:1;overflow-x:auto;flex-wrap:nowrap;min-width:0}\n.control-tabs button{max-width:250px;overflow:hidden;text-overflow:ellipsis}\n.control-strip>button{font-size:12px}\n.calculation-help{margin:8px 0 0;font-size:12px;color:var(--muted)}\n.calculation-help p{margin-top:4px}\n.targets{display:grid;grid-template-columns:minmax(0,1fr);align-items:start;gap:14px}\n.target{overflow:hidden}\n.target header{background:var(--warm);padding:10px 12px;display:flex;gap:8px;flex-wrap:wrap;align-items:baseline;border-bottom:1px solid var(--border)}\n.target header .invalid{font-size:11px}\n.scroll{overflow:auto}\n.calc{width:100%;border-collapse:separate;border-spacing:0;text-align:left;font-size:11px;line-height:1.25;font-variant-numeric:tabular-nums}\n.calc th,.calc td{padding:5px 7px;border-bottom:1px solid var(--line);white-space:nowrap;vertical-align:middle}\n.calc thead th{background:var(--warm);color:var(--muted);font-weight:650}\n.calc td{background:var(--surface)}\n.ct-spread{color:var(--qc-red)}\n.calc td.ct-invalid,.calc td.ct-spread{color:var(--qc-red)!important}\n.calc td.ct-spread-high{color:var(--qc-red)!important}\n.ct-spread-high{color:var(--qc-red);font-weight:750}\n.ct-spread-legend{margin:0 0 8px;font-size:12px;color:var(--muted)}\n.calc tbody:nth-of-type(even) td,.calc tbody:nth-of-type(even) .sample-label{background:var(--shade)}\n.calc tbody+tbody tr:first-child>*{border-top:1px solid var(--border)}\n.calc .sample-label,.calc thead th:first-child{position:sticky;left:0;z-index:1}\n.calc .sample-label{background:var(--surface);font-weight:700}\n.target .result-sample-name{display:block;max-width:none;white-space:normal;overflow-wrap:anywhere}\n.calc .sample-label.is-control{color:var(--accent)}\n.calc .reference-raw{color:var(--muted)}\n.calc .reference-raw span{display:block}\n.calc .result-cell{background:var(--tint)!important;color:var(--accent);font-weight:700}\n.calc .result-cell small{display:block;font-weight:400;font-size:10px;color:var(--warning);max-width:90px;white-space:normal}\n.num{text-align:right}\n[hidden]{display:none!important}\n@container (max-width:1160px){.targets{grid-template-columns:1fr}}\n@container (max-width:550px){main{padding:17px 9px 32px}.input-grid{grid-template-columns:1fr}.target-entry textarea{min-height:72px}}\n.gene-list{margin-top:7px;color:var(--muted);font-size:12px;overflow-wrap:anywhere}\n.gene-list strong{color:var(--ink)}\n.matched-settings{padding-top:9px;margin-top:8px;border-top:1px solid var(--border)}\n.matched-assignments{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:6px 10px;margin-top:7px}\n.matched-assignments label{display:grid;gap:3px;min-width:0;font-size:12px}\n.matched-assignments span{font-weight:600;overflow-wrap:anywhere}\n#matched-assignments{grid-template-columns:repeat(auto-fill,minmax(min(100%,215px),1fr));gap:10px 12px;margin-top:8px}\n#matched-assignments label{grid-template-rows:34px 36px;gap:4px}\n#matched-assignments span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;line-height:17px;overflow:hidden}\n#matched-assignments select{width:100%;min-width:0;height:36px;min-height:36px;max-height:36px;text-overflow:ellipsis}\n.target .calc{table-layout:fixed;min-width:730px}\n.target .calc th,.target .calc td{white-space:normal;overflow-wrap:anywhere}\n.target .calc .well-entry{white-space:nowrap}\n.target .calc thead th:first-child{width:13%}\n.target .calc thead th:nth-child(2){width:8%}\n.calc .control-group th{background:var(--tint);color:var(--accent);padding:5px 7px;text-align:left}\n.reference-view-strip{display:flex;align-items:center;gap:8px;margin-bottom:12px}\n.reference-view-strip .tabs{margin:0;min-width:0;overflow-x:auto}\n.reference-view-strip .tabs button{flex:none}\n.reference-view-strip>button{flex:none;min-width:32px;font-size:17px;line-height:1}\n.target-entry .section-heading{margin-bottom:0}\n#summary-results{display:grid;gap:12px;align-items:start}\n.summary-reference{min-width:0}\n.summary-reference-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,225px),1fr));gap:8px;align-items:start}\n.sample-order{grid-column:1/-1}\n.sample-order .scroll{max-height:220px}\n.sample-order thead th{position:sticky;top:0;z-index:1}\n.graph-settings{display:flex;gap:8px 12px;flex-wrap:wrap}\n.graph-settings label{display:grid;gap:4px;font-size:12px;font-weight:650;min-width:140px}\n.graph-gap-settings{display:flex;flex:1 0 100%;flex-wrap:wrap;align-items:center;gap:8px 16px;padding:8px 10px;border:1px solid var(--border);border-radius:2px}\n.graph-gap-fields{display:grid;grid-template-columns:repeat(2,minmax(88px,110px));gap:6px 8px}\n.graph-gap-fields label{min-width:0}\n.graph-gap-help{flex:1 1 240px;max-width:480px;font-size:12px;color:var(--muted)}\n.graph-gap-help p+p{margin-top:3px}\n.graph-sample-fields{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,180px),1fr));gap:5px 10px;margin-top:8px}\n.graph-sample-fields label{display:flex;align-items:baseline;gap:6px;overflow-wrap:anywhere}\n.graph-sample-fields input{width:auto;flex:none;accent-color:var(--accent)}\n#graph-y-step{max-width:150px}\n#graph-toolbar{position:sticky;top:0;z-index:5;max-height:52vh;overflow:auto;background:var(--surface);border-bottom:1px solid var(--border);padding:10px 4px 11px;margin-bottom:13px}\n#graph-toolbar h2{margin-bottom:8px}\n#graph-gallery{display:grid;gap:14px}\n.graph-reference-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:start}\n.graph-card{min-width:0;padding:9px;border:1px solid var(--border);border-radius:2px;background:var(--surface)}\n.graph-card svg{width:100%;max-width:var(--chart-width,590px);height:auto;display:block;color:var(--ink);font-family:inherit}\n.graph-card .status{margin-top:5px}\n.summary-block{min-width:0;border:1px solid var(--border);border-radius:2px;padding:9px 10px;background:var(--surface)}\n.summary-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px}\n.summary-heading button{min-height:27px;font-size:12px}\n.summary-table{width:100%;table-layout:fixed}\n.summary-table th,.summary-table td{width:auto;padding:3px 7px}\n.summary-table th{text-align:left;white-space:normal;overflow-wrap:anywhere}\n.summary-table td{white-space:normal;overflow-wrap:anywhere}\n#summary-results .summary-table th,#summary-results .summary-table td{text-align:left}\n.summary-table .control-result{background:var(--tint)!important;color:var(--accent)}\n.sample-order .summary-table th:nth-child(2){text-align:left}\n.copy-fallback{min-height:68px;margin-top:6px}\n#summary-status{margin:0 0 8px}\n.experiment-setup{margin-bottom:14px}\n.experiment-setup h2{margin-bottom:12px}\n.experiment-toolbar{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:12px}\n.experiment-form{display:grid;grid-template-columns:minmax(95px,.75fr) minmax(135px,1fr) auto;align-items:end;gap:8px;padding:10px;background:var(--shade);border:1px solid var(--line);border-radius:2px}\n.experiment-form.new-experiment{grid-template-columns:minmax(130px,1fr) auto}\n.experiment-form label{display:grid;gap:4px;font-size:12px;font-weight:600;min-width:0}\n.experiment-form :is(input,select){width:100%;min-height:35px}\n.experiment-form button{white-space:nowrap}\n.experiment-sample-heading{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 12px;margin-top:15px}\n.experiment-sample-heading h3{display:flex;flex-wrap:wrap;align-items:center;gap:8px}\n.selection-actions button{min-height:29px;padding:4px 6px;border-color:transparent;background:transparent;color:var(--accent-hover);font-size:12px}\n#experiment-sample-count{margin:0;color:var(--muted);font-weight:500;font-variant-numeric:tabular-nums}\n.experiment-samples{grid-template-columns:repeat(auto-fill,minmax(min(100%,345px),1fr));gap:0 20px;max-height:235px;overflow:auto;padding:0 3px 3px;margin:4px -3px 0}\n.experiment-samples label{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:start;align-content:center;gap:8px;min-width:0;min-height:34px;padding:6px 3px;border-bottom:1px solid var(--line);font-size:12px;line-height:1.5;cursor:pointer}\n.experiment-samples label:hover{background:var(--shade)}\n.experiment-samples label input{margin:2px 0 0}\n@container (max-width:990px){.experiment-toolbar{grid-template-columns:1fr}}\n@container (max-width:490px){.experiment-form{grid-template-columns:1fr 1fr}.experiment-form label:first-child{grid-column:1/-1}.experiment-form.new-experiment label:first-child{grid-column:auto}.experiment-form.new-experiment{grid-template-columns:minmax(0,1fr) auto}}\n.target-selection{padding:9px 0;margin-top:10px;border-top:1px solid var(--line)}\n.target-selection .section-heading{margin-bottom:1px}\n#analysis-targets{grid-template-columns:repeat(auto-fill,minmax(min(100%,120px),1fr));margin-top:5px}\n#analysis-targets label{padding:4px 2px}\n.target-output-select{display:flex;align-items:center;gap:6px}\n#excel-export-dialog{width:min(420px,calc(100% - 32px));color:var(--ink)}\n#excel-export-dialog::backdrop{background:#201a2a60}\n#excel-export-dialog input{display:block;margin-top:4px}\n#excel-export-dialog .actions{justify-content:flex-end;margin-top:12px}\n.reference-result-list{display:grid;gap:15px}\n.reference-result-heading{font-size:15px;color:var(--accent-hover);margin:0 0 7px}\n.well-entry{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}\n.well-entry input{width:12px;height:12px;margin:0;accent-color:var(--accent);flex:none}\n.sample-order select{width:100%;min-width:0;font-size:12px}\n.identity-setup{margin-top:6px}.identity-setup section{padding:9px;border:1px solid var(--line);border-radius:2px;margin-top:8px;background:var(--shade)}\n.identity-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px;align-items:end}\n.identity-fields label{display:grid;gap:4px;font-size:12px;font-weight:600;min-width:0}.identity-fields input,.identity-fields select{width:100%;min-width:0}\n.identity-wells{margin-top:7px}.identity-well-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:4px 10px;max-height:270px;overflow:auto;margin:8px 0}\n.identity-well-list label{display:flex;align-items:start;gap:5px;font-size:12px;overflow-wrap:anywhere}.identity-well-list input{width:auto;flex:none}\n.identity-preview{font-size:12px;color:var(--accent);overflow-wrap:anywhere;margin-top:6px}\n#identity-control-setup{margin-top:12px;padding:10px;border:1px solid var(--line);border-radius:2px;background:var(--shade)}\n#identity-control-setup label{display:grid;gap:4px;max-width:290px}\n.file-import{padding:12px;background:var(--shade);border:1px solid var(--line);border-radius:2px;margin:8px 0 12px}\n.file-import label{display:grid;gap:5px;font-size:12px;font-weight:600;min-width:0}\n.file-import input[type=file]{max-width:100%;width:auto}\n.file-sheet-group{border-top:1px solid var(--line);padding:7px 0;margin-top:4px}\n.file-sheet-group strong{font-size:12px;overflow-wrap:anywhere}\n.file-sheet-group label{display:flex;align-items:center;gap:6px;margin-top:5px;font-weight:400;overflow-wrap:anywhere}\n.file-sheet-group input{width:auto;flex:none;accent-color:var(--accent)}\n.import-source-name{font-size:12px;color:var(--muted);overflow-wrap:anywhere;margin:0 0 5px}\n/* Imported worksheet values remain in memory for calculation; only the raw text field is hidden. */\n.import-source-name + textarea{display:none}\n/* Individual-point inspection and temporary chart-only exclusions. */\n.graph-card{position:relative}\n.graph-point{cursor:pointer;outline:none}\n.graph-point:focus .graph-visible-dot,.graph-point:hover .graph-visible-dot{stroke:#aa465d;stroke-width:2.5}\n.graph-point-popover{position:absolute;z-index:10;width:max-content;max-width:min(300px,calc(100% - 16px));padding:9px 11px;background:var(--surface);color:var(--ink);border:1px solid var(--border);border-radius:2px;box-shadow:0 3px 12px #0002;font-size:12px;overflow-wrap:anywhere}\n.graph-point-popover[hidden]{display:none}\n.graph-point-popover p{margin:2px 0}\n.graph-point-popover .actions{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}\n.graph-point-popover button,.graph-preview button{font-size:11px;min-height:25px;padding:4px 7px}\n.graph-preview{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:7px 0;padding:6px 8px;background:var(--warm);border:1px solid var(--border);border-radius:2px;font-size:12px}\n.graph-preview strong{color:var(--warning)}\n\n\n\n:host{color-scheme:light;--ink:#202020;--muted:#626262;--line:#d6d6d6;--paper:#ffffff;--base:#f3f3f3;--green:#303030;--accent-text:#333333;--pale:#e9e9e9;--gold:#777777;--surface:#ffffff;--soft:#f7f7f7;--hover-line:#a6a6a6;--primary-hover:#505050;--focus:#626262;--mast:#151515;--mast-ink:#ffffff;--mast-status:#dddddd;--mast-warning:#ffffff;--selected-border:#9b9b9b;--progress-track:#dedede;--progress-fill:#777777;--well-border:#bcbcbc;--well-focus:#525252;--danger-hover-ink:#303030;--danger-hover-bg:#e9e9e9;--danger-hover-border:#aaaaaa;--danger-text:#333333;--danger:#424242;--danger-hover:#646464;--backdrop:#18181870;--shadow:#18181826;--conflict:#777777;--radius:2px;font:14px/1.55 \"Notebook Sans\",\"Noto Sans KR\",\"Noto Sans CJK KR\",\"Apple SD Gothic Neo\",sans-serif;color:var(--ink);background:var(--base)}\n:host([data-theme=dark]){color-scheme:dark;--ink:#ededed;--muted:#bababa;--line:#515151;--paper:#343434;--base:#282828;--green:#595959;--accent-text:#e1e1e1;--pale:#484848;--gold:#bdbdbd;--surface:#2e2e2e;--soft:#3b3b3b;--hover-line:#858585;--primary-hover:#6a6a6a;--focus:#d2d2d2;--mast:#242424;--mast-ink:#f4f4f4;--mast-status:#d5d5d5;--mast-warning:#f2f2f2;--selected-border:#929292;--progress-track:#505050;--progress-fill:#bcbcbc;--well-border:#767676;--well-focus:#e1e1e1;--danger-hover-ink:#ffffff;--danger-hover-bg:#515151;--danger-hover-border:#aaaaaa;--danger-text:#eeeeee;--danger:#535353;--danger-hover:#686868;--backdrop:#00000080;--shadow:#00000055;--conflict:#b0b0b0;}\n\n:host{--page:var(--base);--field:var(--surface);--shade:var(--soft);--border:var(--line);--accent:var(--green);--accent-hover:var(--primary-hover);--accent-border:var(--selected-border);--tint:var(--pale);--warm:var(--pale);--warning:#b00020;--qc-red:#b00020;--assigned-navy:#16366f}\n:host([data-theme=dark]){--warning:#ff9696;--qc-red:#ff9696;--assigned-navy:#a8c8ff}\n.rn-tool-content{margin:0;background:var(--base);color:var(--ink);font:14px/1.55 \"Notebook Sans\",\"Noto Sans KR\",\"Noto Sans CJK KR\",\"Apple SD Gothic Neo\",sans-serif}\nbutton,input,select,textarea{font:inherit;color:inherit}\nbutton,select,input:not([type=checkbox]):not([type=radio]):not([type=file]),textarea{border-radius:2px}\nbutton:hover:not(:disabled){background:var(--pale);border-color:var(--hover-line);color:var(--ink)}\nbutton.primary,:is(#add-experiment,#legacy-analyse){background:var(--green);color:#fff;border-color:var(--accent-text)}\nbutton.primary:hover:not(:disabled),:is(#add-experiment,#legacy-analyse):hover:not(:disabled){background:var(--primary-hover);color:#fff}\nh1{font-size:27.5px;font-weight:700;letter-spacing:normal}\nh2{font-size:18px;font-weight:700;letter-spacing:normal}\nh3{font-size:15.4px;font-weight:700}\ntextarea{font-family:inherit}\n:focus-visible{outline:2px solid var(--focus);outline-offset:2px}\n.rn-merger header.site{background:var(--mast);color:var(--mast-ink)}\n.rn-merger tbody tr.assigned,.rn-merger tbody tr.assigned td{background:var(--cell-line-bg,var(--pale));color:#202020}\n:host([data-theme=dark]) .rn-merger tbody tr.assigned,:host([data-theme=dark]) .rn-merger tbody tr.assigned td{background:color-mix(in srgb,var(--cell-line-bg,var(--pale)) 23%,var(--paper));color:var(--ink)}\n.rn-merger tr.qc-warning td,.rn-merger tr.qc-warning td:first-child,.rn-merger tr.qc-warning .badge{color:var(--qc-red)!important}\n.rn-merger .pool-preview tbody tr.pool-assigned td{color:var(--assigned-navy)}\n.rn-merger .pool-preview tbody tr.pool-replicate-warning td{color:var(--qc-red)}\n.rn-analysis h1{color:var(--ink)}\n.rn-analysis main>nav.tabs{background:transparent;border:0;border-bottom:1px solid var(--line);width:100%;padding:0 0 8px;margin-bottom:15px;border-radius:0}\n.rn-analysis .tabs [aria-selected=true]{background:var(--green);color:#fff;border-color:var(--accent-text)}\n.rn-analysis .graph-card svg{background:#fff;color:#111;font-family:Arial,Helvetica,sans-serif;fill:#111}\n.rn-analysis .graph-point:focus .graph-visible-dot,.rn-analysis .graph-point:hover .graph-visible-dot{stroke:#111;stroke-width:2.6}\n.rn-analysis .calc td.ct-invalid,.rn-analysis .calc td.ct-spread,.rn-analysis .calc td.ct-spread-high{color:var(--qc-red)!important}\n.rn-analysis .ct-spread,.rn-analysis .ct-spread-high{color:var(--qc-red)}\n\n.analysis-history-header{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap}.analysis-history-header .actions{margin-bottom:10px}.analysis-history-header .status{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n:host{display:block;min-width:0;container-type:inline-size;background:transparent;font:inherit;color:inherit}\n.rn-tool-content{min-width:0;max-width:100%;font:inherit;margin:0;background:transparent;color:var(--ink)}\n.rn-tool-content main{width:100%;max-width:none;margin:0;padding:0;min-width:0;display:block}\n.rn-tool-content .panel{border:1px solid var(--line);background:var(--paper);border-radius:2px;min-width:0}\n.rn-tool-content main>section.panel,.rn-tool-content main>details.panel{margin-bottom:13px}\n.rn-tool-content .panel h2{font-size:18px}\n.rn-tool-content header.site,.rn-tool-content .analysis-history-header{color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:2px;padding:17px;display:flex;align-items:center;justify-content:space-between;gap:9px;flex-wrap:wrap;margin:0 0 13px}\n.rn-tool-content header.site h1,.rn-tool-content .analysis-history-header h1{font:700 23.1px/1.55 \"Notebook Sans\",\"Noto Sans KR\",\"Noto Sans CJK KR\",\"Apple SD Gothic Neo\",sans-serif;letter-spacing:normal;color:var(--ink);margin:0}\n.rn-tool-content header.site .actions,.rn-tool-content .analysis-history-header .actions{margin:0;gap:7px}\n.rn-tool-content button,.rn-tool-content .rn-download{font:inherit;box-sizing:border-box;border-radius:2px}\n.rn-tool-content header.site button,.rn-tool-content .analysis-history-header button,.rn-tool-content .rn-download{font:inherit;color:var(--ink);background:var(--paper);padding:7px 11px;border:1px solid var(--line);border-radius:2px;min-height:0}\n.rn-tool-content .rn-download{display:inline-block;text-decoration:none;cursor:pointer;white-space:nowrap;background:var(--green);color:#fff;border-color:var(--accent-text)}\n.rn-tool-content .rn-download:hover{background:var(--primary-hover);color:#fff}\n.rn-tool-content button:disabled{opacity:.5}\n:host([data-theme=dark]) .rn-tool-content .filter-select{background:var(--paper)}\n.rn-tool-content .scroll{max-width:100%;overscroll-behavior:contain}\n.rn-tool-content #matched-assignments label{grid-template-rows:auto auto;gap:3px;align-content:start}\n.rn-tool-content #matched-assignments span{min-height:0;line-height:1.3;-webkit-line-clamp:2}\n.rn-tool-content #matched-assignments select{height:auto;min-height:35px;max-height:none;margin:0}\n#excel-export-dialog{width:100%;box-sizing:border-box;padding:11px;margin:8px 0 10px;background:var(--surface);border:1px solid var(--line);border-radius:2px}\n#excel-export-form{display:grid;gap:6px}#excel-export-form input{width:100%;max-width:480px;font:inherit}\n#excel-export-form .actions{justify-content:flex-start;gap:7px}\n@container (max-width:900px){.rn-tool-content header.site,.rn-tool-content .analysis-history-header{padding:13px}}\n\n.rn-analysis main>nav.tabs{margin:0 0 13px;padding:0 0 8px}\n.rn-analysis #matched-assignments{grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:8px 10px;align-items:start}\n.rn-analysis #matched-assignments label{display:grid;grid-template-rows:auto auto;gap:4px}\n.rn-analysis #matched-assignments select{width:100%;height:auto;min-height:35px;max-height:none}\n";
const container=realDocument.createElement("div");container.innerHTML="<div class=\"rn-tool-content rn-analysis\">\n<main>\n  <header class=\"analysis-history-header\"><h1>qRT-PCR Analysis</h1><div class=\"actions\"><button id=\"analysis-undo\" type=\"button\" title=\"Ctrl or Command + Z\" disabled>Undo</button><button id=\"analysis-redo\" type=\"button\" title=\"Ctrl or Command + Y\" disabled>Redo</button><span id=\"analysis-history-status\" role=\"status\" class=\"status\" aria-live=\"polite\"></span></div></header>\n  <nav class=\"tabs\" role=\"tablist\" aria-label=\"qRT-PCR Analysis\">\n    <button id=\"input-tab\" type=\"button\" role=\"tab\" aria-selected=\"true\" aria-controls=\"input-panel\">Input</button>\n    <button id=\"results-tab\" type=\"button\" role=\"tab\" aria-selected=\"false\" aria-controls=\"results-panel\" tabindex=\"-1\">Results</button>\n    <button id=\"summary-tab\" type=\"button\" role=\"tab\" aria-selected=\"false\" aria-controls=\"summary-panel\" tabindex=\"-1\">Summary</button>\n    <button id=\"graph-tab\" type=\"button\" role=\"tab\" aria-selected=\"false\" aria-controls=\"graph-panel\" tabindex=\"-1\">Graph</button>\n  </nav>\n  <div id=\"input-panel\" role=\"tabpanel\" aria-labelledby=\"input-tab\">\n    <details class=\"panel legacy\" id=\"import-results\">\n      <summary>Import Results</summary>\n      <section class=\"file-import\" aria-label=\"Import Excel files\">\n        <label>Excel / CSV Files<input id=\"excel-file-input\" type=\"file\" multiple accept=\".xlsx,.csv,.tsv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv,text/tab-separated-values\"></label>\n        <p class=\"status\">Select one or more files, choose worksheets, then add them as Import Tables. Files are read locally; they are not uploaded to a server.</p>\n        <div id=\"excel-sheet-list\"></div>\n        <div class=\"actions\"><button id=\"excel-import-selected\" type=\"button\" disabled>Import Selected Sheets</button></div>\n        <p id=\"excel-file-status\" class=\"status\" role=\"status\"></p>\n      </section>\n      <div class=\"import-tables\" id=\"import-tables\">\n        <div class=\"import-table\" id=\"import-table-first\">\n          <header><label for=\"legacy-input\">Table 1</label></header>\n          <textarea id=\"legacy-input\" spellcheck=\"false\"></textarea>\n        </div>\n      </div>\n      <label class=\"status\" style=\"display:flex;align-items:center;gap:6px;margin:8px 0\"><input type=\"checkbox\" id=\"allow-import-merge\" style=\"width:auto\"> Merge identical final Sample IDs across tables (only for the same biological sample)</label>\n      <details id=\"import-match\" class=\"import-mapping\">\n        <summary>Match Sample Names</summary>\n        <p id=\"import-match-status\" class=\"status\"></p>\n        <div id=\"import-match-fields\" class=\"import-match-fields\"></div>\n      </details>\n      <details id=\"import-target-match\" class=\"import-mapping\">\n        <summary>Match Target Names</summary>\n        <p id=\"import-target-match-status\" class=\"status\"></p>\n        <div id=\"import-target-match-fields\" class=\"import-match-fields\"></div>\n      </details>\n      <div class=\"actions\">\n        <button id=\"add-import-table\" type=\"button\">+ Add Table</button>\n        <button id=\"legacy-analyse\" type=\"button\">Calculate from Table</button>\n        <button id=\"clear-import\" type=\"button\" aria-label=\"Clear All Import Tables\">Clear All</button>\n      </div>\n      <p id=\"legacy-status\" class=\"status problem\" role=\"alert\" tabindex=\"-1\" hidden></p>\n    </details>\n    <div class=\"input-grid\">\n      <section class=\"panel target-entry\" aria-labelledby=\"target-heading\">\n        <div class=\"section-heading\">\n          <h2 id=\"target-heading\"><label for=\"target-input\">Target Order</label></h2>\n          <button id=\"auto-target-order\" type=\"button\" title=\"Read Target Order from imported tables\">Auto Order</button><button id=\"clear-targets\" type=\"button\" aria-label=\"Clear Target Order\">Clear</button>\n        </div>\n        <div id=\"auto-target-status\" class=\"status\" role=\"status\"></div><textarea id=\"target-input\" spellcheck=\"false\" aria-describedby=\"target-genes target-error\"></textarea>\n        <p id=\"target-genes\" class=\"gene-list\" aria-live=\"polite\" hidden></p>\n        <p id=\"target-error\" class=\"status problem\" role=\"status\"></p>\n      </section>\n      <section class=\"panel\" aria-labelledby=\"samples-heading\">\n        <div class=\"section-heading\">\n          <h2 id=\"samples-heading\">Sample Ct</h2>\n          <div class=\"actions\">\n            <button id=\"add-sample\" type=\"button\">+ Add Sample</button>\n            <button id=\"clear-cts\" type=\"button\" aria-label=\"Clear Sample Ct values\">Clear</button>\n          </div>\n        </div>\n        <div id=\"sample-list\" class=\"sample-list\"></div>\n        <p id=\"status\" class=\"status problem\" role=\"alert\" tabindex=\"-1\" hidden></p>\n      </section>\n    </div>\n  </div>\n  <div id=\"results-panel\" role=\"tabpanel\" aria-labelledby=\"results-tab\" hidden>\n    <section class=\"panel experiment-setup\" aria-labelledby=\"experiment-heading\">\n      <h2 id=\"experiment-heading\">Experiment Setup</h2>\n      <div class=\"experiment-toolbar\">\n        <div class=\"experiment-form\">\n          <label>Experiment <select id=\"experiment-picker\"></select></label>\n          <label>Experiment Name <input id=\"experiment-name\" type=\"text\"></label>\n          <button type=\"button\" id=\"remove-experiment\">Remove Experiment</button>\n        </div>\n        <div class=\"experiment-form new-experiment\">\n          <label>New Experiment Name <input id=\"new-experiment-name\" type=\"text\"></label>\n          <button type=\"button\" id=\"add-experiment\">+ Add Experiment</button>\n        </div>\n      </div>\n      <div class=\"experiment-sample-heading\">\n        <h3>Included Samples <span class=\"status\" id=\"experiment-sample-count\" role=\"status\"></span></h3>\n        <div class=\"actions selection-actions\">\n          <button type=\"button\" id=\"experiment-select-all\">Select All</button>\n          <button type=\"button\" id=\"experiment-clear-selection\">Clear Selection</button>\n        </div>\n      </div>\n      <div id=\"experiment-samples\" class=\"graph-sample-fields experiment-samples\"></div>\n      <section id=\"identity-control-setup\" hidden>\n        <h3>Cell Line / Replicate Matching</h3>\n        <p class=\"status\">Choose the control condition. Match each cell line / biological replicate to its corresponding control for paired analysis; all selected controls contribute to one shared target-specific normalization baseline. Group identical treatments for graphs.</p>\n        <div class=\"actions\"><label>Control Condition<select id=\"identity-control-condition\"></select></label><button type=\"button\" id=\"identity-match-controls\">Match Controls &amp; Groups</button></div>\n        <p id=\"identity-control-status\" class=\"status\" role=\"status\"></p>\n      </section>\n    </section>\n    <div class=\"reference-view-strip\">\n      <div id=\"reference-tabs\" class=\"tabs\" role=\"tablist\" aria-label=\"Reference gene analyses\"></div>\n      <button id=\"add-reference\" type=\"button\" aria-label=\"Add Reference Gene Analysis\" title=\"Add Reference Gene Analysis\">+</button>\n    </div>\n    <div id=\"reference-workspace\" role=\"tabpanel\" aria-labelledby=\"reference-tab-0\">\n      <section class=\"panel control-panel\" aria-label=\"Calculation settings\">\n        <div class=\"control-settings\">\n          <label>Reference Gene<select id=\"reference\"></select></label>\n        </div>\n        <section id=\"target-selection\" class=\"target-selection\" aria-labelledby=\"analysis-target-heading\" hidden>\n          <div class=\"section-heading\">\n            <h3 id=\"analysis-target-heading\">Analysis Targets <span id=\"selected-target-count\" class=\"status\" role=\"status\"></span></h3>\n            <div class=\"actions selection-actions\">\n              <button id=\"select-all-analysis-targets\" type=\"button\">Select All</button>\n              <button id=\"clear-analysis-targets\" type=\"button\">Clear Selection</button>\n            </div>\n          </div>\n          <div id=\"analysis-targets\" class=\"graph-sample-fields\"></div>\n        </section>\n        <div id=\"control-strip\" class=\"control-strip\" hidden>\n          <div id=\"control-tabs\" class=\"tabs control-tabs\" role=\"tablist\" aria-label=\"Control samples\"></div>\n        </div>\n        <section id=\"matched-settings\" class=\"matched-settings\" aria-label=\"Sample-to-control assignments\" hidden>\n          <p id=\"matched-help\" class=\"status\"></p>\n          <div id=\"matched-assignments\" class=\"matched-assignments\"></div>\n        </section>\n        <p id=\"results-status\" class=\"status\" role=\"status\"></p>\n        <details class=\"calculation-help\">\n          <summary>Calculation Method</summary>\n          <p>Avg. Ct = mean of valid technical replicate Ct values for each Sample and Target (including the reference gene). Intermediate calculations use full numeric precision; only the displayed Fold change is rounded. Excel exports retain numeric precision.</p>\n          <p>ΔCt = target Avg. Ct − reference Avg. Ct for the same Sample.</p>\n          <p>Avg. ΔCt (Control) = mean of the ΔCt values of all selected biological control Samples, calculated separately for each target and reference gene.</p>\n          <p>ΔΔCt = sample ΔCt − shared Avg. ΔCt (Control). Fold change = 2^(−ΔΔCt), one value per biological Sample.</p>\n          <p>Blank, undetermined, omitted and unchecked wells are excluded from technical means. If a selected control has no valid ΔCt, the shared baseline is unavailable for that target until all selected controls have valid ΔCt values.</p>\n        </details>\n      </section>\n      <section id=\"output\" role=\"tabpanel\" aria-labelledby=\"output-heading\" tabindex=\"0\" hidden>\n        <div class=\"section-heading\">\n          <h2 id=\"output-heading\">Target Results</h2>\n          <div class=\"actions\">\n            <label class=\"target-output-select\">View\n              <select id=\"target-results-view\">\n                <option value=\"current\">Current Reference Gene</option>\n                <option value=\"all\">All Reference Genes</option>\n              </select>\n            </label>\n            <label class=\"target-output-select\">Excel Format\n              <select id=\"excel-format\">\n                <option value=\"standard\">Standard</option>\n                <option value=\"stacked\">Stacked Targets</option>\n              </select>\n            </label>\n            <button id=\"export-target-results\" type=\"button\" disabled>Export Excel</button>\n          </div>\n        </div>\n        <div hidden id=\"excel-export-dialog\" class=\"panel\" aria-labelledby=\"excel-export-heading\">\n  <form id=\"excel-export-form\">\n    <h2 id=\"excel-export-heading\">Export Excel</h2>\n    <label for=\"excel-file-name\">File name</label>\n    <input id=\"excel-file-name\" type=\"text\" autocomplete=\"off\" spellcheck=\"false\" required>\n    <div class=\"actions\">\n      <button type=\"button\" id=\"cancel-excel-export\">Cancel</button>\n      <button type=\"button\" id=\"excel-save-cloud\">Save to OneDrive</button>\n      <a id=\"excel-download\" href=\"#\" class=\"rn-download\" download>Download Excel</a>\n    </div>\n  <p id=\"excel-download-status\" class=\"status\" role=\"status\"></p></form>\n</div>\n        <p id=\"target-results-message\" class=\"status\" role=\"status\"></p>\n        <p class=\"ct-spread-legend\">Uncheck a Well box to exclude that well. · Replicate Ct range (max − min): <span class=\"ct-spread\">≥ 0.5 Ct</span> · <span class=\"ct-spread-high\">≥ 1.0 Ct</span></p>\n        <div id=\"targets\" class=\"targets\"></div>\n      </section>\n    </div>\n  </div>\n  <section class=\"panel\" id=\"summary-panel\" role=\"tabpanel\" aria-labelledby=\"summary-tab\" hidden>\n    <p id=\"summary-status\" class=\"status\" role=\"status\"></p>\n    <div id=\"summary-results\" class=\"scroll\"></div>\n  </section>\n  <section class=\"panel\" id=\"graph-panel\" role=\"tabpanel\" aria-labelledby=\"graph-tab\" hidden>\n    <section id=\"graph-toolbar\" aria-labelledby=\"graph-settings-heading\" hidden>\n      <h2 id=\"graph-settings-heading\">Graph Settings</h2>\n      <div id=\"graph-settings\" class=\"graph-settings\">\n        <label>Test<select id=\"graph-test\">\n          <option value=\"anova\">One-way analysis</option>\n          <option value=\"paired\">Paired t-test</option>\n        </select></label>\n        <label id=\"graph-design-field\">Experimental Design<select id=\"graph-design\">\n          <option value=\"independent\">No matching or pairing</option>\n          <option value=\"matched\">Each row is matched or repeated measures</option>\n        </select></label>\n        <label id=\"graph-distribution-field\">Distribution<select id=\"graph-distribution\">\n          <option value=\"normal\">Parametric</option>\n          <option value=\"ranks\">Nonparametric</option>\n        </select></label>\n        <label id=\"graph-comparisons\">Multiple Comparisons<select id=\"graph-compare\">\n          <option value=\"overall\">None (overall P only)</option>\n          <option value=\"all\">All pairs</option>\n          <option value=\"control\">Each group vs a control</option>\n          <option value=\"selected\">Selected pairs</option>\n          <option value=\"trend\">Linear trend across columns</option>\n        </select></label>\n        <label id=\"graph-comparison-control-field\" hidden>Control Column<select id=\"graph-comparison-control\"></select></label>\n        <label>Test Values<select id=\"graph-scale\">\n          <option value=\"delta\">Mean ΔCt</option>\n          <option value=\"raw\">Result (raw)</option>\n        </select></label>\n        <label>Significance<select id=\"graph-annotation\">\n          <option value=\"stars\">Stars / ns</option>\n          <option value=\"p\" selected>P Value</option>\n          <option value=\"none\">Hidden</option>\n        </select></label>\n        <label>Y-axis Interval<input id=\"graph-y-step\" type=\"number\" min=\"0\" step=\"any\" inputmode=\"decimal\" placeholder=\"Auto\"></label>\n        <label>Gaps and Direction<select id=\"graph-direction\">\n          <option value=\"standard\">Standard</option>\n          <option value=\"reverse\">Reverse</option>\n          <option value=\"hidden\">Hide left Y-axis</option>\n          <option value=\"two-straight\">Two segments (vertical break)</option>\n          <option value=\"two-forward\">Two segments (forward slash)</option>\n          <option value=\"two-back\">Two segments (backslash)</option>\n          <option value=\"three-straight\">Three segments (vertical breaks)</option>\n          <option value=\"three-forward\">Three segments (forward slashes)</option>\n          <option value=\"three-back\">Three segments (backslashes)</option>\n        </select></label>\n        <div id=\"graph-gaps\" class=\"graph-gap-settings\" aria-label=\"Y-axis gaps\" role=\"group\" hidden>\n          <div class=\"graph-gap-fields\">\n            <label>Gap 1 From<input id=\"graph-gap-0\" type=\"number\" min=\"0\" step=\"any\" aria-describedby=\"graph-gap-help\"></label>\n            <label>Gap 1 To<input id=\"graph-gap-1\" type=\"number\" min=\"0\" step=\"any\" aria-describedby=\"graph-gap-help\"></label>\n            <label id=\"graph-gap-2-field\">Gap 2 From<input id=\"graph-gap-2\" type=\"number\" min=\"0\" step=\"any\" aria-describedby=\"graph-gap-help\"></label>\n            <label id=\"graph-gap-3-field\">Gap 2 To<input id=\"graph-gap-3\" type=\"number\" min=\"0\" step=\"any\" aria-describedby=\"graph-gap-help\"></label>\n          </div>\n          <div id=\"graph-gap-help\" class=\"graph-gap-help\">\n            <p><strong>From</strong> is the lower edge and <strong>To</strong> is the upper edge of the skipped Y-axis range.</p>\n            <p>For example, <strong>From 5, To 90</strong> skips the values between 5 and 90. Choose a range with no sample dots inside.</p>\n          </div>\n        </div>\n      </div>\n      <details id=\"graph-selected-pairs\" class=\"calculation-help\" hidden>\n        <summary>Select Comparison Pairs</summary>\n        <div id=\"graph-pair-fields\" class=\"graph-sample-fields\"></div>\n      </details>\n      <p id=\"graph-view-name\" class=\"status\"></p>\n      <details id=\"graph-samples\" class=\"calculation-help\" hidden>\n        <summary>Samples</summary>\n        <div id=\"graph-sample-fields\" class=\"graph-sample-fields\"></div>\n      </details>\n      <details id=\"graph-groups\" class=\"calculation-help\" hidden>\n        <summary>Experimental Groups</summary>\n        <div id=\"graph-group-fields\" class=\"matched-assignments\"></div>\n      </details>\n    </section>\n    <div class=\"actions graph-copy-actions\" id=\"graph-copy-actions\" hidden>\n      <button type=\"button\" id=\"copy-graph-layout\">Copy Graph Layout</button>\n      <button type=\"button\" id=\"save-graph-layout\">Save PNG to OneDrive</button>\n      <button type=\"button\" id=\"download-graph-layout\">Download PNG</button>\n      <a id=\"graph-layout-ready\" class=\"rn-download\" href=\"#\" download hidden>Download prepared PNG</a>\n    </div>\n    <p id=\"graph-copy-status\" class=\"status\" role=\"status\"></p>\n    <p id=\"graph-status\" class=\"status\" role=\"status\"></p>\n    <p class=\"status\" id=\"graph-point-hint\">Hover or tap a point for sample details; click to preview exclusion.</p><div id=\"graph-gallery\"></div>\n  </section>\n</main>\n\n</div>";
style.textContent += "\n.graph-analysis-group{margin:12px 0 22px;padding:12px 0;border-top:1px solid var(--line,#d5d5d5)}.graph-analysis-group > h3{font-size:15px;margin-bottom:8px}.analysis-experiment-section{margin:0 0 24px;padding:12px 0 16px;border-top:1px solid var(--line,#d5d5d5);min-width:0}.experiment-output-heading{font-size:20px;margin:0 0 12px;font-weight:650}.graph-reference-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.graph-plot-wrap{min-width:0;width:100%;overflow:visible}.graph-control-heading{font-size:13px;margin:0 0 6px;overflow-wrap:anywhere}.graph-card svg{min-width:0;max-width:100%;height:auto}.graph-gene-box{margin:12px 0 18px;border:1px solid var(--line,#d5d5d5);padding:12px;min-width:0}.graph-gene-heading{font-size:16px;margin:0 0 10px;font-weight:650;overflow-wrap:anywhere}.graph-gene-grid{grid-template-columns:repeat(var(--gene-columns,3),minmax(0,1fr))}.graph-gene-grid .graph-card{border:0;padding:4px}@container (max-width:600px){.graph-gene-grid{grid-template-columns:1fr}}";
root.append(style,...container.childNodes);
const document={getElementById:id=>root.getElementById(id),createElement:realDocument.createElement.bind(realDocument),createElementNS:realDocument.createElementNS.bind(realDocument),createTextNode:realDocument.createTextNode.bind(realDocument),addEventListener:root.addEventListener.bind(root),body:realDocument.body};

/* Bundled XLSX reader dependencies: pako and sax.
(The MIT License)

Copyright (C) 2014-2017 by Vitaly Puzrin and Andrei Tuputcyn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

# Blue Oak Model License

Version 1.0.0

## Purpose

This license gives everyone as much permission to work with
this software as possible, while protecting contributors
from liability.

## Acceptance

In order to receive this license, you must agree to its
rules.  The rules of this license are both obligations
under that agreement and conditions to your license.
You must not do anything with this software that triggers
a rule that you cannot or will not follow.

## Copyright

Each contributor licenses you to do everything with this
software that would otherwise infringe that contributor's
copyright in it.

## Notices

You must ensure that everyone who gets a copy of
any part of this software from you, with or without
changes, also gets the text of this license or a link to
<https://blueoakcouncil.org/license/1.0.0>.

## Excuse

If anyone notifies you in writing that you have not
complied with [Notices](#notices), you can keep your
license by taking all practical steps to comply within 30
days after the notice.  If you do not do so, your license
ends immediately.

## Patent

Each contributor licenses you to do everything with this
software that would otherwise infringe any patent claims
they can license or become able to license.

## Reliability

No contributor can revoke this license.

## No Liability

***As far as the law allows, this software comes as is,
without any warranty or condition, and no contributor
will be liable to anyone for any damages related to this
software or this license, under any kind of legal claim.***

*/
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
`)[0])},e.write(a).close()}function la(a,n){B(!/^[a-z]+:/i.test(n),"External worksheet links are not supported.");let e=(n.startsWith("/")?n.slice(1):a+"/"+n).split("/"),r=[];for(let d of e)d===".."?(B(r.length,"Invalid workbook relationship."),r.pop()):d&&d!=="."&&r.push(d);return r.join("/")}function sa(a){let n=[],e=!1,r=!1,d=0,f="";return Ie(a,{open(h){h==="si"&&(e=!0,f=""),h==="rPh"&&d++,h==="t"&&e&&!d&&(r=!0)},text(h){r&&(f+=h)},close(h){h==="t"&&(r=!1),h==="rPh"&&d--,h==="si"&&(n.push(f),e=!1)}}),n}function ua(a){let n=/^([A-Z]+)[0-9]+$/i.exec(a||"")?.[1];return n?[...n.toUpperCase()].reduce((e,r)=>e*26+r.charCodeAt(0)-64,0)-1:null}function ca(a,n){let e=[],r=null,d=0,f=null,h="",v=0,w=0;return Ie(a,{open(u,l){if(u==="row")d=Number(l.r)||d+1,B(Number.isInteger(d)&&d>0&&d<=1e5,"Worksheet has too many rows (limit 100,000)."),r=[];else if(u==="c"&&r){let k=ua(l.r)??r.length;B(k>=0&&k<512,"Worksheet exceeds 512 data columns."),f={col:k,type:l.t||"n",value:"",inline:"",formula:!1,hasValue:!1,phonetic:0}}else f&&u==="rPh"?f.phonetic++:f&&u==="f"?f.formula=!0:f&&u==="v"?(h="value",f.hasValue=!0):f&&u==="t"&&!f.phonetic&&(h="inline")},text(u){f&&h&&(f[h]+=u)},close(u){if((u==="v"||u==="t")&&(h=""),u==="rPh"&&f&&f.phonetic--,u==="c"&&f){B(++w<=5e5,"Worksheet exceeds 500,000 cells.");let l=f.type==="inlineStr"?f.inline:f.value;if(f.type==="s"){let k=Number(l);B(l!==""&&Number.isInteger(k)&&k>=0&&k<n.length,"Invalid shared string index."),l=n[k]}f.type==="b"&&(l=l==="1"?"TRUE":"FALSE"),f.formula&&(!f.hasValue||f.value==="")&&v++,l!==""&&(r[f.col]=l),f=null}u==="row"&&r&&(e[d-1]=r,r=null)}}),{rows:e,noCache:v}}function si(a){let n=e=>{let r=String(e??"");return/["\t\r\n]/.test(r)?'"'+r.replace(/"/g,'""')+'"':r};return Array.from(a,e=>Array.from(e||[],n).join("	")).join(`
`)}function da(a){let n=fa(a),e=new Map,r=[];Ie(n.text("xl/_rels/workbook.xml.rels"),{open(f,h){f==="Relationship"&&h.TargetMode!=="External"&&e.set(h.Id,{path:la("xl",h.Target),type:h.Type})}}),Ie(n.text("xl/workbook.xml"),{open(f,h){if(f==="sheet"){let v=e.get(h["r:id"]||h.id);v?.type?.endsWith("/worksheet")&&r.push({name:h.name,path:v.path,hidden:h.state&&h.state!=="visible"})}}}),B(r.length,"No worksheet found in workbook.");let d=null;return{sheets:r,read(f){let h=r[f];if(B(h,"Select a valid worksheet."),d===null){let u=[...e.values()].find(l=>l.type?.endsWith("/sharedStrings"))?.path||"xl/sharedStrings.xml";d=n.has(u)?sa(n.text(u)):[]}let{rows:v,noCache:w}=ca(n.text(h.path),d);return{text:si(v),noCache:w}}}}return wi(ha);})();
/*! Bundled license information:

sax/lib/sax.js:
  (*! http://mths.be/fromcodepoint v0.1.0 by @mathias *)
*/



"use strict";

const cleanHeader = value => value.normalize("NFKC").toLowerCase().replace(/т/g, "t").replace(/[\s\u200B-\u200D\uFEFF_.,:/()\[\]-]/g, "");
const sampleHeaders = new Set(["sample", "samplename", "sampleid", "samplelabel", "sampleidentifier", "sampledescription", "샘플", "샘플명"]);
const targetHeaders = new Set(["target", "targetname", "targetid", "detector", "detectorname", "targetlabel", "assay", "assayname", "gene", "genename", "타깃", "타겟"]);
const ctHeaders = new Set(["ct", "cq", "cp", "ctvalue", "cqvalue", "cpvalue", "ctcq", "cyclethreshold", "thresholdcycle", "quantificationcycle", "crossingpoint"]);
const cellLineHeaders = new Set(["cellline","celllineid","celllinereplicateid","셀라인","세포주"]);
const wellHeaders = new Set(["wellposition", "well", "wellid"]);
const omitHeaders = new Set(["omit", "excluded", "exclude"]);
const mean = values => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;

function splitRows(input, delimiter = input.includes("\t") ? "\t" : ",") {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (char === '"' && (quoted || !field)) {
      if (quoted && input[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (!quoted && (char === delimiter || char === "\n")) {
      row.push(field.trim());
      field = "";
      if (char === "\n") {
        rows.push(row);
        row = [];
      }
    } else {
      field += char;
    }
  }
  if (quoted) throw new Error("A quotation mark is unclosed. Copy the cell range from Excel again.");
  row.push(field.trim());
  rows.push(row);
  return rows;
}

const missingCt = /^(undetermined|undet\.?|n\/a|na|nd|n\.d\.|#n\/a|[-—])$/i;

function readCt(raw) {
  const numeric = /^(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+\-]?\d+)?$/i;
  const ct = numeric.test(raw) ? Number(raw.replace(",", ".")) : NaN;
  return Number.isFinite(ct) && ct > 0 ? ct : null;
}

function cleanSampleName(value) {
  return value.normalize("NFC").replace(/[\u200B-\u200D\u2060\uFEFF]/g, "").replace(/\s+/g, " ").trim();
}

function parseInput(text, mapping = null) {
  const rows = splitRows(text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n"));
  const headers = rows.map(row => row.map(cleanHeader));
  const has = (row, names) => row.some(name => names.has(name));
  let headerIndex = mapping ? mapping.firstRow - 2 :
    headers.findIndex(row => has(row, sampleHeaders) && has(row, targetHeaders) && has(row, ctHeaders));
  const long = Boolean(mapping) || headerIndex >= 0;
  if (!long) {
    headerIndex = headers.findIndex(row => sampleHeaders.has(row[0]) && row.slice(1).some(Boolean) && !(has(row, targetHeaders) && (has(row, wellHeaders) || has(row, omitHeaders) || row.some(name => /^(ct|cq)(mean|sd)$/.test(name)))));
  }
  if (!mapping && headerIndex < 0) {
    const error = new Error("Column headers were not found. Paste the header row or use Column Setup to select columns.");
    error.code = "import-headers";
    throw error;
  }
  if (mapping && mapping.firstRow > rows.length) {
    throw new Error("First Data Row is beyond the pasted table.");
  }

  const header = headers[headerIndex] || [];
  const find = names => header.findIndex(name => names.has(name));
  const sampleCol = mapping?.sample ?? find(sampleHeaders);
  const targetCol = mapping?.target ?? find(targetHeaders);
  const ctCol = mapping?.ct ?? find(ctHeaders);
  const positionCol = header.indexOf("wellposition");
  const wellCol = mapping?.well ?? (positionCol >= 0 ? positionCol : find(wellHeaders));
  const omitCol = mapping?.omit ?? find(omitHeaders);
  const cellLineCol = find(cellLineHeaders);
  const dataRows = rows.slice(headerIndex + 1);
  if (mapping && !dataRows.some(row => row.length > Math.max(sampleCol, targetCol, ctCol, wellCol, omitCol))) {
    throw new Error("One or more selected columns are beyond the pasted table.");
  }
  const measurements = [];
  let skipped = 0;

  function add(sample, target, raw, well, omitted, sourceUnit = "") {
    const ct = omitted ? null : readCt(raw);
    measurements.push({sample, target, raw, well, ct, omitted, sourceUnit});
  }

  for (const row of dataRows) {
    if (!row.some(Boolean)) continue;
    if (/^\[[^\]]+\]$/.test(row[0]) && !row.slice(1).some(Boolean)) break;
    if (sampleHeaders.has(cleanHeader(row[sampleCol] || "")) && row.every((value, index) => cleanHeader(value) === (header[index] || ""))) continue;
    const sample = cleanSampleName(row[sampleCol] || "");
    const sourceUnit = cleanSampleName(row[cellLineCol] || "").replace(/^[-—–]$/, "");
    if (!sample || (long && !row[targetCol])) {
      if (long && wellCol >= 0) {
        const well = row[wellCol] || "";
        const wellFormat = positionCol >= 0 ? /^[a-z]+[0-9]+$/i : /^(?:[a-z]+)?[0-9]+(?:\.0+)?$/i;
        if (!wellFormat.test(well)) continue;
      }
      skipped++;
      continue;
    }
    if (long) {
      const omitted = /^(true|yes|y|1|x|omit|excluded)$/i.test(row[omitCol] || "");
      const raw = row[ctCol] || "";
      if (mapping && !omitted && raw && readCt(raw) === null && !missingCt.test(raw)) {
        throw new Error("The selected Ct column contains a non-Ct value (“" + raw + "”). Check the column and First Data Row.");
      }
      add(sample, row[targetCol], raw, row[wellCol] || "", omitted, sourceUnit);
    } else {
      rows[headerIndex].slice(1).forEach((target, index) => {
        if (target && index + 1 !== cellLineCol) add(sample, target, row[index + 1] || "", "", false, sourceUnit);
      });
    }
  }
  if (!measurements.length) throw new Error("No sample and target rows were found.");
  return {measurements, skipped, long};
}

function groupMeasurements(measurements) {
  const samples = [...new Set(measurements.map(row => row.sample))];
  const targets = new Map();
  for (const row of measurements) {
    if (!targets.has(row.target)) targets.set(row.target, new Map());
    const group = targets.get(row.target);
    if (!group.has(row.sample)) group.set(row.sample, []);
    group.get(row.sample).push(row);
  }
  const sampleMeta = new Map();
  for (const row of measurements) if (row.identityUnit) {
    const next = {unit:row.identityUnit, condition:row.identityCondition};
    const old = sampleMeta.get(row.sample);
    if (old && (old.unit !== next.unit || old.condition !== next.condition)) throw new Error("Conflicting cell line / condition for " + row.sample);
    sampleMeta.set(row.sample, next);
  }
  return {samples, targets, sampleMeta};
}

function calculate(data, reference, control, selected = null, excluded = new Set()) {
  const isExcluded = row => excluded.has(row.key);
  const isValid = row => Number.isFinite(row.ct) && !isExcluded(row);
  const controls = [...new Set(Array.isArray(control) ? control : [control])];
  const referenceGroup = data.targets.get(reference);
  const referenceMeans = new Map(data.samples.map(sample => [
    sample, mean((referenceGroup.get(sample) || []).filter(isValid).map(row => row.ct))
  ]));

  return [...data.targets].filter(([target]) => target !== reference && (selected == null || selected.has(target))).map(([target, group]) => {
    // Average technical replicates on the Ct scale before any transformation.
    const targetMeans = new Map(data.samples.map(sample => [
      sample, mean((group.get(sample) || []).filter(isValid).map(row => row.ct))
    ]));
    const deltas = new Map(data.samples.map(sample => {
      const targetMean=targetMeans.get(sample), refMean=referenceMeans.get(sample);
      return [sample, Number.isFinite(targetMean)&&Number.isFinite(refMean)?targetMean-refMean:null];
    }));
    // Each biological control contributes exactly once, regardless of well count.
    const controlDeltas=controls.map(sample=>deltas.get(sample)).filter(Number.isFinite);
    const controlN=controlDeltas.length, controlTotal=controls.length;
    const normalized=controlN===controlTotal&&controlN>0?mean(controlDeltas):null;
    const samples = data.samples.map(sample => {
      const refMean = referenceMeans.get(sample), targetMean=targetMeans.get(sample);
      const delta=deltas.get(sample);
      const deltaDelta=delta===null||normalized===null?null:delta-normalized;
      const fold=deltaDelta===null?null:2**(-deltaDelta);
      const result=Number.isFinite(fold)?fold:null;
      const targetWells=group.get(sample)||[];
      const rows=targetWells.map(row=>({...row,excluded:isExcluded(row)}));
      const referenceRows=(referenceGroup.get(sample)||[]).map(row=>({...row,excluded:isExcluded(row)}));
      const valid=targetWells.filter(isValid).length;
      let reason="";
      if(!rows.length)reason="No input";
      else if(!valid)reason=targetWells.some(row=>Number.isFinite(row.ct))?"All target wells excluded":"No valid target Ct";
      else if(refMean===null)reason="No valid reference Ct";
      else if(normalized===null)reason="Control ΔCt incomplete ("+controlN+"/"+controlTotal+")";
      else if(result===null)reason="Out of range";
      return {sample,refMean,targetMean,delta,deltaDelta,rows,referenceRows,valid,result,reason,normalized,controlN,controlTotal};
    });
    return {target,normalized,controlN,controlTotal,samples};
  });
}

function matchedGroups(samples, controls, assignments) {
  return controls.map(control => ({
    control,
    samples: [control, ...samples.filter(sample => !controls.includes(sample) && assignments.get(sample) === control)]
  }));
}

function calculateMatched(data, reference, groups, selected = null, excluded = new Set()) {
  // Each matched control defines its own independent calibration group.
  const byTarget = new Map();
  for (const group of groups) {
    const subset = {...data, samples: group.samples};
    for (const result of calculate(subset, reference, group.control, selected, excluded)) {
      if (!byTarget.has(result.target)) byTarget.set(result.target, {
        target: result.target, samples: [], controlGroups: 0, validControlGroups: 0
      });
      const target = byTarget.get(result.target);
      target.controlGroups++;
      if (result.normalized !== null) target.validControlGroups++;
      target.samples.push(...result.samples.map(sample => ({...sample, control: group.control})));
    }
  }
  return [...byTarget.values()];
}

const byId = id => document.getElementById(id);
const targetInput = byId("target-input");
const sampleList = byId("sample-list");
const reference = byId("reference");
const output = byId("output");
const targets = byId("targets");
const inputTab = byId("input-tab");
const resultsTab = byId("results-tab");
const summaryTab = byId("summary-tab");
const graphTab = byId("graph-tab");
const mainTabs = [["input", inputTab], ["results", resultsTab], ["summary", summaryTab], ["graph", graphTab]];
const legacyInput = byId("legacy-input");
const importTables = byId("import-tables");
let importTableId = 1;
const importColumnSetups = new WeakMap();
const identitySetups = new WeakMap();
const importMatches = [
  {field: "sample", panel: "import-match", overrides: new Map()},
  {field: "target", panel: "import-target-match", overrides: new Map()}
];
let data;
const experiments = new Map();
let activeExperiment = "";
let experimentId = 0;
let results = [];
let graphPairs = [];
let editSampleOrder = false;
let graphSections = [];
let graphCategories = new Map();
let selectedGraphComparisons = new Set();
let excludedGraphSamples = new Set();
const graphPreviewExclusions = new Map();
let activeSource = "ordered";
let targetOrder = [];
let lastAutoTargetOrder="",autoTargetRestoring=false;
let sampleId = 0;
let controlSamples = [];
let currentControl = "";
let matchedMode = true;
let controlAssignments = new Map();
let referenceViews = [{gene: ""}];
let activeReference = 0;
let visibleTargetSections = [];

function el(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function pastedCells(raw) {
  const normalized = raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  if (!normalized) return [];
  const rows = splitRows(normalized, "\t");
  // Excel can append a record terminator after the selected range.
  if (normalized.endsWith("\n") && rows.at(-1).length === 1 && rows.at(-1)[0] === "") rows.pop();
  return rows.flat();
}

function readTargetOrder(raw) {
  const cells = pastedCells(raw);
  if (targetHeaders.has(cleanHeader(cells[0] || "")) && cells[0] !== cells[1]) cells.shift();
  if (cells.some(value => !value)) throw new Error("Target Order contains an empty cell. Copy only the cells with target names.");
  return cells;
}

function readSampleCts(raw) {
  const values = pastedCells(raw);
  if (ctHeaders.has(cleanHeader(values[0] || ""))) values.shift();
  return values;
}

function orderedMeasurements(order, samples) {
  if (new Set(order).size < 2) throw new Error("Enter at least two targets, including the reference gene.");
  const names = new Set();
  const measurements = [];

  samples.forEach(({name, text}, index) => {
    const sample = name.trim();
    if (!sample && !text) return;
    if (!sample) throw new Error(`Enter a sample name for sample input ${index + 1}.`);
    if (names.has(sample)) throw new Error(`Duplicate sample name: ${sample}. Use a distinct name for each input.`);
    const values = readSampleCts(text);
    if (values.length !== order.length) {
      throw new Error(`${sample}: ${values.length} Ct cells entered. Target Order requires ${order.length}.`);
    }
    names.add(sample);
    values.forEach((raw, position) => {
      const ct = readCt(raw);
      if (ct === null && raw && !missingCt.test(raw)) {
        throw new Error(`${sample}: Ct cell ${position + 1} contains an invalid value (${raw}).`);
      }
      const target = order[position];
      const key = JSON.stringify(["manual", sample, target, position, raw]);
      measurements.push({sample, target, raw, ct, well: "", omitted: false, key});
    });
  });

  if (!measurements.length) throw new Error("Enter a sample name and its Ct values.");
  return measurements;
}

function sampleCards() {
  return [...sampleList.querySelectorAll(".sample-card")];
}

function updateSampleCount(card) {
  const raw = card.querySelector("textarea").value;
  const count = card.querySelector(".count");
  const expected = targetOrder.length;
  try {
    const actual = readSampleCts(raw).length;
    count.textContent = expected ? actual + " / " + expected + " Ct cells" : actual + " Ct cells";
    count.classList.toggle("invalid", Boolean(raw && expected && actual !== expected));
  } catch (error) {
    count.textContent = error.message;
    count.classList.add("invalid");
  }
}

function hideInputError() {
  byId("status").hidden = true;
}

function addSample() {
  const id = ++sampleId;
  const card = el("div", undefined, "sample-card");
  const nameField = el("div", undefined, "name-field");
  const nameLabel = el("label", "Sample Name");
  const nameInput = el("input");
  nameInput.type = "text";
  nameInput.spellcheck = false;
  nameInput.id = "sample-name-" + id;
  nameLabel.htmlFor = nameInput.id;
  nameLabel.append(nameInput);
  const remove = el("button", "Delete");
  remove.type = "button";
  remove.setAttribute("aria-label", "Delete sample input");
  nameField.append(nameLabel, remove);

  const ctLabel = el("label", "Ct Values");
  const ctInput = el("textarea");
  ctInput.id = "sample-ct-" + id;
  ctInput.spellcheck = false;
  ctLabel.htmlFor = ctInput.id;
  ctLabel.append(ctInput);
  const count = el("small", undefined, "count");
  count.id = "sample-count-" + id;
  ctInput.setAttribute("aria-describedby", count.id);
  card.append(nameField, ctLabel, count);
  sampleList.append(card);
  updateSampleCount(card);

  nameInput.addEventListener("input", () => {
    remove.setAttribute("aria-label", nameInput.value ? "Delete sample " + nameInput.value : "Delete sample input");
    useOrderedInput();
  });
  ctInput.addEventListener("input", () => {
    useOrderedInput();
    updateSampleCount(card);
  });
  remove.addEventListener("click", () => {
    card.remove();
    useOrderedInput();
    byId("add-sample").focus();
  });
  return nameInput;
}

function useOrderedInput() {
  activeSource = "ordered";
  hideInputError();
}

function updateTargetOrder() {
  const message = byId("target-error");
  try {
    targetOrder = readTargetOrder(targetInput.value);
    message.textContent = "";
  } catch (error) {
    targetOrder = [];
    message.textContent = error.message;
  }
  const genes = [...new Set(targetOrder)];
  const listing = byId("target-genes");
  listing.replaceChildren(el("strong", "GENE: "), document.createTextNode(genes.join(", ")));
  listing.hidden = !genes.length;
  sampleCards().forEach(updateSampleCount);
}

function showTab(view) {
  for (const [name, tab] of mainTabs) {
    const selected = view === name;
    byId(name + "-panel").hidden = !selected;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
}

function displayIntermediate(value) {
  return Number.isFinite(value) ? String(value) : "—";
}

function display(value) {
  if (value === null) return "—";
  if (value !== 0 && (Math.abs(value) < 0.000001 || Math.abs(value) >= 1e8)) return value.toExponential(5);
  return String(Number(value.toFixed(6)));
}

function rawCt(row) {
  if (!row) return "—";
  if (row.omitted) return row.raw ? row.raw + " (omitted)" : "Omitted";
  return row.raw || "—";
}

function table(headers, className) {
  const node = el("table", undefined, className);
  const row = node.createTHead().insertRow();
  headers.forEach((heading, index) => {
    const header = el("th", heading, index > 0 ? "num" : "");
    header.scope = "col";
    row.append(header);
  });
  return node;
}

function cell(row, value, className, rowspan = 1) {
  const node = row.insertCell();
  node.textContent = value;
  if (className) node.className = className;
  node.rowSpan = rowspan;
  return node;
}

function replicateCtRange(rows) {
  const values = rows.filter(row => !row.excluded).map(row => row.ct).filter(Number.isFinite);
  return values.length < 2 ? 0 : Math.max(...values) - Math.min(...values);
}

function markReplicateCt(node, measurement, range) {
  if (!measurement) return;
  const raw = rawCt(measurement);
  if (!Number.isFinite(measurement.ct)) {
    node.classList.add("ct-invalid");
    node.title = raw + " · Invalid or unavailable Ct";
    node.setAttribute("aria-label", node.textContent + " · Invalid or unavailable Ct");
    return;
  }
  if (measurement.excluded || range < .5) {
    node.title = measurement.excluded ? raw + " · Excluded from calculation" : raw;
    return;
  }
  node.classList.add(range >= 1 ? "ct-spread-high" : "ct-spread");
  const description = "Replicate Ct range: " + display(range);
  node.title = raw + " · " + description;
  node.setAttribute("aria-label", node.textContent + ". " + description);
}

function wellChoice(measurement, gene, sample, label, experimentId = activeExperiment) {
  const checkbox = el("input", undefined, "well-checkbox");
  checkbox.type = "checkbox";
  checkbox.disabled = !Number.isFinite(measurement.ct) || !measurement.key;
  checkbox.checked = !checkbox.disabled && !measurement.excluded;
  checkbox.setAttribute("aria-label", "Include " + sample + " " + gene + " " + label);
  checkbox.title = checkbox.disabled ? "No valid Ct" : "Uncheck to exclude this well from calculation";
  checkbox.addEventListener("change", () => {
    const position = [...targets.querySelectorAll(".well-checkbox")].indexOf(checkbox);
    const excluded = experiments.get(experimentId).excludedWells;
    if (checkbox.checked) excluded.delete(measurement.key);
    else excluded.add(measurement.key);
    renderResults();
    targets.querySelectorAll(".well-checkbox")[position]?.focus({preventScroll:true});
  });
  return checkbox;
}

function renderTarget(result, gene = reference.value, experimentId = activeExperiment) {
  const article = el("article", undefined, "target");
  const heading = el("header");
  heading.append(el("h3", result.target));
  const relevantControls = [...new Set(result.samples.map(sample => sample.control))];
  const validControls = relevantControls.filter(control => result.samples.some(sample => sample.control === control && sample.normalized !== null)).length;
  heading.append(el("span", "Analysis groups: "+validControls+"/"+relevantControls.length+(validControls!==relevantControls.length?" · Control ΔCt unavailable in some groups":""),validControls!==relevantControls.length?"invalid":"status"));
  const headers = ["Sample", "Well", gene + " Ct", "Ref. Avg. Ct", "Target Ct", "Avg. Ct", "ΔCt", "Avg. ΔCt (Control)", "ΔΔCt", "Fold change (Result)"];
  const calc = table(headers, "calc");
  calc.setAttribute("aria-label", result.target + " calculations");

  let previousGroup;
  for (const sample of result.samples) {
    if (sample.control !== undefined && sample.control !== previousGroup) {
      const groupHeading = el("th", "Matched control: " + sample.control + "");
      groupHeading.title = sample.control;
      groupHeading.colSpan = headers.length;
      const groupHeadingBody = calc.createTBody();
      groupHeadingBody.className = "control-group";
      groupHeadingBody.insertRow().append(groupHeading);
      previousGroup = sample.control;
    }
    const rowCount = Math.max(1, sample.rows.length, sample.referenceRows.length);
    const rows = Array.from({length: rowCount}, (_, index) => sample.rows[index] ?? null);
    const targetRange = replicateCtRange(sample.rows);
    const referenceRange = replicateCtRange(sample.referenceRows);
    const body = calc.createTBody();
    rows.forEach((measurement, index) => {
      const row = body.insertRow();
      if (index === 0) {
        const isControl = sample.sample === (sample.control ?? currentControl);
        const label = el("th", undefined, isControl ? "sample-label is-control" : "sample-label");
        const name = el("span", sample.sample, "result-sample-name");
        name.title = sample.sample;
        label.append(name);
        label.scope = "rowgroup";
        label.rowSpan = rows.length;
        if (isControl) label.setAttribute("aria-label", sample.sample + " (control)");
        row.append(label);
      }
      const well = cell(row, measurement ? "" : "—");
      if (measurement) {
        const wellName = measurement.well || "Rep " + (index + 1);
        const entry = el("label", wellName, "well-entry");
        entry.append(wellChoice(measurement, result.target, sample.sample, wellName, experimentId));
        well.append(entry);
      }
      const referenceMeasurement = sample.referenceRows[index] ?? null;
      const ref = cell(row, referenceMeasurement?.ct == null ? rawCt(referenceMeasurement) : displayIntermediate(referenceMeasurement.ct), "num reference-raw");
      markReplicateCt(ref, referenceMeasurement, referenceRange);
      if (index === 0) {
        cell(row, displayIntermediate(sample.refMean), "num", rows.length);
      }
      const ct = cell(row, measurement?.ct == null ? rawCt(measurement) : displayIntermediate(measurement.ct), "num");
      markReplicateCt(ct, measurement, targetRange);
      if (index === 0) {
        cell(row,displayIntermediate(sample.targetMean),"num",rows.length);
        cell(row,displayIntermediate(sample.delta),"num",rows.length);
        cell(row,displayIntermediate(sample.normalized),"num",rows.length);
        cell(row,displayIntermediate(sample.deltaDelta),"num",rows.length);
        const value = cell(row, display(sample.result), "num result-cell", rows.length);
        if (sample.reason) value.append(el("small", sample.reason));
      }
    });
  }
  const scroll = el("div", undefined, "scroll");
  scroll.append(calc);
  article.append(heading, scroll);
  return article;
}

function renderControlTabs() {
  const views = [null, ...controlSamples];
  const tabs = views.map((sample, index) => {
    const matched = sample === null;
    const title = matched ? "Matched Controls" : sample;
    const button = el("button", title);
    const selected = matched ? matchedMode : !matchedMode && sample === currentControl;
    button.id = matched ? "matched-control-tab" : "control-tab-" + (index - 1);
    button.type = "button";
    button.title = title;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", matched ? "matched-settings output" : "output");
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    button.addEventListener("click", () => selectControl(sample));
    button.addEventListener("keydown", event => {
      const last = views.length - 1;
      const destination = {ArrowLeft: index ? index - 1 : last, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last}[event.key];
      if (!Number.isInteger(destination)) return;
      event.preventDefault();
      selectControl(views[destination]);
    });
    return button;
  });
  byId("control-tabs").replaceChildren(...tabs);
  byId("control-strip").hidden = false;
  const active = controlSamples.indexOf(currentControl);
  output.setAttribute("aria-labelledby", matchedMode ? "matched-control-tab" : active >= 0 ? "control-tab-" + active : "output-heading");
}

function selectControl(sample) {
  matchedMode = sample === null;
  if (!matchedMode) currentControl = sample;
  render();
  byId(matchedMode ? "matched-control-tab" : "control-tab-" + controlSamples.indexOf(sample)).focus();
}

function renderAssignments() {
  const area = byId("matched-settings");
  area.hidden = !matchedMode;
  if (area.hidden) return;
  const fields = experimentSamples().map((sample, index) => {
    const label = el("label");
    const name = el("span", sample);
    name.title = sample;
    label.append(name);
    const select = el("select");
    select.id = "assign-control-" + index;
    select.setAttribute("aria-label", "Control for " + sample);
    const assigned = controlAssignments.get(sample);
    select.append(new Option("Unassigned", ""), new Option("Use as Control", "self"));
    for (const control of controlSamples) {
      if (control !== sample) select.append(new Option("Match to " + control, "match:" + control));
    }
    select.value = controlSamples.includes(sample) ? "self" : assigned ? "match:" + assigned : "";
    select.title = select.value === "self" ? "Use as Control" : assigned ? "Match to " + assigned : "Unassigned";
    select.addEventListener("change", () => {
      const value = select.value;
      if (value === "self") {
        controlAssignments.delete(sample);
        if (!controlSamples.includes(sample)) controlSamples.push(sample);
        currentControl ||= sample;
      } else {
        if (controlSamples.includes(sample)) {
          controlSamples = controlSamples.filter(control => control !== sample);
          for (const [other, control] of controlAssignments) {
            if (control === sample) controlAssignments.delete(other);
          }
          if (currentControl === sample) currentControl = controlSamples[0] || "";
        }
        if (value) controlAssignments.set(sample, value.slice("match:".length));
        else controlAssignments.delete(sample);
      }
      render();
      byId(select.id).focus();
    });
    label.append(select);
    return label;
  });
  byId("matched-assignments").replaceChildren(...fields);
  byId("matched-help").textContent = "Choose Use as Control, then match each experimental sample to its control. These assignments apply to all Reference Gene tabs.";
}

function renderReferenceTabs() {
  const tabs = referenceViews.map((view, index) => {
    const active = index === activeReference;
    const gene = active ? reference.value : view.gene;
    const tab = el("button", gene || "Reference " + (index + 1));
    tab.id = "reference-tab-" + index;
    tab.type = "button";
    tab.tabIndex = active ? 0 : -1;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", String(active));
    tab.setAttribute("aria-controls", "reference-workspace");
    tab.addEventListener("click", () => switchReference(index));
    tab.addEventListener("keydown", event => {
      const last = referenceViews.length - 1;
      const destination = {ArrowLeft: index ? index - 1 : last, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last}[event.key];
      if (!Number.isInteger(destination)) return;
      event.preventDefault();
      switchReference(destination);
    });
    return tab;
  });
  byId("reference-tabs").replaceChildren(...tabs);
  byId("reference-workspace").setAttribute("aria-labelledby", "reference-tab-" + activeReference);
}

function switchReference(index, focusGene = false) {
  rememberReference();
  activeReference = index;
  const view = referenceViews[index];
  ({currentControl, matchedMode} = view);
  options(reference, [...data.targets.keys()], "Select a gene", view.gene);
  syncControls(experimentSamples());
  render();
  if (focusGene) reference.focus();
  else byId("reference-tab-" + index).focus();
}

function render() {
  renderExperimentSetup();
  renderReferenceTabs();
  renderTargetChoices();
  renderControlTabs();
  renderAssignments();
  renderResults();
}

function targetChoices(gene) {
  return [...data.targets.keys()].filter(target => target !== gene);
}

function chosenTargets(gene, selection) {
  const choices = targetChoices(gene);
  return selection == null ? choices : choices.filter(target => selection.has(target));
}

function setTargetSelection(selection) {
  referenceViews[activeReference].targets = selection;
  renderTargetChoices();
  renderResults();
}

function renderTargetChoices() {
  const gene = reference.value;
  byId("target-selection").hidden = !gene;
  if (!gene) return;
  const choices = targetChoices(gene);
  const selected = new Set(chosenTargets(gene, referenceViews[activeReference].targets));
  byId("selected-target-count").textContent = selected.size + " / " + choices.length;
  byId("analysis-targets").replaceChildren(...choices.map((target, index) => {
    const label = el("label");
    const checkbox = el("input");
    checkbox.id = "analysis-target-" + index;
    checkbox.type = "checkbox";
    checkbox.checked = selected.has(target);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) selected.add(target);
      else selected.delete(target);
      setTargetSelection(selected);
      byId(checkbox.id).focus();
    });
    label.append(checkbox, el("span", target));
    return label;
  }));
}

function rememberReference() {
  Object.assign(referenceViews[activeReference], {gene: reference.value, currentControl, matchedMode});
}

function referenceResults(gene, selection, groups) {
  if (!data.targets.has(gene) || !groups.length) return [];
  return calculateMatched(data, gene, groups, new Set(chosenTargets(gene, selection)), experiments.get(activeExperiment).excludedWells);
}

function experimentReferenceSections(groups) {
  return referenceViews.flatMap((view, index) => {
    const active = index === activeReference;
    const gene = active ? reference.value : view.gene;
    const tables = active ? results : referenceResults(gene, view.targets, groups);
    return tables.length ? [{gene, results: tables}] : [];
  });
}

function experimentOutput(id) {
  const exp = experiments.get(id);
  const samples = data.samples.filter(sample => exp.included.has(sample));
  const groups = matchedGroups(samples, exp.controls.filter(sample=>samples.includes(sample)), exp.assignments);
  const pairs = summaryPairs(groups, id);
  const sections = exp.references.flatMap(view => {
    const gene = view.gene;
    if (!groups.length || !data.targets.has(gene)) return [];
    const selected = new Set(chosenTargets(gene, view.targets));
    const results = calculateMatched(data, gene, groups, selected, exp.excludedWells);
    return results.length ? [{gene, results}] : [];
  });
  return {id, exp, samples, sections, pairs, categories: categoriesForPairs(pairs, exp.categories)};
}

function allExperimentOutputs() {
  return [...experiments.keys()].map(experimentOutput);
}

function experimentPanel(view) {
  const panel = el("section", undefined, "analysis-experiment-section");
  panel.dataset.experimentId = view.id;
  panel.append(el("h2", view.exp.name, "experiment-output-heading"));
  return panel;
}

function renderTargetOutput(sections) {
  const combined = byId("target-results-view").value === "all";
  function visible(view) {
    if (combined) return view.sections;
    const ref = view.exp.references[view.exp.activeReference];
    const section = view.sections.find(section => section.gene === ref?.gene);
    if (!section) return [];
    return [{...section, results: ref.matchedMode ? section.results : section.results.map(result => ({
      ...result, samples: result.samples.filter(sample => sample.control === ref.currentControl)
    }))}];
  }
  const views = allExperimentOutputs();
  visibleTargetSections = visible(views.find(view=>view.id===activeExperiment));
  const exportButton = byId("export-target-results");
  exportButton.disabled = !visibleTargetSections.length;
  exportButton.textContent = experiments.size > 1 ? "Export Current Experiment" : "Export Excel";
  byId("target-results-message").textContent = views.some(view=>visible(view).length) ? "" :
    "Choose a reference gene, at least one target, and a control to show results.";
  targets.className = "reference-result-list";
  targets.replaceChildren(...views.map(view => {
    const panel = experimentPanel(view);
    const sections = visible(view);
    if (!sections.length) panel.append(el("p", "Set a reference gene, analysis targets and a control.", "status"));
    for (const {gene, results} of sections) {
      const section = el("section");
      if (combined) section.append(el("h3", "Reference Gene: "+gene, "reference-result-heading"));
      const grid = el("div", undefined, "targets");
      grid.append(...results.map(result => renderTarget(result, gene, view.id)));
      section.append(grid);panel.append(section);
    }
    return panel;
  }));
}

function renderResults() {
  const message = byId("results-status");
  const samples = experimentSamples();
  const groups = matchedGroups(samples, controlSamples, controlAssignments);
  const selected = referenceViews[activeReference].targets;
  const exp = experiments.get(activeExperiment);
  exp.controls = controlSamples;
  exp.activeReference = activeReference;
  rememberReference();
  results = referenceResults(reference.value, selected, groups);
  graphPairs = summaryPairs(groups);
  const unassigned = samples.length - groups.reduce((count, group) => count + group.samples.length, 0);
  message.textContent = !samples.length ? "Select the samples for this experiment." :
    !reference.value ? "Select a reference gene." :
    !controlSamples.length ? "Choose at least one control sample." :
    unassigned ? "Assign a control to include the remaining " + unassigned + " sample(s) in the results." : "";
  output.hidden = !allExperimentOutputs().some(view => view.sections.length);
  graphSections = experimentReferenceSections(groups);
  renderTargetOutput(graphSections);
  renderSummary(graphSections, graphPairs);
  renderCurrentGraph();
}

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
function workbookZip(files) {
  const encoder = new TextEncoder();
  const table = Uint32Array.from({length: 256}, (_, value) => {
    for (let i = 0; i < 8; i++) value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0);
    return value;
  });
  const chunks = [], directory = [];
  let offset = 0;
  for (const [path, text] of files) {
    const name = encoder.encode(path), body = encoder.encode(text);
    let crc = 0xffffffff;
    for (const byte of body) crc = (crc >>> 8) ^ table[(crc ^ byte) & 255];
    crc = (crc ^ 0xffffffff) >>> 0;
    const local = new Uint8Array(30 + name.length);
    const central = new Uint8Array(46 + name.length);
    const l = new DataView(local.buffer), c = new DataView(central.buffer);
    l.setUint32(0, 0x04034b50, true);
    l.setUint16(4, 20, true);
    l.setUint16(12, 33, true);
    l.setUint32(14, crc, true);
    l.setUint32(18, body.length, true);
    l.setUint32(22, body.length, true);
    l.setUint16(26, name.length, true);
    local.set(name, 30);
    c.setUint32(0, 0x02014b50, true);
    c.setUint16(4, 20, true);
    c.setUint16(6, 20, true);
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
  return new Blob([...chunks, ...directory, end], {type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}

function resultSheetRows(experiment, gene, targets) {
  const headers = ["Experiment", "Reference Gene", "Target", "Control", "Sample", "Well", "Reference Ct Values",
    "Reference Avg. Ct", "Target Ct", "Avg. Ct", "ΔCt", "Avg. ΔCt (Control)", "ΔΔCt", "Fold change (Result)", "Control n (valid)", "Control n (selected)", "Note"];
  const rows = [headers];
  for (const result of targets) {
    for (const sample of result.samples) {
      const measurements = sample.rows.length ? sample.rows : [null];
      const refValues = sample.referenceRows.map(row => rawCt(row) + (row.excluded ? " (excluded)" : "")).join(" / ");
      for (const [index, row] of measurements.entries()) {
        rows.push([experiment, gene, result.target, sample.control, sample.sample, row ? row.well || "Rep " + (index + 1) : null,
          index ? null : refValues, index ? null : sample.refMean,
          row ? row.ct ?? rawCt(row) : null, index ? null : sample.targetMean, index ? null : sample.delta,
          index ? null : sample.normalized, index ? null : sample.deltaDelta, index ? null : sample.result,
          index ? null : sample.controlN,index ? null : sample.controlTotal,[row?.excluded ? "Well excluded" : "", index ? "" : sample.reason].filter(Boolean).join("; ")]);
      }
    }
  }
  return rows;
}

const workbookStyles = {heading: 1, target: 2, separator: 3};

function stackedTargetRows(gene, targets) {
  const headers = ["Sample name", gene, "Ref. Avg. Ct", "Target Ct", "Avg. Ct", "ΔCt", "Avg. ΔCt (Control)", "ΔΔCt", "Fold change (Result)", "Control n (valid)", "Control n (selected)"];
  const headings = headers.map(value => ({value, style: workbookStyles.heading}));
  const rows = [];
  for (const result of targets) {
    if (rows.length) rows.push(headers.map(() => ({value: "", style: workbookStyles.separator})));
    rows.push([null, null, null, {value: "TARGET", style: workbookStyles.heading}]);
    rows.push([null, null, null, {value: result.target, style: workbookStyles.target}]);
    rows.push(headings);
    for (const sample of result.samples) {
      const count = Math.max(1, sample.rows.length, sample.referenceRows.length);
      const ctValue = row => {
        if (!row) return null;
        return row.excluded ? rawCt(row) + " (excluded)" : row.ct ?? rawCt(row);
      };
      for (let index = 0; index < count; index++) {
        const measurement = sample.rows[index];
        const last = index === count - 1;
        rows.push([
          sample.sample, ctValue(sample.referenceRows[index]), last ? sample.refMean : null,
          ctValue(measurement), last ? sample.targetMean : null, last ? sample.delta : null,
          last ? sample.normalized : null, last ? sample.deltaDelta : null, last ? sample.result : null,
          last ? sample.controlN : null,last ? sample.controlTotal : null
        ]);
      }
    }
  }
  return rows;
}

function summarySheetRows(experiment, sections, pairs) {
  const samples = comparisonRows(sampleOrderControls(pairs));
  const width = samples[0]?.length ?? 2;
  const columns = Array.from({length: width - 1}, (_, index) =>
    "Experimental Sample" + (width > 2 ? " " + (index + 1) : ""));
  const headers = ["Control Sample", ...columns].map(value => ({value, style: workbookStyles.heading}));
  const title = value => [{value, style: workbookStyles.heading}];
  const rows = [title(experiment), [], title("Sample Order"), headers];
  rows.push(...samples.map(row => row.map(entry => entry?.sample)));
  for (const {gene, results} of sections) {
    rows.push([], title("Reference Gene: " + gene));
    for (const result of results) {
      rows.push(title(result.target), headers);
      rows.push(...summaryResultRows(result, samples).map(row => row.map(sample => sample?.result)));
      rows.push([]);
    }
  }
  return rows;
}

function targetWorkbook(experiment, sections, format, summarySections, pairs) {
  const worksheetType = "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml";
  const workbookType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml";
  const declaration = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const sheetNS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
  const relNS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const packageNS = "http://schemas.openxmlformats.org/package/2006/relationships";
  const stacked = format === "stacked";
  const stylesType = "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml";
  const names = new Set(["summary"]);
  const files = [], sheets = [], links = [], types = [];
  const definitions = sections.map(({gene, results}) => ({
    name: gene, standard: !stacked,
    rows: stacked ? stackedTargetRows(gene, results) : resultSheetRows(experiment, gene, results),
    cols: stacked ? [[1, 1, 36], [2, 11, 20]] : [[1, 5, 23], [7, 7, 35], [8, 17, 22]]
  }));
  const summaryRows = summarySheetRows(experiment, summarySections, pairs);
  definitions.push({name: "Summary", summary: true, rows: summaryRows, cols: [[1, summaryRows[3].length, 36]]});
  for (const [index, section] of definitions.entries()) {
    const id = index + 1, path = "worksheets/sheet" + id + ".xml";
    const base = section.name.replace(/[\[\]:*?/\\]/g, "_").replace(/^'+|'+$/g, "").trim() || "Reference";
    let sheetName = base.slice(0, 31).replace(/'$/g, "");
    for (let suffix = 2; !section.summary && names.has(sheetName.toLowerCase()); suffix++) {
      const tail = " (" + suffix + ")";
      sheetName = base.slice(0, 31 - tail.length) + tail;
    }
    names.add(sheetName.toLowerCase());
    const {rows, standard, cols} = section;
    const cells = rows.map((row, i) => '<row r="' + (i + 1) + '">' + row.map((entry, j) => {
      const styled = entry !== null && typeof entry === "object";
      const value = styled ? entry.value : entry;
      const style = styled ? ' s="' + entry.style + '"' : "";
      if ((value == null || value === "") && !style) return "";
      const location = workbookColumn(j) + (i + 1);
      const cellStart = '<c r="' + location + '"' + style;
      if (value == null || value === "") return cellStart + '/>';
      if (typeof value === "number" && Number.isFinite(value)) return cellStart + '><v>' + value + '</v></c>';
      return cellStart + ' t="inlineStr"><is><t xml:space="preserve">' + workbookText(value) + '</t></is></c>';
    }).join("") + "</row>").join("");
    const view = standard ? '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>' : "";
    const widths = cols.map(([min, max, width]) => '<col min="' + min + '" max="' + max + '" width="' + width + '" customWidth="1"/>').join("");
    const filter = standard ? '<autoFilter ref="A1:' + workbookColumn(rows[0].length - 1) + rows.length + '"/>' : "";
    files.push(["xl/" + path, declaration + '<worksheet xmlns="' + sheetNS + '"><sheetViews><sheetView workbookViewId="0">' +
      view + '</sheetView></sheetViews><cols>' + widths + '</cols><sheetData>' + cells + '</sheetData>' + filter + '</worksheet>']);
    sheets.push('<sheet name="' + workbookText(sheetName) + '" sheetId="' + id + '" r:id="rId' + id + '"/>');
    links.push('<Relationship Id="rId' + id + '" Type="' + relNS + '/worksheet" Target="' + path + '"/>');
    types.push('<Override PartName="/xl/' + path + '" ContentType="' + worksheetType + '"/>');
  }
  links.push('<Relationship Id="rIdStyles" Type="' + relNS + '/styles" Target="styles.xml"/>');
  types.push('<Override PartName="/xl/styles.xml" ContentType="' + stylesType + '"/>');
  files.push(
    ["xl/styles.xml", declaration + '<styleSheet xmlns="' + sheetNS + '">' +
      '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
      '<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FFFFFF00"/><bgColor indexed="64"/></patternFill></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FFE7E7E7"/><bgColor indexed="64"/></patternFill></fill></fills>' +
      '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
      '<xf numFmtId="0" fontId="0" fillId="2" borderId="0" xfId="0" applyFill="1"/>' +
      '<xf numFmtId="0" fontId="0" fillId="3" borderId="0" xfId="0" applyFill="1"/></cellXfs>' +
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
    ["[Content_Types].xml", declaration + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + workbookType + '"/>' + types.join("") + "</Types>"],
    ["_rels/.rels", declaration + '<Relationships xmlns="' + packageNS + '"><Relationship Id="rId1" Type="' + relNS + '/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ["xl/workbook.xml", declaration + '<workbook xmlns="' + sheetNS + '" xmlns:r="' + relNS + '"><bookViews><workbookView/></bookViews><sheets>' + sheets.join("") + "</sheets></workbook>"],
    ["xl/_rels/workbook.xml.rels", declaration + '<Relationships xmlns="' + packageNS + '">' + links.join("") + "</Relationships>"]
  );
  return workbookZip(files);
}

function excelFileStem(value, stripExtension = true) {
  const name = value.trim();
  return (stripExtension ? name.replace(/(?:\.xlsx)+$/i, "") : name).replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_")
    .replace(/^[. ]+|[. ]+$/g, "");
}

function showExcelExport() {
  if (!visibleTargetSections.length) return;
  const name = experiments.get(activeExperiment).name;
  const format = byId("excel-format").value;
  const suffix = format === "stacked" ? "_Stacked_Target_Results" : "_Target_Results";
  const input = byId("excel-file-name");
  input.value = (excelFileStem(name, false).slice(0, 100) || "Experiment") + suffix + ".xlsx";
  input.defaultValue = input.value;
  byId("excel-export-dialog").hidden=false;
  byId("excel-download-status").textContent="";
  input.focus();
  input.setSelectionRange(0, input.value.length - ".xlsx".length);
}

function analysisExportData(){
  if(!visibleTargetSections.length)throw Error("No results to export.");
  const input=byId("excel-file-name"),stem=excelFileStem(input.value)||excelFileStem(input.defaultValue);
  const name=experiments.get(activeExperiment).name,format=byId("excel-format").value;
  return {filename:stem+".xlsx",blob:targetWorkbook(name,visibleTargetSections,format,graphSections,graphPairs)};
}
async function saveTargetResults(){
  const button=byId("excel-save-cloud"),status=byId("excel-download-status");
  button.disabled=true;status.textContent="Saving to qPCR/Analysis…";
  try{const {filename,blob}=analysisExportData();const saved=await adapter.saveExport(filename,blob);status.textContent="Saved: "+saved.path;}
  catch(error){status.textContent="Not saved: "+error.message+" You can still download Excel.";}
  finally{button.disabled=false;}
}
function exportTargetResults(event) {
  const link=byId("excel-download");
  try{
    const {filename,blob}=analysisExportData();
    const url=URL.createObjectURL(blob);link.href=url;link.download=filename;
    byId("excel-download-status").textContent="Excel file ready: "+link.download;
    setTimeout(()=>{if(link.href===url)link.href="#";URL.revokeObjectURL(url)},60000);
  }catch(error){event.preventDefault();byId("excel-download-status").textContent=error.message;}
}

function summaryTable(headers, label) {
  const node = table(headers, "calc summary-table");
  node.setAttribute("aria-label", label);
  return node;
}

function valuesTsv(rows) {
  return rows.map(row => row.map(sample => Number.isFinite(sample?.result) ? sample.result : "").join("\t")).join("\n");
}

function appendSummaryRows(matrix, rows, describe) {
  const body = matrix.createTBody();
  for (const values of rows) {
    const row = body.insertRow();
    values.forEach((sample, index) => {
      const {text, style, reason} = describe(sample, index);
      const value = cell(row, text, style);
      if (reason) value.title = reason;
    });
  }
}

function summaryValueBlock(target, rows) {
  const block = el("section", undefined, "summary-block");
  const heading = el("header", undefined, "summary-heading");
  const button = el("button", "Copy Values");
  button.type = "button";
  button.setAttribute("aria-label", "Copy " + target + " values");
  heading.append(el("h3", target), button);

  const matrix = horizontalSummaryTable(rows, target + " values");
  if (rows[0].length > 2) block.classList.add("sample-order");
  appendSummaryRows(matrix, rows, (sample, index) => ({
    text: Number.isFinite(sample?.result) ? display(sample.result) : "-",
    style: index === 0 ? "num control-result" : "num",
    reason: sample?.reason
  }));
  const scroll = el("div", undefined, "scroll");
  scroll.append(matrix);

  const status = el("p", undefined, "status copy-status");
  status.setAttribute("role", "status");
  const fallback = el("textarea", undefined, "copy-fallback");
  fallback.readOnly = true;
  fallback.hidden = true;
  fallback.setAttribute("aria-label", target + " values to copy");
  const navigatorAvailable = typeof navigator !== "undefined";
  button.addEventListener("click", async () => {
    const text = valuesTsv(rows);
    try {
      if (!navigatorAvailable || !navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      fallback.hidden = true;
      status.textContent = "Copied";
    } catch {
      fallback.value = text;
      fallback.hidden = false;
      status.textContent = "Copy the selected values.";
      fallback.focus();
      fallback.select();
    }
  });
  block.append(heading, scroll, status, fallback);
  return block;
}

function summaryPairs(groups, experimentId = activeExperiment) {
  return groups.flatMap(group => {
    const selected = orderedExperiments(group.control, group.samples.filter(name => name !== group.control), experimentId);
    return (selected.length ? selected : [null]).map(experiment => ({control: group.control, experiment}));
  });
}

function horizontalSummaryTable(rows, label) {
  const columns = rows[0].length;
  const node = summaryTable(["Control Sample", "Experimental Sample"], label);
  const [control, experiments] = node.querySelector("thead").querySelectorAll("th");
  control.style.width = 100 / columns + "%";
  experiments.colSpan = columns - 1;
  if (columns > 2) node.style.minWidth = columns * 110 + "px";
  return node;
}

function summaryResultRows(result, rows) {
  const byName = new Map(result.samples.map(sample => [sample.sample, sample]));
  return rows.map(row => row.map(entry => entry && byName.get(entry.sample)));
}

function renderSummaryMatrices(container, sections, rows, editable = true) {
  const editing = editable && editSampleOrder;
  const padded = editing ? [...rows.map(row => [...row, null]), Array((rows[0]?.length ?? 1) + 1).fill(null)] : rows;
  const names = horizontalSummaryTable(padded, "Sample order");
  if (editing) sampleOrderEditor(names, padded);
  else appendSummaryRows(names, rows, (entry, index) => ({
    text: entry?.sample ?? "—", style: index === 0 ? "control-result" : "", reason: entry?.sample
  }));
  const sampleOrder = el("section", undefined, "summary-block sample-order");
  const heading = el("header", undefined, "summary-heading");
  const editor = el("button", editSampleOrder ? "Done" : "Edit Sample Order");
  editor.type = "button";
  editor.id = "edit-sample-order";
  editor.addEventListener("click", () => {
    editSampleOrder = !editSampleOrder;
    renderSummary(graphSections, graphPairs);
    byId(editor.id).focus();
  });
  heading.append(el("h3", "Sample Order"));
  if (editable) heading.append(editor);
  const scroll = el("div", undefined, "scroll");
  scroll.append(names);
  sampleOrder.append(heading, scroll);
  const references = sections.map(({gene, results}) => {
    const section = el("section", undefined, "summary-reference");
    const grid = el("div", undefined, "summary-reference-grid");
    grid.append(...results.map(result => summaryValueBlock(result.target, summaryResultRows(result, rows))));
    section.append(el("h3", "Reference Gene: " + gene, "reference-result-heading"), grid);
    return section;
  });
  container.replaceChildren(sampleOrder, ...references);
}
function comparisonRows(byControl) {
  const width = Math.max(1, ...[...byControl.values()].map(comparisons => comparisons.length));
  return [...byControl].map(([control, comparisons]) =>
    [{sample: control}, ...Array.from({length: width}, (_, index) => comparisons[index] ?? null)]);
}

function sampleOrderControls(pairs) {
  const byControl = new Map();
  for (const {control, experiment} of pairs) {
    if (!byControl.has(control)) byControl.set(control, []);
    byControl.get(control).push(experiment === null ? null : {sample: experiment});
  }
  return byControl;
}

function orderedExperiments(control, members, experimentId = activeExperiment) {
  const previous = experiments.get(experimentId)?.order.get(control);
  if (!previous) return members;
  const valid = new Set(members);
  const slots = previous.map(name => valid.delete(name) ? name : null);
  for (const name of valid) {
    const empty = slots.indexOf(null);
    if (empty < 0) slots.push(name);
    else slots[empty] = name;
  }
  while (slots.at(-1) === null) slots.pop();
  return slots;
}

function setSummaryControl(previous, next) {
  if (previous === next) return;
  const order = experiments.get(activeExperiment).order;
  const otherIndex = controlSamples.indexOf(next);
  if (otherIndex >= 0) {
    const previousIndex = controlSamples.indexOf(previous);
    if (previousIndex >= 0) [controlSamples[previousIndex], controlSamples[otherIndex]] = [next, previous];
    return;
  }
  if (previous) {
    controlSamples = controlSamples.flatMap(control => control === previous ? (next ? [next] : []) : [control]);
    for (const [sample, assigned] of controlAssignments) {
      if (assigned !== previous) continue;
      if (next && sample !== next) controlAssignments.set(sample, next);
      else controlAssignments.delete(sample);
    }
    if (next) order.set(next, order.get(previous) ?? []);
    order.delete(previous);
    if (currentControl === previous) currentControl = next;
  } else if (next) controlSamples.push(next);
  if (next) controlAssignments.delete(next);
  syncControls(experimentSamples());
}

function setSummaryExperimental(control, row, column, next) {
  const previous = row[column]?.sample;
  if (previous === next) return;
  const index = row.findIndex((entry, i) => i > 0 && entry?.sample === next);
  const slots = row.slice(1).map(entry => entry?.sample ?? null);
  if (index >= 0) slots[index - 1] = previous ?? null;
  else if (previous) controlAssignments.delete(previous);
  slots[column - 1] = next || null;
  if (next) controlAssignments.set(next, control);
  experiments.get(activeExperiment).order.set(control, slots);
}

function sampleOrderEditor(matrix, rows) {
  const samples = experimentSamples();
  const body = matrix.createTBody();
  for (const [rowIndex, entries] of rows.entries()) {
    const row = body.insertRow();
    const control = entries[0]?.sample ?? "";
    for (const [column, entry] of entries.entries()) {
      const td = cell(row, "", column === 0 ? "control-result" : "");
      if (column > 0 && !control) continue;
      const select = el("select");
      select.id = "sample-order-" + rowIndex + "-" + column;
      const choices = column === 0 ? samples : samples.filter(name => !controlSamples.includes(name));
      const selected = entry?.sample ?? "";
      options(select, !control ? choices.filter(name => !controlSamples.includes(name)) : choices,
        column === 0 ? (control ? "Remove control" : "Add control") : "Select sample", selected);
      select.setAttribute("aria-label", (column === 0 ? "Control sample" : "Experimental sample " + column) + ", row " + (rowIndex + 1));
      select.title = selected;
      select.addEventListener("change", () => {
        if (column === 0) setSummaryControl(control, select.value);
        else setSummaryExperimental(control, entries, column, select.value);
        render();
        byId(select.id)?.focus();
      });
      td.append(select);
    }
  }
}

function renderSummary(sections, pairs) {
  const status = byId("summary-status");
  const container = byId("summary-results");
  status.textContent = "";
  container.replaceChildren(...allExperimentOutputs().map(view => {
    const panel = experimentPanel(view);
    const content = el("div");
    const editable = view.id === activeExperiment;
    const rows = comparisonRows(sampleOrderControls(view.pairs));
    if (rows.length || (editable && editSampleOrder)) {
      renderSummaryMatrices(content, view.sections, rows, editable);
    } else {
      content.append(el("p", "Assign controls in Results to display the summary.", "status"));
      if (editable) {
        const button = el("button", "Edit Sample Order");
        button.type = "button";
        button.addEventListener("click", () => {
          editSampleOrder = true;renderSummary(graphSections,graphPairs);byId("sample-order-0-0")?.focus();
        });
        content.append(button);
      }
    }
    panel.append(content);return panel;
  }));
}

function experimentSamples() {
  const included = experiments.get(activeExperiment).included;
  return data.samples.filter(sample => included.has(sample));
}

function createExperiment(name, included) {
  const id = String(++experimentId);
  const genes = [...data.targets.keys()];
  const gene = genes.find(value => /^(actb|betaactin|βactin)$/i.test(cleanHeader(value))) || "";
  const defaultControl = included.includes("-/-") ? "-/-" : "";
  experiments.set(id, {
    name: name || "Experiment " + id,
    included: new Set(included),
    references: [{gene, currentControl: defaultControl, matchedMode: true}],
    activeReference: 0,
    controls: defaultControl ? [defaultControl] : [],
    assignments: new Map(),
    categories: new Map(),
    comparisons: new Set(),
    excluded: new Set(),
    excludedWells: new Set(),
    order: new Map()
  });
  return id;
}

function selectExperiment(id) {
  if (activeExperiment && experiments.has(activeExperiment)) {
    const previous = experiments.get(activeExperiment);
    previous.controls = controlSamples;
    previous.activeReference = activeReference;
    rememberReference();
  }
  if (activeExperiment !== id) editSampleOrder = false;
  activeExperiment = id;
  const experiment = experiments.get(id);
  controlSamples = experiment.controls;
  controlAssignments = experiment.assignments;
  referenceViews = experiment.references;
  activeReference = experiment.activeReference;
  graphCategories = experiment.categories;
  excludedGraphSamples = experiment.excluded;
  selectedGraphComparisons = experiment.comparisons;
  const view = referenceViews[activeReference];
  ({currentControl, matchedMode} = view);
  options(reference, [...data.targets.keys()], "Select a gene", view.gene);
  syncControls(experimentSamples());
  render();
}

function identityControlPlan(samples, metadata, condition){
  const controls=[],assignments=new Map(),categories=new Map(),unmatched=[];
  const units=new Map();
  for(const sample of samples){
    const info=metadata.get(sample);
    if(!info?.unit){unmatched.push(sample);continue;}
    if(!units.has(info.unit))units.set(info.unit,[]);
    units.get(info.unit).push({sample,...info});
  }
  for(const members of units.values()){
    const candidates=members.filter(item=>item.condition===condition);
    if(candidates.length!==1){unmatched.push(...members.map(item=>item.sample));continue;}
    const control=candidates[0].sample;controls.push(control);
    for(const item of members)if(item.sample!==control){assignments.set(item.sample,control);categories.set(item.sample,item.condition);}
  }
  return {controls,assignments,categories,unmatched};
}
function renderIdentityControlSetup(){
  const area=byId("identity-control-setup"), select=byId("identity-control-condition");
  const names=experimentSamples(),meta=data.sampleMeta||new Map();
  const conditions=[...new Set(names.map(name=>meta.get(name)?.condition).filter(Boolean))];
  area.hidden=!conditions.length;
  if(area.hidden)return;
  const previous=select.value;
  options(select,conditions,"Select control condition",previous);
  byId("identity-match-controls").disabled=!select.value;
}
function applyIdentityControls(){
  const condition=byId("identity-control-condition").value;
  if(!condition)return;
  const plan=identityControlPlan(experimentSamples(),data.sampleMeta,condition);
  const status=byId("identity-control-status");
  if(!plan.controls.length){status.textContent="No unique control found for any cell line / replicate. No settings changed.";return;}
  if(plan.unmatched.length){status.textContent="No unique control / ID for: "+plan.unmatched.join(", ")+". Resolve these before automatic matching. No settings changed.";return;}
  const experiment=experiments.get(activeExperiment);
  controlSamples=plan.controls;experiment.controls=controlSamples;
  controlAssignments.clear();for(const [sample,control] of plan.assignments)controlAssignments.set(sample,control);
  graphCategories.clear();for(const [sample,category] of plan.categories)graphCategories.set(sample,category);
  experiment.order.clear();selectedGraphComparisons.clear();
  matchedMode=true;currentControl=controlSamples[0];
  rememberReference();render();
  status.textContent=controlSamples.length+" independent IDs matched; "+plan.assignments.size+" treatment samples grouped by condition.";
}
function renderExperimentSetup() {
  const experiment = experiments.get(activeExperiment);
  renderIdentityControlSetup();
  const picker = byId("experiment-picker");
  picker.replaceChildren(...[...experiments].map(([id, item]) => new Option(item.name, id)));
  picker.value = activeExperiment;
  byId("experiment-name").value = experiment.name;
  byId("remove-experiment").disabled = experiments.size < 2;
  const count = experimentSamples().length;
  byId("experiment-sample-count").textContent = count + " / " + data.samples.length;
  byId("experiment-samples").replaceChildren(...data.samples.map((sample, index) => {
    const label = el("label");
    label.title = sample;
    const checkbox = el("input");
    checkbox.type = "checkbox";
    checkbox.id = "experiment-sample-" + index;
    checkbox.checked = experiment.included.has(sample);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) experiment.included.add(sample);
      else experiment.included.delete(sample);
      syncControls(experimentSamples());
      render();
      byId(checkbox.id).focus();
    });
    label.append(checkbox, el("span", sample));
    return label;
  }));
}

function updateExperimentSelection(includeAll) {
  const experiment = experiments.get(activeExperiment);
  experiment.included = new Set(includeAll ? data.samples : []);
  syncControls(experimentSamples());
  render();
}

function categoriesForPairs(pairs, configured) {
  const rows = comparisonRows(sampleOrderControls(pairs));
  const width = rows[0]?.length ?? 0;
  const categories = new Map();
  for (let column = 1; column < width; column++) {
    for (const row of rows) {
      const sample = row[column]?.sample;
      if (sample) categories.set(sample, configured.get(sample) || (width === 2 ? "Experiment" : "Experimental " + column));
    }
  }
  return categories;
}
function currentGraphView() {
  return {sections: graphSections, pairs: graphPairs, categories:categoriesForPairs(graphPairs,graphCategories), name:experiments.get(activeExperiment).name};
}
function renderCurrentGraph(refreshSettings = true) {
  const view = currentGraphView();
  byId("graph-view-name").textContent = experiments.size>1 ? "All experiments · Editing: "+view.name : "Experiment: "+view.name;
  renderGraph(view.sections, view.pairs, refreshSettings, view.categories);
}

function spread(values) {
  const average = mean(values);
  const sd = values.length < 2 ? null : Math.sqrt(mean(values.map(value => (value - average) ** 2)) * values.length / (values.length - 1));
  return {average, sd};
}

// The t-distribution tail uses the incomplete beta calculation from the Studio reference.
function logGamma(value) {
  const coefficients = [676.5203681218851, -1259.1392167224028, 771.3234287776531,
    -176.6150291621406, 12.507343278686905, -.13857109526572012,
    9.984369578019572e-6, 1.5056327351493116e-7];
  const z = value - 1;
  const sum = coefficients.reduce((total, coefficient, i) => total + coefficient / (z + i + 1), .9999999999998099);
  const t = z + 7.5;
  return .5 * Math.log(2 * Math.PI) + (z + .5) * Math.log(t) - t + Math.log(sum);
}

function betaFraction(a, b, x) {
  const floor = value => Math.abs(value) < 1e-300 ? 1e-300 : value;
  let c = 1;
  let d = 1 / floor(1 - (a + b) * x / (a + 1));
  let fraction = d;
  for (let n = 1; n < 300; n++) {
    const first = n * (b - n) * x / ((a + 2 * n - 1) * (a + 2 * n));
    const second = -(a + n) * (a + b + n) * x / ((a + 2 * n) * (a + 2 * n + 1));
    d = 1 / floor(1 + first * d);
    c = floor(1 + first / c);
    fraction *= d * c;
    d = 1 / floor(1 + second * d);
    c = floor(1 + second / c);
    const change = d * c;
    fraction *= change;
    if (Math.abs(change - 1) < 3e-14) return fraction;
  }
  return NaN;
}

function incompleteBeta(x, a, b) {
  if (x <= 0 || x >= 1) return x <= 0 ? 0 : 1;
  const base = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log1p(-x));
  return x < (a + 1) / (a + b + 2) ? base * betaFraction(a, b, x) / a :
    1 - base * betaFraction(b, a, 1 - x) / b;
}

function pairedTest(differences) {
  if (differences.length < 2) return null;
  const {average, sd} = spread(differences);
  if (!(sd > Number.EPSILON * Math.max(1, Math.abs(average)))) return null;
  const t = average / (sd / Math.sqrt(differences.length));
  const df = differences.length - 1;
  const p = incompleteBeta(df / (df + t * t), df / 2, .5);
  return Number.isFinite(p) ? {p: Math.min(1, Math.max(0, p)), n: differences.length} : null;
}

function tProbability(t, df) {
  return incompleteBeta(df / (df + t * t), df / 2, .5);
}

function holmAdjust(comparisons) {
  const valid = comparisons.filter(item => Number.isFinite(item.p)).sort((a, b) => a.p - b.p);
  let adjusted = 0;
  for (const [i, item] of valid.entries()) {
    adjusted = Math.max(adjusted, Math.min(1, item.p * (comparisons.length - i)));
    item.p = adjusted;
  }
  return comparisons;
}

function ordinaryAnova(groups, compare = false) {
  if (groups.length < 2 || groups.some(values => !values.length)) return null;
  const grand = mean(groups.flat());
  const averages = groups.map(mean);
  const within = groups.reduce((sum, values, i) => sum + values.reduce((ss, value) => ss + (value - averages[i]) ** 2, 0), 0);
  const between = groups.reduce((sum, values, i) => sum + values.length * (averages[i] - grand) ** 2, 0);
  const df1 = groups.length - 1;
  const df2 = groups.reduce((count, values) => count + values.length, 0) - groups.length;
  return anovaResult(between, within, df1, df2, averages, groups.map(group => group.length), compare);
}

function repeatedAnova(rows, k) {
  if (rows.length < 2 || k < 2) return null;
  const grand = mean(rows.flat());
  const averages = Array.from({length:k}, (_, i) => mean(rows.map(row => row[i])));
  const between = rows.length * averages.reduce((ss, value) => ss + (value - grand) ** 2, 0);
  const residual = rows.reduce((ss, row) => {
    const rowMean = mean(row);
    return ss + row.reduce((sum, value, i) => sum + (value - rowMean - averages[i] + grand) ** 2, 0);
  }, 0);
  return anovaResult(between, residual, k - 1, (rows.length - 1) * (k - 1), averages, Array(k).fill(rows.length));
}

function anovaResult(between, residual, df1, df2, averages, counts, compare = false) {
  const mse = residual / df2;
  if (!(df2 > 0 && mse > 0)) return null;
  const f = between / df1 / mse;
  const p = incompleteBeta(df2 / (df2 + df1 * f), df2 / 2, df1 / 2);
  if (!Number.isFinite(p)) return null;
  const test = {p, f, df1, df2, mse, averages, counts, comparisons: []};
  if (compare) test.comparisons = holmAdjust(averages.slice(1).map((_, i) =>
    ({index: i + 1, p: anovaContrast(test, averages.map((_, j) => j === i + 1 ? 1 : j === 0 ? -1 : 0))})));
  return test;
}

function anovaContrast(test, weights) {
  const estimate = weights.reduce((sum, weight, i) => sum + weight * test.averages[i], 0);
  const variance = test.mse * weights.reduce((sum, weight, i) => sum + weight ** 2 / test.counts[i], 0);
  return tProbability(estimate / Math.sqrt(variance), test.df2);
}

function rankValues(values) {
  const sorted = values.map((value, i) => ({value, i})).sort((a,b) => a.value-b.value);
  const ranks = Array(values.length);
  let ties = 0;
  for (let from = 0; from < sorted.length;) {
    let to = from + 1;
    while (to < sorted.length && sorted[to].value === sorted[from].value) to++;
    const size = to - from;
    ties += size ** 3 - size;
    for (let i = from; i < to; i++) ranks[sorted[i].i] = (from + to + 1) / 2;
    from = to;
  }
  return {ranks, ties};
}

function gammaTail(a, x) {
  if (x <= 0) return 1;
  const base = Math.exp(a * Math.log(x) - x - logGamma(a));
  if (x < a + 1) {
    let term = 1 / a, sum = term;
    for (let n = 1; n < 10000; n++) {
      term *= x / (a + n);
      sum += term;
      if (Math.abs(term) <= Math.abs(sum) * 1e-14) return Math.max(0, 1 - sum * base);
    }
  } else {
    const floor = v => Math.abs(v) < 1e-300 ? 1e-300 : v;
    let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
    for (let n = 1; n < 10000; n++) {
      const an = n * (a - n);
      b += 2;
      d = 1 / floor(an * d + b);
      c = floor(b + an / c);
      const change = c * d;
      h *= change;
      if (Math.abs(change - 1) < 1e-14) return Math.min(1, base * h);
    }
  }
  return NaN;
}

function kruskalWallis(groups) {
  if (groups.length < 2 || groups.some(group => !group.length)) return null;
  const {ranks, ties} = rankValues(groups.flat());
  const n = ranks.length;
  const correction = 1 - ties / (n ** 3 - n);
  if (!(correction > 0)) return null;
  let offset = 0;
  const averages = groups.map(group => {
    const average = mean(ranks.slice(offset, offset + group.length));
    offset += group.length;
    return average;
  });
  const variance = n * (n + 1) / 12 * correction;
  const statistic = groups.reduce((sum, group, i) => sum + group.length * (averages[i] - (n + 1) / 2) ** 2, 0) / variance;
  const df = groups.length - 1;
  return {p: gammaTail(df / 2, statistic / 2), statistic, df, averages, variance};
}

function friedmanTest(rows, k) {
  if (rows.length < 2 || k < 2) return null;
  const ranked = rows.map(rankValues);
  const n = rows.length;
  const correction = 1 - ranked.reduce((sum, row) => sum + row.ties, 0) / (n * (k ** 3 - k));
  if (!(correction > 0)) return null;
  const statistic = 12 * Array.from({length:k}, (_, i) =>
    (ranked.reduce((sum, row) => sum + row.ranks[i], 0) - n * (k + 1) / 2) ** 2)
    .reduce((sum, value) => sum + value, 0) / (n * k * (k + 1) * correction);
  const df = k - 1;
  return {p: gammaTail(df / 2, statistic / 2), statistic, df};
}

function signedRankP(differences) {
  const nonzero = differences.filter(value => value !== 0);
  if (!nonzero.length) return 1;
  const {ranks} = rankValues(nonzero.map(Math.abs));
  const signed = ranks.reduce((sum, rank, i) => sum + rank * Math.sign(nonzero[i]), 0);
  const variance = ranks.reduce((sum, rank) => sum + rank * rank, 0);
  return gammaTail(.5, signed * signed / variance / 2);
}

function graphComparisonPairs(count, followup, control, selected) {
  const pairs = [];
  for (let left = 0; left < count; left++) {
    for (let right = left + 1; right < count; right++) {
      if (followup === "all" || (followup === "control" && (left === control || right === control)) ||
          (followup === "selected" && selected.has(left + ":" + right))) pairs.push([left,right]);
    }
  }
  return pairs;
}

function matchedGraphRows(groups, pairs, getValue) {
  const bySubject = new Map();
  const columns = new Map();
  groups.forEach((group, index) => group.samples.forEach(sample => columns.set(sample, index)));
  let ambiguous = false;
  for (const {control, experiment} of pairs) {
    if (control === null) continue;
    if (!bySubject.has(control)) bySubject.set(control, Array(groups.length).fill(null));
    const row = bySubject.get(control);
    row[0] = getValue(control);
    if (experiment !== null && columns.has(experiment)) {
      const col = columns.get(experiment);
      const value = getValue(experiment);
      if (Number.isFinite(value)) {
        if (Number.isFinite(row[col])) ambiguous = true;
        row[col] = value;
      }
    }
  }
  return {ambiguous, rows: [...bySubject.values()].filter(row => row.every(Number.isFinite)), total: bySubject.size};
}

function groupInference(groups, pairs, getValue, settings) {
  const {matched, ranks, followup, control, selected} = settings;
  const checked = matched ? matchedGraphRows(groups, pairs, getValue) : null;
  if (checked?.ambiguous) return {test:null,message:"Each matched row needs at most one observation per group."};
  const rows = checked?.rows ?? [];
  const observations = groups.map(group => group.samples.map(getValue).filter(Number.isFinite));
  const included = observations.flatMap((values, index) => matched || values.length ? [index] : []);
  const values = included.map(index => observations[index]);
  if (!matched && values.some(group => group.length < 2)) return {test:null,message:"At least two independent biological observations per group are required."};
  const name = ranks ? (matched ? "Friedman test" : "Kruskal–Wallis test") :
    (matched ? "Repeated-measures one-way ANOVA (sphericity assumed)" : "Ordinary one-way ANOVA");
  const test = ranks ? (matched ? friedmanTest(rows,groups.length) : kruskalWallis(values)) :
    (matched ? repeatedAnova(rows,groups.length) : ordinaryAnova(values));
  if (!test || !Number.isFinite(test.p)) return {test:null,message: matched ?
    "The test needs at least two complete matched rows and usable variation." :
    "The test needs at least two groups with valid observations and usable variation."};
  const indexOf = new Map(included.map((original, index) => [original, index]));
  Object.assign(test, {
    name, matched, ranks, n: rows.length, omitted: checked ? checked.total - rows.length : 0,
    emptyGroups: groups.filter((_, index) => !indexOf.has(index)).map(group => group.name),
    controlAvailable: indexOf.has(control)
  });
  if (followup === "trend" && !ranks && included.length > 2) {
    const midpoint = mean(included);
    test.trend = anovaContrast(test, included.map(index => index - midpoint));
  }
  const comparisonPairs = graphComparisonPairs(groups.length, followup, control, selected)
    .filter(pair => pair.every(index => indexOf.has(index)));
  test.comparisons = holmAdjust(comparisonPairs.map(([from,to]) => {
    const left = indexOf.get(from), right = indexOf.get(to);
    let p;
    if (!ranks) p = anovaContrast(test, included.map((_, i) => i === left ? -1 : i === right ? 1 : 0));
    else if (matched) p = signedRankP(rows.map(row => row[right] - row[left]));
    else {
      const error = Math.sqrt(test.variance * (1 / values[left].length + 1 / values[right].length));
      p = gammaTail(.5, ((test.averages[right] - test.averages[left]) / error) ** 2 / 2);
    }
    return {left: from, index: to, p};
  }));
  return {test,message:""};
}

function graphData(result, pairs, scale, method = "paired", compare = true, categories = new Map(), inference = null) {
  const sampleByName = new Map(result.samples.map(sample => [sample.sample, sample]));
  const controls = [...new Set(pairs.map(pair => pair.control).filter(name => name !== null))];
  const experiments = new Set(pairs.map(pair => pair.experiment).filter(name => name !== null));
  const conditions = new Map();
  const ordered = new Set([...categories.keys()].filter(sample => experiments.has(sample)).concat([...experiments]));
  for (const sample of ordered) {
    const name = categories.get(sample) || "Experiment";
    if (!conditions.has(name)) conditions.set(name, []);
    conditions.get(name).push(sample);
  }
  const group = (name, samples) => ({name, samples, points: samples.map(sample => ({
    sample, value: sampleByName.get(sample)?.result
  })).filter(point => Number.isFinite(point.value))});
  const groups = [group("Control", controls), ...[...conditions].map(([name, samples]) => group(name, samples))];
  function testValue(sample) {
    if (!sample || !Number.isFinite(sample.result)) return null;
    return scale === "raw" ? sample.result : sample.delta;
  }
  if (method === "plot") return {groups};
  if (method === "anova" && inference) {
    return {groups, ...groupInference(groups, pairs, name => testValue(sampleByName.get(name)), inference)};
  }
  if (method === "anova") {
    const values = groups.map(group => group.samples.map(name => testValue(sampleByName.get(name))).filter(Number.isFinite));
    const test = ordinaryAnova(values, compare);
    return {groups, test, message: test ? "" : "ANOVA needs at least two valid samples per group and nonzero residual variance."};
  }
  if (groups.length > 2) return {groups, test: null, message: "The paired t-test compares two groups. Select one-way ANOVA for multiple independent groups."};
  const complete = pairs.map(pair => ({
    ...pair, a: testValue(sampleByName.get(pair.control)), b: testValue(sampleByName.get(pair.experiment))
  })).filter(pair => Number.isFinite(pair.a) && Number.isFinite(pair.b));
  if (new Set(complete.map(pair => pair.control)).size !== complete.length ||
      new Set(complete.map(pair => pair.experiment)).size !== complete.length) {
    return {groups, test: null, message: "The paired test needs one experiment per control."};
  }
  if (complete.length < 2) return {groups, test: null, message: "At least two complete pairs are needed for the paired test."};
  const test = pairedTest(complete.map(pair => pair.b - pair.a));
  if (test) test.comparisons = [{index: 1, p: test.p}];
  return {groups, test, message: test ? "" : "The paired test was unavailable for these differences."};
}

function spreadGraphPoints(points, y) {
  const gap = 11;
  const positions = points.map(({value}, index) => ({index, height: y(value)}))
    .sort((a, b) => a.height - b.height);
  const lanes = [];
  const offsets = Array(points.length).fill(0);
  for (const {index, height} of positions) {
    let lane = lanes.findIndex(previous => height - previous >= gap);
    if (lane < 0) lane = lanes.length;
    lanes[lane] = height;
    const distance = Math.ceil(lane / 2) * gap;
    offsets[index] = lane % 2 ? distance : -distance;
  }
  const span = Math.max(0, ...offsets) - Math.min(0, ...offsets);
  const mid = (Math.max(0, ...offsets) + Math.min(0, ...offsets)) / 2;
  return {offsets: offsets.map(offset => offset - mid), span};
}

function graphAxis(maximum, autoCeiling, interval) {
  const rough=autoCeiling/4, power=10**Math.floor(Math.log10(rough));
  const stepAuto=([1,2,2.5,5,10].find(v=>v*power>=rough)||10)*power;
  const countAuto=Math.max(1,Math.ceil(autoCeiling/stepAuto-1e-10));
  const auto={ceiling:countAuto*stepAuto,ticks:Array.from({length:countAuto+1},(_,i)=>i*stepAuto),message:""};
  if (!interval) return auto;
  const step = Number(interval);
  if (!(step > 0) || !Number.isFinite(step)) {
    return {...auto, message: "Enter a positive y-axis interval."};
  }
  const divisions = Math.max(1, Math.ceil(autoCeiling / step));
  if (divisions > 32 || !Number.isFinite(divisions * step)) {
    return {...auto, message: "Increase the y-axis interval to fit the graph."};
  }
  return {custom: true, ceiling: divisions * step, ticks: Array.from({length: divisions + 1}, (_, i) => i * step), message: ""};
}

function axisSegments(ceiling, gaps) {
  const segments = [];
  let start = 0;
  for (const [low, high] of gaps) {
    segments.push([start, low]);
    start = high;
  }
  segments.push([start, ceiling]);
  return segments;
}

function plotAxisLayout(axis, points, direction, gapValues, top, base) {
  const count = direction.startsWith("three") ? 2 : direction.startsWith("two") ? 1 : 0;
  const mark = direction.split("-")[1] || "straight";
  const gapPairs = Array.from({length: count}, (_, index) =>
    [gapValues[index * 2], gapValues[index * 2 + 1]].map(value => value?.trim() ? Number(value) : NaN));
  let message = axis.message;
  let previous = 0;
  const valid = gapPairs.every(([low,high]) => {
    const okay = Number.isFinite(low) && low > previous && high > low && high < axis.ceiling &&
      !points.some(value => value > low && value < high);
    previous = high;
    return okay;
  });
  if (count && !valid) message = "Set ordered gaps within the axis range with no sample values inside. Standard axis is shown.";
  const segments = axisSegments(axis.ceiling, valid ? gapPairs : []);
  const reverse = direction === "reverse";
  const gapSize = 13;
  const size = (base - top - gapSize * (segments.length - 1)) / segments.length;
  function y(value) {
    for (const [index, [low,high]] of segments.entries()) {
      if (value < low || value > high) continue;
      const position = index * (size + gapSize) + size * (value - low) / (high - low);
      return reverse ? top + position : base - position;
    }
    return NaN;
  }
  const breaks = segments.slice(0,-1).map(([, high], i) => (y(high) + y(segments[i + 1][0])) / 2);
  const tickInputs = breaks.length ? segments.flatMap(([low, high]) => [
    low, ...(axis.custom ? axis.ticks.filter(tick => tick > low && tick < high) :
      [low + (high - low) / 3, low + 2 * (high - low) / 3]), high
  ]) : axis.ticks;
  const ticks = [];
  for (const value of tickInputs) {
    if (!ticks.length || Math.abs(y(value) - y(ticks.at(-1))) >= 12) ticks.push(value);
  }
  return {segments, y, ticks, breaks, mark, message, show:direction !== "hidden"};
}

function graphPointIdentity(sample) {
  const info=data?.sampleMeta?.get(sample);
  return {unit:info?.unit||"Not assigned", condition:info?.condition||sample, id:sample, assignedUnit:info?.unit||""};
}
function graphPointText(point) {
  const info=graphPointIdentity(point.sample);
  return "Cell line: "+info.unit+" · Sample: "+info.condition+" · Fold change: "+display(point.value);
}
function graphPointPopover(card, onExclude, onExcludeUnit) {
  const tip=el("div",undefined,"graph-point-popover");tip.hidden=true;tip.setAttribute("role","group");tip.setAttribute("aria-label","Sample details");
  let pinned=null,anchor=null;
  function hide(){tip.hidden=true;pinned=null;anchor=null}
  function position(){
    if(tip.hidden||!anchor)return;
    const rect=anchor.getBoundingClientRect(),parent=card.getBoundingClientRect();
    const x=Math.max(8,Math.min(parent.width-tip.offsetWidth-8,rect.left-parent.left+rect.width/2-tip.offsetWidth/2));
    const above=rect.top-parent.top-tip.offsetHeight-9;
    tip.style.left=x+"px";tip.style.top=Math.max(6,above>=6?above:rect.bottom-parent.top+8)+"px";
  }
  function show(point,node,pin=false){
    if(pinned&&!pin)return;
    if(pin&&pinned===point.sample&&anchor===node){hide();return}
    pinned=pin?point.sample:null;anchor=node;
    const info=graphPointIdentity(point.sample);
    tip.replaceChildren(el("p","Cell line: "+info.unit),el("p","Sample: "+info.condition),el("p","Fold change: "+display(point.value)));
    if(info.id!==info.condition)tip.append(el("p","Sample ID: "+info.id,"status"));
    if(pin){
      const actions=el("div",undefined,"actions");
      const exclude=el("button","Exclude sample");exclude.type="button";exclude.addEventListener("click",()=>onExclude(point.sample));
      actions.append(exclude);
      if(info.assignedUnit){const unit=el("button","Exclude cell line");unit.type="button";unit.addEventListener("click",()=>onExcludeUnit(info.assignedUnit));actions.append(unit)}
      const close=el("button","Close");close.type="button";close.addEventListener("click",hide);actions.append(close);
      tip.append(actions);
    }
    tip.hidden=false;position();
  }
  return {tip,position,hide,bind(node,point){
    node.addEventListener("pointerenter",event=>{if(event.pointerType!=="touch")show(point,node)});
    node.addEventListener("pointerleave",()=>{if(!pinned)hide()});
    node.addEventListener("focus",()=>show(point,node));
    node.addEventListener("blur",()=>{if(!pinned)hide()});
    node.addEventListener("click",event=>{event.stopPropagation();show(point,node,true)});
    node.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();show(point,node,true)}else if(event.key==="Escape")hide()});
  }};
}
function graphPlot(result, model, annotations, interval = "", direction = "standard", gapValues = [], inspectPoint = null) {
  const chart = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  model = {...model, groups: model.groups.map(group => ({...group, name: group.label || group.name}))};
  const top=43+annotations.length*19, base=top+235;
  const left=61+Math.max(0,Math.min(90,(Math.max(0,...model.groups.map(g=>g.name.length))-14)*4));
  const summaries=model.groups.map(group=>spread(group.points.map(point=>point.value)));
  const maximum=Math.max(0,...summaries.map(({average,sd})=>(average??0)+(sd??0)),...model.groups.flatMap(group=>group.points.map(point=>point.value)))||1;
  const axis=graphAxis(maximum,maximum*1.1,interval);
  const geometry=plotAxisLayout(axis,model.groups.flatMap(group=>group.points.map(point=>point.value)),direction,gapValues,top,base);
  const {y,segments}=geometry;
  chart.dataset.axisMessage=geometry.message;
  const ranges=(a,b)=>segments.map(([low,high])=>[Math.max(a,low),Math.min(b,high)]).filter(([lo,hi])=>hi>lo);
  const layouts=model.groups.map(group=>spreadGraphPoints(group.points,y));
  const pitch=Math.max(88,...layouts.map(layout=>layout.span+30));
  const width=Math.max(340,left+26+model.groups.length*pitch),right=width-26;
  const centers=model.groups.map((_,i)=>left+(right-left)*(i+.5)/model.groups.length);
  const rotate=model.groups.some(g=>g.name.length>8)||model.groups.length>3;
  const labelHeight=rotate?Math.max(64,Math.min(150,Math.max(...model.groups.map(g=>g.name.length))*6)):42;
  const height=base+labelHeight+12;
  chart.setAttribute("viewBox",`0 0 ${width} ${height}`);
  chart.style.minWidth="0";chart.style.width="100%";chart.style.maxWidth="100%";chart.style.height="auto";
  chart.style.setProperty?.("--chart-width",Math.max(380,width)+"px");
  chart.setAttribute("font-family","Arial, Helvetica, sans-serif");chart.setAttribute("fill","#111111");
  chart.setAttribute("role",inspectPoint?"group":"img");
  chart.setAttribute("aria-label",result.target+" fold change, mean and standard deviation");
  function draw(tag,attrs,value,parent=chart){
    const node=document.createElementNS("http://www.w3.org/2000/svg",tag);
    for(const [key,setting] of Object.entries(attrs))node.setAttribute(key,setting);
    if(value!==undefined)node.textContent=value;parent.append(node);return node;
  }
  draw("rect",{x:0,y:0,width,height,fill:"#ffffff"});
  // Use black left/bottom axes, short exterior ticks and no grid lines.
  if(geometry.show){
    for(const value of geometry.ticks){
      const h=y(value);
      draw("line",{x1:left-5,y1:h,x2:left,y2:h,stroke:"#111","stroke-width":1.5});
      draw("text",{x:left-9,y:h+4,"text-anchor":"end","font-size":12,"data-y-tick":value},Number(value.toPrecision(5)));
    }
    for(const [low,high] of segments)draw("path",{d:`M ${left} ${y(low)} V ${y(high)}`,fill:"none",stroke:"#111","stroke-width":1.7});
    for(const mid of geometry.breaks){
      const shift=geometry.mark==="forward"?5:geometry.mark==="back"?-5:0;
      for(const offset of [-2,2])draw("line",{x1:left-5,y1:mid+offset+shift,x2:left+5,y2:mid+offset-shift,stroke:"#111","stroke-width":1.5});
    }
    draw("text",{transform:`translate(16 ${(top+base)/2}) rotate(-90)`,"text-anchor":"middle","font-size":13},"Fold change");
  }
  draw("path",{d:`M ${left} ${base} H ${right}`,fill:"none",stroke:"#111","stroke-width":1.7});
  draw("text",{x:(left+right)/2,y:19,"text-anchor":"middle","font-size":16,"font-style":"italic","data-axis-title":"target"},result.target);
  const colors=["#1e5796","#85b4d5","#21838c","#d77a80","#a33a40","#7a8290","#8c80af","#728b67"];
  const barWidth=Math.min(58,(right-left)/model.groups.length*.6);
  model.groups.forEach((group,index)=>{
    const x=centers[index],{average,sd}=summaries[index];
    if(average!==null){
      for(const [low,high] of ranges(0,average))draw("rect",{x:x-barWidth/2,y:Math.min(y(low),y(high)),width:barWidth,height:Math.abs(y(low)-y(high)),fill:colors[index%colors.length],stroke:"#111","stroke-width":1.65});
      if(sd!==null){
        const high=average+sd,low=Math.max(0,average-sd);
        for(const [bottom,top] of ranges(low,high))draw("path",{d:`M ${x} ${y(top)} V ${y(bottom)}`,stroke:"#111","stroke-width":1.1});
        for(const value of [low,high].filter(value=>Number.isFinite(y(value))))draw("line",{x1:x-8,x2:x+8,y1:y(value),y2:y(value),stroke:"#111","stroke-width":1.1});
      }
      group.points.forEach((point,i)=>{
        const cx=x+layouts[index].offsets[i],cy=y(point.value);
        const g=draw("g",{"class":"graph-point","role":"button","tabindex":0,"aria-label":graphPointText(point)});
        draw("circle",{cx,cy,r:8,fill:"transparent","pointer-events":"all"},undefined,g);
        const style={fill:"none",stroke:"#111","stroke-width":1.5,"class":"graph-visible-dot","pointer-events":"none"};
        const shape=index%4;
        if(shape===0)draw("circle",{cx,cy,r:4,...style},undefined,g);
        else if(shape===1)draw("rect",{x:cx-3.8,y:cy-3.8,width:7.6,height:7.6,...style},undefined,g);
        else if(shape===2)draw("path",{d:`M ${cx} ${cy-4.8} L ${cx+4.6} ${cy+3.8} H ${cx-4.6} Z`,...style},undefined,g);
        else draw("path",{d:`M ${cx} ${cy-4.5} L ${cx+4.5} ${cy} L ${cx} ${cy+4.5} L ${cx-4.5} ${cy} Z`,...style},undefined,g);
        draw("title",{},graphPointText(point),g);if(inspectPoint)inspectPoint(g,point);
      });
    }
    draw("line",{x1:x,y1:base,x2:x,y2:base+5,stroke:"#111","stroke-width":1.4});
    const label=group.name.length>32?group.name.slice(0,31)+"…":group.name;
    const groupLabel=draw("text",rotate?{transform:`translate(${x+4} ${base+13}) rotate(-45)`,"text-anchor":"end","font-size":12}:{x,y:base+19,"text-anchor":"middle","font-size":12},label);
    draw("title",{},group.name+" · n = "+group.points.length,groupLabel);
    draw("text",{x,y:height-4,"text-anchor":"middle","font-size":10},"n = "+group.points.length);
  });
  annotations.forEach(({left:from=0,index,text},position)=>{
    const h=top-9-position*19;
    draw("path",{d:`M ${centers[from]} ${h+5} V ${h} H ${centers[index]} V ${h+5}`,fill:"none",stroke:"#111","stroke-width":1.4});
    draw("text",{x:(centers[from]+centers[index])/2,y:h-4,"text-anchor":"middle","font-size":11},text);
  });
  return chart;
}

function graphAnnotation(p, mode) {
  if (mode === "none") return "";
  if (mode === "p") {const stars=p < .0001?"****":p < .001?"***":p < .01?"**":p < .05?"*":"ns"; return p<.05?stars+"p "+(p<.0001?"< 0.0001":"= "+graphPValue(p)):"ns (p = "+graphPValue(p)+")";}
  return p < .0001 ? "****" : p < .001 ? "***" : p < .01 ? "**" : p < .05 ? "*" : "ns";
}

function graphPValue(p) {
  return p < .001 ? p.toExponential(2) : p.toPrecision(3);
}

function renderGraphGroups(pairs, show, categories) {
  byId("graph-groups").hidden = !show;
  if (!show) return;
  const names = [...new Set(pairs.map(pair => pair.experiment).filter(name => name !== null))];
  const fields = names.map(name => {
    const label = el("label");
    const sampleName = el("span", name);
    sampleName.title = name;
    const field = el("input");
    field.type = "text";
    field.value = categories.get(name) || "Experiment";
    field.addEventListener("change", () => {
      const value = field.value.trim();
      if (value && value.toLowerCase() !== "control") graphCategories.set(name, value);
      else graphCategories.delete(name);
      renderCurrentGraph(false);
      field.value = currentGraphView().categories.get(name) || "Experiment";
    });
    label.append(sampleName, field);
    return label;
  });
  byId("graph-group-fields").replaceChildren(...fields);
}

function renderGraphSamples(pairs) {
  const names = [...new Set(pairs.flatMap(({control, experiment}) => [control, experiment]).filter(name => name !== null))];
  const fields = names.map(name => {
    const label = el("label");
    label.title = name;
    const field = el("input");
    field.type = "checkbox";
    field.checked = !excludedGraphSamples.has(name);
    field.addEventListener("change", () => {
      if (field.checked) excludedGraphSamples.delete(name);
      else excludedGraphSamples.add(name);
      renderCurrentGraph(false);
    });
    label.append(field, el("span", name));
    return label;
  });
  byId("graph-samples").hidden = !fields.length;
  byId("graph-sample-fields").replaceChildren(...fields);
}

function graphGroupKey(group, index) {
  return JSON.stringify(index === 0 ? ["control"] : ["experiment", group.name]);
}

function graphPairKey(left, right) {
  return JSON.stringify([left,right].sort());
}

function graphInferenceSettings(groups, visibleGroups, refresh) {
  const followup = byId("graph-compare");
  const ranks = byId("graph-distribution").value === "ranks";
  const trend = [...followup.querySelectorAll("option")].find(option => option.value === "trend");
  if (trend) trend.disabled = ranks || groups.length < 3;
  if ((ranks || groups.length < 3) && followup.value === "trend") followup.value = "overall";
  const mode = followup.value;
  const control = byId("graph-comparison-control");
  const keys = groups.map(graphGroupKey);
  const available = visibleGroups.map(graphGroupKey);
  if (refresh) {
    const previous = control.value;
    control.replaceChildren(...groups.map((group,index) => new Option(group.name,keys[index])));
    control.value = keys.includes(previous) ? previous : keys[0] ?? "";
  }
  const selected = new Set();
  const fields = [];
  for (const [left, key] of keys.entries()) {
    for (let right = left + 1; right < keys.length; right++) {
      const pairKey = graphPairKey(key,keys[right]);
      const a = available.indexOf(key), b = available.indexOf(keys[right]);
      if (a >= 0 && b >= 0 && selectedGraphComparisons.has(pairKey)) {
        selected.add(Math.min(a,b) + ":" + Math.max(a,b));
      }
      if (!refresh || mode !== "selected") continue;
      const label = el("label");
      const box = el("input");
      box.type = "checkbox";
      box.checked = selectedGraphComparisons.has(pairKey);
      box.addEventListener("change", () => {
        if (box.checked) selectedGraphComparisons.add(pairKey);
        else selectedGraphComparisons.delete(pairKey);
        renderCurrentGraph(false);
      });
      label.append(box, el("span", groups[left].name + " vs " + groups[right].name));
      fields.push(label);
    }
  }
  byId("graph-comparison-control-field").hidden = mode !== "control";
  const detail = byId("graph-selected-pairs");
  detail.hidden = mode !== "selected";
  if (refresh && mode === "selected") {
    detail.open = true;
    byId("graph-pair-fields").replaceChildren(...fields);
  }
  return {matched: byId("graph-design").value === "matched", ranks, followup: mode,
    control: available.indexOf(control.value), selected, controlKey: control.value, selectedKeys: new Set(selectedGraphComparisons)};
}

const rnGraphSession=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
let rnGraphTimer, rnGraphGeneration=0;
function rnGraphPNG(svg){
  return new Promise((resolve,reject)=>{
    const copy=svg.cloneNode(true);copy.removeAttribute("xmlns");
    const vb=svg.viewBox.baseVal,ratio=Math.min(2.4,1500/Math.max(vb.width,vb.height));
    copy.setAttribute("width",vb.width);copy.setAttribute("height",vb.height);copy.removeAttribute("style");
    const img=new Image();
    img.onload=()=>{try{
      const canvas=document.createElement("canvas");canvas.width=Math.ceil(vb.width*ratio);canvas.height=Math.ceil(vb.height*ratio);
      const c=canvas.getContext("2d",{alpha:false});c.fillStyle="#fff";c.fillRect(0,0,canvas.width,canvas.height);c.drawImage(img,0,0,canvas.width,canvas.height);
      resolve(canvas.toDataURL("image/png"));
    }catch(e){reject(e)}};
    img.onerror=()=>reject(new Error("Unable to render graph image."));
    img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(copy));
  });
}
// A clean, three-column figure composed directly from rendered vector charts.
const svgNS="http://www.w3.org/2000/svg";
function graphLayoutSVG(){
  const sections=[...byId("graph-gallery").querySelectorAll(".analysis-experiment-section")].flatMap(panel=>{
    const groups=[...panel.querySelectorAll(".graph-reference-grid")].map(grid=>{
      const svgs=[...grid.querySelectorAll(".graph-card svg")];
      const ref=grid.dataset.reference||"";
      return {svgs,ref,target:grid.dataset.target||""};
    }).filter(group=>group.svgs.length);
    return groups.length?[{name:panel.querySelector("h2")?.textContent||"Experiment",groups}]:[];
  });
  if(!sections.length)throw Error("No graphs to copy.");
  const ns=(tag,attrs,text)=>{
    const node=document.createElementNS(svgNS,tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));
    if(text!==undefined)node.textContent=text;
    return node;
  };
  const columns=Math.min(3,Math.max(1,...sections.flatMap(section=>section.groups.map(group=>group.svgs.length))));
  const cell=330,gap=24,pad=24,width=columns*cell+(columns-1)*gap+2*pad;
  const layout=ns("svg",{width,"font-family":"Arial, Helvetica, sans-serif",fill:"#111"});
  const background=ns("rect",{x:0,y:0,width,fill:"#fff"});layout.append(background);
  let y=pad;
  for(const section of sections){
    if(sections.length>1){
      layout.append(ns("text",{x:pad,y:y+19,"font-size":18,"font-weight":"bold"},section.name));y+=36;
    }
    const multiRef=new Set(section.groups.map(group=>group.ref)).size>1;
    let priorRef=null;
    for(const group of section.groups){
      if(multiRef&&group.ref!==priorRef){
        layout.append(ns("text",{x:pad,y:y+15,"font-size":14,"font-weight":"bold"},"Reference Gene: "+group.ref));y+=27;
      }
      priorRef=group.ref;
      for(let i=0;i<group.svgs.length;i+=columns){
        const row=group.svgs.slice(i,i+columns);
        const rowOffset=(columns-row.length)*(cell+gap)/2;
        let rowHeight=0;
        row.forEach((svg,index)=>{
          const vb=(svg.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number);
          if(vb.length!==4||!vb.every(Number.isFinite)||vb[2]<=0||vb[3]<=0)throw Error("Invalid graph dimensions.");
          const h=cell*vb[3]/vb[2];
          const chart=svg.cloneNode(true);chart.removeAttribute("style");chart.removeAttribute("xmlns");
          chart.querySelectorAll('.graph-point circle[fill="transparent"]').forEach(hit=>hit.remove());
          chart.setAttribute("x",pad+rowOffset+index*(cell+gap));chart.setAttribute("y",y);
          chart.setAttribute("width",cell);chart.setAttribute("height",h);
          chart.setAttribute("preserveAspectRatio","xMidYMin meet");
          const title=chart.querySelector('[data-axis-title="target"]');
          if(title){title.setAttribute("font-weight","bold");title.removeAttribute("font-style");}
          layout.append(chart);rowHeight=Math.max(rowHeight,h);
        });
        y+=rowHeight+gap;
      }
    }
  }
  const height=Math.ceil(y-gap+pad);
  background.setAttribute("height",height);layout.setAttribute("height",height);layout.setAttribute("viewBox","0 0 "+width+" "+height);
  return {layout,width,height};
}
function graphLayoutPNG(){
  const {layout,width,height}=graphLayoutSVG();
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>{try{
      // High-resolution copy, bounded for mobile canvas memory limits.
      const ratio=Math.min(3,8192/Math.max(width,height),Math.sqrt(15000000/(width*height)));
      const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.floor(width*ratio));canvas.height=Math.max(1,Math.floor(height*ratio));
      const ctx=canvas.getContext("2d",{alpha:false});
      if(!ctx)throw Error("Image rendering is unavailable.");
      ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      canvas.toBlob(blob=>blob&&blob.size?resolve(blob):reject(Error("Could not prepare PNG.")),"image/png");
    }catch(e){reject(e)}};
    img.onerror=()=>reject(Error("Could not render graph layout."));
    img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(layout));
  });
}
function graphLayoutFilename(){
  const names=allExperimentOutputs().filter(view=>view.sections.length).map(view=>view.exp.name);
  return "qPCR_"+excelFileStem(names.length===1?names[0]:"All_Experiments",false)+"_Graphs.png";
}
let layoutURL=null, layoutBusy=false;
function preparedGraphLink(blob,filename){
  const link=byId("graph-layout-ready");
  if(layoutURL)URL.revokeObjectURL(layoutURL);
  layoutURL=URL.createObjectURL(blob);link.href=layoutURL;link.download=filename;link.hidden=false;return link;
}
async function graphLayoutAction(action){
  if(layoutBusy)return;
  const status=byId("graph-copy-status");
  const buttons=["copy-graph-layout","save-graph-layout","download-graph-layout"].map(byId);
  layoutBusy=true;buttons.forEach(button=>button.disabled=true);
  status.textContent="Preparing graph layout…";
  try{
    const filename=graphLayoutFilename(),blobPromise=graphLayoutPNG();
    // Start clipboard write synchronously within the click on Safari/iPad.
    if(action==="copy"){
      let copyPromise;
      try{
        if(global.navigator.clipboard?.write&&typeof global.ClipboardItem==="function")
          copyPromise=global.navigator.clipboard.write([new global.ClipboardItem({"image/png":blobPromise})]);
      }catch(error){copyPromise=Promise.reject(error);}
      const copyResult=copyPromise?Promise.resolve(copyPromise).then(()=>true,()=>false):Promise.resolve(false);
      const blob=await blobPromise;
      preparedGraphLink(blob,filename);
      status.textContent=await copyResult?"Graph layout copied.":"Clipboard image copy is unavailable. Use Download prepared PNG.";
    }else{
      const blob=await blobPromise;
      const link=preparedGraphLink(blob,filename);
      if(action==="save"){
        status.textContent="Saving to qPCR/Analysis…";
        const saved=await adapter.saveExport(filename,blob);status.textContent="Saved: "+saved.path;
      }else{
        link.click();status.textContent="PNG ready. If the download did not start, use Download prepared PNG.";
      }
    }
  }catch(error){status.textContent="Graph layout not completed: "+error.message;}
  finally{layoutBusy=false;buttons.forEach(button=>button.disabled=false);}
}
byId("copy-graph-layout").addEventListener("click",()=>graphLayoutAction("copy"));
byId("download-graph-layout").addEventListener("click",()=>graphLayoutAction("download"));
byId("save-graph-layout").addEventListener("click",()=>graphLayoutAction("save"));

function rnQueueDocumentGraphs(){
  if(!adapter.getContext()||!activeExperiment)return;
  const context=adapter.getContext(),generation=++rnGraphGeneration;
  clearTimeout(rnGraphTimer);
  rnGraphTimer=setTimeout(async()=>{
    const cards=[...byId("graph-gallery").querySelectorAll(".graph-card[data-rn-graph-key]")].map(card=>({card,svg:card.querySelector("svg") })).filter(x=>x.svg);
    if(!cards.length||cards.length>100)return;
    try{
      const rendered=await Promise.all(cards.map(async({card,svg})=>({id:card.dataset.experimentId,key:card.dataset.rnGraphKey,caption:(experiments.get(card.dataset.experimentId)?.name||"qPCR")+" · "+card.dataset.rnGraphCaption,data:await rnGraphPNG(svg)})));
      if(generation!==rnGraphGeneration)return;
      for(const id of new Set(rendered.map(graph=>graph.id))) adapter.publishGraphs(context,rnGraphSession+"-"+id,rendered.filter(graph=>graph.id===id).map(({id,...graph})=>graph));
    }catch(e){console.warn("Graph snapshot was not added:",e.message)}
  },120);
}
function renderGraph(sections, pairs, refreshSettings, categories) {
  const gallery = byId("graph-gallery");
  const status = byId("graph-status");
  const views = allExperimentOutputs();
  const anySections = views.some(view=>view.sections.length);
  byId("graph-toolbar").hidden = !anySections;
  byId("graph-copy-actions").hidden = !anySections;
  if (!anySections) {
    gallery.replaceChildren();
    rnGraphGeneration++;clearTimeout(rnGraphTimer);
    status.textContent = "Set a reference gene, select analysis targets, and assign a control in Results.";
    return;
  }
  status.textContent = "";
  const scale = byId("graph-scale").value;
  const mode = byId("graph-annotation").value;
  const method = byId("graph-test").value || "anova";
  const anova = method === "anova";
  for (const id of ["graph-design-field","graph-distribution-field","graph-comparisons"]) byId(id).hidden = !anova;
  const direction = byId("graph-direction").value || "standard";
  byId("graph-gaps").hidden = !direction.startsWith("two") && !direction.startsWith("three");
  for (const id of ["graph-gap-2-field","graph-gap-3-field"]) byId(id).hidden = !direction.startsWith("three");
  if (!anova) {
    byId("graph-comparison-control-field").hidden = true;
    byId("graph-selected-pairs").hidden = true;
  }
  if (refreshSettings) {
    renderGraphGroups(pairs, true, categories);
    renderGraphSamples(pairs);
  }
  const includedPairs = pairs.map(({control, experiment}) => ({
    control: excludedGraphSamples.has(control) ? null : control,
    experiment: excludedGraphSamples.has(experiment) ? null : experiment
  })).filter(({control, experiment}) => control !== null || experiment !== null);
  const example = sections[0]?.results[0] || views.find(view=>view.sections.length).sections[0].results[0];
  const allGroups = graphData(example, pairs, scale, "plot", false, categories).groups;
  const includedGroups = graphData(example, includedPairs, scale, "plot", false, categories).groups;
  const inference = anova ? graphInferenceSettings(allGroups, includedGroups, refreshSettings) : null;
  const settings = {scale, mode, method, anova, inference, direction,
    interval: byId("graph-y-step").value, gaps: [0,1,2,3].map(index => byId("graph-gap-" + index).value)};
  gallery.replaceChildren(...views.map(view => {
    const outer = experimentPanel(view);
    const localSettings = {...settings, inference: inference ? {...inference,
      selectedKeys: new Set(view.exp.comparisons)
    } : null};
    const analysisGroups = [...sampleOrderControls(view.pairs)].map(([control, members]) => ({
      control,
      pairs: members.map(member => ({
        control: view.exp.excluded.has(control) ? null : control,
        experiment: member && !view.exp.excluded.has(member.sample) ? member.sample : null
      })).filter(pair => pair.control !== null || pair.experiment !== null)
    }));
    if (!view.sections.length) outer.append(el("p","Assign controls in Results to display graphs.","status"));
    for (const {gene, results} of view.sections) {
      const section = el("section");
      section.append(el("h3", "Reference Gene: " + gene, "reference-result-heading"));
      if (analysisGroups.length > 1) {
        // Each target owns an independent full-width box. Controls retain
        // their individual graphs and never share a recalculated dataset.
        for (const result of results) {
          const box = el("section", undefined, "graph-gene-box");
          box.dataset.target = result.target;
          box.append(el("h3", result.target, "graph-gene-heading"));
          const grid = el("div", undefined, "graph-reference-grid graph-gene-grid");
          grid.dataset.reference = gene;
          grid.dataset.target = result.target;
          grid.style.setProperty("--gene-columns", Math.min(3,analysisGroups.length));
          for (const group of analysisGroups)
            grid.append(graphResultCard(result, group.pairs, view.categories, localSettings, gene, group.control, view.id));
          box.append(grid);section.append(box);
        }
      } else {
        // With a single control, preserve the compact three-gene layout.
        const grid = el("div", undefined, "graph-reference-grid");
        grid.dataset.reference = gene;
        for (const group of analysisGroups)
          grid.append(...results.map(result => graphResultCard(result, group.pairs, view.categories, localSettings, gene, group.control, view.id)));
        section.append(grid);
      }
      outer.append(section);
    }
    return outer;
  }));
  if(!layoutBusy){
    byId("graph-layout-ready").hidden=true;byId("graph-copy-status").textContent="";
    if(layoutURL){URL.revokeObjectURL(layoutURL);layoutURL=null;}
  }
  rnQueueDocumentGraphs();
}

function graphPreviewResult(result,excluded){return {...result,samples:result.samples.filter(sample=>!excluded.has(sample.sample))}}
function graphResultCard(result, pairs, categories, settings, referenceGene, analysisControl, experimentId = activeExperiment) {
  const {scale, mode, method, anova, direction, interval, gaps} = settings;
  const card = el("article", undefined, "graph-card");
  card.setAttribute("aria-label", result.target + " graph · Control: " + analysisControl);
  card.append(el("h3", "Control: "+analysisControl, "graph-control-heading"));
  card.dataset.experimentId=experimentId;card.dataset.rnGraphKey=JSON.stringify([referenceGene,result.target,analysisControl]);card.dataset.rnGraphCaption=result.target+" (Ref. "+referenceGene+") · "+analysisControl;
  const key=JSON.stringify([experimentId,referenceGene,result.target,analysisControl]);
  const excluded=graphPreviewExclusions.get(key)||new Set();
  const available=new Set(pairs.flatMap(({control,experiment})=>[control,experiment]).filter(Boolean));
  const shownExcluded=[...excluded].filter(name=>available.has(name));
  const preview=graphPreviewResult(result,excluded);
  const localGroups = graphData(preview, pairs, scale, "plot", false, categories).groups;
  const localKeys = localGroups.map(graphGroupKey);
  const inference = settings.inference ? {...settings.inference,
    control: localKeys.indexOf(settings.inference.controlKey),
    selected: new Set(localKeys.flatMap((left,i)=>localKeys.slice(i+1).flatMap((right,j)=>
      settings.inference.selectedKeys.has(graphPairKey(left,right))?[i+":"+(i+j+1)]:[])))
  } : null;
  const model = graphData(preview, pairs, scale, method, false, categories, inference);
  model.groups.forEach((group,index)=>group.label=index===0?analysisControl:group.samples.length===1?group.samples[0]:group.name);
  function refreshCard(){card.replaceWith(graphResultCard(result,pairs,categories,settings,referenceGene,analysisControl,experimentId));rnQueueDocumentGraphs()}
  const inspector=graphPointPopover(card,name=>{
    excluded.add(name);graphPreviewExclusions.set(key,excluded);refreshCard();
  },unit=>{
    for(const sample of available)if(graphPointIdentity(sample).assignedUnit===unit)excluded.add(sample);
    graphPreviewExclusions.set(key,excluded);refreshCard();
  });
  if(shownExcluded.length){
    const banner=el("div",undefined,"graph-preview");
    banner.append(el("strong","Preview · "+shownExcluded.length+" excluded"));
    for(const name of shownExcluded){const restore=el("button","Restore "+name);restore.type="button";restore.title="Restore "+name;restore.addEventListener("click",()=>{excluded.delete(name);if(!excluded.size)graphPreviewExclusions.delete(key);refreshCard()});banner.append(restore)}
    const reset=el("button","Restore all");reset.type="button";reset.addEventListener("click",()=>{graphPreviewExclusions.delete(key);refreshCard()});banner.append(reset);
    banner.append(el("span","Graph and statistics only; original Fold change unchanged.","status"));
    card.append(banner);
  }
  if (model.groups.every(group => !group.points.length)) {
    card.append(el("h3", result.target), el("p", pairs.length ? "No valid results." : "Select samples to show on the graph.", "status"));
    return card;
  }
  const status = el("p", undefined, "status");
  const comparisons = model.test?.comparisons ?? [];
  const annotations = mode === "none" ? [] : comparisons.filter(({p}) => Number.isFinite(p))
    .map(({left, index, p}) => ({left, index, text: graphAnnotation(p, mode)}));
  const plot = graphPlot(result, model, annotations, interval, direction, gaps, inspector.bind);
  const scroll = el("div", undefined, "graph-plot-wrap");
  scroll.append(plot);
  scroll.addEventListener("scroll",inspector.position);
  card.append(scroll,inspector.tip);
  if (plot.dataset.axisMessage) card.append(el("p", plot.dataset.axisMessage, "status problem"));
  if (anova && comparisons.length) {
    const comparisonResults = summaryTable(["Comparison", "Holm-adjusted P"], "ANOVA follow-up comparisons");
    const body = comparisonResults.createTBody();
    for (const comparison of comparisons) {
      const row = body.insertRow();
      cell(row, (model.groups[comparison.left].label || model.groups[comparison.left].name) + " vs " + (model.groups[comparison.index].label || model.groups[comparison.index].name));
      cell(row, Number.isFinite(comparison.p) ? graphPValue(comparison.p) : "—", "num");
    }
    const comparisonScroll = el("div", undefined, "scroll");
    comparisonScroll.append(comparisonResults);
    card.append(comparisonScroll);
  }
  const testScale = scale === "raw" ? "Result" : "mean ΔCt";
  if (!model.test) status.textContent = "P value unavailable. " + model.message + " All available sample values are shown.";
  else if (anova) {
    const test = model.test;
    const statistic = test.ranks ? "χ²(" + test.df + ") = " + display(test.statistic) :
      "F(" + test.df1 + ", " + test.df2 + ") = " + display(test.f);
    const matched = test.matched ? " · " + test.n + " complete rows, " + test.omitted + " incomplete" : "";
    const trend = Number.isFinite(test.trend) ? " · Linear trend P = " + graphPValue(test.trend) +
      (mode === "stars" ? " (" + graphAnnotation(test.trend, mode) + ")" : "") : "";
    const methodLabel = comparisons.length ? " · " + (!test.ranks ? "ANOVA contrasts" :
      test.matched ? "Wilcoxon signed-rank (asymptotic)" : "Dunn contrasts (asymptotic)") + " with Holm adjustment" : "";
    status.textContent = test.name + " on " + testScale + " · " + statistic + matched +
      " · Overall P = " + graphPValue(test.p) + trend + methodLabel;
    if (test.matched && test.omitted) status.textContent += " · Available values from incomplete rows are shown in the graph.";
    if (test.emptyGroups.length) status.textContent += " · No valid values, excluded from test: " + test.emptyGroups.join(", ") + ".";
    if (inference.followup === "control" && !test.controlAvailable) status.textContent += " · Select a control column with valid values.";
  } else status.textContent = "Mean ± SD · Paired t-test on " + testScale +
      " · n = " + model.test.n + " pairs · P = " + graphPValue(model.test.p) + " (unadjusted).";
  card.append(status);
  return card;
}

function syncControls(samples) {
  controlSamples = controlSamples.filter(sample => samples.includes(sample));
  for (const [sample, assigned] of controlAssignments) {
    if (!samples.includes(sample) || controlSamples.includes(sample) || !controlSamples.includes(assigned)) controlAssignments.delete(sample);
  }
  if (!controlSamples.includes(currentControl)) currentControl = controlSamples[0] || "";
  if (!controlSamples.length) matchedMode = true;
}

function options(select, values, prompt, selection) {
  select.replaceChildren(new Option(prompt, ""), ...values.map(value => new Option(value, value)));
  select.value = values.includes(selection) ? selection : "";
}

function makeColumnSetup(input) {
  const details = el("details", undefined, "import-mapping");
  const toggle = el("label");
  const enabled = el("input");
  enabled.type = "checkbox";
  toggle.append(enabled, el("span", "Set columns manually"));
  const fields = el("div", undefined, "mapping-fields");
  const entries = {};
  for (const [key, title] of [
    ["firstRow", "First Data Row"], ["sample", "Sample Column"], ["target", "Target Column"],
    ["ct", "Ct Column"], ["well", "Well (optional)"], ["omit", "Omit (optional)"]
  ]) {
    const field = el("input");
    field.type = key === "firstRow" ? "number" : "text";
    if (key === "firstRow") field.min = 1;
    else {
      field.maxLength = 3;
      field.setAttribute("autocapitalize", "characters");
    }
    const label = el("label", title);
    label.append(field);
    fields.append(label);
    field.addEventListener("input", updateImportTable);
    entries[key] = field;
  }
  const controls = el("div");
  controls.append(el("p", "Count rows and column letters from the pasted range. Use row 1 when headings are absent.", "status"), fields);
  controls.hidden = true;
  enabled.addEventListener("change", () => {
    controls.hidden = !enabled.checked;
    updateImportTable();
  });
  details.append(el("summary", "Column Setup"), toggle, controls);
  importColumnSetups.set(input, {details, enabled, controls, entries});
  return details;
}

function readColumnSetup(setup) {
  if (!setup?.enabled.checked) return null;
  const {entries} = setup;
  const firstRow = Number(entries.firstRow.value);
  if (!Number.isInteger(firstRow) || firstRow < 1) throw new Error("Enter a First Data Row of 1 or higher.");
  const mapping = {firstRow};
  for (const key of ["sample", "target", "ct", "well", "omit"]) {
    const text = entries[key].value.trim().toUpperCase();
    if (!text && (key === "well" || key === "omit")) continue;
    if (!/^[A-Z]{1,3}$/.test(text)) throw new Error("Enter column letters such as A, B, or C for Sample, Target, and Ct.");
    mapping[key] = [...text].reduce((index, letter) => index * 26 + letter.charCodeAt(0) - 64, 0) - 1;
  }
  const columns = Object.entries(mapping).filter(([key]) => key !== "firstRow").map(([, index]) => index);
  if (new Set(columns).size !== columns.length) throw new Error("Select a different column for each field.");
  return mapping;
}

function readImportedTable(input) {
  return parseInput(input.value, readColumnSetup(importColumnSetups.get(input))).measurements;
}

// Import identities are scoped to the source table and optionally to individual
// measurements. Original pasted text is never modified.
function identityName(unit, condition) {
  return unit ? unit + "_" + condition : condition;
}
function identitySampleKey(row) { return JSON.stringify([row.sourceUnit || "",row.sample]); }
function identityForRow(row, index, settings) {
  const sample = settings.samples.get(identitySampleKey(row)) || {};
  const override = settings.rows.get(index) || {};
  // Row metadata is authoritative for mixed sheets; an explicit manual default
  // may replace a single-line sheet's default, or fill unlabeled rows in mixed sheets.
  const defaultUnit = settings.manualDefault && settings.sourceUnitCount <= 1
    ? settings.defaultUnit : (row.sourceUnit || settings.defaultUnit || "");
  const unit = cleanSampleName(override.unit ?? (sample.unit || defaultUnit || ""));
  const condition = cleanSampleName(override.condition ?? (sample.condition || row.sample));
  return {unit,condition,name:identityName(unit,condition)};
}
function identityRows(rows, settings) {
  return rows.map((row,index) => {
    const id = identityForRow(row,index,settings);
    return {...row, sample:id.name, identityUnit:id.unit, identityCondition:id.condition};
  });
}
function identitySettings(input, rows) {
  const state = identitySetups.get(input);
  const signature = JSON.stringify(rows.map(row => [row.sample,row.target,row.raw,row.well,row.omitted,row.sourceUnit]));
  if (state.signature !== signature) {
    state.signature = signature;
    state.samples.clear();
    state.rows.clear();
    const units = new Set(rows.map(row=>row.sourceUnit).filter(Boolean));
    state.sourceUnitCount=units.size;
    state.autoDefaultUnit=units.size===1&&rows.every(row=>row.sourceUnit)?[...units][0]:"";
    if(!state.manualDefault){
      state.defaultUnit=state.autoDefaultUnit;
      state.defaultInput.value=state.defaultUnit;
    }
  }
  return state;
}
function readIdentityTable(input) {
  const rows = readImportedTable(input);
  return identityRows(rows, identitySettings(input,rows));
}
function makeIdentitySetup(input) {
  const details = el("details", undefined, "import-mapping identity-setup");
  const defaultLabel = el("label","Default Cell Line / Replicate ID");
  const defaultInput = el("input");
  defaultInput.type = "text";
  defaultInput.setAttribute("aria-label","Default Cell Line / Replicate ID");
  defaultLabel.append(defaultInput);
  const intro = el("p","Assign distinct IDs to biological replicates; split mixed samples by well if needed.","status");
  const fields = el("div"), message = el("p",undefined,"status");
  const state = {details,defaultInput,fields,message,defaultUnit:"",autoDefaultUnit:"",manualDefault:false,sourceUnitCount:0,samples:new Map(),rows:new Map(),signature:null};
  identitySetups.set(input,state);
  details.append(el("summary","Assign Cell Lines / Sample IDs"),intro,defaultLabel,message,fields);
  defaultInput.addEventListener("change",()=>{
    state.defaultUnit=cleanSampleName(defaultInput.value);
    state.manualDefault=Boolean(state.defaultUnit);
    if(!state.manualDefault){
      state.defaultUnit=state.autoDefaultUnit;
      defaultInput.value=state.defaultUnit;
    }
    renderIdentitySetup(input);
    updateImportSource();refreshImportMatches();
  });
  details.addEventListener("toggle",()=>{if(details.open)renderIdentitySetup(input);});
  return details;
}
function renderIdentitySetup(input) {
  const state = identitySetups.get(input);
  if (!state?.details.open) return;
  let rows;
  try {
    if (!input.value.trim()) throw new Error("Paste a results table first.");
    rows=readImportedTable(input);
    identitySettings(input,rows);
  } catch(error) {
    state.message.textContent=error.message;
    state.fields.replaceChildren();
    return;
  }
  const groups = new Map();
  rows.forEach((row,index)=>{
    const key=identitySampleKey(row);
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push({row,index});
  });
  const summary = () => {
    state.message.textContent = new Set(identityRows(rows,state).map(row=>row.sample)).size+" distinct final Sample IDs.";
  };
  const cards = [...groups].map(([key,members])=>{
    const sample=members[0].row.sample;
    const card=el("section");
    const header=el("h3",sample+" · "+members.length+" measurements");
    const form=el("div",undefined,"identity-fields");
    const entries=state.samples.get(key)||{unit:"",condition:""};
    const unitLabel=el("label","Cell Line / Replicate ID");
    const unit=el("input");unit.type="text";unit.value=entries.unit||"";unit.placeholder=identityForRow(members[0].row,members[0].index,state).unit||"Use original name";
    unit.setAttribute("aria-label",sample+" Cell Line / Replicate ID");unitLabel.append(unit);
    const conditionLabel=el("label","Condition / Sample Name");
    const condition=el("input");condition.type="text";condition.value=entries.condition||"";condition.placeholder=sample;
    condition.setAttribute("aria-label",sample+" Condition / Sample Name");conditionLabel.append(condition);
    const preview=el("p",undefined,"identity-preview");
    function updatePreview(){
      const ids=[...new Set(members.map(({row,index})=>identityForRow(row,index,state).name))];
      preview.textContent="Final: "+ids.join(", ");
      summary();
    }
    const change=()=>{
      state.samples.set(key,{unit:cleanSampleName(unit.value),condition:cleanSampleName(condition.value)});
      updatePreview();updateImportSource();refreshImportMatches();
    };
    unit.addEventListener("change",change);condition.addEventListener("change",change);
    form.append(unitLabel,conditionLabel);
    const wells=el("details",undefined,"identity-wells");
    wells.append(el("summary","Split by Well / Row"));
    const list=el("div",undefined,"identity-well-list");
    const checks=[];
    const splitFields=el("div",undefined,"identity-fields");
    const splitUnitLabel=el("label","ID for selected wells / rows"),splitUnit=el("input");
    splitUnit.type="text";splitUnitLabel.append(splitUnit);
    const splitConditionLabel=el("label","Condition (optional)"),splitCondition=el("input");
    splitCondition.type="text";splitCondition.placeholder=sample;splitConditionLabel.append(splitCondition);
    const apply=el("button","Apply to selected"),reset=el("button","Reset selected"),all=el("button","Select all"),none=el("button","Clear selection");
    [apply,reset,all,none].forEach(button=>button.type="button");
    const splitStatus=el("p",undefined,"status");
    for(const {row,index} of members){
      const label=el("label"),check=el("input");check.type="checkbox";check.value=String(index);
      const value=el("span");
      const item={row,index,check,value};checks.push(item);label.append(check,value);list.append(label);
    }
    const refreshLabels=()=>{
      for(const {row,index,value} of checks){
        const id=identityForRow(row,index,state);
        value.textContent=(row.well?"Well "+row.well:"Measurement "+(index+1))+" · "+row.target+" · "+(row.raw||"blank")+" → "+id.name;
      }
    };
    // Reflect sample defaults even if no wells have been explicitly overridden.
    unit.addEventListener("change",refreshLabels);condition.addEventListener("change",refreshLabels);
    all.addEventListener("click",()=>checks.forEach(({check})=>check.checked=true));
    none.addEventListener("click",()=>checks.forEach(({check})=>check.checked=false));
    apply.addEventListener("click",()=>{
      const selected=checks.filter(({check})=>check.checked);
      const u=cleanSampleName(splitUnit.value),c=cleanSampleName(splitCondition.value);
      if(!selected.length||!u){splitStatus.textContent="Select wells / rows and enter an ID.";return;}
      for(const {row,index} of selected)state.rows.set(index,{unit:u,condition:c||identityForRow(row,index,state).condition});
      splitStatus.textContent=selected.length+" measurements assigned.";
      refreshLabels();updatePreview();updateImportSource();refreshImportMatches();
    });
    reset.addEventListener("click",()=>{
      const selected=checks.filter(({check})=>check.checked);
      for(const {index} of selected)state.rows.delete(index);
      splitStatus.textContent=selected.length+" measurements reset to sample defaults.";
      refreshLabels();updatePreview();updateImportSource();refreshImportMatches();
    });
    splitFields.append(splitUnitLabel,splitConditionLabel,apply,reset);
    const actions=el("div",undefined,"actions");actions.append(all,none);
    wells.append(actions,list,splitFields,splitStatus);refreshLabels();
    card.append(header,form,preview,wells);updatePreview();return card;
  });
  state.fields.replaceChildren(...cards);summary();
}
function validateImportedIdentities(tables, allowMerge) {
  const ids=new Map();
  for(const [index,rows] of tables.entries()){
    for(const row of rows){
      const tuple=JSON.stringify([row.identityUnit||"",row.identityCondition||row.sample]);
      const previous=ids.get(row.sample);
      if(previous && previous.tuple!==tuple)throw new Error("Final Sample ID collision: "+row.sample+". Use distinct cell line / condition names.");
      if(previous && previous.index!==index && !allowMerge)throw new Error("Sample ID "+row.sample+" occurs in more than one table. Assign distinct Cell Line / Replicate IDs, or explicitly enable merging if these are the same biological sample.");
      ids.set(row.sample,{index,tuple});
    }
  }
}
function automaticImportMatches(tables, field) {
  // Preserve numeric IDs, suffixes and punctuation when matching names.
  const groups = new Map();
  const ambiguous = new Set();
  for (const rows of tables) {
    const fromTable = new Map();
    for (const name of new Set(rows.map(row => row[field]))) {
      const key = name.toLowerCase().replace(/\s*-\s*/g, "-");
      if (fromTable.has(key)) ambiguous.add(key);
      fromTable.set(key, name);
      if (!groups.has(key)) groups.set(key, new Set());
      groups.get(key).add(name);
    }
  }
  const matches = new Map();
  for (const [key, names] of groups) {
    if (ambiguous.has(key)) continue;
    const [canonical, ...variants] = names;
    for (const variant of variants) matches.set(variant, canonical);
  }
  return matches;
}

function resolvedImportName(name, present, automatic, overrides) {
  let destination = name;
  const visited = new Set();
  while (!visited.has(destination)) {
    visited.add(destination);
    const next = overrides.has(destination) ? overrides.get(destination) : automatic.get(destination);
    if (!present.has(next)) return destination;
    destination = next;
  }
  return name;
}

function autoTargetOrderFromRows(tables,force=false){
  const status=byId("auto-target-status");
  const nonempty=tables.filter(rows=>rows.length);
  if(!nonempty.length){if(targetInput.value===lastAutoTargetOrder){targetInput.value="";lastAutoTargetOrder="";updateTargetOrder();}status.textContent="";return;}
  const present=new Set(nonempty.flat().map(row=>row.target));
  const automatic=automaticImportMatches(nonempty,"target");
  const overrides=importMatches.find(x=>x.field==="target").overrides;
  const perSample=new Map();
  for(const rows of nonempty){
    for(const row of rows){
      if(!row.sample||!row.target)continue;
      const name=JSON.stringify([row.sample,row.identityUnit||""]);
      if(!perSample.has(name))perSample.set(name,[]);
      perSample.get(name).push(resolvedImportName(row.target,present,automatic,overrides));
    }
  }
  const sequences=[...perSample.values()];if(!sequences.length)return;
  const order=sequences.reduce((best,seq)=>new Set(seq).size>new Set(best).size?seq:best,sequences[0]),consistent=sequences.every(seq=>JSON.stringify(seq)===JSON.stringify(order));
  const inferred=order.join("\n");
  if(force||!targetInput.value.trim()||targetInput.value===lastAutoTargetOrder){
    targetInput.value=inferred;lastAutoTargetOrder=inferred;updateTargetOrder();
    status.textContent=consistent?"Read automatically from imported rows.":"Sample orders differ. Showing the sample with the most targets; imported analysis uses each original target.";
  }else status.textContent="Manual Target Order retained. Auto Order reads imported rows.";
}
function autoTargetOrder(force=false){
  const tables=[];
  for(const input of importInputs())if(input.value.trim())try{tables.push(readIdentityTable(input));}catch{}
  autoTargetOrderFromRows(tables,force);
}
function refreshImportMatches() {
  if(!autoTargetRestoring)autoTargetOrder();
  const openPanels = importMatches.filter(({panel}) => byId(panel).open);
  if (!openPanels.length) return;
  const parsedTables = [];
  const unfinished = [];
  importInputs().forEach((input, index) => {
    if (!input.value.trim()) return;
    try {
      parsedTables[index] = readIdentityTable(input);
    } catch {
      unfinished.push(index + 1);
    }
  });
  for (const config of openPanels) renderImportMatches(config, parsedTables, unfinished);
}

function renderImportMatches({field, panel, overrides}, parsedTables, unfinished) {
  const status = byId(panel + "-status");
  const fields = byId(panel + "-fields");
  const names = new Map();
  parsedTables.forEach((rows, index) => {
    for (const name of new Set(rows.map(row => row[field]))) {
      if (!names.has(name)) names.set(name, []);
      names.get(name).push(index + 1);
    }
  });
  const automatic = automaticImportMatches(parsedTables.filter(Boolean), field);
  const resolve = name => resolvedImportName(name, names, automatic, overrides);
  const roots = [...names.keys()].filter(name => resolve(name) === name);
  const cards = [...names].map(([name, tables], index) => {
    const label = el("label", undefined, "import-match-row");
    const description = el("span", name);
    description.append(el("small", tables.length > 1 ? "Tables " + tables.join(", ") : "Table " + tables[0]));
    description.title = name;
    const select = el("select");
    select.id = panel + "-name-" + index;
    select.setAttribute("aria-label", "Merge " + field + " " + name + " into");
    const auto = automatic.get(name);
    const current = overrides.get(name);
    select.append(
      new Option(auto ? "Auto: " + auto : "Automatic", ""),
      new Option("Keep this name separate", "separate"),
      ...roots.filter(root => root !== name).map(root => new Option("Merge into " + root, "merge:" + root))
    );
    const resolved = resolve(name);
    select.value = current === null ? "separate" : current && resolved !== name ? "merge:" + resolved : "";
    select.addEventListener("change", () => {
      for (const [source, destination] of overrides) {
        if (!names.has(source) || (destination !== null && !names.has(destination))) overrides.delete(source);
      }
      const wouldLoop = !select.value && auto && resolve(auto) === name;
      if (select.value === "separate" || wouldLoop) overrides.set(name, null);
      else if (select.value) overrides.set(name, select.value.slice("merge:".length));
      else overrides.delete(name);
      activeSource = "legacy";
      byId("legacy-status").hidden = true;
      renderImportMatches({field, panel, overrides}, parsedTables, unfinished);
      if(field==="target")autoTargetOrder();
      if (wouldLoop) status.textContent = "Change the other " + field + " match before switching this name to Automatic.";
      byId(select.id).focus();
    });
    label.append(description, select);
    return label;
  });
  fields.replaceChildren(...cards);
  status.textContent = unfinished.length ? "Complete Column Setup for " +
    (unfinished.length > 1 ? "Tables " : "Table ") + unfinished.join(", ") + " to include those " + field + "s." :
    cards.length ? "Merge equivalent names or keep an automatic match separate." :
      "Paste results tables to see their " + field + " names.";
}

function updateImportTable() {
  updateImportSource();
  for(const input of importInputs())renderIdentitySetup(input);
  refreshImportMatches();
}

function importInputs() {
  return [...importTables.querySelectorAll("textarea")];
}

function importedMeasurements() {
  const tables = importInputs().map((input, index) => ({input, index}))
    .filter(({input}) => input.value.trim());
  if (!tables.length) throw new Error("Paste at least one results table.");
  const parsedTables = tables.map(({input, index}) => {
    const setup = importColumnSetups.get(input);
    try {
      return readIdentityTable(input).map((row, index) => ({
        ...row, key: JSON.stringify(["import", input.id, index, row.sample, row.target, row.well, row.raw, row.omitted])
      }));
    } catch (error) {
      if (setup && (error.code === "import-headers" || setup.enabled.checked)) setup.details.open = true;
      throw new Error("Table " + (index + 1) + ": " + error.message);
    }
  });
  validateImportedIdentities(parsedTables, byId("allow-import-merge").checked);
  const rows = parsedTables.flat();
  const [sampleNames, targetNames] = importMatches.map(({field, overrides}) => {
    const present = new Set(rows.map(row => row[field]));
    const automatic = automaticImportMatches(parsedTables, field);
    return new Map([...present].map(name => [name, resolvedImportName(name, present, automatic, overrides)]));
  });
  const normalized = parsedTables.map(table => table.map(row => ({...row, sample: sampleNames.get(row.sample), target: targetNames.get(row.target)})));
  // Explicitly identified biological samples must never be merged into a different identity,
  // including by the existing Match Sample Names feature.
  const explicit=new Map();
  for(const row of normalized.flat()){
    const key=JSON.stringify([row.identityUnit||"",row.identityUnit?row.identityCondition:row.sample]);
    if(explicit.has(row.sample)&&explicit.get(row.sample)!==key)throw new Error("Sample match would combine distinct cell line / replicate IDs: "+row.sample+". Keep the names separate.");
    explicit.set(row.sample,key);
  }
  // Preserve legacy manual name matching within an unnamed sample, but require explicit
  // permission to merge names from different input tables.
  validateImportedIdentities(normalized.map(table=>table.map(row=>({...row,identityCondition:row.identityUnit?row.identityCondition:row.sample}))),byId("allow-import-merge").checked);
  return normalized.flat();
}

function renumberImportTables(){
  [...importTables.querySelectorAll(".import-table")].forEach((card,index)=>{
    const label=card.querySelector("header label");
    const remove=card.querySelector("header button");
    label.textContent="Table "+(index+1);
    remove?.setAttribute("aria-label","Remove "+label.textContent);
  });
}
function bindImportTableRemove(table,remove){
  remove.addEventListener("click",()=>{
    table.remove();
    renumberImportTables();
    if(activeSource==="legacy")updateImportSource();
    refreshImportMatches();
    byId("add-import-table").focus();
  });
}
function addImportTable(focus = true, restoredId = null) {
  const table = el("div", undefined, "import-table");
  const header = el("header");
  const input = el("textarea");
  input.id = restoredId || "import-table-" + (++importTableId);
  input.spellcheck = false;
  const label = el("label", "Table " + (importInputs().length + 1));
  label.htmlFor = input.id;
  const remove = el("button", "Remove");
  remove.type = "button";
  remove.setAttribute("aria-label", "Remove " + label.textContent);
  header.append(label, remove);
  table.append(header, input, makeColumnSetup(input), makeIdentitySetup(input));
  importTables.append(table);
  input.addEventListener("input", updateImportTable);
  bindImportTableRemove(table,remove);
  if(focus)input.focus();
  return input;
}

function analyse(source, view = "results") {
  const status = byId(source === "legacy" ? "legacy-status" : "status");
  try {
    const measurements = source === "legacy" ? importedMeasurements() :
      orderedMeasurements(readTargetOrder(targetInput.value), sampleCards().map(card => ({
        name: card.querySelector("input").value,
        text: card.querySelector("textarea").value
      })));
    if(source==="legacy")autoTargetOrderFromRows([measurements]);
    const next = groupMeasurements(measurements);
    if (next.targets.size < 2) throw new Error("Select data with at least two targets, including the reference gene.");
    const previousSamples=new Set(data?.samples||[]);
    data = next;
    graphPreviewExclusions.clear();
    // Include newly identified samples in the active experiment, without re-including
    // previously unchecked existing samples. Remove obsolete names safely.
    if(activeExperiment&&experiments.has(activeExperiment)){
      const experiment=experiments.get(activeExperiment);
      experiment.included=new Set(next.samples.filter(name=>experiment.included.has(name)||!previousSamples.has(name)));
    }
    activeSource = source;
    status.hidden = true;
    if (!activeExperiment) selectExperiment(createExperiment("", next.samples));
    else selectExperiment(activeExperiment);
    showTab(view);
    byId(view + "-tab").focus();
  } catch (error) {
    showTab("input");
    if (source === "legacy") byId("import-results").open = true;
    status.textContent = error.message;
    status.hidden = false;
    status.focus();
  }
}

byId("auto-target-order").addEventListener("click",()=>autoTargetOrder(true));
targetInput.addEventListener("input", () => {
  useOrderedInput();
  updateTargetOrder();
});
byId("add-sample").addEventListener("click", () => {
  useOrderedInput();
  addSample().focus();
});
byId("legacy-analyse").addEventListener("click", () => analyse("legacy"));
function updateImportSource() {
  byId("legacy-status").hidden = true;
  activeSource = importInputs().some(input => input.value.trim()) ? "legacy" : "ordered";
}
const firstImportTable=byId("import-table-first");
const firstRemove=el("button","Remove");firstRemove.type="button";firstRemove.setAttribute("aria-label","Remove Table 1");
firstImportTable.querySelector("header").append(firstRemove);
bindImportTableRemove(firstImportTable,firstRemove);
firstImportTable.append(makeColumnSetup(legacyInput),makeIdentitySetup(legacyInput));
legacyInput.addEventListener("input", updateImportTable);
for (const {panel} of importMatches) {
  byId(panel).addEventListener("toggle", refreshImportMatches);
}
byId("add-import-table").addEventListener("click", () => addImportTable());
let excelPending=[],excelLoadGeneration=0;
const excelFileInput=byId("excel-file-input"),excelStatus=byId("excel-file-status"),excelSheetList=byId("excel-sheet-list"),excelImportButton=byId("excel-import-selected");
function refreshExcelButton(){
  excelImportButton.disabled=!excelPending.some(entry=>entry.sheets.some(sheet=>sheet.selected));
}
function renderExcelChoices(){
  excelSheetList.replaceChildren(...excelPending.map(entry=>{
    const block=el("section",undefined,"file-sheet-group");block.append(el("strong",entry.name));
    for(const sheet of entry.sheets){
      const label=el("label"),box=el("input");box.type="checkbox";box.checked=sheet.selected;
      box.addEventListener("change",()=>{sheet.selected=box.checked;refreshExcelButton();});
      label.append(box,el("span",sheet.name+(sheet.hidden?" (hidden)":"")));block.append(label);
    }return block;
  }));refreshExcelButton();
}
function resetExcelFileSelection(){
  excelLoadGeneration++;excelPending=[];excelFileInput.value="";excelSheetList.replaceChildren();excelStatus.textContent="";refreshExcelButton();
}
excelFileInput.addEventListener("change",async()=>{
  const generation=++excelLoadGeneration;
  excelPending=[];renderExcelChoices();
  const files=[...excelFileInput.files];if(!files.length){excelStatus.textContent="";return;}
  excelStatus.textContent="Reading files…";const errors=[],loaded=[];
  for(const file of files){
    try{
      if(file.size>50*1024*1024)throw Error("File exceeds 50 MB.");
      const ext=file.name.split(".").at(-1).toLowerCase();
      if(ext==="xlsx"){
        const book=QPCRExcel.openWorkbook(await file.arrayBuffer());
        const visible=book.sheets.map((sheet,i)=>({sheet,i})).filter(x=>!x.sheet.hidden);
        const preferred=visible.find(x=>/^results?$/i.test(x.sheet.name.trim()))||visible[0]||{i:0};
        const sheets=book.sheets.map((sheet,i)=>({name:sheet.name,hidden:sheet.hidden,index:i,selected:i===preferred.i}));
        loaded.push({name:file.name,sheets,read:sheet=>book.read(sheet.index)});
      }else if(ext==="csv"||ext==="tsv"){
        const text=await file.text();
        loaded.push({name:file.name,sheets:[{name:ext.toUpperCase(),selected:true,index:0}],read:()=>({text,noCache:0})});
      }else throw Error("Unsupported file. Save as .xlsx, .csv or .tsv.");
    }catch(error){errors.push(file.name+": "+error.message);}
    if(generation!==excelLoadGeneration)return;
  }
  excelPending=loaded;renderExcelChoices();
  excelStatus.textContent=[loaded.length?loaded.length+" file(s) ready. Select sheets to import.":"No supported files were read.",...errors].join(" ");
});
excelImportButton.addEventListener("click",()=>{
  const errors=[],warnings=[],ready=[];
  for(const entry of excelPending)for(const sheet of entry.sheets.filter(s=>s.selected)){
    const source=entry.name+" / "+sheet.name;
    try{
      const {text,noCache}=entry.read(sheet);
      if(!text.trim())throw Error("Worksheet is empty.");
      if(noCache)throw Error(noCache+" formula cell(s) have no cached value. Open and save the workbook in Excel before importing.");
      ready.push({source,text});
    }catch(error){errors.push(source+": "+error.message);}
  }
  for(const {source,text} of ready){
    const empty=importInputs().find(input=>!input.value.trim()&&!input.closest(".import-table").querySelector(".import-source-name"));
    const input=empty||addImportTable(false);
    // The source name is provenance only; no biological ID is guessed from a filename.
    input.value=text;
    const setup=identitySetups.get(input);
    setup.defaultUnit="";setup.autoDefaultUnit="";setup.manualDefault=false;setup.sourceUnitCount=0;setup.defaultInput.value="";setup.samples.clear();setup.rows.clear();setup.signature=null;
    const col=importColumnSetups.get(input);
    col.enabled.checked=false;col.controls.hidden=true;for(const field of Object.values(col.entries))field.value="";
    const note=el("p",source,"import-source-name");input.before(note);
    try{identitySettings(input,readImportedTable(input));}catch(error){warnings.push(source+": "+error.message);col.details.open=true;}
    setup.details.open=true;
  }
  if(ready.length)updateImportTable();
  if(errors.length===0){excelPending=[];excelSheetList.replaceChildren();excelFileInput.value="";}
  else {
    // A sheet that was successfully appended must not be appended a second time on retry.
    const sources=new Set(ready.map(item=>item.source));
    for(const entry of excelPending)for(const sheet of entry.sheets)if(sources.has(entry.name+" / "+sheet.name))sheet.selected=false;
    renderExcelChoices();
  }
  refreshExcelButton();
  excelStatus.textContent=[ready.length+" sheet(s) added as Import Tables.",...warnings,...errors].join(" ");
});
byId("clear-import").addEventListener("click", () => {
  resetExcelFileSelection();
  for (const input of importInputs()) {
    input.closest(".import-table").querySelector(".import-source-name")?.remove();
    input.value = "";
    const identity=identitySetups.get(input);
    identity.defaultUnit="";identity.autoDefaultUnit="";identity.manualDefault=false;identity.sourceUnitCount=0;identity.defaultInput.value="";identity.samples.clear();identity.rows.clear();identity.signature=null;
    identity.details.open=false;identity.fields.replaceChildren();
    const setup = importColumnSetups.get(input);
    setup.enabled.checked = false;
    setup.controls.hidden = true;
    setup.details.open = false;
    for (const field of Object.values(setup.entries)) field.value = "";
  }
  for (const {overrides} of importMatches) overrides.clear();
  byId("allow-import-merge").checked=false;
  updateImportTable();
  (importInputs()[0]||byId("add-import-table")).focus();
});
byId("clear-targets").addEventListener("click", () => {
  targetInput.value = "";
  useOrderedInput();
  updateTargetOrder();
  targetInput.focus();
});
byId("clear-cts").addEventListener("click", () => {
  useOrderedInput();
  for (const card of sampleCards()) {
    card.querySelector("textarea").value = "";
    updateSampleCount(card);
  }
});
inputTab.addEventListener("click", () => showTab("input"));
resultsTab.addEventListener("click", () => analyse(activeSource));
summaryTab.addEventListener("click", () => analyse(activeSource, "summary"));
byId("experiment-picker").addEventListener("change", event => selectExperiment(event.target.value));
byId("identity-control-condition").addEventListener("change",()=>{byId("identity-match-controls").disabled=!byId("identity-control-condition").value;});
byId("identity-match-controls").addEventListener("click",applyIdentityControls);
byId("add-experiment").addEventListener("click", () => {
  const name = byId("new-experiment-name");
  selectExperiment(createExperiment(name.value.trim(), []));
  name.value = "";
  byId("experiment-samples").querySelector("input")?.focus();
});
byId("new-experiment-name").addEventListener("keydown", event => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  byId("add-experiment").click();
});
byId("experiment-name").addEventListener("change", event => {
  const experiment = experiments.get(activeExperiment);
  experiment.name = event.target.value.trim() || experiment.name;
  renderExperimentSetup();
  renderResults();
});
byId("remove-experiment").addEventListener("click", () => {
  if (experiments.size < 2) return;
  experiments.delete(activeExperiment);
  selectExperiment(experiments.keys().next().value);
  byId("experiment-picker").focus();
});
byId("experiment-select-all").addEventListener("click", () => updateExperimentSelection(true));
byId("experiment-clear-selection").addEventListener("click", () => updateExperimentSelection(false));
graphTab.addEventListener("click", () => analyse(activeSource, "graph"));
for (const id of ["graph-scale", "graph-annotation", "graph-test", "graph-compare", "graph-design", "graph-distribution", "graph-direction"]) {
  byId(id).addEventListener("change", () => renderCurrentGraph());
}
byId("graph-comparison-control").addEventListener("change", () => renderCurrentGraph(false));
for (const id of ["graph-y-step","graph-gap-0","graph-gap-1","graph-gap-2","graph-gap-3"]) {
  byId(id).addEventListener("input", () => renderCurrentGraph(false));
}
mainTabs.forEach(([, tab], index) => {
  tab.addEventListener("keydown", event => {
    const last = mainTabs.length - 1;
    const destination = {ArrowLeft: index ? index - 1 : last, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last}[event.key];
    if (!Number.isInteger(destination)) return;
    event.preventDefault();
    const [view, next] = mainTabs[destination];
    next.click();
    if (view === "input") next.focus();
  });
});
reference.addEventListener("change", () => {
  rememberReference();
  render();
});
byId("select-all-analysis-targets").addEventListener("click", () => setTargetSelection(null));
byId("clear-analysis-targets").addEventListener("click", () => setTargetSelection(new Set()));
byId("target-results-view").addEventListener("change", () => renderResults());
byId("export-target-results").addEventListener("click", showExcelExport);
byId("excel-download").addEventListener("click",exportTargetResults);
byId("excel-save-cloud").addEventListener("click",saveTargetResults);
byId("excel-export-form").addEventListener("submit",event=>{event.preventDefault();byId("excel-save-cloud").click()});
byId("cancel-excel-export").addEventListener("click", () => byId("excel-export-dialog").hidden=true);
byId("add-reference").addEventListener("click", () => {
  referenceViews.push({gene: "", currentControl, matchedMode: true});
  switchReference(referenceViews.length - 1, true);
});
addSample();
// Session-only Undo / Redo. No notebook, server or local-storage writes are used
// for history. The data model is restored, then the normal render path recalculates.
const analysisUndo=[],analysisRedo=[];
const analysisHistoryLimit=60;
const analysisHistoryBudget=64*1024*1024;
let analysisHistoryCurrent=null,analysisRestoring=false,analysisHistoryQueued=false;
let analysisHistoryGroup="",analysisHistoryTime=0,analysisPendingGroup="";
const analysisControlIds=["allow-import-merge","graph-test","graph-design","graph-distribution","graph-compare","graph-comparison-control","graph-scale","graph-annotation","graph-y-step","graph-direction","graph-gap-0","graph-gap-1","graph-gap-2","graph-gap-3","target-results-view","identity-control-condition","new-experiment-name"];
function analysisClone(v){
  if(v instanceof Map)return new Map([...v].map(([k,x])=>[k,analysisClone(x)]));
  if(v instanceof Set)return new Set([...v].map(analysisClone));
  if(Array.isArray(v))return v.map(analysisClone);
  if(v&&typeof v==="object")return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,analysisClone(x)]));
  return v;
}
function analysisEncode(v){return JSON.stringify(v,(_,x)=>x instanceof Map?{$map:[...x]}:x instanceof Set?{$set:[...x]}:x)}
function analysisCapture(){
  const experimentState=analysisClone(experiments);
  const exp=experimentState.get(activeExperiment);
  if(exp){
    exp.controls=[...controlSamples];
    exp.activeReference=activeReference;
    exp.references=analysisClone(referenceViews);
    if(exp.references[activeReference])Object.assign(exp.references[activeReference],{gene:reference.value,currentControl,matchedMode});
  }
  const imports=importInputs().map(input=>{
    const col=importColumnSetups.get(input),id=identitySetups.get(input);
    return {id:input.id,text:input.value,source:input.closest(".import-table").querySelector(".import-source-name")?.textContent||"",
      column:{enabled:col.enabled.checked,open:col.details.open,values:Object.fromEntries(Object.entries(col.entries).map(([key,field])=>[key,field.value]))},
      identity:{open:id.details.open,defaultUnit:id.defaultUnit,autoDefaultUnit:id.autoDefaultUnit,manualDefault:id.manualDefault,sourceUnitCount:id.sourceUnitCount,
        samples:analysisClone(id.samples),rows:analysisClone(id.rows),signature:id.signature}};
  });
  const ordered=sampleCards().map(card=>({name:card.querySelector("input").value,text:card.querySelector("textarea").value}));
  const controls=Object.fromEntries(analysisControlIds.map(id=>{const field=byId(id);return [id,field.type==="checkbox"?field.checked:field.value]}));
  const snapshot={data,experimentState,activeExperiment,experimentId,activeSource,editSampleOrder,graphPreview:analysisClone(graphPreviewExclusions),targetText:targetInput.value,
    imports,ordered,overrides:importMatches.map(x=>analysisClone(x.overrides)),controls,mainView:mainTabs.find(([name])=>!byId(name+"-panel").hidden)?.[0]||"input",
    importOpen:byId("import-results").open,sampleId,importTableId};
  // Keep large source text and parsed data out of the JSON fingerprint. They
  // are compared directly and retained only as immutable in-memory references.
  snapshot.key=analysisEncode({experimentState,activeExperiment,activeSource,editSampleOrder,graphPreview:snapshot.graphPreview,controls,
    overrides:snapshot.overrides,imports:imports.map(({id,source,column,identity})=>({id,source,column:{enabled:column.enabled,values:column.values},
    identity:{defaultUnit:identity.defaultUnit,manualDefault:identity.manualDefault,samples:identity.samples,rows:identity.rows}})),
    ordered:ordered.map(x=>x.name)});
  snapshot.bytes=2*(snapshot.key.length+snapshot.targetText.length+imports.reduce((n,x)=>n+x.text.length,0)+ordered.reduce((n,x)=>n+x.text.length,0));
  return snapshot;
}
function analysisSame(a,b){
  return a&&b&&(a.data===b.data||analysisEncode(a.data)===analysisEncode(b.data))&&a.key===b.key&&a.targetText===b.targetText&&a.imports.length===b.imports.length&&a.ordered.length===b.ordered.length&&
    a.imports.every((x,i)=>x.text===b.imports[i].text)&&a.ordered.every((x,i)=>x.text===b.ordered[i].text);
}
function analysisUpdateButtons(){
  byId("analysis-undo").disabled=!analysisUndo.length;
  byId("analysis-redo").disabled=!analysisRedo.length;
}
function analysisTrim(stack){
  let bytes=stack.reduce((n,s)=>n+s.bytes,0);
  while(stack.length>1&&(stack.length>analysisHistoryLimit||bytes>analysisHistoryBudget))bytes-=stack.shift().bytes;
}
function analysisCommit(group=""){
  if(analysisRestoring)return;
  const next=analysisCapture(),previous=analysisHistoryCurrent;
  if(analysisSame(previous,next)){
    analysisHistoryCurrent=next; // navigation and expanded panels are not edits
    return;
  }
  const now=Date.now(),coalesce=Boolean(group&&group===analysisHistoryGroup&&now-analysisHistoryTime<700&&analysisUndo.length);
  if(previous&&!coalesce){analysisUndo.push(previous);analysisTrim(analysisUndo)}
  analysisRedo.length=0;analysisHistoryCurrent=next;
  analysisHistoryGroup=group;analysisHistoryTime=now;
  analysisUpdateButtons();
}
function analysisQueue(group=""){
  if(analysisRestoring)return;
  // A click and its change event make a single transaction, even if a
  // checkbox was rebuilt by its handler or propagation was stopped.
  if(!analysisHistoryQueued){analysisHistoryQueued=true;analysisPendingGroup=group;
    setTimeout(()=>{analysisHistoryQueued=false;analysisCommit(analysisPendingGroup)},0);
  }else if(!group)analysisPendingGroup="";
}
function analysisRestoreInputs(s){
  autoTargetRestoring=true;
  targetInput.value=s.targetText;
  sampleList.replaceChildren();
  for(const item of s.ordered){
    const input=addSample();input.value=item.name;
    const card=input.closest(".sample-card");card.querySelector("textarea").value=item.text;
    card.querySelector("button").setAttribute("aria-label",item.name?"Delete sample "+item.name:"Delete sample input");
  }
  sampleId=Math.max(sampleId,s.sampleId);
  updateTargetOrder();
  importTables.replaceChildren();
  for(const item of s.imports){
    const input=addImportTable(false,item.id);
    input.value=item.text;
    input.closest(".import-table").querySelector(".import-source-name")?.remove();
    if(item.source)input.before(el("p",item.source,"import-source-name"));
    const col=importColumnSetups.get(input),id=identitySetups.get(input);
    col.enabled.checked=item.column.enabled;col.controls.hidden=!col.enabled.checked;col.details.open=item.column.open;
    for(const [key,value] of Object.entries(item.column.values))col.entries[key].value=value;
    const {open,...fields}=item.identity;
    Object.assign(id,analysisClone(fields));id.defaultInput.value=id.defaultUnit;id.details.open=open;
    renderIdentitySetup(input);
  }
  importTableId=Math.max(importTableId,s.importTableId);
  byId("import-results").open=s.importOpen;
  for(const [i,match] of importMatches.entries()){match.overrides.clear();for(const [k,v] of s.overrides[i])match.overrides.set(k,v)}
  refreshImportMatches();
  autoTargetRestoring=false;
}
function analysisRestore(s){
  analysisRestoring=true;
  try{
    rnGraphGeneration++;clearTimeout(rnGraphTimer);
    // Restore DOM inputs before the parsed model. Source table IDs are preserved
    // so raw-well keys and excluded technical replicates remain valid.
    const now=analysisCapture();
    const inputShape=x=>analysisEncode({imports:x.imports,ordered:x.ordered,targetText:x.targetText,overrides:x.overrides});
    if(inputShape(now)!==inputShape(s))analysisRestoreInputs(s);
    else for(const [i,match] of importMatches.entries()){
      match.overrides.clear();for(const [k,v] of s.overrides[i])match.overrides.set(k,v);
    }
    data=s.data;experiments.clear();for(const [id,item] of s.experimentState)experiments.set(id,analysisClone(item));
    activeExperiment=s.activeExperiment;experimentId=Math.max(experimentId,s.experimentId);
    activeSource=s.activeSource;editSampleOrder=s.editSampleOrder;
    graphPreviewExclusions.clear();for(const [k,v] of s.graphPreview)graphPreviewExclusions.set(k,analysisClone(v));
    for(const [id,value] of Object.entries(s.controls)){
      const field=byId(id);if(field.type==="checkbox")field.checked=value;else field.value=value;
    }
    refreshImportMatches();
    if(data&&experiments.has(activeExperiment)){
      const exp=experiments.get(activeExperiment);
      controlSamples=exp.controls;controlAssignments=exp.assignments;referenceViews=exp.references;activeReference=exp.activeReference;
      graphCategories=exp.categories;excludedGraphSamples=exp.excluded;selectedGraphComparisons=exp.comparisons;
      const view=referenceViews[activeReference];currentControl=view.currentControl;matchedMode=view.matchedMode;
      options(reference,[...data.targets.keys()],"Select a gene",view.gene);
      render();
      byId("identity-control-condition").value=s.controls["identity-control-condition"];
      byId("identity-match-controls").disabled=!byId("identity-control-condition").value;
      const comparison=byId("graph-comparison-control");
      if([...comparison.options].some(o=>o.value===s.controls["graph-comparison-control"])&&comparison.value!==s.controls["graph-comparison-control"]){
        comparison.value=s.controls["graph-comparison-control"];renderCurrentGraph(false);
      }
      showTab(s.mainView);
    }else{
      controlSamples=[];controlAssignments=new Map();referenceViews=[{gene:""}];activeReference=0;currentControl="";matchedMode=true;
      graphCategories=new Map();excludedGraphSamples=new Set();selectedGraphComparisons=new Set();graphSections=[];graphPairs=[];results=[];visibleTargetSections=[];
      for(const id of ["output","summary-results","graph-gallery"])if(id!=="output")byId(id).replaceChildren();else byId(id).hidden=true;
      byId("graph-toolbar").hidden=true;byId("graph-copy-actions").hidden=true;showTab("input");
    }
    hideInputError();byId("legacy-status").hidden=true;
  }finally{analysisRestoring=false}
}
function analysisHistoryMove(redo){
  analysisCommit();
  const from=redo?analysisRedo:analysisUndo,to=redo?analysisUndo:analysisRedo;
  if(!from.length)return;
  const snapshot=from.pop();
  to.push(analysisHistoryCurrent);analysisTrim(to);
  analysisRestore(snapshot);
  analysisHistoryCurrent=analysisCapture();analysisHistoryGroup="";analysisHistoryTime=0;
  analysisUpdateButtons();
  byId("analysis-history-status").textContent=redo?"Redid the last change.":"Undid the last change.";
}
function analysisTextField(node){
  return node instanceof HTMLElement&&(node.matches("textarea,input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=button]):not([type=submit])")||node.isContentEditable);
}
function initAnalysisHistory(){
  analysisHistoryCurrent=analysisCapture();analysisUpdateButtons();
  byId("analysis-undo").addEventListener("click",()=>analysisHistoryMove(false));
  byId("analysis-redo").addEventListener("click",()=>analysisHistoryMove(true));
  for(const type of ["click","change","input","keydown"]){
    document.addEventListener(type,event=>{
      if(analysisRestoring||event.target.closest?.("#analysis-undo,#analysis-redo")||event.target.closest?.("#excel-export-dialog"))return;
      if(type==="keydown"&&!["Enter"," ","ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;
      if(type==="keydown"&&analysisTextField(event.target)&&event.key!=="Enter")return;
      if(event.target.id==="excel-file-input"||event.target.closest?.("#excel-sheet-list"))return;
      analysisQueue(type==="input"&&analysisTextField(event.target)?(event.target.id||event.target.getAttribute("aria-label")||"typing"):"");
    },true);
  }
  document.addEventListener("keydown",event=>{
    if(event.defaultPrevented||event.isComposing||event.altKey||!(event.ctrlKey||event.metaKey)||analysisTextField(event.target))return;
    const key=event.key.toLowerCase();if(key!=="z"&&key!=="y")return;
    event.preventDefault();event.stopPropagation();analysisHistoryMove(key==="y"||event.shiftKey);
  },true);
}
initAnalysisHistory();


};
})(window);
