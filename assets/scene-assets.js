(function (global) {
  'use strict';

  var ctx;
  var viewW;
  var viewH;
  var use50RunsTheme = false;
  var useRobotTheme = false;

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
        var scale = Math.max(0.72, Math.min(1.25, viewW / 900));
        var types = ['humanoid', 'quadruped', 'vacuum', 'mobile'];
        var stations = [
          { x: 0.12, y: 0.51 },
          { x: 0.88, y: 0.51 },
          { x: 0.22, y: 0.80 },
          { x: 0.78, y: 0.80 }
        ];
        stations.forEach(function (station, index) {
          drawRobot(viewW * station.x, viewH * station.y, scale,
            types[(index + roomId - 1) % types.length], ts + index * 180);
        });
      }

      function drawRoomProps(r) {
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

      function drawPixelRoom(r, ts) {
        var wallH = viewH * 0.20;
        ctx.fillStyle = useRobotTheme ? '#586d78' : r.floor; ctx.fillRect(0, 0, viewW, viewH);
        var floorStep = r.id === 3 || r.id === 8 ? 40 : 48;
        for (var ty = wallH; ty < viewH; ty += 32) {
          var offset = Math.floor((ty - wallH) / 32) % 2 ? floorStep / 2 : 0;
          for (var tx = -offset; tx < viewW; tx += floorStep) {
            ctx.fillStyle = 'rgba(255,255,255,0.055)';
            ctx.fillRect(tx + 2, ty + 2, floorStep - 4, 28);
            ctx.fillStyle = 'rgba(20,16,28,0.12)';
            ctx.fillRect(tx, ty + 30, floorStep, 2);
            ctx.fillStyle = 'rgba(54,34,24,0.12)';
            ctx.fillRect(tx + 8, ty + 10, 15, 2);
            ctx.fillRect(tx + 29, ty + 21, 11, 2);
            ctx.fillStyle = 'rgba(255,255,255,0.07)';
            ctx.fillRect(tx + 5, ty + 6, 2, 7); ctx.fillRect(tx + 34, ty + 17, 2, 7);
            ctx.fillStyle = 'rgba(40,28,20,0.1)';
            ctx.fillRect(tx + 17, ty + 26, 12, 2);
          }
        }
        ctx.fillStyle = useRobotTheme ? '#263b49' : r.wall; ctx.fillRect(0, 0, viewW, wallH);
        ctx.fillStyle = 'rgba(255,255,255,0.09)';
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
        }
        ctx.fillStyle = '#34251f'; ctx.fillRect(0, wallH - 9, viewW, 13);
        ctx.fillStyle = '#9b7048'; ctx.fillRect(0, wallH + 4, viewW, 7);

        if (r.id !== 9 && r.id !== 10) {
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
        ctx.fillStyle = useRobotTheme ? '#182c37' : '#49362e'; ctx.fillRect(rugX, rugY, rugW, rugH);
        ctx.fillStyle = useRobotTheme ? '#3c7880' : r.rug; ctx.fillRect(rugX + 5, rugY + 5, rugW - 10, rugH - 10);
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

        var cx = viewW * 0.5, py = viewH * 0.32;
        if (r.id === 1) {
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
        drawPixelPlant(viewW * 0.12, viewH * 0.53);
        if (useRobotTheme) drawRobotVisitors(ts, r.id);
        if (use50RunsTheme) {
          ctx.fillStyle = 'rgba(7,88,120,0.08)';
          ctx.fillRect(0, 0, viewW, viewH);
        }
      }

  global.GameSceneAssets = {
    drawPixelRoom: function (canvasContext, width, height, room, time, themed, robotThemed) {
      ctx = canvasContext;
      viewW = width;
      viewH = height;
      use50RunsTheme = themed;
      useRobotTheme = robotThemed;
      drawPixelRoom(room, time);
    }
  };
})(window);
