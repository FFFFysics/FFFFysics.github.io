// FFFFysics icon builder (Adobe Illustrator ExtendScript)
// 사용: Illustrator > 파일 > 스크립트 > 기타 스크립트... 로 실행하면 ../ 아래 파일을 다시 만든다.
var GEO = {"mark": [{"g": "Flow", "n": "flow in", "k": "s", "p": [[[32.0, 737.6], [32.0, 737.6], [208.0, 737.6]], [[400.0, 401.6], [224.0, 401.6], [440.32, 401.6]], [[504.39, 454.39], [473.58, 422.06], [504.39, 454.39]]], "w": 89.6, "c": "ink"}, {"g": "Flow", "n": "flow out", "k": "s", "p": [[[625.81, 627.34], [625.81, 627.34], [704.43, 745.39]], [[992.0, 865.6], [804.69, 865.6], [992.0, 865.6]]], "w": 89.6, "c": "ink"}, {"g": "Force", "n": "force shaft", "k": "s", "p": [[[642.27, 463.35], [642.27, 463.35], [642.27, 463.35]], [[820.84, 281.44], [820.84, 281.44], [820.84, 281.44]]], "w": 89.6, "c": "ink"}, {"g": "Force", "n": "force head", "k": "f", "p": [[[985.6, 113.6], [985.6, 113.6], [985.6, 113.6]], [[876.65, 443.85], [876.65, 443.85], [876.65, 443.85]], [[814.11, 288.29], [814.11, 288.29], [814.11, 288.29]], [[657.42, 228.65], [657.42, 228.65], [657.42, 228.65]]], "c": "accent"}, {"g": "Point", "n": "point ring", "k": "o", "x": 568.293376, "y": 538.706432, "r": 105.6, "w": 70.4, "c": "ink"}, {"g": "Point", "n": "point", "k": "o", "x": 568.293376, "y": 538.706432, "r": 40.0, "w": 0, "c": "accent"}, {"g": "Point small", "n": "point solid", "k": "o", "x": 568.293376, "y": 538.706432, "r": 121.6, "w": 0, "c": "ink"}], "word": [], "tag": []};
var OUT = (typeof LOGO_OUT !== "undefined") ? LOGO_OUT : File($.fileName).parent.parent.fsName.replace(/\\/g, "/");
var ALL = ["Flux","Field","Flow","Force","Wordmark","Tagline"], M = 54;
// box: [left, top, right, bottom] in drawing coordinates
var BOX=[0,0,1024,1024], TILE=[-256,-256,1280,1280], A3=["Flow","Force","Point"], S3=["Flow","Force","Point small"];
var VAR = {
  "FFFFysics_icon_color":      {box:BOX, g:A3, ink:"black", acc:"cyan"},
  "FFFFysics_icon_black":      {box:BOX, g:A3, ink:"black", acc:"black"},
  "FFFFysics_icon_white":      {box:BOX, g:A3, ink:"white", acc:"cyan", dark:1},
  "FFFFysics_icon_16px":       {box:BOX, g:S3, ink:"black", acc:"cyan"},
  "FFFFysics_icon_tile_light": {box:TILE, g:A3, ink:"black", acc:"cyan", bg:"white"},
  "FFFFysics_icon_tile_dark":  {box:TILE, g:A3, ink:"white", acc:"cyan", bg:"dark"},
  "FFFFysics_icon_editable":   {box:BOX, g:A3, ink:"black", acc:"cyan", live:1}
};
function col(n, cmyk) {
  var c;
  if (cmyk) { c = new CMYKColor(); var k = {black:[0,0,0,100], white:[0,0,0,0], cyan:[70,0,27,0], dark:[0,0,0,95]}[n]; c.cyan=k[0]; c.magenta=k[1]; c.yellow=k[2]; c.black=k[3]; }
  else { c = new RGBColor(); var r = {black:[0,0,0], white:[255,255,255], cyan:[10,216,207], dark:[16,16,16]}[n]; c.red=r[0]; c.green=r[1]; c.blue=r[2]; }
  return c;
}
function draw(o, parent, ox, oy, ink, acc) {
  var c = o.c == "accent" ? acc : ink, p;
  function q(a) { return [a[0]-ox, oy-a[1]]; }
  if (o.k == "o") {
    p = parent.pathItems.ellipse(oy-(o.y-o.r), o.x-o.r-ox, 2*o.r, 2*o.r);
    if (o.w) { p.filled=false; p.stroked=true; p.strokeWidth=o.w; p.strokeColor=c; } else { p.stroked=false; p.filled=true; p.fillColor=c; }
  } else {
    p = parent.pathItems.add();
    for (var i=0;i<o.p.length;i++) { var t=p.pathPoints.add(); t.anchor=q(o.p[i][0]); t.leftDirection=q(o.p[i][1]); t.rightDirection=q(o.p[i][2]); t.pointType = (o.k=="s" && i>0 && i<o.p.length-1) ? PointType.SMOOTH : PointType.CORNER; }
    if (o.k == "s") { p.closed=false; p.filled=false; p.stroked=true; p.strokeWidth=o.w; p.strokeColor=c; p.strokeCap=StrokeCap.BUTTENDCAP; p.strokeJoin=StrokeJoin.MITERENDJOIN; p.strokeMiterLimit=4; p.strokeDashes=[]; }
    else { p.closed=true; p.stroked=false; p.filled=true; p.fillColor=c; }
  }
  p.name = o.n; return p;
}
function build(name) {
  var v = VAR[name], W=v.box[2]-v.box[0], H=v.box[3]-v.box[1];
  app.userInteractionLevel = UserInteractionLevel.DONTDISPLAYALERTS;
  var doc = app.documents.add(v.cmyk ? DocumentColorSpace.CMYK : DocumentColorSpace.RGB, W, H);
  doc.artboards[0].name = name; doc.artboards[0].artboardRect = [0, H, W, 0];
  var sw = ["black","white","cyan"]; for (var s=0;s<3;s++) { var z=doc.swatches.add(); z.name="FFFFysics "+sw[s]; z.color=col(sw[s],v.cmyk); }
  var ink=col(v.ink,v.cmyk), acc=col(v.acc,v.cmyk), items=GEO.mark.concat(GEO.word, GEO.tag), base=doc.layers[0];
  for (var g=0; g<v.g.length; g++) {
    var L=doc.layers.add(); L.name=v.g[g];
    for (var i=0;i<items.length;i++) if (items[i].g==v.g[g]) draw(items[i], L, v.box[0], v.box[3], ink, acc);
  }
  if (!v.live) {
    for (g=0; g<v.g.length; g++) { // 선을 면으로 바꾸고 레이어별로 합친다
      var Y=doc.layers.getByName(v.g[g]), ac=[], k=Y.pathItems.length;
      doc.selection=null;
      for (i=0;i<k;i++) if (!isAcc(Y.pathItems[i])) Y.pathItems[i].selected=true;
      doc.activeLayer=Y;
      if (hasStroke(doc.selection)) app.executeMenuCommand("OffsetPath v22");
      app.executeMenuCommand("group"); app.executeMenuCommand("Live Pathfinder Add"); app.executeMenuCommand("expandStyle");
      doc.selection=null;
    }
  }
  if (v.bg) { base.name="Background"; var tb=base.pathItems.rectangle(H,0,W,H); tb.stroked=false; tb.fillColor=col(v.bg); base.zOrder(ZOrderMethod.SENDTOBACK); }
  else if (!v.dark) base.remove();
  var f=function(d,e){ return new File(OUT+"/"+d+"/"+name+e); };
  if (!v.live) {
    if (!v.cmyk) {
      var sv=new ExportOptionsSVG(); sv.coordinatePrecision=3; sv.cssProperties=SVGCSSPropertyLocation.PRESENTATIONATTRIBUTES; sv.embedRasterImages=false; sv.fontType=SVGFontType.OUTLINEFONT; sv.preserveEditability=false; sv.artBoardClipping=true;
      doc.exportFile(f("SVG",".svg"), ExportType.SVG, sv);
      var pn=new ExportOptionsPNG24(); pn.transparency=true; pn.antiAliasing=true; pn.artBoardClipping=true; pn.horizontalScale=pn.verticalScale=100;
      doc.exportFile(f("PNG",".png"), ExportType.PNG24, pn);
    }
    var pd=new PDFSaveOptions(); pd.compatibility=PDFCompatibility.ACROBAT7; pd.preserveEditability=false; pd.generateThumbnails=false; pd.viewAfterSaving=false;
    doc.saveAs(f("PDF",".pdf"), pd);
  }
  if (v.dark) { // 흰 로고가 보이도록 AI 파일에만 어두운 미리보기 배경을 깐다
    base.name="Preview background"; var bg=base.pathItems.rectangle(H,0,W,H); bg.stroked=false; bg.fillColor=col("dark",v.cmyk); base.zOrder(ZOrderMethod.SENDTOBACK); base.locked=true;
  }
  var ai=new IllustratorSaveOptions(); ai.pdfCompatible=true; ai.compressed=true; ai.embedICCProfile=true;
  doc.saveAs(f("AI",".ai"), ai);
  var r=name+" "+doc.pathItems.length+" paths, strokes "+(hasStroke(doc.pathItems)?"yes":"no")+", "+doc.layers.length+" layers";
  doc.close(SaveOptions.DONOTSAVECHANGES); return r;
}
function isAcc(p) { return p.name=="force head" || p.name=="point" || p.name=="dot"; }
function hasStroke(a) { for (var i=0;i<a.length;i++) if (a[i].stroked) return true; return false; }
var RES=[], RUN=(typeof LOGO_RUN !== "undefined") ? LOGO_RUN : []; if (!RUN.length) for (var n in VAR) RUN.push(n);
for (var r_=0;r_<RUN.length;r_++) RES.push(build(RUN[r_]));
RES.join("\n");
