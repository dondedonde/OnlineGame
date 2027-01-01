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

      function drawFaceDetails(c, member, facing, scale, centerY) {
        var skin = member.skin || '#efc2a5';
        var faceScale = scale || 1;
        var faceY = centerY === undefined ? -19.5 : centerY;
        var sideFacing = facing === 'left' || facing === 'right';
        var direction = facing === 'left' ? -1 : 1;
        c.save();
        c.translate(0, faceY);
        c.scale(faceScale, faceScale);

        c.fillStyle = 'rgba(255,244,218,0.28)';
        c.fillRect(-6, -7, 3, 2);
        c.fillRect(4, 7, 3, 1);
        c.fillStyle = 'rgba(216,112,96,0.22)';
        if (sideFacing) c.fillRect(direction * 5, 2, 3, 2);
        else { c.fillRect(-7, 2, 3, 2); c.fillRect(5, 2, 3, 2); }

        c.strokeStyle = '#704839';
        c.lineWidth = 1.3;
        c.lineCap = 'round';
        if (sideFacing) {
          c.beginPath();
          c.moveTo(direction * 2, -4.2);
          c.quadraticCurveTo(direction * 4, -5.5, direction * 6, -4.2);
          c.stroke();
          c.fillStyle = '#fff4df';
          c.beginPath(); c.ellipse(direction * 4.3, -1.8, 1.25, 1.8, 0, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#30251f';
          c.beginPath(); c.ellipse(direction * 4.7, -1.6, 0.75, 1.35, 0, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#fff';
          c.fillRect(direction * 4.3, -2.2, 0.55, 0.55);
          c.strokeStyle = '#ba7765';
          c.beginPath(); c.moveTo(direction * 1.5, -0.5); c.quadraticCurveTo(direction * 0.5, 1.6, direction * 2.8, 2); c.stroke();
          c.strokeStyle = '#8f493e';
          c.beginPath(); c.moveTo(direction * 2, 4); c.quadraticCurveTo(direction * 5, 6, direction * 7, 3.8); c.stroke();
        } else {
          c.beginPath();
          c.moveTo(-6, -4.2); c.quadraticCurveTo(-4.2, -5.5, -2.5, -4.2);
          c.moveTo(2.5, -4.2); c.quadraticCurveTo(4.2, -5.5, 6, -4.2);
          c.stroke();

          c.fillStyle = '#fff4df';
          c.beginPath(); c.ellipse(-4.2, -1.8, 1.8, 2.35, 0, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.ellipse(4.2, -1.8, 1.8, 2.35, 0, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#30251f';
          c.beginPath(); c.ellipse(-3.9, -1.5, 1.05, 1.8, 0, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.ellipse(3.9, -1.5, 1.05, 1.8, 0, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#fff';
          c.fillRect(-4.3, -2.2, 0.7, 0.7); c.fillRect(3.5, -2.2, 0.7, 0.7);

          c.strokeStyle = 'rgba(171,100,79,0.78)';
          c.lineWidth = 0.85;
          c.beginPath();
          c.moveTo(0, -0.4); c.quadraticCurveTo(-0.2, 1.2, -1.1, 2);
          c.quadraticCurveTo(0, 3, 1.2, 2);
          c.stroke();

          c.fillStyle = '#9b5145';
          c.beginPath(); c.moveTo(-4.5, 4); c.quadraticCurveTo(0, 7.6, 4.5, 4);
          c.quadraticCurveTo(0, 9.5, -4.5, 4); c.fill();
          c.strokeStyle = '#a45446'; c.lineWidth = 0.9;
          c.beginPath(); c.moveTo(-4.5, 4); c.quadraticCurveTo(0, 7.5, 4.5, 4); c.stroke();
          c.fillStyle = '#fff0d6';
          c.beginPath(); c.moveTo(-2.8, 4.45);
          c.quadraticCurveTo(0, 5.25, 2.8, 4.45);
          c.lineTo(2.2, 5.35); c.quadraticCurveTo(0, 5.95, -2.2, 5.35);
          c.closePath(); c.fill();
          c.strokeStyle = 'rgba(255,245,220,0.68)'; c.lineWidth = 0.7;
          c.beginPath(); c.moveTo(-2, 7.3); c.quadraticCurveTo(0, 8, 2, 7.3); c.stroke();
        }

        c.restore();
      }

      function drawBeard(c, member, facing) {
        if (!member.beard || facing === 'up') return;
        var sideFacing = facing === 'left' || facing === 'right';
        var direction = facing === 'left' ? -1 : 1;
        c.save();
        if (member.beardStyle === 'stubble') {
          c.beginPath();
          c.moveTo(-7, -29); c.quadraticCurveTo(-10, -28, -9, -24);
          c.lineTo(-8, -17); c.quadraticCurveTo(-7, -11, 0, -10);
          c.quadraticCurveTo(7, -11, 8, -17); c.lineTo(9, -24);
          c.quadraticCurveTo(10, -28, 7, -29); c.closePath(); c.clip();
          c.fillStyle = '#b27b50';
          c.globalAlpha = 0.62;
          c.beginPath();
          c.moveTo(-5.5, -16.8); c.quadraticCurveTo(0, -17.5, 5.5, -16.8);
          c.lineTo(4.5, -12); c.quadraticCurveTo(0, -9.7, -4.5, -12);
          c.closePath(); c.fill();
          c.globalAlpha = 0.8;
          c.fillStyle = '#a86f49';
          if (sideFacing) {
            [[direction * 4, -16], [direction * 6, -16], [direction * 7, -15],
              [direction * 5, -14], [direction * 6, -13], [direction * 4, -12],
              [direction * 3, -11], [direction * 7, -13], [direction * 5, -12]].forEach(function (dot) {
              c.fillRect(dot[0], dot[1], 1.6, 1.6);
            });
          } else {
            [[-8, -16], [-7, -15], [-6, -14], [-7, -13], [-5, -12],
              [8, -16], [7, -15], [6, -14], [7, -13], [5, -12],
              [-4, -12], [-3, -11], [3, -11], [4, -12],
              [-6, -15], [6, -15], [-5, -14], [5, -14]].forEach(function (dot) {
              c.fillRect(dot[0], dot[1], 1.55, 1.55);
            });
          }
          c.restore();
          return;
        }
        c.fillStyle = member.hairColor || '#49312c';
        if (sideFacing) {
          c.beginPath();
          c.moveTo(direction * 3, -15); c.quadraticCurveTo(direction * 9, -13, direction * 8, -7);
          c.quadraticCurveTo(direction * 6, -3, direction * 1, -8);
          c.lineTo(direction * 2, -11); c.closePath(); c.fill();
          c.fillRect(direction * 3, -13, 5, 3);
        } else {
          c.beginPath();
          c.moveTo(-8, -16); c.quadraticCurveTo(-10, -9, -5, -5);
          c.quadraticCurveTo(0, -2, 5, -5); c.quadraticCurveTo(10, -9, 8, -16);
          c.lineTo(5, -14); c.quadraticCurveTo(0, -12, -5, -14); c.closePath(); c.fill();
          c.fillStyle = 'rgba(255,220,176,0.2)';
          c.fillRect(-6, -9, 2, 2); c.fillRect(4, -8, 2, 2); c.fillRect(-2, -5, 3, 2);
          c.fillStyle = member.hairColor || '#49312c';
          c.beginPath(); c.moveTo(-5, -14); c.quadraticCurveTo(0, -17, 5, -14);
          c.quadraticCurveTo(3, -11, 0, -12); c.quadraticCurveTo(-3, -11, -5, -14); c.fill();
        }
        c.restore();
      }

      function drawAstronautCharacter(c, member, x, y, s, bob, facing, step) {
        c.save();
        c.translate(x, y + bob);
        c.scale(member.height * s * 0.76, member.height * s);
        var stride = Math.round((step || 0) * 2);
        var sideFacing = facing === 'left' || facing === 'right';
        var direction = facing === 'left' ? -1 : 1;

        c.fillStyle = 'rgba(12,21,34,0.3)'; c.fillRect(-15, 20, 30, 5);
        c.fillStyle = '#283b50';
        c.fillRect(-12 - stride, 7, 9, 14); c.fillRect(4 + stride, 7, 9, 14);
        c.fillStyle = '#e8eef2';
        c.fillRect(-13 - stride, 17, 12, 5); c.fillRect(3 + stride, 17, 12, 5);
        c.fillStyle = '#e59a52';
        c.fillRect(-12 - stride, 19, 10, 2); c.fillRect(4 + stride, 19, 10, 2);

        c.fillStyle = '#d7e1e9'; c.fillRect(sideFacing ? -10 : -13, -10, sideFacing ? 20 : 26, 21);
        c.fillStyle = '#f5f7f8'; c.fillRect(sideFacing ? -8 : -10, -8, sideFacing ? 16 : 20, 17);
        c.fillStyle = '#436b8d'; c.fillRect(sideFacing ? -4 : -5, -4, 9, 8);
        c.fillStyle = '#65d5ed'; c.fillRect(sideFacing ? -2 : -3, -2, 5, 3);
        c.fillStyle = '#e59a52'; c.fillRect(sideFacing ? -8 : -10, 5, sideFacing ? 16 : 20, 3);
        c.fillStyle = '#c9d6df';
        c.fillRect(sideFacing ? -15 : -17, -8, 6, 14);
        c.fillRect(sideFacing ? 9 : 11, -8, 6, 14);
        c.fillStyle = '#f5f7f8'; c.fillRect(sideFacing ? -16 : -18, 3, 8, 5); c.fillRect(sideFacing ? 8 : 10, 3, 8, 5);
        c.fillStyle = '#e59a52'; c.fillRect(sideFacing ? -15 : -17, 5, 6, 2); c.fillRect(sideFacing ? 9 : 11, 5, 6, 2);

        c.fillStyle = '#354a60'; c.fillRect(-13, -35, 26, 27);
        c.fillStyle = '#dce8f0'; c.fillRect(-11, -33, 22, 23);
        c.fillStyle = '#8edcf0';
        c.beginPath(); c.ellipse(0, -21, 8, 9, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#c78e75'; c.fillRect(-5, -26, 10, 12);
        c.fillStyle = member.hairColor || '#56352f'; c.fillRect(-5, -28, 10, 4);
        c.fillRect(sideFacing ? direction * 3 : -7, -25, 3, 6);
        if (facing !== 'up') drawFaceDetails(c, member, facing, 0.62, -21);
        c.fillStyle = '#f5f7f8';
        c.fillRect(-14, -17, 3, 7); c.fillRect(11, -17, 3, 7);
        c.fillStyle = '#e59a52'; c.fillRect(-16, -12, 4, 3); c.fillRect(12, -12, 4, 3);
        c.fillStyle = '#526b82'; c.fillRect(-5, -34, 10, 2);
        c.fillStyle = '#e59a52'; c.fillRect(-2, -38, 4, 4); c.fillRect(5, -36, 5, 2);
        c.fillStyle = '#f3c95a'; c.fillRect(-3, -3, 6, 6);
        c.restore();
      }

      function drawCharacter(c, member, x, y, s, bob, facing, step) {
        if (member.isRobot) {
          drawRobotCharacter(c, x, y, s, bob, step);
          return;
        }
        if (member.isAstronaut) {
          drawAstronautCharacter(c, member, x, y, s, bob, facing, step);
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
        c.fillStyle = member.skin || '#efc2a5';
        c.beginPath();
        c.moveTo(-7, -29); c.quadraticCurveTo(-10, -28, -9, -24);
        c.lineTo(-8, -17); c.quadraticCurveTo(-7, -11, 0, -10);
        c.quadraticCurveTo(7, -11, 8, -17); c.lineTo(9, -24);
        c.quadraticCurveTo(10, -28, 7, -29); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(126,76,58,0.24)'; c.lineWidth = 0.8; c.stroke();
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
        if (facing === 'up') {
          c.fillStyle = member.hairColor; c.fillRect(-8, -24, 16, 8);
          c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(-5, -23, 7, 2);
        }
        drawBeard(c, member, facing);
        if (facing !== 'up') drawFaceDetails(c, member, facing);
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
        if (!sideFacing && facing !== 'up' && member.hair === 'bun') {
          c.fillStyle = member.hairColor;
          c.beginPath(); c.ellipse(0, -35, 5.5, 5, 0, 0, Math.PI * 2); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.2)';
          c.fillRect(-2, -38, 4, 2); c.fillRect(-7, -31, 14, 3);
          c.strokeStyle = 'rgba(65,39,32,0.55)'; c.lineWidth = 0.8;
          c.beginPath(); c.arc(0, -35, 3.2, -0.8, 2.4); c.stroke();
        } else if (!sideFacing && facing !== 'up' && member.hair === 'short') {
          c.fillStyle = member.hairColor;
          c.beginPath(); c.moveTo(-10, -27); c.lineTo(-11, -34);
          c.quadraticCurveTo(-3, -38, 7, -33); c.lineTo(10, -27);
          c.quadraticCurveTo(3, -31, -1, -29); c.lineTo(-6, -25); c.closePath(); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.18)';
          c.fillRect(-6, -33, 7, 2); c.fillRect(1, -31, 5, 2);
        } else if (!sideFacing && facing !== 'up' && (member.hair === 'shoulder' || member.hair === 'bob')) {
          c.strokeStyle = 'rgba(255,221,186,0.24)'; c.lineWidth = 0.8;
          c.beginPath();
          c.moveTo(-8, -28); c.quadraticCurveTo(-3, -33, 2, -31);
          c.moveTo(-5, -27); c.quadraticCurveTo(1, -32, 7, -29);
          c.stroke();
          c.fillStyle = member.hairColor;
          c.fillRect(-12, -19, 3, 7); c.fillRect(9, -18, 3, 6);
        }
        c.restore();
      }

  global.GameCharacterAssets = {
    drawCharacter: drawCharacter
  };
})(window);
