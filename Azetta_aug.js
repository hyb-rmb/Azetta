(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.bg = function() {
	this.initialize(img.bg);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,480);


(lib.button = function() {
	this.initialize(img.button);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,163,32);


(lib.CAPSULE = function() {
	this.initialize(img.CAPSULE);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,240,241);


(lib.copvis = function() {
	this.initialize(img.copvis);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,236,74);


(lib.copvis2 = function() {
	this.initialize(img.copvis2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,218,72);


(lib.harga = function() {
	this.initialize(img.harga);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,157,50);


(lib.logo = function() {
	this.initialize(img.logo);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,147,143);


(lib.Manwiththrone = function() {
	this.initialize(img.Manwiththrone);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,219,204);


(lib.NEWGHW_BLACK_BLACK320X480 = function() {
	this.initialize(img.NEWGHW_BLACK_BLACK320X480);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,72);


(lib.tangga = function() {
	this.initialize(img.tangga);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,172,134);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.tangga_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.tangga();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tangga_1, new cjs.Rectangle(0,0,172,134), null);


(lib.stageBtn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.149)").s().p("A6KNcIAA63MA0VAAAIAAa3g");
	this.shape.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.stageBtn, new cjs.Rectangle(-167.5,-85.9,335,171.9), null);


(lib.mc_capsule = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CAPSULE();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_capsule, new cjs.Rectangle(0,0,240,241), null);


(lib.mc_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.button();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_btn, new cjs.Rectangle(0,0,163,32), null);


(lib.man = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Manwiththrone();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.man, new cjs.Rectangle(0,0,219,204), null);


(lib.logo_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.logo();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo_1, new cjs.Rectangle(0,0,147,143), null);


(lib.harga_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ApnD6QhGAAgygyQgxgyAAhGIAAlJIV4AAQBGAAAxAxQAyAzAABGIAAFJg");
	mask.setTransform(78.45,25);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.486,1],-9.4,3.5,9.4,-3.5).s().p("Aj9mGIC8hHIE/NVIi8BGg");
	this.shape.setTransform(-24.3,23.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.486,1],-9.4,3.5,9.4,-3.5).s().p("Aj8mGIC7hHIE/NVIi9BGg");
	this.shape_1.setTransform(-20.05,23.65);
	this.shape_1._off = true;

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.486,1],-9.4,3.5,9.4,-3.5).s().p("Aj8mGIC7hHIE/NVIi8BGg");
	this.shape_2.setTransform(22.7,23.65);
	this.shape_2._off = true;

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.486,1],-9.4,3.5,9.4,-3.5).s().p("Aj8mGIC8hHIE9NVIi8BGg");
	this.shape_3.setTransform(80.4,23.65);
	this.shape_3._off = true;

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.486,1],-9.4,3.5,9.4,-3.5).s().p("Aj8mGIC8hHIE+NVIi9BGg");
	this.shape_4.setTransform(131.7,23.65);

	var maskedShapeInstanceList = [this.shape,this.shape_1,this.shape_2,this.shape_3,this.shape_4];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_4,p:{x:131.7}}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_4,p:{x:174.45}}]},1).to({state:[{t:this.shape_1}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1).to({x:-22.15},0).to({_off:true},1).wait(1).to({_off:false,x:-17.9},0).wait(1).to({x:-15.75},0).wait(1).to({x:-13.6},0).to({_off:true},1).wait(1).to({_off:false,x:-9.35},0).wait(1).to({x:-7.2},0).wait(1).to({x:-5.05},0).to({_off:true},1).wait(1).to({_off:false,x:-0.8},0).wait(1).to({x:1.35},0).wait(1).to({x:3.5},0).to({_off:true},1).wait(1).to({_off:false,x:7.75},0).wait(1).to({x:9.9},0).wait(1).to({x:12.05},0).to({_off:true},1).wait(1).to({_off:false,x:16.3},0).wait(1).to({x:18.45},0).wait(1).to({x:20.6},0).to({_off:true},1).wait(1).to({_off:false,x:24.85},0).wait(1).to({x:27},0).wait(1).to({x:29.15},0).to({_off:true},1).wait(1).to({_off:false,x:33.4},0).wait(1).to({x:35.55},0).wait(1).to({x:37.7},0).to({_off:true},1).wait(1).to({_off:false,x:41.95},0).wait(1).to({x:44.1},0).wait(1).to({x:46.25},0).to({_off:true},1).wait(1).to({_off:false,x:50.5},0).wait(1).to({x:52.65},0).wait(1).to({x:54.8},0).to({_off:true},1).wait(1).to({_off:false,x:59.05},0).wait(1).to({x:61.2},0).wait(1).to({x:63.35},0).to({_off:true},1).wait(1).to({_off:false,x:67.6},0).wait(1).to({x:69.75},0).wait(1).to({x:71.9},0).to({_off:true},1).wait(1).to({_off:false,x:76.15},0).wait(1).to({x:78.3},0).to({_off:true},1).wait(2).to({_off:false,x:84.7},0).wait(1).to({x:86.85},0).to({_off:true},1).wait(2).to({_off:false,x:93.25},0).wait(1).to({x:95.4},0).to({_off:true},1).wait(2).to({_off:false,x:101.8},0).wait(1).to({x:103.95},0).to({_off:true},1).wait(2).to({_off:false,x:110.35},0).wait(1).to({x:112.5},0).to({_off:true},1).wait(2).to({_off:false,x:118.9},0).wait(1).to({x:121.05},0).to({_off:true},1).wait(2).to({_off:false,x:127.45},0).wait(1).to({x:129.6},0).to({_off:true},1).wait(2).to({_off:false,x:136},0).wait(1).to({x:138.15},0).to({_off:true},1).wait(2).to({_off:false,x:144.55},0).wait(1).to({x:146.7},0).to({_off:true},1).wait(2).to({_off:false,x:153.1},0).wait(1).to({x:155.25},0).to({_off:true},1).wait(2).to({_off:false,x:161.65},0).wait(1).to({x:163.8},0).to({_off:true},1).wait(2).to({_off:false,x:170.2},0).wait(1).to({x:172.35},0).to({_off:true},1).wait(2));
	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(2).to({_off:false},0).to({_off:true},1).wait(3).to({_off:false,x:-11.5},0).to({_off:true},1).wait(3).to({_off:false,x:-2.95},0).to({_off:true},1).wait(3).to({_off:false,x:5.6},0).to({_off:true},1).wait(3).to({_off:false,x:14.15},0).to({_off:true},1).wait(7).to({_off:false,x:31.25},0).to({_off:true},1).wait(3).to({_off:false,x:39.8},0).to({_off:true},1).wait(3).to({_off:false,x:48.35},0).to({_off:true},1).wait(7).to({_off:false,x:65.45},0).to({_off:true},1).wait(3).to({_off:false,x:74},0).to({_off:true},1).wait(3).to({_off:false,x:82.55},0).to({_off:true},1).wait(7).to({_off:false,x:99.65},0).to({_off:true},1).wait(3).to({_off:false,x:108.2},0).to({_off:true},1).wait(3).to({_off:false,x:116.75},0).to({_off:true},1).wait(3).to({_off:false,x:125.3},0).to({_off:true},1).wait(3).to({_off:false,x:133.85},0).to({_off:true},1).wait(3).to({_off:false,x:142.4},0).to({_off:true},1).wait(11).to({_off:false,x:168.05},0).to({_off:true},1).wait(3).to({_off:false,x:176.6},0).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(22).to({_off:false},0).to({_off:true},1).wait(15).to({_off:false,x:56.9},0).to({_off:true},1).wait(15).to({_off:false,x:91.1},0).to({_off:true},1).wait(27).to({_off:false,x:150.95},0).to({_off:true},1).wait(3).to({_off:false,x:159.5},0).to({_off:true},1).wait(8));
	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(49).to({_off:false},0).to({_off:true},1).wait(3).to({_off:false,x:88.95},0).to({_off:true},1).wait(3).to({_off:false,x:97.5},0).to({_off:true},1).wait(3).to({_off:false,x:106.05},0).to({_off:true},1).wait(3).to({_off:false,x:114.6},0).to({_off:true},1).wait(3).to({_off:false,x:123.15},0).to({_off:true},1).wait(7).to({_off:false,x:140.25},0).to({_off:true},1).wait(3).to({_off:false,x:148.8},0).to({_off:true},1).wait(3).to({_off:false,x:157.35},0).to({_off:true},1).wait(3).to({_off:false,x:165.9},0).to({_off:true},1).wait(5));

	// Layer_1
	this.instance = new lib.harga();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(95));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157,50);


