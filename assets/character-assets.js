(function (global) {
  'use strict';

      function drawRobotCharacter(c, x, y, s, bob, step) {
        c.save();
        c.translate(x, y + bob);
        c.scale(s * 0.76, s);
        var stride = Math.round((step || 0) * 2);
        c.fillStyle = 'rgba(25,18,24,0.28)'; c.fillRect(-13, 19, 26, 4);
        c.fillStyle = '#263b49';
        c.fillRect(-11 - stride, 3, 8, 16); c.fillRect(3 + stride, 3, 8, 16);
        c.fillRect(-13 - stride, 16, 12, 4); c.fillRect(1 + stride, 16, 12, 4);
        c.fillStyle = '#a9c1c8'; c.fillRect(-13, -5, 26, 12);
        c.fillStyle = '#405b66'; c.fillRect(-16, -5, 7, 18); c.fillRect(9, -5, 7, 18);
        c.fillStyle = '#59d8dc'; c.fillRect(-18, 10, 11, 4); c.fillRect(7, 10, 11, 4);
        c.fillStyle = '#839da5'; c.fillRect(-14, -25, 28, 23);
        c.fillStyle = '#b6cbd0'; c.fillRect(-10, -22, 20, 16);
        c.fillStyle = '#405b66'; c.fillRect(-8, -19, 16, 9);
        c.fillStyle = '#8df7e5'; c.fillRect(-6, -17, 4, 4); c.fillRect(2, -17, 4, 4);
        c.fillStyle = '#59d8dc'; c.fillRect(-3, -10, 6, 2);
        c.fillStyle = '#263b49'; c.fillRect(-2, -33, 4, 9);
        c.fillStyle = '#59d8dc'; c.fillRect(-5, -36, 10, 5);
        c.fillStyle = '#d5e5e5'; c.fillRect(-11, -30, 22, 5);
        c.fillStyle = '#8df7e5'; c.fillRect(-2, -29, 4, 2);
        c.restore();
      }

      function drawCharacter(c, member, x, y, s, bob, facing, step) {
        if (member.isRobot) {
          drawRobotCharacter(c, x, y, s, bob, step);
          return;
        }
        c.save();
        c.translate(x, y + bob);
        facing = facing || 'down';
        var sideFacing = facing === 'left' || facing === 'right';
        var faceSide = facing === 'left' ? -1 : 1;
        var hairLength = member.hairLength || (member.hair === 'shoulder' || member.hair === 'bob' ? 'medium' : 'short');
        var h = member.height * s;
        c.scale(h * 0.76, h);

        c.fillStyle = 'rgba(25,18,24,0.28)'; c.fillRect(-12, 18, 24, 4);
        var stride = Math.round((step || 0) * 2);
        var legLength = member.isRunner ? 12 : 9;
        var shoeY = member.isRunner ? 21 : 18;
        var backLegX = sideFacing ? -4 : -8 - stride;
        var frontLegX = sideFacing ? 0 : 2 + stride;
        c.fillStyle = '#302a32';
        c.fillRect(backLegX - 1, shoeY - 3, 7, 5); c.fillRect(frontLegX + 1, shoeY - 3, 7, 5);
        c.fillStyle = member.pants;
        c.fillRect(backLegX, sideFacing ? 8 : 7, 6, legLength); c.fillRect(frontLegX, 7, 6, legLength);
        c.fillStyle = 'rgba(255,255,255,0.24)';
        c.fillRect(backLegX + 1, 9, 2, 5); c.fillRect(frontLegX + 1, 8, 2, 5);
        c.fillStyle = member.isRunner ? '#a4cf2a' : '#30251f';
        c.fillRect(backLegX - 1, shoeY, 7, 2); c.fillRect(frontLegX + 1, shoeY, 7, 2);

        c.fillStyle = '#392c29'; c.fillRect(sideFacing ? -9 : -11, -9, sideFacing ? 18 : 22, 19);
        c.fillStyle = member.shirt; c.fillRect(sideFacing ? -7 : -9, -7, sideFacing ? 14 : 18, 15);
        c.fillStyle = 'rgba(255,255,255,0.28)';
        c.fillRect(sideFacing ? faceSide * 2 : -6, -5, 3, 9);
        c.fillStyle = 'rgba(30,22,18,0.2)';
        c.fillRect(sideFacing ? -faceSide * 4 : 6, -4, 2, 10);
        c.fillStyle = member.skin;
        if (sideFacing) {
          c.fillRect(faceSide * 6 - 2, -4, 4, 9);
          c.fillRect(faceSide * 6 - 1, 4, 3, 4);
          c.fillStyle = 'rgba(255,255,255,0.24)';
          c.fillRect(faceSide * 6 - 1, -2, 2, 3);
        } else {
          c.fillRect(-13, -4, 4, 9); c.fillRect(9, -4, 4, 9);
          c.fillRect(-13, 4, 3, 4); c.fillRect(10, 4, 3, 4);
          c.fillStyle = 'rgba(255,255,255,0.24)';
          c.fillRect(-12, -2, 2, 3); c.fillRect(10, -2, 2, 3);
        }
        c.fillStyle = '#30251f'; c.fillRect(-4, -7, 8, 2);
        c.fillStyle = '#e8c474'; c.fillRect(-1, -2, 2, 2); c.fillRect(-1, 3, 2, 2);
        c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(-8, 6, 16, 2);
        if (member.isRunner || (member.outfit && member.outfit.kind === 'running')) {
          c.fillStyle = member.shirt; c.fillRect(sideFacing ? -7 : -9, -7, sideFacing ? 14 : 18, 15);
          c.fillStyle = '#f4f5ed'; c.fillRect(sideFacing ? faceSide * 2 : -6, -5, 3, 8);
          c.fillStyle = '#075878'; c.fillRect(-3, -4, 6, 7);
          c.fillStyle = '#f4f5ed'; c.fillRect(-2, -3, 1, 4); c.fillRect(0, -3, 2, 1);
          if (member.outfit && member.outfit.kind === 'skirt') {
            c.fillStyle = member.shirt;
            c.beginPath();
            c.moveTo(-9, 5); c.lineTo(9, 5); c.lineTo(sideFacing ? 11 : 13, 16);
            c.lineTo(sideFacing ? -11 : -13, 16); c.closePath(); c.fill();
            c.fillStyle = '#f4f5ed'; c.fillRect(sideFacing ? -9 : -12, 15, sideFacing ? 18 : 24, 2);
          } else {
            c.fillStyle = '#075878'; c.fillRect(sideFacing ? -8 : -11, 5, sideFacing ? 16 : 22, 10);
            c.fillStyle = '#f4f5ed'; c.fillRect(sideFacing ? -8 : -11, 14, sideFacing ? 16 : 22, 2);
          }
        } else if (member.outfit && member.outfit.kind === 'skirt') {
          c.fillStyle = member.shirt;
          c.beginPath();
          c.moveTo(-9, 5); c.lineTo(9, 5); c.lineTo(sideFacing ? 11 : 13, 16);
          c.lineTo(sideFacing ? -11 : -13, 16); c.closePath(); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.28)';
          c.fillRect(sideFacing ? faceSide * 2 : -6, 7, 2, 6);
          c.fillStyle = 'rgba(40,28,35,0.3)';
          c.fillRect(sideFacing ? -9 : -12, 15, sideFacing ? 18 : 24, 2);
        } else if (member.outfit && member.outfit.kind === 'dress') {
          c.fillStyle = member.shirt; c.fillRect(sideFacing ? -8 : -11, 5, sideFacing ? 16 : 22, 11);
          c.fillStyle = 'rgba(255,255,255,0.28)'; c.fillRect(sideFacing ? faceSide * 2 : -2, 7, 2, 7);
          c.fillStyle = 'rgba(40,28,35,0.2)'; c.fillRect(sideFacing ? -6 : -8, 14, sideFacing ? 12 : 16, 2);
        } else if (member.outfit && member.outfit.kind === 'overalls') {
          c.fillStyle = '#d5bd8d'; c.fillRect(-5, -6, 10, 13);
          c.fillStyle = '#314f38'; c.fillRect(-6, -6, 2, 12); c.fillRect(4, -6, 2, 12);
          c.fillStyle = '#f3d28a'; c.fillRect(-4, 2, 2, 2); c.fillRect(2, 2, 2, 2);
          c.fillStyle = '#a58d61'; c.fillRect(-3, -4, 6, 2);
        } else if (member.outfit && member.outfit.kind === 'shirt') {
          c.fillStyle = '#fffaf0'; c.fillRect(-3, -5, 6, 10);
          c.fillStyle = '#c9bda6'; c.fillRect(-1, -3, 2, 6);
        }

        c.fillStyle = '#392c29'; c.fillRect(-12, -32, 24, 25);
        c.fillStyle = member.skin; c.fillRect(-9, -29, 18, 19);
        c.fillStyle = '#d99d7e'; c.fillRect(-11, -23, 2, 5); c.fillRect(9, -23, 2, 5);
        var backHairX = faceSide < 0 ? 8 : -12;
        var frontHairX = faceSide < 0 ? -12 : 8;
        c.fillStyle = member.hairColor;
        if (sideFacing) {
          c.fillRect(-10, -34, 20, 8);
          var backHairLength = hairLength === 'long' ? 37 : (hairLength === 'medium' ? 29 : 11);
          c.fillRect(backHairX, -27, 4, backHairLength);
          c.fillRect(frontHairX, -25, 4, member.hair === 'short' ? 7 : 9);
          if (hairLength === 'long') c.fillRect(backHairX, 8, 4, 5);
          if (member.hair === 'bob') c.fillRect(backHairX - (faceSide < 0 ? 1 : 0), -14, 5, 4);
          if (member.hair === 'bun') {
            c.fillRect(backHairX, -36, 8, 7);
            c.fillStyle = '#d4a66f'; c.fillRect(backHairX + 2, -35, 3, 2);
          }
          c.fillStyle = 'rgba(255,255,255,0.2)';
          c.fillRect(backHairX + 1, -24, 2, 8);
          c.fillRect(frontHairX + (faceSide < 0 ? 1 : 0), -24, 2, 3);
        } else {
          c.fillRect(-12, -32, 24, 9); c.fillRect(-12, -26, 4, 12); c.fillRect(8, -26, 4, 12);
          if (hairLength !== 'short') {
            var sideLockLength = hairLength === 'long' ? 26 : 16;
            c.fillRect(-13, -21, 4, sideLockLength); c.fillRect(9, -21, 4, sideLockLength);
            if (hairLength === 'long') {
              c.fillRect(-13, 5, 4, 7); c.fillRect(9, 5, 4, 7);
            }
            c.fillStyle = 'rgba(255,255,255,0.18)';
            c.fillRect(-12, -18, 2, 8); c.fillRect(10, -18, 2, 8);
          } else if (member.hair === 'bun') {
            c.fillStyle = member.hairColor; c.fillRect(3, -37, 8, 7);
            c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(5, -36, 3, 2);
          }
          c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(-8, -30, 5, 2);
        }
        if (member.isRunner) {
          c.fillStyle = '#a4cf2a'; c.fillRect(-10, -28, 20, 3);
          c.fillStyle = '#f4f5ed'; c.fillRect(-2, -28, 4, 2);
        }
        if (facing === 'left' || facing === 'right') {
          c.fillStyle = '#30251f';
          c.fillRect(faceSide * 5 - 1, -20, 3, 4);
          c.fillStyle = '#fff'; c.fillRect(faceSide * 5, -20, 1, 1);
          c.fillStyle = member.skin; c.fillRect(faceSide * 8, -16, 3, 3);
          c.fillStyle = '#c78673'; c.fillRect(faceSide * 5, -12, 3, 1);
          c.fillStyle = 'rgba(218,116,108,0.45)'; c.fillRect(faceSide * 5, -14, 3, 2);
        } else if (facing === 'down') {
          c.fillStyle = '#30251f';
          c.fillRect(-6, -20, 3, 4); c.fillRect(3, -20, 3, 4);
          c.fillStyle = '#fff';
          c.fillRect(-5, -20, 1, 1); c.fillRect(4, -20, 1, 1);
          c.fillStyle = 'rgba(218,116,108,0.45)';
          c.fillRect(-9, -14, 3, 2); c.fillRect(6, -14, 3, 2);
        } else if (facing === 'up') {
          c.fillStyle = member.hairColor; c.fillRect(-8, -24, 16, 8);
          c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(-5, -23, 7, 2);
        }
        if (member.glasses && facing !== 'up') {
          c.strokeStyle = '#304b56'; c.lineWidth = 1.5;
          if (sideFacing) {
            c.strokeRect(faceSide * 4 - 2, -21, 6, 6);
            c.beginPath(); c.moveTo(faceSide * 4 - 2, -18); c.lineTo(faceSide * 10, -18); c.stroke();
          } else {
            c.strokeRect(-8, -21, 7, 6); c.strokeRect(1, -21, 7, 6);
            c.beginPath(); c.moveTo(-1, -18); c.lineTo(1, -18); c.stroke();
          }
        }
        if (member.hair === 'bob') {
          c.fillStyle = '#e8c474';
          if (sideFacing) c.fillRect(backHairX + (faceSide < 0 ? 1 : 0), -12, 3, 3);
          else { c.fillRect(-12, -12, 3, 3); c.fillRect(9, -12, 3, 3); }
        }
        if (member.beard && facing !== 'up') {
          c.fillStyle = member.hairColor;
          if (sideFacing) {
            c.fillRect(faceSide * 5 - 2, -14, 5, 7);
            c.fillRect(faceSide * 3 - 2, -10, 5, 3);
          } else {
            c.fillRect(-7, -14, 14, 5);
            c.fillRect(-5, -10, 10, 3);
            c.fillStyle = '#f1e5dc'; c.fillRect(-3, -10, 6, 1);
          }
        }
        c.restore();
      }

  global.GameCharacterAssets = {
    drawCharacter: drawCharacter
  };
})(window);
