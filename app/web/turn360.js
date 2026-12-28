// Every 3D view turns all the way round (owner, 2026-12-28: "make it possible to see all 3D views and topics in 360 degrees").
// three.js's OrbitControls stops at the top and the bottom (its polar angle is kept inside 0..π around a fixed "up"), so an object
// could never be turned over. MQ360(ctl) lets it: when the view comes near the top or the bottom, the control's "up" becomes the
// camera's own screen-up, which puts the view back at the equator of a new frame without moving the picture; the drag goes on
// over the top or under the bottom. Zoom, pan, damping, auto-rotate and the arrow keys (nav3d.js) keep working as before.
// MQ360.level(ctl) puts "up" back to +y (the home views call it). Scenes with a floor or ground keep their floor and only turn
// round freely (no side limits); only objects in the air (organs, cells, teeth, plants, parts, graphs) are turned over.
(function () {
  function frame(ctl, up) {
    var cam = ctl.object; cam.up.copy(up);
    if (ctl._quat) { ctl._quat.setFromUnitVectors(up, up.clone().set(0, 1, 0)); ctl._quatInverse.copy(ctl._quat).invert(); }
  }
  function MQ360(ctl, o) {
    if (!ctl || ctl._mq360) return ctl; o = o || {}; ctl._mq360 = true;
    ctl.minAzimuthAngle = -Infinity; ctl.maxAzimuthAngle = Infinity;
    if (o.sides) return ctl;                            // turn round only (a desk, a map, a floor under it)
    ctl.minPolarAngle = 0; ctl.maxPolarAngle = Math.PI;
    var cam = ctl.object, off = cam.position.clone(), up = cam.up.clone(), edge = Math.cos(o.edge || .45);
    ctl.addEventListener('change', function () {
      off.copy(cam.position).sub(ctl.target); var r = off.length(); if (!r) return;
      if (Math.abs(off.dot(cam.up)) / r < edge) return;   // still well away from the top and the bottom
      cam.updateMatrixWorld(); var e = cam.matrixWorld.elements; up.set(e[4], e[5], e[6]).normalize();
      frame(ctl, up);
    });
    return ctl;
  }
  MQ360.level = function (ctl) { if (ctl && ctl.object) frame(ctl, ctl.object.up.clone().set(0, 1, 0)); };
  window.MQ360 = MQ360;
})();
