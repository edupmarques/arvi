AFRAME.registerComponent('play-video', {
  schema: { type: 'selector' },
  init: function () {
    var video = this.data;
    this.el.addEventListener('click', function () {
      document.querySelectorAll('a-assets video').forEach(function (v) {
        v.pause();
      });
      video.currentTime = 0;
      video.play();
    });
  }
});

AFRAME.registerComponent('teleport-controls', {
  schema: { speed: { default: 9 }, maxRadius: { default: 6.5 }, floorCenterZ: { default: -3 }, platformRadius: { default: 1.6 }, blockRadius: { default: 0.7 } },
  init: function () {
    var self = this, el = this.el, scene = el.sceneEl;
    this.aiming = false;
    this.hit = new THREE.Vector3();
    this.valid = false;
    this.o = new THREE.Vector3();
    this.d = new THREE.Vector3();
    this.head = new THREE.Vector3();

    this.N = 30;
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.N * 3), 3));
    this.line = new THREE.Line(this.geo, new THREE.LineBasicMaterial({ color: 0x2ecc71 }));
    this.line.frustumCulled = false;
    this.line.visible = false;
    scene.object3D.add(this.line);

    this.marker = new THREE.Mesh(
      new THREE.RingGeometry(0.25, 0.35, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x2ecc71, side: THREE.DoubleSide })
    );
    this.marker.visible = false;
    scene.object3D.add(this.marker);

    function start() { self.aiming = true; }
    function stop() {
      if (!self.aiming) return;
      self.aiming = false;
      self.line.visible = false;
      self.marker.visible = false;
      if (self.valid) self.teleport();
    }
    el.addEventListener('axismove', function (e) {
      var a = e.detail.axis, y = a.length > 3 ? a[3] : a[1];
      if (y < -0.6) start(); else if (y > -0.2) stop();
    });
    el.addEventListener('gripdown', start);
    el.addEventListener('gripup', stop);
    el.addEventListener('squeezestart', start);
    el.addEventListener('squeezeend', stop);
  },
  tick: function () {
    if (!this.aiming) return;
    var obj = this.el.object3D, v = this.data.speed, g = 9.8;
    obj.getWorldPosition(this.o);
    obj.getWorldDirection(this.d); this.d.negate();
    var y0 = this.o.y, vy = this.d.y * v;
    var disc = vy * vy + 2 * g * y0;
    var tEnd = disc > 0 ? (vy + Math.sqrt(disc)) / g : 0;
    var pos = this.geo.attributes.position.array;
    for (var i = 0; i < this.N; i++) {
      var t = tEnd * i / (this.N - 1);
      pos[i * 3]     = this.o.x + this.d.x * v * t;
      pos[i * 3 + 1] = Math.max(0, y0 + vy * t - 0.5 * g * t * t);
      pos[i * 3 + 2] = this.o.z + this.d.z * v * t;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.hit.set(pos[(this.N - 1) * 3], 0, pos[(this.N - 1) * 3 + 2]);
    this.valid = tEnd > 0 && Math.hypot(this.hit.x, this.hit.z - this.data.floorCenterZ) <= this.data.maxRadius;
    if (!this.valid && tEnd > 0) {
      if (!this.bases) this.bases = Array.prototype.slice.call(document.querySelectorAll('.base'));
      for (var k = 0; k < this.bases.length; k++) {
        var bp = this.bases[k].object3D.position;
        if (Math.hypot(bp.x - this.hit.x, bp.z - this.hit.z) <= this.data.platformRadius) { this.valid = true; break; }
      }
    }
    if (this.valid) {
      if (!this.blocked) this.blocked = Array.prototype.slice.call(document.querySelectorAll('.blocked'));
      for (var j = 0; j < this.blocked.length; j++) {
        var op = this.blocked[j].object3D.position, size = this.blocked[j].dataset.block, hx = this.data.blockRadius, hz = hx;
        if (size) { hx = parseFloat(size.split(' ')[0]); hz = parseFloat(size.split(' ')[1]); }
        if (Math.abs(op.x - this.hit.x) < hx && Math.abs(op.z - this.hit.z) < hz) { this.valid = false; break; }
      }
    }
    var col = this.valid ? 0x2ecc71 : 0xff4d4d;
    this.line.material.color.setHex(col);
    this.marker.material.color.setHex(col);
    this.marker.position.set(this.hit.x, 0.02, this.hit.z);
    this.line.visible = true;
    this.marker.visible = this.valid || tEnd > 0;
  },
  teleport: function () {
    var rig = document.querySelector('#rig'), cam = document.querySelector('[camera]');
    cam.object3D.getWorldPosition(this.head);
    rig.object3D.position.x += this.hit.x - this.head.x;
    rig.object3D.position.z += this.hit.z - this.head.z;
  },
  remove: function () {
    this.el.sceneEl.object3D.remove(this.line);
    this.el.sceneEl.object3D.remove(this.marker);
  }
});

AFRAME.registerComponent('center-model', {
  init: function () {
    this.el.addEventListener('model-loaded', function (e) {
      var o = e.target.object3D, m = e.target.getObject3D('mesh');
      o.updateMatrixWorld(true);
      var b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3());
      m.position.sub(o.worldToLocal(new THREE.Vector3(c.x, b.min.y, c.z)));
    });
  }
});