(lib.copy02 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.copvis2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.copy02, new cjs.Rectangle(0,0,218,72), null);


(lib.copy01 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.copvis();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.copy01, new cjs.Rectangle(0,0,236,74), null);


(lib.bg_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bg();
	this.instance.setTransform(0,0,2.0346,2.0346);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bg_1, new cjs.Rectangle(0,0,651.1,976.6), null);


(lib.capsule = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_capsule();
	this.instance.setTransform(120,120.5,1,1,0,0,0,120,120.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:360},359).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-50.1,-49.6,340.20000000000005,340.20000000000005);


(lib.btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_btn();
	this.instance.setTransform(81.5,16,1,1,0,0,0,81.5,16);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:16.1,scaleX:0.9129,scaleY:0.9129,y:16.1},47).to({regY:16,scaleX:1,scaleY:1,y:16},47).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,163,32);


// stage content:
(lib.Azetta_aug = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,164];
	// timeline functions:
	this.frame_0 = function() {
		this.lp.alpha = 0.05;
		
		this.lp.addEventListener("click", function() {
				    window.open("https://amild.id/azetta/br", "_blank");  // Replace with the desired URL
			});
	}
	this.frame_164 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(164).call(this.frame_164).wait(1));

	// Layer_12
	this.lp = new lib.stageBtn();
	this.lp.name = "lp";
	this.lp.setTransform(160.45,242.05,0.9554,2.7915,0,0,0,0.4,0.8);

	this.timeline.addTween(cjs.Tween.get(this.lp).wait(165));

	// Layer_1
	this.instance = new lib.NEWGHW_BLACK_BLACK320X480();
	this.instance.setTransform(0,408);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(165));

	// Layer_10
	this.instance_1 = new lib.btn();
	this.instance_1.setTransform(160.55,388,1.1975,1.1975,0,0,0,81.5,16);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(129).to({_off:false},0).to({scaleX:1,scaleY:1,x:160.5,y:386.05,alpha:1},10).wait(26));

	// Layer_9
	this.instance_2 = new lib.harga_1();
	this.instance_2.setTransform(161.05,137.3,1,1,0,0,0,78.5,25);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(124).to({_off:false},0).to({x:160.5,y:119,alpha:1},10).wait(31));

	// Layer_8
	this.instance_3 = new lib.copy02();
	this.instance_3.setTransform(160,224.2,1.4014,1.4014,0,0,0,109,36.1);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(119).to({_off:false},0).to({regY:36,scaleX:1,scaleY:1,y:224,alpha:1},10).wait(36));

	// Layer_7
	this.instance_4 = new lib.copy01();
	this.instance_4.setTransform(160.05,209,1.3559,1.3559,0,0,0,118,37);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(69).to({_off:false},0).to({scaleX:1,scaleY:1,x:160,y:215.45,alpha:1},10).wait(30).to({scaleX:0.6564,scaleY:0.6564,y:215.5,alpha:0},10).wait(46));

	// Layer_3
	this.instance_5 = new lib.logo_1();
	this.instance_5.setTransform(160.5,295.65,0.4952,0.4952,0,0,0,73.5,71.5);
	this.instance_5.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({scaleX:1,scaleY:1,y:216.5,alpha:1},19).wait(10).to({scaleX:1.532,scaleY:1.532,x:160.55,y:216.55},10).wait(10).to({scaleX:0.4989,scaleY:0.4989,x:160.7,y:50.8},10).wait(106));

	// Layer_6
	this.instance_6 = new lib.man();
	this.instance_6.setTransform(160.5,536.9,1,1,0,0,0,109.5,102);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(54).to({_off:false},0).to({y:444},10).to({regX:109.8,regY:102.1,scaleX:0.5587,scaleY:0.5587,x:160.45,y:322.8},10).wait(91));

	// Layer_5
	this.instance_7 = new lib.capsule();
	this.instance_7.setTransform(196.1,311.5,0.8997,0.8997,0,0,0,160.1,181.5);
	this.instance_7.alpha = 0;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(29).to({_off:false},0).to({regX:160,scaleX:1,scaleY:1,x:200,y:282.25,alpha:0.5},10).to({scaleX:2.6168,scaleY:2.6168,x:264.7,y:399.65,alpha:1},10).wait(10).to({regX:160.1,scaleX:2.154,scaleY:2.154,x:246.4,y:371.4},5).to({regX:160.3,regY:181.8,scaleX:1.0556,scaleY:1.0556,x:202.55,y:320.85},10).wait(91));

	// Layer_4
	this.instance_8 = new lib.tangga_1();
	this.instance_8.setTransform(160,526.2,1,1,0,0,0,86,67);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({y:432},19).wait(40).to({y:401},5).to({regY:67.1,scaleX:0.4969,scaleY:0.4969,x:159.8,y:327.7},10).wait(91));

	// Layer_2
	this.instance_9 = new lib.bg_1();
	this.instance_9.setTransform(159.5,374.5,1,1,0,0,0,325.5,488.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({y:280.3},19).wait(40).to({y:249.3},5).to({regX:325.4,regY:488.4,scaleX:0.4969,scaleY:0.4969,x:159.65,y:237.65},10).wait(91));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-6,1,491.1,861.8);
// library properties:
lib.properties = {
	id: '5D3CA5072AFC064F948EE6C69ED760A7',
	width: 320,
	height: 480,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/bg.png", id:"bg"},
		{src:"images/button.png", id:"button"},
		{src:"images/CAPSULE.png", id:"CAPSULE"},
		{src:"images/copvis.png", id:"copvis"},
		{src:"images/copvis2.png", id:"copvis2"},
		{src:"images/harga.png", id:"harga"},
		{src:"images/logo.png", id:"logo"},
		{src:"images/Manwiththrone.png", id:"Manwiththrone"},
		{src:"images/NEWGHW_BLACK_BLACK320X480.png", id:"NEWGHW_BLACK_BLACK320X480"},
		{src:"images/tangga.png", id:"tangga"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['5D3CA5072AFC064F948EE6C69ED760A7'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;