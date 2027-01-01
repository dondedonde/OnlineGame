(function (global) {
  'use strict';

  var ctx;
  var viewW;
  var viewH;
  var use50RunsTheme = false;
  var useRobotTheme = false;
  var useStarWarsTheme = false;
  var useSpaceTheme = false;

      function drawPixelFurniture(x, y, w, h, top, edge) {
        ctx.fillStyle = 'rgba(25,18,24,0.28)'; ctx.fillRect(x + 5, y + h - 1, w, 8);
        ctx.fillStyle = edge; ctx.fillRect(x, y, w, h);
        ctx.fillStyle = top; ctx.fillRect(x + 4, y + 4, w - 8, h - 10);
        ctx.fillStyle = 'rgba(255,255,255,0.24)'; ctx.fillRect(x + 5, y + 5, w - 10, 3);
        ctx.fillStyle = 'rgba(32,20,16,0.18)';
        ctx.fillRect(x + 6, y + h - 10, w - 12, 2);
        ctx.fillRect(x + 7, y + 9, 2, Math.max(2, h - 21));
        ctx.fillRect(x + w - 9, y + 9, 2, Math.max(2, h - 21));
        if (w > 35 && h > 24) {
          ctx.fillStyle = '#e4c27e';
          ctx.fillRect(x + 9, y + h - 16, 3, 3);
          ctx.fillRect(x + w - 12, y + h - 16, 3, 3);
        }
      }

      function drawPixelBed(x, y, w, h, blanket) {
        drawPixelFurniture(x, y, w, h, '#c28b55', '#593a2c');
        ctx.fillStyle = '#f2e7d2'; ctx.fillRect(x + 9, y + 8, w - 18, h - 16);
        ctx.fillStyle = '#fff8e8'; ctx.fillRect(x + 13, y + 11, w * 0.32, h * 0.23);
        ctx.fillRect(x + w * 0.56, y + 11, w * 0.32, h * 0.23);
        ctx.fillStyle = '#e0d4bf';
        ctx.fillRect(x + w * 0.49, y + 11, 2, h * 0.24);
        ctx.fillStyle = blanket; ctx.fillRect(x + 10, y + h * 0.43, w - 20, h * 0.43);
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.fillRect(x + 13, y + h * 0.46, w - 26, 4);
        ctx.fillRect(x + 16, y + h * 0.54, w - 32, 2);
        ctx.fillStyle = 'rgba(34,25,39,0.12)';
        ctx.fillRect(x + 16, y + h * 0.72, w - 32, 2);
      }

      function drawPixelTable(x, y, w, h, top) {
        ctx.fillStyle = 'rgba(25,18,24,0.28)'; ctx.fillRect(x + 5, y + h - 1, w, 8);
        ctx.fillStyle = '#503727';
        ctx.fillRect(x + 5, y + h - 3, 7, 11); ctx.fillRect(x + w - 12, y + h - 3, 7, 11);
        ctx.fillRect(x + 5, y + 3, w - 10, h - 6);
        ctx.fillStyle = top; ctx.fillRect(x, y, w, h - 4);
        ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(x + 4, y + 3, w - 8, 3);
        ctx.fillStyle = 'rgba(64,39,25,0.18)';
        ctx.fillRect(x + w * 0.24, y + h * 0.3, w * 0.2, 2);
        ctx.fillRect(x + w * 0.59, y + h * 0.67, w * 0.17, 2);
        ctx.fillStyle = '#f1dfb9';
        ctx.fillRect(x + w * 0.43, y + h * 0.38, 8, 5);
        ctx.fillStyle = '#cf6551';
        ctx.fillRect(x + w * 0.46, y + h * 0.42, 3, 4);
      }

      function drawPixelShelf(x, y, w, h) {
        ctx.fillStyle = 'rgba(25,18,24,0.28)'; ctx.fillRect(x + 4, y + h - 1, w, 8);
        ctx.fillStyle = '#422b20'; ctx.fillRect(x, y, w, h);
        var bookColors = ['#c74e42', '#4674aa', '#4b9153', '#d4a444', '#875caa'];
        for (var row = 0; row < 2; row++) {
          ctx.fillStyle = '#b88350'; ctx.fillRect(x + 4, y + 4 + row * (h / 2), w - 8, 3);
          for (var book = 0; book < 7; book++) {
            ctx.fillStyle = bookColors[(book + row * 2) % bookColors.length];
            var bookX = x + 7 + book * ((w - 18) / 7);
            var bookY = y + 7 + row * (h / 2);
            ctx.fillRect(bookX, bookY, 7, h / 2 - 8);
            ctx.fillStyle = 'rgba(255,255,255,0.34)';
            ctx.fillRect(bookX + 1, bookY + 2, 2, h / 2 - 13);
            ctx.fillStyle = '#e5c675';
            ctx.fillRect(bookX + 1, bookY + h / 2 - 11, 4, 2);
          }
        }
      }

      function drawPixelPlant(x, y) {
        ctx.fillStyle = 'rgba(25,18,24,0.25)'; ctx.fillRect(x - 14, y + 10, 32, 6);
        ctx.fillStyle = '#b95d45'; ctx.fillRect(x - 10, y, 24, 12);
        ctx.fillStyle = '#e58a5d'; ctx.fillRect(x - 7, y + 2, 18, 3);
        ctx.fillStyle = '#347c48';
        ctx.fillRect(x - 4, y - 12, 12, 12); ctx.fillRect(x - 12, y - 7, 10, 9);
        ctx.fillRect(x + 6, y - 8, 10, 10); ctx.fillRect(x, y - 19, 7, 10);
        ctx.fillStyle = '#67ad57'; ctx.fillRect(x - 1, y - 15, 4, 5);
        ctx.fillStyle = '#91cc65';
        ctx.fillRect(x - 2, y - 11, 3, 6); ctx.fillRect(x - 10, y - 6, 4, 3);
        ctx.fillRect(x + 8, y - 7, 4, 3); ctx.fillRect(x + 1, y - 18, 3, 4);
        ctx.fillStyle = '#f3d28a'; ctx.fillRect(x - 5, y + 3, 3, 2); ctx.fillRect(x + 6, y + 3, 3, 2);
      }

      function drawPixelChair(x, y, color) {
        ctx.fillStyle = 'rgba(25,18,24,0.25)'; ctx.fillRect(x - 20, y + 18, 42, 6);
        ctx.fillStyle = '#4a3125'; ctx.fillRect(x - 18, y - 17, 36, 22);
        ctx.fillStyle = color; ctx.fillRect(x - 14, y - 13, 28, 13);
        ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(x - 11, y - 11, 9, 3);
        ctx.fillStyle = '#503727'; ctx.fillRect(x - 21, y + 1, 42, 19);
        ctx.fillStyle = color; ctx.fillRect(x - 17, y + 3, 34, 13);
        ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(x - 13, y + 5, 10, 2);
        ctx.fillStyle = '#4a3125';
        ctx.fillRect(x - 15, y + 18, 5, 7); ctx.fillRect(x + 10, y + 18, 5, 7);
      }

      function drawRunShoeSculpture(x, y) {
        ctx.fillStyle = 'rgba(25,18,24,0.3)'; ctx.fillRect(x - 38, y + 30, 76, 8);
        ctx.fillStyle = '#4a3125'; ctx.fillRect(x - 32, y + 12, 64, 18);
        ctx.fillStyle = '#b88350'; ctx.fillRect(x - 27, y + 16, 54, 7);
        ctx.fillStyle = '#075878';
        ctx.beginPath();
        ctx.moveTo(x - 27, y + 8); ctx.lineTo(x - 23, y - 10); ctx.lineTo(x - 6, y - 8);
        ctx.lineTo(x + 3, y + 3); ctx.lineTo(x + 25, y + 8); ctx.lineTo(x + 29, y + 15);
        ctx.lineTo(x - 28, y + 15); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#a4cf2a'; ctx.fillRect(x - 17, y - 6, 15, 5);
        ctx.fillRect(x - 3, y - 1, 7, 5); ctx.fillRect(x + 6, y + 4, 16, 4);
        ctx.fillStyle = '#f4f5ed';
        ctx.fillRect(x - 18, y - 1, 12, 2); ctx.fillRect(x - 15, y + 3, 12, 2);
        ctx.fillRect(x - 12, y + 7, 12, 2); ctx.fillRect(x - 27, y + 12, 56, 3);
      }

      function drawRunTrophy(x, y) {
        ctx.save();
        ctx.fillStyle = 'rgba(25,18,24,0.3)'; ctx.fillRect(x - 28, y + 43, 56, 7);
        ctx.strokeStyle = '#d5a735'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(x - 17, y - 4, 13, -Math.PI / 2, Math.PI / 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + 17, y - 4, 13, Math.PI / 2, -Math.PI / 2); ctx.stroke();
        ctx.fillStyle = '#e4bd4b';
        ctx.beginPath();
        ctx.moveTo(x - 22, y - 19); ctx.lineTo(x + 22, y - 19); ctx.lineTo(x + 17, y + 7);
        ctx.lineTo(x + 8, y + 16); ctx.lineTo(x - 8, y + 16); ctx.lineTo(x - 17, y + 7);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff0a8'; ctx.fillRect(x - 15, y - 14, 6, 15);
        ctx.fillStyle = '#d5a735'; ctx.fillRect(x - 5, y + 15, 10, 13);
        ctx.fillRect(x - 17, y + 27, 34, 6); ctx.fillRect(x - 23, y + 33, 46, 7);
        ctx.fillStyle = '#075878'; ctx.beginPath(); ctx.arc(x, y - 1, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#a4cf2a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('50', x, y);
        ctx.fillStyle = '#f4f5ed'; ctx.font = 'bold 7px sans-serif'; ctx.fillText('RUNS', x, y + 7);
        ctx.restore();
      }

      function drawRunWaterStation(x, y) {
        drawPixelTable(x - 34, y, 68, 25, '#075878');
        ctx.fillStyle = '#a4cf2a'; ctx.fillRect(x - 28, y - 5, 56, 4);
        ctx.fillStyle = '#d9f3f3';
        ctx.fillRect(x - 21, y - 24, 12, 20); ctx.fillRect(x + 8, y - 24, 12, 20);
        ctx.fillStyle = '#49a8c2';
        ctx.fillRect(x - 18, y - 18, 6, 11); ctx.fillRect(x + 11, y - 18, 6, 11);
        ctx.fillStyle = '#f4f5ed'; ctx.fillRect(x - 19, y - 27, 8, 4); ctx.fillRect(x + 10, y - 27, 8, 4);
        ctx.fillStyle = '#a4cf2a'; ctx.fillRect(x - 4, y - 16, 8, 8);
      }

      function drawRunTreadmill(x, y) {
        ctx.fillStyle = 'rgba(25,18,24,0.3)'; ctx.fillRect(x - 43, y + 28, 88, 7);
        ctx.fillStyle = '#4a3125'; ctx.fillRect(x - 31, y + 12, 8, 19); ctx.fillRect(x + 26, y + 12, 8, 19);
        ctx.fillStyle = '#252b35'; ctx.fillRect(x - 40, y + 3, 78, 12);
        ctx.fillStyle = '#606c70'; ctx.fillRect(x - 35, y + 5, 67, 6);
        ctx.fillStyle = '#a4cf2a'; ctx.fillRect(x - 28, y + 6, 10, 3);
        ctx.fillRect(x - 12, y + 6, 10, 3); ctx.fillRect(x + 4, y + 6, 10, 3);
        ctx.fillStyle = '#4a3125';
        ctx.fillRect(x - 31, y - 30, 6, 38); ctx.fillRect(x + 25, y - 30, 6, 38);
        ctx.fillRect(x - 31, y - 31, 62, 6);
        ctx.fillStyle = '#075878'; ctx.fillRect(x + 17, y - 44, 24, 16);
        ctx.fillStyle = '#a4cf2a'; ctx.fillRect(x + 21, y - 40, 16, 5);
        ctx.fillStyle = '#f4f5ed'; ctx.fillRect(x + 22, y - 32, 4, 2); ctx.fillRect(x + 30, y - 32, 4, 2);
      }

      function drawRunFoodTable(x, y) {
        drawPixelTable(x - 46, y, 92, 28, '#a8794b');
        ctx.fillStyle = '#d9f3f3'; ctx.fillRect(x - 35, y - 22, 11, 21);
        ctx.fillStyle = '#49a8c2'; ctx.fillRect(x - 32, y - 16, 5, 13);
        ctx.fillStyle = '#f2c84b'; ctx.fillRect(x - 13, y - 15, 22, 10);
        ctx.fillRect(x - 16, y - 12, 5, 5); ctx.fillRect(x + 7, y - 12, 5, 5);
        ctx.fillStyle = '#c94a3d'; ctx.fillRect(x + 22, y - 14, 13, 13);
        ctx.fillStyle = '#4c8b47'; ctx.fillRect(x + 26, y - 19, 5, 6);
        ctx.fillStyle = '#f4f5ed'; ctx.fillRect(x - 41, y - 26, 24, 3);
      }

      function drawRunRouteBoard(x, y) {
        ctx.fillStyle = '#4a3125'; ctx.fillRect(x - 35, y - 42, 70, 56);
        ctx.fillStyle = '#e9dfbd'; ctx.fillRect(x - 30, y - 37, 60, 46);
        ctx.fillStyle = '#075878'; ctx.fillRect(x - 24, y - 30, 48, 7);
        ctx.save();
        ctx.fillStyle = '#a4cf2a'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('LAUFPLAN', x, y - 26);
        ctx.restore();
        ctx.fillStyle = '#d95b4c'; ctx.fillRect(x - 20, y - 12, 7, 7);
        ctx.fillStyle = '#e5ad3b'; ctx.fillRect(x - 5, y - 2, 7, 7);
        ctx.fillStyle = '#4f86e0'; ctx.fillRect(x + 11, y - 16, 7, 7);
        ctx.strokeStyle = '#075878'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x - 17, y - 9); ctx.lineTo(x - 2, y + 1); ctx.lineTo(x + 14, y - 13); ctx.stroke();
        ctx.fillStyle = '#4a3125'; ctx.fillRect(x - 3, y + 14, 6, 26);
        ctx.fillRect(x - 20, y + 38, 40, 6);
      }

      function drawRunRollers(x, y) {
        ctx.fillStyle = 'rgba(25,18,24,0.25)'; ctx.fillRect(x - 40, y + 22, 80, 6);
        ctx.fillStyle = '#075878'; ctx.fillRect(x - 34, y + 4, 48, 14);
        ctx.fillStyle = '#a4cf2a'; ctx.fillRect(x - 29, y + 8, 38, 3);
        ctx.fillStyle = '#d95b4c'; ctx.fillRect(x - 15, y - 17, 16, 22);
        ctx.fillStyle = '#f4f5ed'; ctx.fillRect(x - 11, y - 13, 8, 3); ctx.fillRect(x - 11, y - 5, 8, 3);
        ctx.fillStyle = '#4f86e0'; ctx.fillRect(x + 7, y - 12, 27, 13);
        ctx.fillStyle = '#9bc6ec'; ctx.fillRect(x + 12, y - 9, 16, 4);
        ctx.fillStyle = '#e4bd4b'; ctx.fillRect(x + 20, y - 22, 10, 10);
      }

      function drawRunFinishArch(x, y) {
        ctx.fillStyle = '#075878'; ctx.fillRect(x - 37, y - 38, 9, 76); ctx.fillRect(x + 28, y - 38, 9, 76);
        ctx.fillStyle = '#a4cf2a'; ctx.fillRect(x - 37, y - 38, 74, 14);
        ctx.fillStyle = '#f4f5ed'; ctx.fillRect(x - 27, y - 35, 10, 8); ctx.fillRect(x - 7, y - 35, 10, 8);
        ctx.fillRect(x + 13, y - 35, 10, 8);
        ctx.fillStyle = '#d5a735'; ctx.fillRect(x - 19, y - 19, 38, 15);
        ctx.save();
        ctx.fillStyle = '#075878'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('ZIEL', x, y - 11);
        ctx.restore();
        ctx.fillStyle = '#f4f5ed';
        for (var square = 0; square < 4; square++) {
          ctx.fillRect(x - 25 + square * 13, y + 29, 7, 7);
          if (square % 2 === 0) ctx.fillRect(x - 12 + square * 13, y + 22, 7, 7);
        }
      }

      function drawRunMedalRack(x, y) {
        ctx.fillStyle = '#4a3125'; ctx.fillRect(x - 37, y - 25, 74, 8);
        ctx.fillRect(x - 32, y - 17, 5, 49); ctx.fillRect(x + 27, y - 17, 5, 49);
        ctx.fillStyle = '#d95b4c'; ctx.fillRect(x - 22, y - 17, 6, 20);
        ctx.fillStyle = '#4f86e0'; ctx.fillRect(x - 3, y - 17, 6, 20);
        ctx.fillStyle = '#a4cf2a'; ctx.fillRect(x + 16, y - 17, 6, 20);
        ctx.fillStyle = '#e4bd4b';
        ctx.beginPath(); ctx.arc(x - 19, y + 7, 9, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x, y + 7, 9, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x + 19, y + 7, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff0a8'; ctx.fillRect(x - 22, y + 4, 6, 3); ctx.fillRect(x - 3, y + 4, 6, 3);
        ctx.fillRect(x + 16, y + 4, 6, 3);
      }

      function drawRobot(x, y, scale, type, time) {
        ctx.save();
        ctx.translate(x, y + Math.sin(time / 500 + x) * 1.5);
        ctx.scale(scale, scale);
        ctx.fillStyle = 'rgba(18,25,31,0.3)';
        ctx.beginPath();
        ctx.ellipse(0, 4, type === 'vacuum' ? 24 : 19, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        if (type === 'humanoid') {
          ctx.fillStyle = '#243640'; ctx.fillRect(-5, -52, 10, 9);
          ctx.fillStyle = '#59d8dc'; ctx.fillRect(-2, -55, 4, 4);
          ctx.fillStyle = '#b6cbd0'; ctx.fillRect(-13, -44, 26, 23);
          ctx.fillStyle = '#405b66'; ctx.fillRect(-10, -40, 20, 15);
          ctx.fillStyle = '#172b36'; ctx.fillRect(-7, -35, 5, 5); ctx.fillRect(2, -35, 5, 5);
          ctx.fillStyle = '#8df7e5'; ctx.fillRect(-6, -34, 3, 3); ctx.fillRect(3, -34, 3, 3);
          ctx.fillStyle = '#8faeb7'; ctx.fillRect(-14, -18, 28, 21);
          ctx.fillStyle = '#59d8dc'; ctx.fillRect(-5, -13, 10, 5);
          ctx.fillStyle = '#b6cbd0';
          ctx.fillRect(-22, -17, 7, 20); ctx.fillRect(15, -17, 7, 20);
          ctx.fillRect(-11, 3, 8, 16); ctx.fillRect(3, 3, 8, 16);
          ctx.fillStyle = '#405b66'; ctx.fillRect(-13, 17, 12, 4); ctx.fillRect(1, 17, 12, 4);
          ctx.fillStyle = '#59d8dc'; ctx.fillRect(-24, 0, 11, 4); ctx.fillRect(13, 0, 11, 4);
        } else if (type === 'quadruped') {
          ctx.fillStyle = '#506875'; ctx.fillRect(-20, -21, 39, 19);
          ctx.fillStyle = '#b6cbd0'; ctx.fillRect(-17, -18, 31, 13);
          ctx.fillStyle = '#59d8dc'; ctx.fillRect(-6, -16, 10, 4);
          ctx.fillStyle = '#718c96';
          ctx.fillRect(-17, -3, 6, 17); ctx.fillRect(-8, -3, 6, 17);
          ctx.fillRect(7, -3, 6, 17); ctx.fillRect(16, -3, 6, 17);
          ctx.fillStyle = '#405b66';
          ctx.fillRect(-19, 11, 10, 4); ctx.fillRect(-10, 11, 10, 4);
          ctx.fillRect(5, 11, 10, 4); ctx.fillRect(14, 11, 10, 4);
          ctx.fillStyle = '#a9c1c8'; ctx.fillRect(12, -30, 16, 15);
          ctx.fillStyle = '#172b36'; ctx.fillRect(21, -26, 3, 3);
          ctx.fillStyle = '#8df7e5'; ctx.fillRect(22, -26, 2, 2);
          ctx.fillStyle = '#59d8dc'; ctx.fillRect(-24, -19, 7, 3);
        } else if (type === 'vacuum') {
          ctx.fillStyle = '#243640'; ctx.beginPath(); ctx.arc(0, -5, 22, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#91aeb6'; ctx.beginPath(); ctx.arc(0, -8, 18, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#d0e1e2'; ctx.fillRect(-12, -18, 24, 5);
          ctx.fillStyle = '#59d8dc'; ctx.fillRect(-7, -6, 14, 4);
          ctx.fillStyle = '#405b66'; ctx.fillRect(-8, -2, 16, 5);
          ctx.fillStyle = '#b6cbd0'; ctx.fillRect(-5, -25, 10, 5);
          ctx.fillStyle = '#8df7e5'; ctx.fillRect(-2, -24, 4, 2);
        } else {
          ctx.fillStyle = '#243640'; ctx.fillRect(-18, -5, 7, 15); ctx.fillRect(11, -5, 7, 15);
          ctx.fillStyle = '#101c22'; ctx.fillRect(-20, 5, 11, 8); ctx.fillRect(9, 5, 11, 8);
          ctx.fillStyle = '#829da5'; ctx.fillRect(-14, -35, 28, 33);
          ctx.fillStyle = '#b6cbd0'; ctx.fillRect(-11, -32, 22, 25);
          ctx.fillStyle = '#405b66'; ctx.fillRect(-9, -27, 18, 10);
          ctx.fillStyle = '#8df7e5'; ctx.fillRect(-6, -24, 4, 4); ctx.fillRect(3, -24, 4, 4);
          ctx.fillStyle = '#59d8dc'; ctx.fillRect(-4, -15, 8, 3);
          ctx.fillStyle = '#243640'; ctx.fillRect(-2, -43, 4, 8);
          ctx.fillStyle = '#59d8dc'; ctx.fillRect(-4, -45, 8, 4);
          ctx.fillStyle = '#59d8dc'; ctx.fillRect(-17, -1, 7, 4); ctx.fillRect(10, -1, 7, 4);
        }
        ctx.restore();
      }

      function drawRobotVisitors(ts, roomId) {
        var scale = Math.max(0.9, Math.min(1.35, viewW / 780));
        var types = ['humanoid', 'quadruped', 'vacuum', 'mobile'];
        var stations = [
          { x: 0.12, y: 0.51 },
          { x: 0.88, y: 0.51 },
          { x: 0.24, y: 0.71 },
          { x: 0.76, y: 0.71 }
        ];
        stations.forEach(function (station, index) {
          drawRobot(viewW * station.x, viewH * station.y, scale,
            types[(index + roomId - 1) % types.length], ts + index * 180);
        });
      }

      function drawRoomProps(r) {
        if (useStarWarsTheme || useSpaceTheme) return;
        var left = viewW * 0.18, right = viewW * 0.82, y = viewH * 0.68;
        if ([1, 2, 4, 6, 7, 12].indexOf(r.id) !== -1) {
          var seatColor = r.id === 2 ? '#a34a3a' : (r.id === 6 ? '#3e6e4a' : '#76513b');
          drawPixelChair(left, y, seatColor);
          drawPixelChair(right, y, seatColor);
        } else if (r.id === 3) {
          drawPixelFurniture(left - 24, y - 27, 48, 55, '#c69461', '#62442e');
          ctx.fillStyle = '#e8d2a8'; ctx.fillRect(left - 14, y - 16, 10, 25);
          ctx.fillRect(left + 4, y - 16, 10, 25);
          drawPixelFurniture(right - 24, y - 27, 48, 55, '#71929b', '#3e6069');
          ctx.fillStyle = '#d5e6e3'; ctx.fillRect(right - 15, y - 15, 30, 23);
        } else if (r.id === 5) {
          drawPixelFurniture(left - 27, y - 23, 54, 46, '#9c6a43', '#593a2c');
          ctx.fillStyle = '#e8c474'; ctx.fillRect(left - 8, y - 10, 16, 12);
          ctx.fillStyle = '#4f86e0'; ctx.fillRect(left + 11, y - 4, 13, 13);
          drawPixelChair(right, y, '#a975c2');
        } else if (r.id === 8) {
          drawPixelFurniture(left - 22, y - 24, 44, 48, '#6b8790', '#405962');
          ctx.fillStyle = '#e8eee5'; ctx.fillRect(left - 14, y - 16, 28, 6);
          ctx.fillRect(left - 14, y - 5, 28, 6);
          drawPixelFurniture(right - 22, y - 24, 44, 48, '#c49a67', '#715137');
          ctx.fillStyle = '#f0dfc2'; ctx.fillRect(right - 14, y - 16, 28, 7);
        } else if (r.id === 9) {
          drawPixelPlant(left, y - 2);
          drawPixelPlant(right, y - 2);
        } else if (r.id === 10) {
          drawPixelTable(left - 23, y - 17, 46, 34, '#947440');
          drawPixelFurniture(right - 21, y - 24, 42, 48, '#6c547e', '#40334f');
          ctx.fillStyle = '#d8c17b'; ctx.fillRect(right - 13, y - 16, 26, 6);
        } else if (r.id === 11) {
          drawPixelChair(left, y, '#5b78a1');
          drawPixelFurniture(right - 24, y - 26, 48, 53, '#8f6544', '#503727');
          ctx.fillStyle = '#d95b4c'; ctx.fillRect(right - 16, y - 18, 8, 9);
          ctx.fillStyle = '#4f86e0'; ctx.fillRect(right - 4, y - 18, 8, 9);
          ctx.fillStyle = '#f5cb42'; ctx.fillRect(right + 8, y - 18, 8, 9);
        }
      }

      function drawAstromech(x, y, scale, color) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.fillStyle = 'rgba(10,15,26,0.3)'; ctx.fillRect(-23, 14, 48, 7);
        ctx.fillStyle = '#243247'; ctx.fillRect(-21, -4, 42, 22);
        ctx.fillStyle = color; ctx.fillRect(-18, -2, 36, 17);
        ctx.fillStyle = '#14243d'; ctx.fillRect(-13, -20, 26, 18);
        ctx.fillStyle = '#c9d8e8'; ctx.fillRect(-10, -17, 20, 13);
        ctx.fillStyle = '#70cfff'; ctx.fillRect(-6, -14, 5, 5); ctx.fillRect(3, -14, 4, 4);
        ctx.fillStyle = '#526b8a'; ctx.fillRect(-26, 2, 7, 11); ctx.fillRect(19, 2, 7, 11);
        ctx.fillStyle = '#f3c95a'; ctx.fillRect(-13, 2, 6, 5); ctx.fillRect(7, 6, 7, 4);
        ctx.fillStyle = '#243247'; ctx.fillRect(-13, 17, 8, 5); ctx.fillRect(5, 17, 8, 5);
        ctx.restore();
      }

      function drawStarfighter(x, y, scale) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.fillStyle = 'rgba(10,15,26,0.35)'; ctx.fillRect(-76, 24, 152, 9);
        ctx.fillStyle = '#71859c';
        ctx.beginPath();
        ctx.moveTo(-68, -7); ctx.lineTo(-27, -15); ctx.lineTo(-11, -7);
        ctx.lineTo(57, -26); ctx.lineTo(67, -19); ctx.lineTo(22, 0);
        ctx.lineTo(67, 19); ctx.lineTo(57, 26); ctx.lineTo(-11, 7);
        ctx.lineTo(-27, 15); ctx.lineTo(-68, 7); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#b9cad9';
        ctx.beginPath();
        ctx.moveTo(-46, -5); ctx.lineTo(-18, -11); ctx.lineTo(44, -14);
        ctx.lineTo(59, -8); ctx.lineTo(17, 0); ctx.lineTo(59, 8);
        ctx.lineTo(44, 14); ctx.lineTo(-18, 11); ctx.lineTo(-46, 5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#29466b'; ctx.fillRect(-11, -8, 24, 16);
        ctx.fillStyle = '#77d9ff'; ctx.fillRect(-6, -6, 13, 7);
        ctx.fillStyle = '#f3c95a'; ctx.fillRect(-68, -6, 4, 3); ctx.fillRect(-68, 3, 4, 3);
        ctx.restore();
      }

      function drawHolocron(x, y, size) {
        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = '#67cfff';
        ctx.beginPath(); ctx.arc(x, y, size * 1.25, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#294a7d';
        ctx.beginPath();
        ctx.moveTo(x, y - size); ctx.lineTo(x + size, y - size * 0.35);
        ctx.lineTo(x + size, y + size * 0.55); ctx.lineTo(x, y + size);
        ctx.lineTo(x - size, y + size * 0.55); ctx.lineTo(x - size, y - size * 0.35);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#78dcff';
        ctx.beginPath();
        ctx.moveTo(x, y - size * 0.68); ctx.lineTo(x + size * 0.68, y - size * 0.25);
        ctx.lineTo(x + size * 0.68, y + size * 0.38); ctx.lineTo(x, y + size * 0.7);
        ctx.lineTo(x - size * 0.68, y + size * 0.38); ctx.lineTo(x - size * 0.68, y - size * 0.25);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e8fbff'; ctx.fillRect(x - 2, y - size * 0.35, 4, size * 0.7);
        ctx.restore();
      }

      function drawStarWarsRoomProps(r, ts) {
        var cx = viewW * 0.5, cy = viewH * 0.39;
        if (r.id === 1) {
          drawPixelFurniture(viewW * 0.15, cy + 12, 92, 70, '#8b5b39', '#473325');
          ctx.fillStyle = '#d5a35d'; ctx.fillRect(viewW * 0.17, cy + 23, 24, 9);
          ctx.fillStyle = '#6e492f'; ctx.fillRect(viewW * 0.2, cy + 30, 8, 18);
          drawStarfighter(cx, cy + 58, 1.05);
          drawAstromech(viewW * 0.81, cy + 76, 0.82, '#d8b56c');
        } else if (r.id === 2) {
          drawPixelFurniture(cx - 126, cy + 40, 252, 42, '#374c69', '#1a2940');
          ctx.fillStyle = '#70cfff'; ctx.fillRect(cx - 102, cy + 50, 6, 22);
          ctx.fillStyle = '#ff625f'; ctx.fillRect(cx - 47, cy + 43, 6, 29);
          ctx.fillStyle = '#62f2a7'; ctx.fillRect(cx + 10, cy + 48, 6, 24);
          ctx.fillStyle = '#f3c95a'; ctx.fillRect(cx + 66, cy + 45, 6, 27);
          drawPixelChair(viewW * 0.21, cy + 88, '#586d91');
          drawPixelChair(viewW * 0.79, cy + 88, '#586d91');
          ctx.fillStyle = '#1b2a42'; ctx.fillRect(cx - 44, cy + 2, 88, 26);
          ctx.strokeStyle = '#70cfff'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(cx, cy + 13, 19 + Math.sin(ts / 280) * 2, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = '#eef8ff'; ctx.fillRect(cx - 3, cy + 10, 6, 6);
        } else if (r.id === 3) {
          drawPixelTable(cx - 151, cy + 42, 302, 47, '#754b3a');
          drawPixelChair(viewW * 0.27, cy + 104, '#7b5263');
          drawPixelChair(viewW * 0.5, cy + 104, '#7b5263');
          drawPixelChair(viewW * 0.73, cy + 104, '#7b5263');
          ['#55d8ff', '#d988ff', '#ffc95a', '#f36b64', '#8de5a0'].forEach(function (color, i) {
            ctx.fillStyle = '#26344b'; ctx.fillRect(cx - 104 + i * 49, cy + 14, 17, 25);
            ctx.fillStyle = color; ctx.fillRect(cx - 100 + i * 49, cy + 8, 9, 9);
            ctx.fillRect(cx - 97 + i * 49, cy + 5, 3, 4);
          });
          ctx.fillStyle = '#75dbff'; ctx.fillRect(cx - 146, cy + 34, 292, 4);
        } else if (r.id === 4) {
          drawPixelTable(cx - 137, cy + 32, 274, 82, '#334c6c');
          ctx.fillStyle = 'rgba(76,196,255,0.34)'; ctx.fillRect(cx - 113, cy + 45, 226, 50);
          ctx.strokeStyle = '#80e5ff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(cx, cy + 69, 27, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx - 76, cy + 88); ctx.lineTo(cx - 29, cy + 53); ctx.lineTo(cx + 18, cy + 83); ctx.stroke();
          ctx.fillStyle = '#ff6b68'; ctx.fillRect(cx - 78, cy + 85, 6, 6);
          ctx.fillStyle = '#ffe079'; ctx.fillRect(cx + 48, cy + 57, 6, 6);
          drawPixelFurniture(viewW * 0.17, cy + 51, 49, 58, '#655344', '#352b27');
          drawPixelFurniture(viewW * 0.83 - 49, cy + 51, 49, 58, '#655344', '#352b27');
        } else if (r.id === 5) {
          drawPixelFurniture(viewW * 0.15, cy + 42, 74, 66, '#394c68', '#1c2b42');
          drawPixelFurniture(viewW * 0.78, cy + 42, 70, 66, '#394c68', '#1c2b42');
          drawStarfighter(cx, cy + 59, 1.25);
          ctx.fillStyle = '#66d6ff'; ctx.fillRect(cx - 67, cy + 88, 16, 4); ctx.fillRect(cx + 51, cy + 88, 16, 4);
          ctx.fillStyle = '#f1c95a'; ctx.fillRect(cx - 7, cy + 92, 14, 4);
        } else if (r.id === 6) {
          drawPixelShelf(viewW * 0.11, cy + 4, 96, 137);
          drawPixelShelf(viewW * 0.79, cy + 4, 96, 137);
          drawPixelFurniture(cx - 84, cy + 70, 168, 38, '#344969', '#1a2941');
          drawHolocron(cx, cy + 55, 22);
          drawHolocron(viewW * 0.19, cy + 27, 11);
          drawHolocron(viewW * 0.81, cy + 27, 11);
        } else if (r.id === 7) {
          drawPixelTable(cx - 148, cy + 48, 296, 48, '#505c6e');
          ctx.fillStyle = '#18283d'; ctx.fillRect(cx - 125, cy + 12, 250, 33);
          for (var tool = 0; tool < 6; tool++) {
            ctx.fillStyle = ['#f3c95a', '#6bdcff', '#d783ff'][tool % 3];
            ctx.fillRect(cx - 100 + tool * 38, cy + 20, 18, 5);
            ctx.fillRect(cx - 94 + tool * 38, cy + 16, 5, 14);
          }
          drawAstromech(viewW * 0.78, cy + 116, 0.72, '#d8b56c');
          drawPixelFurniture(viewW * 0.13, cy + 71, 52, 56, '#56463c', '#302a2a');
          ctx.fillStyle = '#70dfff'; ctx.fillRect(viewW * 0.145, cy + 82, 20, 5);
        } else if (r.id === 8) {
          drawPixelFurniture(cx - 166, cy + 23, 332, 81, '#2c3e5c', '#15243b');
          ctx.fillStyle = '#09172c'; ctx.fillRect(cx - 151, cy + 33, 302, 61);
          ctx.fillStyle = 'rgba(84,191,255,0.55)';
          ctx.beginPath(); ctx.arc(cx, cy + 64, 27, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#e8f4ff'; ctx.beginPath(); ctx.arc(cx, cy + 64, 8, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#dfbd70'; ctx.beginPath(); ctx.arc(cx - 43, cy + 55, 5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#b3d3ec'; ctx.beginPath(); ctx.arc(cx + 53, cy + 71, 7, 0, Math.PI * 2); ctx.fill();
          drawPixelFurniture(viewW * 0.15, cy + 63, 54, 73, '#5a6d82', '#2a3d55');
          ctx.fillStyle = '#68d5ff'; ctx.fillRect(viewW * 0.165, cy + 72, 27, 5);
        } else if (r.id === 9) {
          drawPixelPlant(viewW * 0.18, cy + 45);
          drawPixelPlant(viewW * 0.82, cy + 42);
          drawPixelPlant(viewW * 0.25, cy + 115);
          drawPixelPlant(viewW * 0.75, cy + 116);
          ctx.fillStyle = '#593e31'; ctx.fillRect(cx - 92, cy + 86, 184, 18);
          ctx.fillStyle = '#936342'; ctx.fillRect(cx - 86, cy + 79, 172, 14);
          ctx.fillStyle = '#ff9d3e'; ctx.beginPath(); ctx.moveTo(cx, cy + 82); ctx.lineTo(cx - 15, cy + 105); ctx.lineTo(cx + 15, cy + 105); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#ffe47b'; ctx.fillRect(cx - 4, cy + 91, 8, 11);
          drawPixelFurniture(viewW * 0.12, cy + 42, 57, 47, '#584537', '#322a25');
          ctx.fillStyle = '#bb594c'; ctx.fillRect(viewW * 0.145, cy + 53, 10, 6);
        } else if (r.id === 10) {
          ctx.fillStyle = '#141e30'; ctx.fillRect(cx - 116, cy + 5, 232, 142);
          ctx.strokeStyle = '#526a84'; ctx.lineWidth = 14;
          ctx.beginPath(); ctx.arc(cx, cy + 76, 82, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = '#67cfff'; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(cx, cy + 76, 62, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = '#111827'; ctx.fillRect(cx - 20, cy + 22, 40, 107);
          ctx.fillStyle = '#56cfff'; ctx.fillRect(cx - 9, cy + 32, 18, 86);
          ctx.fillStyle = '#d5e6ff'; ctx.fillRect(cx - 3, cy + 48, 6, 52);
          drawPixelFurniture(viewW * 0.13, cy + 75, 82, 55, '#3c4a5b', '#202d3e');
          drawPixelFurniture(viewW * 0.75, cy + 75, 82, 55, '#3c4a5b', '#202d3e');
          for (var warning = 0; warning < 4; warning++) {
            ctx.fillStyle = warning % 2 ? '#ff5c61' : '#ffd65c';
            ctx.fillRect(viewW * 0.145 + warning * 15, cy + 89, 8, 6);
            ctx.fillRect(viewW * 0.765 + warning * 15, cy + 89, 8, 6);
          }
        }
      }

      function drawSpacePlanet(x, y, radius, color, ringed) {
        ctx.save();
        ctx.fillStyle = 'rgba(86,204,255,0.12)';
        ctx.beginPath(); ctx.arc(x, y, radius * 1.35, 0, Math.PI * 2); ctx.fill();
        if (ringed) {
          ctx.strokeStyle = '#d7bd86'; ctx.lineWidth = Math.max(2, radius * 0.13);
          ctx.beginPath(); ctx.ellipse(x, y, radius * 1.5, radius * 0.45, -0.25, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.beginPath(); ctx.ellipse(x - radius * 0.28, y - radius * 0.3, radius * 0.3, radius * 0.16, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(19,35,55,0.25)';
        ctx.beginPath(); ctx.ellipse(x + radius * 0.25, y + radius * 0.32, radius * 0.42, radius * 0.12, -0.35, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      function drawSpaceRocket(x, y, scale) {
        ctx.save();
        ctx.translate(x, y); ctx.scale(scale, scale);
        ctx.fillStyle = 'rgba(10,18,30,0.3)'; ctx.fillRect(-28, 73, 56, 8);
        ctx.fillStyle = '#e6edf2';
        ctx.beginPath(); ctx.moveTo(0, -74); ctx.lineTo(22, -35); ctx.lineTo(19, 47); ctx.lineTo(-19, 47); ctx.lineTo(-22, -35); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#df7657'; ctx.beginPath(); ctx.moveTo(0, -74); ctx.lineTo(22, -35); ctx.lineTo(-22, -35); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#567e9d'; ctx.fillRect(-17, -29, 34, 8);
        ctx.fillStyle = '#a4dff0'; ctx.beginPath(); ctx.arc(0, -11, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#48728e'; ctx.fillRect(-16, 8, 32, 7);
        ctx.fillStyle = '#df7657';
        ctx.beginPath(); ctx.moveTo(-19, 25); ctx.lineTo(-38, 55); ctx.lineTo(-18, 48); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(19, 25); ctx.lineTo(38, 55); ctx.lineTo(18, 48); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f3c95a'; ctx.beginPath(); ctx.moveTo(-12, 47); ctx.lineTo(0, 76 + Math.sin(Date.now() / 120) * 3); ctx.lineTo(12, 47); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff0a1'; ctx.beginPath(); ctx.moveTo(-6, 48); ctx.lineTo(0, 65 + Math.sin(Date.now() / 120) * 2); ctx.lineTo(6, 48); ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      function drawTelescope(x, y, scale) {
        ctx.save();
        ctx.translate(x, y); ctx.scale(scale, scale);
        ctx.strokeStyle = '#e6edf2'; ctx.lineWidth = 13;
        ctx.beginPath(); ctx.moveTo(-37, -31); ctx.lineTo(28, -58); ctx.stroke();
        ctx.strokeStyle = '#81d9ef'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(-27, -35); ctx.lineTo(25, -56); ctx.stroke();
        ctx.fillStyle = '#df7657'; ctx.fillRect(19, -65, 16, 15);
        ctx.strokeStyle = '#8799a6'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(-4, -26); ctx.lineTo(-26, 22); ctx.moveTo(-4, -26); ctx.lineTo(20, 22);
        ctx.moveTo(-5, -24); ctx.lineTo(-4, 24); ctx.stroke();
        ctx.fillStyle = '#52697d'; ctx.fillRect(-32, 20, 56, 6);
        ctx.restore();
      }

      function drawSpaceRoomProps(r, ts) {
        var cx = viewW * 0.5, y = viewH * 0.39;
        if (r.id === 1) {
          drawPixelFurniture(viewW * 0.14, y + 49, 80, 66, '#66798a', '#35495c');
          drawPixelFurniture(viewW * 0.76, y + 48, 80, 66, '#66798a', '#35495c');
          drawSpaceRocket(cx, y + 58, 0.92);
          drawSpacePlanet(viewW * 0.2, y + 22, 18, '#bd8b69', false);
        } else if (r.id === 2) {
          drawPixelFurniture(cx - 147, y + 45, 294, 44, '#4b657d', '#263c52');
          for (var tank = 0; tank < 5; tank++) {
            var tankX = cx - 118 + tank * 56;
            ctx.fillStyle = '#e6edf2'; ctx.fillRect(tankX, y + 9 + tank % 2 * 7, 27, 38 + tank % 2 * 7);
            ctx.fillStyle = '#84d8e9'; ctx.fillRect(tankX + 5, y + 17 + tank % 2 * 7, 17, 7);
            ctx.fillStyle = '#df7657'; ctx.fillRect(tankX + 9, y + 5 + tank % 2 * 7, 9, 5);
            ctx.fillStyle = '#536b7d'; ctx.fillRect(tankX + 4, y + 47 + tank % 2 * 7, 19, 5);
          }
          ctx.fillStyle = '#f3c95a'; ctx.fillRect(cx - 134, y + 99, 268, 4);
        } else if (r.id === 3) {
          drawPixelTable(cx - 150, y + 49, 300, 50, '#607284');
          for (var ration = 0; ration < 5; ration++) {
            var rationX = cx - 115 + ration * 54;
            ctx.fillStyle = ['#d98d58', '#7bb69b', '#c4a4d6', '#e3c36c', '#7dc9dd'][ration];
            ctx.fillRect(rationX, y + 17, 32, 28);
            ctx.fillStyle = '#eef4f7'; ctx.fillRect(rationX + 5, y + 22, 22, 4);
            ctx.fillRect(rationX + 8, y + 31, 16, 3);
          }
          drawSpacePlanet(viewW * 0.16, y + 14, 17, '#7ab2c6', true);
        } else if (r.id === 4) {
          drawPixelTable(cx - 162, y + 37, 324, 76, '#344c68');
          ctx.fillStyle = '#0c1a2e'; ctx.fillRect(cx - 141, y + 49, 282, 50);
          ctx.strokeStyle = '#5dd7f1'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(cx - 116, y + 84); ctx.lineTo(cx - 62, y + 62); ctx.lineTo(cx - 12, y + 84); ctx.lineTo(cx + 46, y + 58); ctx.lineTo(cx + 103, y + 81); ctx.stroke();
          [[-116, 84], [-62, 62], [-12, 84], [46, 58], [103, 81]].forEach(function (point, i) {
            ctx.fillStyle = i % 2 ? '#f3c95a' : '#f1f8ff';
            ctx.beginPath(); ctx.arc(cx + point[0], y + point[1], 4, 0, Math.PI * 2); ctx.fill();
          });
        } else if (r.id === 5) {
          drawPixelFurniture(viewW * 0.13, y + 40, 84, 78, '#546c83', '#2d4258');
          drawPixelFurniture(viewW * 0.78, y + 40, 84, 78, '#546c83', '#2d4258');
          drawSpaceRocket(cx, y + 54, 1.1);
          ctx.fillStyle = '#8edcf0'; ctx.fillRect(cx - 115, y + 115, 230, 5);
          for (var part = 0; part < 6; part++) {
            ctx.fillStyle = part % 2 ? '#e6edf2' : '#df7657';
            ctx.fillRect(cx - 90 + part * 36, y + 103, 20, 11);
          }
        } else if (r.id === 6) {
          drawPixelShelf(viewW * 0.1, y + 4, 100, 145);
          drawPixelShelf(viewW * 0.8, y + 4, 100, 145);
          drawPixelTable(cx - 94, y + 65, 188, 44, '#3f5975');
          drawSpacePlanet(cx, y + 56, 21, '#6d99bc', true);
          ctx.fillStyle = '#edf5fa'; ctx.fillRect(cx - 56, y + 115, 38, 25);
          ctx.fillStyle = '#83cde1'; ctx.fillRect(cx - 49, y + 120, 24, 4);
        } else if (r.id === 7) {
          drawPixelTable(cx - 138, y + 59, 276, 45, '#53697d');
          drawTelescope(cx + 3, y + 35, 1.03);
          drawPixelFurniture(viewW * 0.14, y + 39, 68, 61, '#40586e', '#24394d');
          ctx.fillStyle = '#102339'; ctx.fillRect(viewW * 0.15, y + 48, 52, 33);
          ctx.fillStyle = '#55d7f0'; ctx.fillRect(viewW * 0.17, y + 58, 7, 5);
          ctx.fillStyle = '#f3c95a'; ctx.fillRect(viewW * 0.2, y + 71, 23, 3);
        } else if (r.id === 8) {
          drawPixelFurniture(cx - 165, y + 23, 330, 88, '#354b63', '#1d3046');
          ctx.fillStyle = '#07172b'; ctx.fillRect(cx - 150, y + 35, 300, 64);
          drawSpacePlanet(cx - 77, y + 66, 19, '#80b6c8', false);
          drawSpacePlanet(cx + 1, y + 62, 29, '#d3a36a', true);
          drawSpacePlanet(cx + 91, y + 70, 23, '#9a82bd', false);
          ctx.fillStyle = '#e7f2fa'; ctx.fillRect(cx - 133, y + 38, 6, 6);
          ctx.fillStyle = '#f3c95a'; ctx.fillRect(cx + 122, y + 85, 7, 7);
        } else if (r.id === 9) {
          drawSpacePlanet(viewW * 0.22, y + 49, 22, '#9a805e', false);
          drawSpacePlanet(viewW * 0.78, y + 46, 17, '#78b6bb', true);
          drawPixelPlant(viewW * 0.18, y + 126);
          drawPixelPlant(viewW * 0.82, y + 125);
          drawPixelTable(cx - 70, y + 72, 140, 43, '#52687b');
          for (var rock = 0; rock < 4; rock++) {
            ctx.fillStyle = ['#9b795c', '#6c8290', '#baa37c', '#718b99'][rock];
            ctx.beginPath(); ctx.arc(cx - 47 + rock * 31, y + 88 - (rock % 2) * 10, 9 + rock % 3 * 3, 0, Math.PI * 2); ctx.fill();
          }
        } else if (r.id === 10) {
          drawPixelFurniture(cx - 174, y + 16, 348, 112, '#364b62', '#1e3348');
          ctx.fillStyle = '#07172b'; ctx.fillRect(cx - 159, y + 27, 318, 87);
          drawTelescope(cx + 6, y + 105, 0.78);
          ctx.fillStyle = '#e8f4ff';
          for (var star = 0; star < 21; star++) {
            var starX = cx - 145 + (star * 67) % 290;
            var starY = y + 34 + (star * 37) % 73;
            ctx.fillRect(starX, starY, star % 5 === 0 ? 4 : 2, star % 5 === 0 ? 4 : 2);
          }
          drawSpacePlanet(viewW * 0.19, y + 8, 16, '#759cb5', true);
        } else if (r.id === 11) {
          drawPixelTable(cx - 150, y + 54, 300, 58, '#52677b');
          ['#ef8dac', '#74d5f1', '#b69bef', '#f3c95a', '#7de0b0'].forEach(function (color, i) {
            ctx.fillStyle = '#edf3f7'; ctx.fillRect(cx - 115 + i * 53, y + 19, 31, 35);
            ctx.fillStyle = color; ctx.beginPath(); ctx.arc(cx - 100 + i * 53, y + 34, 10 + Math.sin(ts / 300 + i) * 1.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(cx - 104 + i * 53, y + 28, 6, 3);
          });
          drawTelescope(viewW * 0.18, y + 117, 0.56);
        } else if (r.id === 12) {
          drawPixelFurniture(cx - 164, y + 25, 328, 102, '#3e536a', '#1c3046');
          ctx.fillStyle = '#08182b'; ctx.fillRect(cx - 147, y + 37, 294, 76);
          drawSpacePlanet(cx - 75, y + 78, 20, '#83b9cd', true);
          drawSpacePlanet(cx + 87, y + 67, 13, '#ca9d6b', false);
          drawSpaceRocket(cx, y + 75, 0.44);
          for (var control = 0; control < 5; control++) {
            ctx.fillStyle = control % 2 ? '#72d9ef' : '#e5a56e';
            ctx.fillRect(cx - 120 + control * 24, y + 120, 12, 4);
          }
        }
      }

      function drawCargoCrate(x, y, body, trim) {
        ctx.fillStyle = 'rgba(10,18,30,0.3)'; ctx.fillRect(x - 24, y + 2, 48, 6);
        ctx.fillStyle = '#172535'; ctx.fillRect(x - 22, y - 28, 44, 30);
        ctx.fillStyle = body; ctx.fillRect(x - 19, y - 26, 38, 24);
        ctx.fillStyle = trim;
        ctx.fillRect(x - 19, y - 26, 38, 3); ctx.fillRect(x - 19, y - 5, 38, 3);
        ctx.fillRect(x - 4, y - 23, 8, 18);
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.fillRect(x - 16, y - 21, 3, 10); ctx.fillRect(x + 13, y - 21, 3, 10);
        ctx.fillStyle = '#d7e3ea';
        ctx.fillRect(x - 16, y - 24, 3, 3); ctx.fillRect(x + 13, y - 24, 3, 3);
        ctx.fillRect(x - 16, y - 7, 3, 3); ctx.fillRect(x + 13, y - 7, 3, 3);
      }

      function drawOxygenCanister(x, y, color) {
        ctx.fillStyle = 'rgba(10,18,30,0.25)'; ctx.fillRect(x - 10, y + 2, 22, 5);
        ctx.fillStyle = '#25394d'; ctx.fillRect(x - 8, y - 27, 16, 29);
        ctx.fillStyle = color; ctx.fillRect(x - 6, y - 24, 12, 21);
        ctx.fillStyle = '#dfeaf0'; ctx.fillRect(x - 4, y - 28, 8, 4);
        ctx.fillStyle = '#68d7e9'; ctx.fillRect(x - 3, y - 18, 6, 6);
        ctx.fillStyle = '#f3c95a'; ctx.fillRect(x - 2, y - 9, 4, 3);
      }

      function drawChargingDock(x, y, accent) {
        ctx.fillStyle = 'rgba(10,18,30,0.3)'; ctx.fillRect(x - 27, y + 3, 54, 6);
        ctx.fillStyle = '#182a3a'; ctx.fillRect(x - 25, y - 15, 50, 18);
        ctx.fillStyle = '#354e61'; ctx.fillRect(x - 21, y - 12, 42, 12);
        ctx.fillStyle = accent; ctx.fillRect(x - 15, y - 7, 30, 3);
        ctx.fillStyle = '#9eeaf0'; ctx.fillRect(x - 19, y - 11, 4, 4); ctx.fillRect(x + 15, y - 11, 4, 4);
        ctx.fillStyle = '#f3c95a'; ctx.fillRect(x - 3, y - 2, 6, 3);
      }

      function drawRunningCone(x, y) {
        ctx.fillStyle = 'rgba(25,18,24,0.25)'; ctx.fillRect(x - 10, y + 2, 22, 5);
        ctx.fillStyle = '#d9533f';
        ctx.beginPath(); ctx.moveTo(x, y - 27); ctx.lineTo(x + 10, y); ctx.lineTo(x - 10, y); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f4f5ed'; ctx.fillRect(x - 6, y - 12, 12, 4);
        ctx.fillStyle = '#075878'; ctx.fillRect(x - 12, y, 24, 4);
      }

      function drawThemeAccentProps(r, ts) {
        var left = viewW * 0.09, right = viewW * 0.91, y = viewH * 0.82;
        if (useSpaceTheme) {
          drawCargoCrate(left, y, '#465c70', '#73d9ed');
          drawCargoCrate(right, y, '#465c70', '#73d9ed');
          drawOxygenCanister(left + 34, y, '#e1eaf0');
          drawOxygenCanister(right - 34, y, '#e1eaf0');
        } else if (useStarWarsTheme) {
          drawCargoCrate(left, y, '#554c3c', '#d2ad60');
          drawCargoCrate(right, y, '#554c3c', '#d2ad60');
          drawHolocron(left + 35, y - 27, 9);
          drawHolocron(right - 35, y - 27, 9);
        } else if (useRobotTheme) {
          drawChargingDock(left, y, '#59d8dc');
          drawChargingDock(right, y, '#59d8dc');
          ctx.fillStyle = '#8df7e5';
          ctx.fillRect(left - 4, y - 20, 8, 3); ctx.fillRect(right - 4, y - 20, 8, 3);
        } else if (use50RunsTheme) {
          drawRunningCone(left, y);
          drawRunningCone(right, y);
          drawRunWaterStation(viewW * 0.5, y - 1);
        } else {
          drawPixelTable(left - 20, y - 4, 40, 21, '#8a6347');
          drawPixelTable(right - 20, y - 4, 40, 21, '#8a6347');
          ctx.fillStyle = '#4c3b32'; ctx.fillRect(left - 4, y - 30, 8, 25);
          ctx.fillRect(right - 4, y - 30, 8, 25);
          ctx.fillStyle = '#f3d28a'; ctx.fillRect(left - 10, y - 37, 20, 8);
          ctx.fillRect(right - 10, y - 37, 20, 8);
          ctx.fillStyle = '#fff0bd'; ctx.fillRect(left - 5, y - 35, 10, 4);
          ctx.fillRect(right - 5, y - 35, 10, 4);
        }
      }

      function drawPixelRoom(r, ts) {
        var wallH = viewH * 0.20;
        ctx.fillStyle = useRobotTheme ? '#586d78' : (useStarWarsTheme || useSpaceTheme) ? '#111b2b' : r.floor;
        ctx.fillRect(0, 0, viewW, viewH);
        var floorStep = useSpaceTheme ? 96 : (r.id === 3 || r.id === 8 ? 40 : 48);
        var floorRowHeight = useSpaceTheme ? 48 : 32;
        for (var ty = wallH; ty < viewH; ty += floorRowHeight) {
          var offset = useSpaceTheme ? 0 : (Math.floor((ty - wallH) / floorRowHeight) % 2 ? floorStep / 2 : 0);
          for (var tx = -offset; tx < viewW; tx += floorStep) {
            ctx.fillStyle = (useStarWarsTheme || useSpaceTheme) ? 'rgba(128,181,226,0.09)' : 'rgba(255,255,255,0.055)';
            ctx.fillRect(tx + 2, ty + 2, floorStep - 4, floorRowHeight - 4);
            if (useSpaceTheme) {
              ctx.strokeStyle = 'rgba(133,179,213,0.18)'; ctx.lineWidth = 1;
              ctx.strokeRect(tx + 3, ty + 3, floorStep - 6, floorRowHeight - 6);
              ctx.fillStyle = 'rgba(102,215,241,0.42)';
              ctx.fillRect(tx + 7, ty + 5, 3, 2);
              ctx.fillRect(tx + floorStep - 11, ty + floorRowHeight - 9, 3, 2);
            } else {
              ctx.fillStyle = (useStarWarsTheme ? 'rgba(4,10,22,0.42)' : 'rgba(20,16,28,0.12)');
              ctx.fillRect(tx, ty + floorRowHeight - 2, floorStep, 2);
              ctx.fillStyle = 'rgba(54,34,24,0.12)';
              ctx.fillRect(tx + 8, ty + 10, 15, 2);
              ctx.fillRect(tx + 29, ty + 21, 11, 2);
              ctx.fillStyle = 'rgba(255,255,255,0.07)';
              ctx.fillRect(tx + 5, ty + 6, 2, 7); ctx.fillRect(tx + 34, ty + 17, 2, 7);
              ctx.fillStyle = 'rgba(40,28,20,0.1)';
              ctx.fillRect(tx + 17, ty + 26, 12, 2);
            }
          }
        }
        ctx.fillStyle = useRobotTheme ? '#263b49' : (useStarWarsTheme || useSpaceTheme) ? '#091326' : r.wall;
        ctx.fillRect(0, 0, viewW, wallH);
        ctx.fillStyle = (useStarWarsTheme || useSpaceTheme) ? 'rgba(132,172,219,0.08)' : 'rgba(255,255,255,0.09)';
        for (var panel = 0; panel < viewW; panel += 96) ctx.fillRect(panel + 4, 18, 82, wallH - 30);
        if (useRobotTheme) {
          ctx.fillStyle = '#59d8dc';
          ctx.fillRect(viewW * 0.07, wallH * 0.72, viewW * 0.18, 3);
          ctx.fillRect(viewW * 0.75, wallH * 0.72, viewW * 0.18, 3);
          for (var light = 0; light < 3; light++) {
            ctx.globalAlpha = 0.55 + Math.sin(ts / 280 + light) * 0.35;
            ctx.fillRect(viewW * 0.08 + light * 12, wallH * 0.4, 6, 6);
            ctx.fillRect(viewW * 0.9 - light * 12, wallH * 0.4, 6, 6);
          }
          ctx.globalAlpha = 1;
        } else if (useStarWarsTheme || useSpaceTheme) {
          ctx.fillStyle = '#243750';
          ctx.fillRect(viewW * 0.07, wallH * 0.73, viewW * 0.86, 7);
          ctx.fillStyle = '#70cfff';
          for (var consoleLight = 0; consoleLight < (useSpaceTheme ? 16 : 12); consoleLight++) {
            ctx.globalAlpha = 0.62 + Math.sin(ts / 240 + consoleLight) * 0.3;
            ctx.fillRect(viewW * 0.09 + consoleLight * viewW * 0.069, wallH * 0.74, 6, 4);
          }
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = (useStarWarsTheme || useSpaceTheme) ? '#26354a' : '#34251f';
        ctx.fillRect(0, wallH - 9, viewW, 13);
        ctx.fillStyle = (useStarWarsTheme || useSpaceTheme) ? '#51647b' : '#9b7048';
        ctx.fillRect(0, wallH + 4, viewW, 7);

        if (useSpaceTheme) {
          for (var spaceStar = 0; spaceStar < 46; spaceStar++) {
            var spaceX = ((spaceStar * 89 + r.id * 37) % 991) / 991 * viewW;
            var spaceY = ((spaceStar * 47 + r.id * 19) % 193) / 193 * (wallH * 0.86);
            ctx.fillStyle = spaceStar % 6 === 0 ? '#f3d982' : '#cbe9ff';
            ctx.fillRect(spaceX, spaceY, spaceStar % 6 === 0 ? 3 : 2, spaceStar % 6 === 0 ? 3 : 2);
          }
          [viewW * 0.17, viewW * 0.83].forEach(function (wx, windowIndex) {
            ctx.fillStyle = '#425b73'; ctx.fillRect(wx - 52, 18, 104, 72);
            ctx.fillStyle = '#07172b'; ctx.fillRect(wx - 45, 25, 90, 58);
            for (var vistaStar = 0; vistaStar < 9; vistaStar++) {
              ctx.fillStyle = vistaStar % 3 === 0 ? '#f3d982' : '#d6efff';
              ctx.fillRect(wx - 38 + (vistaStar * 19 + windowIndex * 13 + r.id * 7) % 76,
                31 + (vistaStar * 13 + r.id * 5) % 46, 2, 2);
            }
            if (r.id === 8 || r.id === 10) {
              drawSpacePlanet(wx + (windowIndex ? 8 : -8), 57, r.id === 8 ? 15 : 12,
                windowIndex ? '#7cb6c5' : '#bb9271', windowIndex === 0);
            } else if (r.id === 9) {
              ctx.fillStyle = '#486e4e'; ctx.fillRect(wx - 39, 61, 78, 20);
              ctx.fillStyle = '#8da56a'; ctx.fillRect(wx - 31, 51, 9, 20);
              ctx.fillRect(wx - 4, 45, 10, 26); ctx.fillRect(wx + 22, 53, 8, 18);
            } else if (r.id === 1 || r.id === 5) {
              drawSpaceRocket(wx, 55, 0.2);
            }
            ctx.strokeStyle = '#91a5b6'; ctx.lineWidth = 4;
            ctx.strokeRect(wx - 49, 21, 98, 65);
            ctx.fillStyle = '#52697d'; ctx.fillRect(wx - 52, 85, 104, 5);
          });
        } else if (useStarWarsTheme) {
          [viewW * 0.17, viewW * 0.83].forEach(function (wx, windowIndex) {
            ctx.fillStyle = '#28384d'; ctx.fillRect(wx - 49, 20, 98, 69);
            ctx.fillStyle = r.id === 9 ? '#234338' : r.id === 10 ? '#322935' : '#101d36';
            ctx.fillRect(wx - 42, 26, 84, 57);
            if (r.id === 9) {
              for (var tree = 0; tree < 5; tree++) {
                var treeX = wx - 36 + tree * 18;
                ctx.fillStyle = '#60452e'; ctx.fillRect(treeX + 6, 49 + (tree % 2) * 6, 4, 31);
                ctx.fillStyle = tree % 2 ? '#48734d' : '#648c54';
                ctx.fillRect(treeX, 35 + (tree % 2) * 5, 16, 21);
              }
            } else {
              for (var star = 0; star < 12; star++) {
                ctx.fillStyle = star % 4 === 0 ? '#8fcfff' : '#e5efff';
                ctx.fillRect(wx - 35 + (star * 23 + windowIndex * 11) % 70, 31 + (star * 17) % 45, 2, 2);
              }
              if (r.id === 10) {
                ctx.fillStyle = '#7b5d72';
                ctx.beginPath(); ctx.arc(wx, 54, 16, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#172032';
                ctx.beginPath(); ctx.arc(wx, 54, 10, 0, Math.PI * 2); ctx.fill();
              }
            }
            ctx.strokeStyle = '#60738d'; ctx.lineWidth = 4;
            ctx.strokeRect(wx - 45, 23, 90, 63);
            ctx.fillStyle = '#40536a'; ctx.fillRect(wx - 49, 86, 98, 5);
          });
          ctx.fillStyle = '#263952'; ctx.fillRect(viewW * 0.5 - 33, 27, 66, 51);
          ctx.fillStyle = '#13233a'; ctx.fillRect(viewW * 0.5 - 26, 33, 52, 38);
          ctx.fillStyle = '#70cfff';
          ctx.fillRect(viewW * 0.5 - 19, 40, 38, 3);
          ctx.fillRect(viewW * 0.5 - 12, 50, 24, 3);
          ctx.fillStyle = '#ffcb61'; ctx.fillRect(viewW * 0.5 - 4, 60, 8, 5);
        } else if (r.id !== 9 && r.id !== 10) {
          [viewW * 0.17, viewW * 0.83].forEach(function (wx) {
            ctx.fillStyle = '#543b2a'; ctx.fillRect(wx - 37, 22, 74, 65);
            ctx.fillStyle = '#82b6c5'; ctx.fillRect(wx - 31, 28, 62, 53);
            ctx.fillStyle = '#d9d09c'; ctx.fillRect(wx - 3, 28, 6, 53);
            ctx.fillRect(wx - 31, 52, 62, 5);
            ctx.fillStyle = '#ffe39a'; ctx.fillRect(wx - 27, 33, 10, 6);
            ctx.fillStyle = '#d4a66f'; ctx.fillRect(wx - 41, 84, 82, 7);
            ctx.fillStyle = '#563d32'; ctx.fillRect(wx - 39, 19, 4, 70); ctx.fillRect(wx + 35, 19, 4, 70);
            ctx.fillStyle = '#719072'; ctx.fillRect(wx - 47, 24, 8, 40); ctx.fillRect(wx + 39, 24, 8, 40);
            ctx.fillStyle = '#b78a54'; ctx.fillRect(wx - 48, 61, 10, 4); ctx.fillRect(wx + 38, 61, 10, 4);
          });
          ctx.fillStyle = '#6b4836'; ctx.fillRect(viewW * 0.5 - 34, 34, 68, 53);
          ctx.fillStyle = '#d4b77d'; ctx.fillRect(viewW * 0.5 - 29, 39, 58, 43);
          ctx.fillStyle = '#7da5ae'; ctx.fillRect(viewW * 0.5 - 25, 43, 50, 35);
          ctx.fillStyle = '#f3d48d'; ctx.fillRect(viewW * 0.5 - 7, 43, 4, 35);
          ctx.fillRect(viewW * 0.5 - 25, 58, 50, 4);
        } else if (r.id === 10) {
          ctx.fillStyle = '#10182f'; ctx.fillRect(viewW * 0.28, 20, viewW * 0.44, 72);
          for (var star = 0; star < 18; star++) {
            ctx.fillStyle = star % 3 === 0 ? '#ffe885' : '#fff';
            ctx.fillRect(viewW * 0.30 + (star * 47) % (viewW * 0.40), 27 + (star * 29) % 56, 3, 3);
          }
        }

        var rugX = viewW * 0.29, rugY = viewH * 0.46, rugW = viewW * 0.42, rugH = viewH * 0.25;
        ctx.fillStyle = useRobotTheme ? '#182c37' : (useStarWarsTheme || useSpaceTheme) ? '#26364a' : '#49362e';
        ctx.fillRect(rugX, rugY, rugW, rugH);
        ctx.fillStyle = useRobotTheme ? '#3c7880' : (useStarWarsTheme || useSpaceTheme) ? '#334963' : r.rug;
        ctx.fillRect(rugX + 5, rugY + 5, rugW - 10, rugH - 10);
        if (use50RunsTheme) {
          ctx.fillStyle = '#f4f5ed';
          for (var lane = 0; lane < 4; lane++) {
            var laneY = rugY + 17 + lane * 10;
            ctx.fillRect(rugX + 11, laneY, 13, 3);
            ctx.fillRect(rugX + rugW - 24, laneY, 13, 3);
          }
          for (var finish = 0; finish < 14; finish++) {
            ctx.fillStyle = finish % 2 ? '#f4f5ed' : '#075878';
            ctx.fillRect(rugX + 12 + finish * ((rugW - 24) / 14), rugY + rugH - 10, 8, 7);
          }
        }
        if (useStarWarsTheme || useSpaceTheme) {
          ctx.strokeStyle = '#6dcfff'; ctx.lineWidth = 3;
          ctx.strokeRect(rugX + 16, rugY + 16, rugW - 32, rugH - 32);
          ctx.fillStyle = 'rgba(109,207,255,0.55)';
          for (var padLight = 0; padLight < 8; padLight++) {
            var padX = rugX + 27 + padLight * ((rugW - 54) / 7);
            ctx.fillRect(padX, rugY + 10, 8, 3);
            ctx.fillRect(padX, rugY + rugH - 13, 8, 3);
          }
          ctx.fillStyle = '#6dcfff';
          ctx.fillRect(rugX + rugW * 0.5 - 3, rugY + 22, 6, rugH - 44);
        } else {
          ctx.fillStyle = 'rgba(255,255,255,0.18)';
          ctx.fillRect(rugX + 12, rugY + 12, rugW - 24, 3);
          ctx.fillRect(rugX + 12, rugY + rugH - 15, rugW - 24, 3);
          ctx.fillStyle = 'rgba(255,231,171,0.28)';
          for (var motif = 0; motif < 14; motif++) {
            var motifX = rugX + 20 + motif * ((rugW - 40) / 14);
            ctx.fillRect(motifX, rugY + rugH * 0.35, 4, 4);
            ctx.fillRect(motifX + 4, rugY + rugH * 0.35 + 4, 4, 4);
            ctx.fillRect(motifX, rugY + rugH * 0.35 + 8, 4, 4);
            ctx.fillRect(motifX + 4, rugY + rugH * 0.35 + 12, 4, 4);
          }
          ctx.fillStyle = '#e1bd77';
          for (var fringe = 0; fringe < 9; fringe++) {
            var fringeX = rugX + 12 + fringe * ((rugW - 24) / 9);
            ctx.fillRect(fringeX, rugY - 3, 3, 4);
            ctx.fillRect(fringeX, rugY + rugH - 1, 3, 4);
          }
        }

        var cx = viewW * 0.5, py = viewH * 0.32;
        if (useSpaceTheme) {
          drawSpaceRoomProps(r, ts);
        } else if (useStarWarsTheme) {
          drawStarWarsRoomProps(r, ts);
        } else if (r.id === 1) {
          drawPixelFurniture(cx - 152, py, 304, 78, '#b4443e', '#71312f');
          ctx.fillStyle = '#d56b54'; ctx.fillRect(cx - 137, py + 9, 122, 47); ctx.fillRect(cx + 15, py + 9, 122, 47);
          ctx.fillStyle = '#efc75d'; ctx.fillRect(cx - 82, py + 14, 42, 30);
          ctx.fillStyle = '#5684c5'; ctx.fillRect(cx + 39, py + 14, 42, 30);
          ctx.fillStyle = 'rgba(255,240,214,0.35)';
          ctx.fillRect(cx - 75, py + 19, 28, 3); ctx.fillRect(cx + 46, py + 19, 28, 3);
          ctx.fillStyle = '#8d3734'; ctx.fillRect(cx - 7, py + 10, 4, 47); ctx.fillRect(cx - 139, py + 59, 278, 4);
          drawPixelTable(cx - 63, py + 101, 126, 48, '#a8794b');
          ctx.fillStyle = '#f3d28a'; ctx.fillRect(cx - 9, py + 109, 18, 8);
          ctx.fillStyle = '#6b5840'; ctx.fillRect(cx - 6, py + 117, 12, 6);
        } else if (r.id === 2) {
          var fireplaceY = wallH - 2;
          ctx.fillStyle = '#56443b'; ctx.fillRect(cx - 78, fireplaceY - 15, 156, 38);
          ctx.fillStyle = '#765b4c'; ctx.fillRect(cx - 69, fireplaceY - 11, 138, 30);
          drawPixelFurniture(cx - 142, fireplaceY, 284, 128, '#817b76', '#403a38');
          ctx.fillStyle = '#2b2020'; ctx.fillRect(cx - 66, fireplaceY + 45, 132, 75);
          ctx.fillStyle = '#d85a2f'; ctx.fillRect(cx - 38, fireplaceY + 82 + Math.sin(ts / 140) * 3, 76, 31);
          ctx.fillStyle = '#ffd95d'; ctx.fillRect(cx - 22, fireplaceY + 94 + Math.sin(ts / 140) * 2, 44, 19);
          ctx.fillStyle = '#fff0c2';
          for (var candle = 0; candle < 4; candle++) {
            var candleX = cx - 104 + candle * 69;
            var candleH = 12 + (candle % 2) * 6;
            ctx.fillRect(candleX, fireplaceY + 7 - candleH, 5, candleH);
            ctx.fillStyle = '#ff9f1c'; ctx.fillRect(candleX, fireplaceY + 2 - candleH, 5, 5);
            ctx.fillStyle = '#fff0c2';
          }
        } else if (r.id === 3) {
          drawPixelFurniture(viewW * 0.12, py - 26, 70, 138, '#d8e8e8', '#71858a');
          ctx.fillStyle = '#8db7c1'; ctx.fillRect(viewW * 0.12 + 8, py + 13, 54, 5);
          drawPixelFurniture(viewW * 0.78, py - 18, 82, 128, '#9a6b43', '#553b2b');
          ctx.fillStyle = '#37343a'; ctx.fillRect(viewW * 0.78 + 14, py + 18, 54, 46);
          ctx.fillStyle = '#bd5948'; ctx.fillRect(viewW * 0.78 + 28, py - 11, 24, 20);
          ctx.fillStyle = '#f3d28a';
          ctx.fillRect(viewW * 0.78 + 19, py + 28, 5, 5); ctx.fillRect(viewW * 0.78 + 58, py + 28, 5, 5);
          ctx.fillStyle = '#e7dfce';
          for (var burner = 0; burner < 4; burner++) {
            ctx.fillRect(viewW * 0.78 + 20 + (burner % 2) * 25, py + 29 + Math.floor(burner / 2) * 23, 13, 2);
          }
          ctx.fillStyle = '#8f5c3d'; ctx.fillRect(viewW * 0.78 + 23, py - 6, 7, 7); ctx.fillRect(viewW * 0.78 + 48, py - 6, 7, 7);
          drawPixelTable(cx - 86, py + 92, 172, 52, '#e2d7c2');
          ctx.fillStyle = '#b85b4c';
          ctx.fillRect(cx - 65, py + 105, 15, 13); ctx.fillRect(cx + 50, py + 105, 15, 13);
          ctx.fillStyle = '#f2d580'; ctx.fillRect(cx - 60, py + 108, 5, 5); ctx.fillRect(cx + 55, py + 108, 5, 5);
        } else if (r.id === 4) {
          drawPixelTable(cx - 128, py + 40, 256, 82, '#95683f');
          ctx.fillStyle = '#f4e8ce'; ctx.fillRect(cx - 14, py + 63, 28, 32);
          ctx.fillStyle = '#c64d43'; ctx.fillRect(cx - 96, py + 54, 18, 9); ctx.fillRect(cx + 78, py + 54, 18, 9);
          ctx.fillStyle = '#7395bb'; ctx.fillRect(cx - 92, py + 70, 10, 10); ctx.fillRect(cx + 82, py + 70, 10, 10);
          ctx.fillStyle = '#f2d98e'; ctx.fillRect(cx - 4, py + 69, 8, 8);
          [[cx - 100, py + 17], [cx + 76, py + 17], [cx - 100, py + 132], [cx + 76, py + 132]].forEach(function (seat) {
            drawPixelFurniture(seat[0], seat[1], 42, 30, '#76513b', '#452f25');
          });
        } else if (r.id === 5) {
          drawPixelBed(cx - 111, py - 22, 222, 142, '#a975c2');
          drawPixelPlant(viewW * 0.19, py + 108);
          ctx.fillStyle = '#f3c95a'; ctx.fillRect(viewW * 0.75, py + 80, 27, 27);
          ctx.fillStyle = '#5684c5'; ctx.fillRect(viewW * 0.78, py + 92, 27, 27);
          ctx.fillStyle = '#f6e8c7'; ctx.fillRect(cx - 67, py - 12, 42, 19);
          ctx.fillStyle = '#6f4935'; ctx.fillRect(cx - 60, py - 8, 5, 5); ctx.fillRect(cx - 37, py - 8, 5, 5);
          ctx.fillStyle = '#b57c4b'; ctx.fillRect(cx - 57, py - 3, 20, 13);
          ctx.fillStyle = '#f4c1a0'; ctx.fillRect(cx - 53, py + 1, 3, 2); ctx.fillRect(cx - 43, py + 1, 3, 2);
        } else if (r.id === 6) {
          drawPixelShelf(viewW * 0.12, py - 27, 92, 142);
          drawPixelShelf(viewW * 0.79, py - 27, 92, 142);
          drawPixelTable(cx - 76, py + 48, 152, 58, '#855c3e');
          ctx.fillStyle = '#d9b45a'; ctx.fillRect(cx - 11, py + 64, 22, 18);
          ctx.fillStyle = '#f1e5c7'; ctx.fillRect(cx - 34, py + 57, 15, 12);
          ctx.fillStyle = '#8f5742'; ctx.fillRect(cx - 29, py + 60, 4, 7);
          ctx.fillStyle = '#b48351'; ctx.fillRect(cx + 30, py + 58, 7, 11);
        } else if (r.id === 7) {
          drawPixelFurniture(cx - 137, py + 8, 274, 82, '#252630', '#11151d');
          ctx.fillStyle = '#f4ead5'; ctx.fillRect(cx - 119, py + 65, 238, 20);
          for (var key = 0; key < 12; key++) {
            if (key % 3 !== 1) {
              ctx.fillStyle = '#24212a'; ctx.fillRect(cx - 108 + key * 19, py + 66, 8, 12);
              ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(cx - 107 + key * 19, py + 67, 2, 3);
            }
          }
          ctx.fillStyle = '#c89c59'; ctx.fillRect(cx - 28, py + 94, 56, 5);
        } else if (r.id === 8) {
          drawPixelFurniture(cx - 130, py + 13, 260, 88, '#f2eee0', '#758f96');
          ctx.fillStyle = '#84c7d1'; ctx.fillRect(cx - 113, py + 27, 226, 59);
          ctx.fillStyle = '#4c9ba8'; ctx.fillRect(cx - 99, py + 39, 198, 34);
          ctx.fillStyle = '#f2eee0'; ctx.fillRect(cx + 75, py + 44, 22, 18);
          ctx.fillStyle = '#f3d28a'; ctx.fillRect(cx - 54, py + 35, 3, 3); ctx.fillRect(cx + 42, py + 35, 3, 3);
          ctx.fillStyle = 'rgba(255,255,255,0.3)';
          for (var ripple = 0; ripple < 5; ripple++) ctx.fillRect(cx - 78 + ripple * 33, py + 62 + (ripple % 2) * 5, 13, 2);
          drawPixelPlant(viewW * 0.18, py + 111);
        } else if (r.id === 9) {
          drawPixelPlant(viewW * 0.22, py + 14); drawPixelPlant(viewW * 0.78, py + 14);
          drawPixelPlant(cx - 145, py + 121); drawPixelPlant(cx + 131, py + 121);
          drawPixelTable(cx - 53, py + 62, 106, 42, '#98734a');
          ctx.fillStyle = '#4f9658'; ctx.fillRect(cx - 12, py + 46, 24, 27);
          ctx.fillStyle = '#f2cd58'; ctx.fillRect(cx - 6, py + 52, 12, 12);
          ctx.fillStyle = '#df8d9a'; ctx.fillRect(cx - 17, py + 55, 8, 6); ctx.fillRect(cx + 9, py + 55, 8, 6);
        } else if (r.id === 10) {
          drawPixelFurniture(cx - 54, py + 28, 108, 92, '#947440', '#51402d');
          ctx.fillStyle = '#d8c17b'; ctx.fillRect(cx - 39, py + 39, 78, 25);
          ctx.fillStyle = '#242737'; ctx.fillRect(cx - 31, py + 44, 62, 14);
          ctx.fillStyle = '#c69b4f'; ctx.fillRect(cx - 10, py - 10, 20, 43);
          ctx.fillRect(cx - 32, py - 11, 64, 15);
          ctx.fillStyle = '#4c3928'; ctx.fillRect(cx - 6, py + 32, 12, 7);
          ctx.fillStyle = '#e6cf98'; ctx.fillRect(cx - 2, py - 7, 4, 6);
          ctx.fillStyle = '#80623b'; ctx.fillRect(cx - 35, py + 111, 70, 6);
        } else if (r.id === 11) {
          drawPixelTable(cx - 94, py + 42, 188, 120, '#ede2c9');
          for (var paint = 0; paint < 3; paint++) {
            ctx.fillStyle = ['#d95b4c', '#4f86e0', '#f5cb42'][paint];
            ctx.fillRect(cx - 52 + paint * 44, py + 75 + (paint % 2) * 15, 25, 25);
            ctx.fillStyle = 'rgba(255,255,255,0.32)';
            ctx.fillRect(cx - 49 + paint * 44, py + 78 + (paint % 2) * 15, 8, 3);
          }
          drawPixelFurniture(viewW * 0.17, py + 69, 38, 55, '#5b78a1', '#314c70');
          ctx.fillStyle = '#6e492f'; ctx.fillRect(cx + 114, py + 69, 8, 70);
          ctx.fillStyle = '#e8c474'; ctx.fillRect(cx + 111, py + 66, 14, 6);
        } else if (r.id === 12) {
          ctx.fillStyle = '#513b2c'; ctx.fillRect(cx - 73, py - 17, 146, 146);
          ctx.fillStyle = '#d7ae4c'; ctx.fillRect(cx - 62, py - 6, 124, 124);
          ctx.fillStyle = '#f8e9b6'; ctx.fillRect(cx - 49, py + 7, 98, 98);
          ctx.fillStyle = '#493624'; ctx.fillRect(cx - 3, py + 17, 6, 43);
          ctx.fillRect(cx, py + 54, 31, 6);
          for (var mark = 0; mark < 12; mark++) {
            var angle = mark * Math.PI / 6;
            ctx.fillStyle = '#76542e';
            ctx.fillRect(cx + Math.round(Math.sin(angle) * 38) - 2, py + 56 - Math.round(Math.cos(angle) * 38) - 2, 5, 5);
          }
          ctx.fillStyle = '#c75543'; ctx.fillRect(cx - 3, py + 52, 6, 7);
          ctx.fillStyle = '#425f9c'; ctx.fillRect(cx, py + 56, 27, 4);
        }

        drawRoomProps(r);
        if (use50RunsTheme) {
          if (r.id === 1) drawRunShoeSculpture(viewW * 0.82, viewH * 0.54);
          else if (r.id === 2) drawRunTreadmill(viewW * 0.82, viewH * 0.58);
          else if (r.id === 3) drawRunWaterStation(viewW * 0.82, viewH * 0.55);
          else if (r.id === 4) drawRunFoodTable(viewW * 0.82, viewH * 0.56);
          else if (r.id === 5) drawRunTrophy(viewW * 0.82, viewH * 0.54);
          else if (r.id === 6) drawRunRouteBoard(viewW * 0.82, viewH * 0.52);
          else if (r.id === 7) drawRunRollers(viewW * 0.82, viewH * 0.60);
          else if (r.id === 8) drawRunFinishArch(viewW * 0.82, viewH * 0.56);
          else if (r.id === 9) drawRunMedalRack(viewW * 0.82, viewH * 0.56);
          else if (r.id === 10) {
            drawRunTrophy(viewW * 0.82, viewH * 0.54);
            drawRunFoodTable(viewW * 0.20, viewH * 0.58);
          }
        }
        if (!useStarWarsTheme && !useSpaceTheme) drawPixelPlant(viewW * 0.12, viewH * 0.53);
        if (useRobotTheme) drawRobotVisitors(ts, r.id);
        if (use50RunsTheme) {
          ctx.fillStyle = 'rgba(7,88,120,0.08)';
          ctx.fillRect(0, 0, viewW, viewH);
        }
        drawThemeAccentProps(r, ts);
      }

  global.GameSceneAssets = {
    drawPixelRoom: function (canvasContext, width, height, room, time, themed, robotThemed, starWarsThemed, spaceThemed) {
      ctx = canvasContext;
      viewW = width;
      viewH = height;
      use50RunsTheme = themed;
      useRobotTheme = robotThemed;
      useStarWarsTheme = starWarsThemed;
      useSpaceTheme = spaceThemed;
      drawPixelRoom(room, time);
    }
  };
})(window);
