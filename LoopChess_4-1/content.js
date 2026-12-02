// Loop Chess v4.0 — Universal Chromium Extension for Chess.com (Manifest V3)
// Compatible with Chrome, Opera, Opera GX, Edge, Brave, Vivaldi, and Arc.
// - Stays idle until Start Assistant (Alt+S) is pressed
// - Player is always bottom; enemy is always top
// - Draws strictly 1 animated green best-move arrow + tactical radar + PV line + Pro analyzer
// - Default language: English (7 extra languages selectable in Options)
(() => {
  if (window.__LOOP_CHESS_LOADED__) return;
  window.__LOOP_CHESS_LOADED__ = true;

  // 8-language UI dictionary (default: English)
  const I18N = {
    en: {
      optsTitle: 'Interface Options',
      resetBtn: 'Reset',
      langLbl: 'Language',
      appearanceLbl: 'Appearance (Theme & Logo)',
      themeDark: 'Dark (Blue/Black)',
      themeLight: 'Light (Orange)',
      opacityLbl: 'Panel Opacity',
      scaleLbl: 'Panel Size',
      scaleCompact: 'Compact',
      scaleNormal: 'Normal',
      scaleLarge: 'Large',
      arrowWidthLbl: 'Green Arrow Width',
      widthThin: 'Thin',
      widthNormal: 'Medium',
      widthThick: 'Thick',
      optAnim: 'Smooth arrow animation',
      optLabel: 'Tactical arrow label',
      optRing: 'Destination target ring',
      optEval: 'Eval & Win Probability bar',
      optMate: 'Mate-in-1 danger alerts',
      optSound: 'Tactical sound effects',
      optAutoLoss: 'Natural 10% loss (Auto)',
      resetPos: 'Reset panel position',
      tabAssistant: 'Live Assistant',
      tabAnalyze: 'Game Analyzer',
      startBtn: 'Start Assistant (Alt+S)',
      stopBtn: 'Stop Assistant (Alt+S)',
      mateAlert: 'Mate danger! Enemy threatens checkmate in 1.',
      evalTitle: 'Evaluation / Win %',
      matEqual: 'Equal material',
      phaseOpen: 'Opening',
      phaseMid: 'Middlegame',
      phaseEnd: 'Endgame',
      eloSec: '1. Engine Elo',
      eloMaxTxt: 'Max (2600+)',
      eloBase: 'Base Elo',
      eloVaried: 'Varied',
      eloMax: 'Max Power',
      minLbl: 'Min:',
      maxLbl: 'Max:',
      rerollElo: 'Re-roll Elo in range',
      modeSec: '2. Assistant Mode',
      modeManual: 'Manual (1 Arrow)',
      modeAuto: 'Automatic',
      execArrow: '▶ Execute Green Arrow (Alt+M)',
      styleSec: 'AI Tactical Style',
      styleBal: 'Balanced',
      styleAgg: 'Aggressive',
      styleSol: 'Solid',
      threatsBtn: 'Threats (Alt+T)',
      copyFen: 'Copy FEN',
      fenCopied: 'FEN copied!',
      waitStart: 'Idle (press Start)...',
      gamesLbl: 'Games:',
      moveNow: 'Move now',
      pauseBtn: 'Pause',
      resumeBtn: 'Resume',
      explainTitle: 'Optimal Move & Explanation',
      explainIdle: 'Idle. Press "Start Assistant" to run Automatic mode.',
      explainStop: 'Stopped. Press "Start Assistant" to resume.',
      enemyTurnWait: 'Enemy turn (top). Waiting for opponent move...',
      autoPausedTxt: 'Automatic mode paused',
      turboTxt: '⚡ Clock turbo (<20s)...',
      execAutoTxt: 'Playing move (1-3s)...',
      movedTxt: 'Move executed',
      proTitle: '3. Pro Match Analyzer',
      proIdle: 'Automatically runs at game end, or click below to scan now.',
      scanGame: 'Analyze Board Moves',
      filterErrs: 'Mistakes only',
      copyPgn: 'Copy PGN',
      pgnCopied: 'PGN OK!',
      exportTxt: 'Save .TXT',
      noMovesBoard: 'No moves detected on the current Chess.com board.',
      noFilterMoves: 'No moves match the active filter.',
      bestAlt: 'Best alternative:',
      whiteLbl: 'White',
      blackLbl: 'Black',
      critMoment: 'Critical moment:',
      goodCnt: 'Good',
      inaccCnt: 'Inacc.',
      mistCnt: 'Mistakes',
      blundCnt: 'Blunders',
      checkTag: 'CHECK',
      bestTag: 'Green Arrow',
      depthTag: 'Depth',
      mateDetected: '⚡ Forced mate detected! Follow the green arrow.',
      hangingEnemy: '🎯 Opponent blunder! Their {piece} on {sq} is undefended.',
      hangingMine: '⚠ Your {piece} on {sq} is hanging.',
      reopenTitle: 'Open Loop Chess'
    },
    es: {
      optsTitle: 'Opciones de la Interfaz',
      resetBtn: 'Restaurar',
      langLbl: 'Idioma',
      appearanceLbl: 'Apariencia (Tema y Logo)',
      themeDark: 'Oscuro (Azul/Negro)',
      themeLight: 'Blanco (Naranja)',
      opacityLbl: 'Opacidad del panel',
      scaleLbl: 'Tamaño del panel',
      scaleCompact: 'Compacto',
      scaleNormal: 'Normal',
      scaleLarge: 'Grande',
      arrowWidthLbl: 'Grosor de la Flecha Verde',
      widthThin: 'Fina',
      widthNormal: 'Media',
      widthThick: 'Gruesa',
      optAnim: 'Animación fluida en flecha',
      optLabel: 'Etiqueta táctica en flecha',
      optRing: 'Anillo en casilla destino',
      optEval: 'Barra Eval y Probabilidad',
      optMate: 'Alertas de peligro de mate',
      optSound: 'Sonidos tácticos (Audio)',
      optAutoLoss: 'Pérdida natural 10% (Auto)',
      resetPos: 'Restablecer posición del panel',
      tabAssistant: 'Asistente en Vivo',
      tabAnalyze: 'Analizar Partida',
      startBtn: 'Empezar Asistente (Alt+S)',
      stopBtn: 'Detener Asistente (Alt+S)',
      mateAlert: '¡Peligro de mate! El rival amenaza mate en 1.',
      evalTitle: 'Evaluación / Victoria',
      matEqual: 'Material igual',
      phaseOpen: 'Apertura',
      phaseMid: 'Medio juego',
      phaseEnd: 'Final',
      eloSec: '1º Elo del Motor',
      eloMaxTxt: 'Máximo (2600+)',
      eloBase: 'Elo Base',
      eloVaried: 'Variado',
      eloMax: 'Máx. Pot.',
      minLbl: 'Mín:',
      maxLbl: 'Máx:',
      rerollElo: 'Re-sortear Elo en el rango',
      modeSec: '2º Modo de Asistencia',
      modeManual: 'Manual (1 Flecha)',
      modeAuto: 'Automático',
      execArrow: '▶ Ejecutar Flecha Verde (Alt+M)',
      styleSec: 'Estilo Táctico de IA',
      styleBal: 'Equilibrado',
      styleAgg: 'Agresivo',
      styleSol: 'Sólido',
      threatsBtn: 'Amenazas (Alt+T)',
      copyFen: 'Copiar FEN',
      fenCopied: '¡FEN copiado!',
      waitStart: 'En espera (pulsa Empezar)...',
      gamesLbl: 'Partidas:',
      moveNow: 'Mover ya',
      pauseBtn: 'Pausar',
      resumeBtn: 'Reanudar',
      explainTitle: 'Jugada óptima y explicación',
      explainIdle: 'En pausa. Pulsa "Empezar Asistente" para iniciar el modo automático.',
      explainStop: 'Detenido. Pulsa "Empezar Asistente" para continuar.',
      enemyTurnWait: 'Turno del enemigo (arriba). Esperando su jugada...',
      autoPausedTxt: 'Modo automático en pausa',
      turboTxt: '⚡ Turbo reloj (<20s)...',
      execAutoTxt: 'Ejecutando jugada (1-3s)...',
      movedTxt: 'Movimiento ejecutado',
      proTitle: '3º Análisis Pro de Partida',
      proIdle: 'Se ejecuta al terminar la partida, o pulsa para analizar ahora.',
      scanGame: 'Analizar Jugadas del Tablero',
      filterErrs: 'Solo errores',
      copyPgn: 'Copiar PGN',
      pgnCopied: '¡PGN OK!',
      exportTxt: 'Guardar .TXT',
      noMovesBoard: 'No se detectaron jugadas en el tablero actual.',
      noFilterMoves: 'Sin jugadas para este filtro.',
      bestAlt: 'Mejor alternativa:',
      whiteLbl: 'Blancas',
      blackLbl: 'Negras',
      critMoment: 'Momento crítico:',
      goodCnt: 'Buenas',
      inaccCnt: 'Imprec.',
      mistCnt: 'Errores',
      blundCnt: 'Graves',
      checkTag: 'JAQUE',
      bestTag: 'Flecha Verde',
      depthTag: 'Prof.',
      mateDetected: '⚡ ¡Mate forzado detectado! Sigue la flecha verde.',
      hangingEnemy: '🎯 ¡Regalo del rival! Su {piece} en {sq} está sin defensa.',
      hangingMine: '⚠ Tu {piece} en {sq} está colgada.',
      reopenTitle: 'Abrir Loop Chess'
    },
    ru: {
      optsTitle: 'Настройки интерфейса',
      resetBtn: 'Сброс',
      langLbl: 'Язык',
      appearanceLbl: 'Внешний вид (Тема)',
      themeDark: 'Тёмная (Синий/Чёрный)',
      themeLight: 'Светлая (Оранжевый)',
      opacityLbl: 'Прозрачность',
      scaleLbl: 'Размер панели',
      scaleCompact: 'Компакт',
      scaleNormal: 'Обычный',
      scaleLarge: 'Большой',
      arrowWidthLbl: 'Толщина стрелки',
      widthThin: 'Тонкая',
      widthNormal: 'Средняя',
      widthThick: 'Толстая',
      optAnim: 'Анимация стрелки',
      optLabel: 'Метка на стрелке',
      optRing: 'Кольцо цели',
      optEval: 'Шкала оценки и шансов',
      optMate: 'Предупреждение о мате в 1',
      optSound: 'Звуковые эффекты',
      optAutoLoss: '10% естеств. поражений (Авто)',
      resetPos: 'Сбросить позицию',
      tabAssistant: 'Ассистент',
      tabAnalyze: 'Анализ партии',
      startBtn: 'Запустить (Alt+S)',
      stopBtn: 'Остановить (Alt+S)',
      mateAlert: 'Опасность мата! Угроза мата в 1 ход.',
      evalTitle: 'Оценка / Шансы',
      matEqual: 'Равный материал',
      phaseOpen: 'Дебют',
      phaseMid: 'Миттельшпиль',
      phaseEnd: 'Эндшпиль',
      eloSec: '1. Рейтинг Эло',
      eloMaxTxt: 'Макс (2600+)',
      eloBase: 'Базовый',
      eloVaried: 'Диапазон',
      eloMax: 'Макс.',
      minLbl: 'Мин:',
      maxLbl: 'Макс:',
      rerollElo: 'Случайный Эло',
      modeSec: '2. Режим',
      modeManual: 'Ручной (1 стрелка)',
      modeAuto: 'Авто',
      execArrow: '▶ Сделать ход стрелкой (Alt+M)',
      styleSec: 'Стиль ИИ',
      styleBal: 'Баланс',
      styleAgg: 'Агрессия',
      styleSol: 'Надёжный',
      threatsBtn: 'Угрозы (Alt+T)',
      copyFen: 'Копия FEN',
      fenCopied: 'FEN скопирован!',
      waitStart: 'Ожидание (нажмите Старт)...',
      gamesLbl: 'Партии:',
      moveNow: 'Ход сейчас',
      pauseBtn: 'Пауза',
      resumeBtn: 'Продолжить',
      explainTitle: 'Лучший ход и пояснение',
      explainIdle: 'Ожидание запуска авто-режима.',
      explainStop: 'Остановлено. Нажмите Старт.',
      enemyTurnWait: 'Ход соперника (сверху)...',
      autoPausedTxt: 'Авто-режим на паузе',
      turboTxt: '⚡ Турбо (<20с)...',
      execAutoTxt: 'Выполняю ход (1-3с)...',
      movedTxt: 'Ход выполнен',
      proTitle: '3. Про-анализ партии',
      proIdle: 'Запустится в конце партии или нажмите ниже.',
      scanGame: 'Анализировать партию',
      filterErrs: 'Только ошибки',
      copyPgn: 'Копия PGN',
      pgnCopied: 'PGN OK!',
      exportTxt: 'Скачать .TXT',
      noMovesBoard: 'Ходы на доске не найдены.',
      noFilterMoves: 'Нет ходов по фильтру.',
      bestAlt: 'Лучший вариант:',
      whiteLbl: 'Белые',
      blackLbl: 'Чёрные',
      critMoment: 'Крит. момент:',
      goodCnt: 'Хорош.',
      inaccCnt: 'Неточн.',
      mistCnt: 'Ошибки',
      blundCnt: 'Зевки',
      checkTag: 'ШАХ',
      bestTag: 'Зелёная стрелка',
      depthTag: 'Глуб.',
      mateDetected: '⚡ Форсированный мат! Следуйте стрелке.',
      hangingEnemy: '🎯 Ошибка соперника! {piece} на {sq} без защиты.',
      hangingMine: '⚠ Ваша фигура ({piece}) на {sq} под боем.',
      reopenTitle: 'Открыть Loop Chess'
    },
    pt: {
      optsTitle: 'Opções da Interface',
      resetBtn: 'Restaurar',
      langLbl: 'Idioma',
      appearanceLbl: 'Aparência (Tema)',
      themeDark: 'Escuro (Azul/Preto)',
      themeLight: 'Claro (Laranja)',
      opacityLbl: 'Opacidade',
      scaleLbl: 'Tamanho',
      scaleCompact: 'Compacto',
      scaleNormal: 'Normal',
      scaleLarge: 'Grande',
      arrowWidthLbl: 'Espessura da Seta',
      widthThin: 'Fina',
      widthNormal: 'Média',
      widthThick: 'Grossa',
      optAnim: 'Animação na seta',
      optLabel: 'Rótulo tático',
      optRing: 'Anel no destino',
      optEval: 'Barra Eval e Vitória',
      optMate: 'Alerta de mate em 1',
      optSound: 'Efeitos sonoros',
      optAutoLoss: 'Perda natural 10% (Auto)',
      resetPos: 'Redefinir posição',
      tabAssistant: 'Assistente Ao Vivo',
      tabAnalyze: 'Analisar Partida',
      startBtn: 'Iniciar Assistente (Alt+S)',
      stopBtn: 'Parar Assistente (Alt+S)',
      mateAlert: 'Perigo de mate! Ameaça de mate em 1.',
      evalTitle: 'Avaliação / Vitória',
      matEqual: 'Material igual',
      phaseOpen: 'Abertura',
      phaseMid: 'Meio-jogo',
      phaseEnd: 'Final',
      eloSec: '1. Nível Elo',
      eloMaxTxt: 'Máximo (2600+)',
      eloBase: 'Elo Base',
      eloVaried: 'Variado',
      eloMax: 'Máx.',
      minLbl: 'Mín:',
      maxLbl: 'Máx:',
      rerollElo: 'Sortear Elo',
      modeSec: '2. Modo',
      modeManual: 'Manual (1 Seta)',
      modeAuto: 'Automático',
      execArrow: '▶ Jogar Seta Verde (Alt+M)',
      styleSec: 'Estilo da IA',
      styleBal: 'Equilibrado',
      styleAgg: 'Agressivo',
      styleSol: 'Sólido',
      threatsBtn: 'Ameaças (Alt+T)',
      copyFen: 'Copiar FEN',
      fenCopied: 'FEN copiado!',
      waitStart: 'Em espera (clique Iniciar)...',
      gamesLbl: 'Partidas:',
      moveNow: 'Mover já',
      pauseBtn: 'Pausar',
      resumeBtn: 'Retomar',
      explainTitle: 'Melhor Lance e Explicação',
      explainIdle: 'Em espera. Clique Iniciar para o modo automático.',
      explainStop: 'Parado. Clique Iniciar para continuar.',
      enemyTurnWait: 'Vez do rival (topo)...',
      autoPausedTxt: 'Modo automático pausado',
      turboTxt: '⚡ Turbo (<20s)...',
      execAutoTxt: 'Jogando (1-3s)...',
      movedTxt: 'Lance executado',
      proTitle: '3. Analisador Pro',
      proIdle: 'Analisa ao fim da partida ou clique abaixo.',
      scanGame: 'Analisar Lances',
      filterErrs: 'Só erros',
      copyPgn: 'Copiar PGN',
      pgnCopied: 'PGN OK!',
      exportTxt: 'Salvar .TXT',
      noMovesBoard: 'Nenhum lance detectado no tabuleiro.',
      noFilterMoves: 'Sem lances para este filtro.',
      bestAlt: 'Melhor opção:',
      whiteLbl: 'Brancas',
      blackLbl: 'Pretas',
      critMoment: 'Momento crítico:',
      goodCnt: 'Boas',
      inaccCnt: 'Imprec.',
      mistCnt: 'Erros',
      blundCnt: 'Graves',
      checkTag: 'XEQUE',
      bestTag: 'Seta Verde',
      depthTag: 'Prof.',
      mateDetected: '⚡ Mate forçado! Siga a seta verde.',
      hangingEnemy: '🎯 Peça solta do rival! {piece} em {sq} sem defesa.',
      hangingMine: '⚠ Sua peça ({piece}) em {sq} está atacada.',
      reopenTitle: 'Abrir Loop Chess'
    },
    ja: {
      optsTitle: 'インターフェース設定',
      resetBtn: 'リセット',
      langLbl: '言語',
      appearanceLbl: '外観（テーマ）',
      themeDark: 'ダーク（青/黒）',
      themeLight: 'ライト（オレンジ）',
      opacityLbl: '透明度',
      scaleLbl: 'サイズ',
      scaleCompact: '小',
      scaleNormal: '標準',
      scaleLarge: '大',
      arrowWidthLbl: '緑矢印の太さ',
      widthThin: '細',
      widthNormal: '中',
      widthThick: '太',
      optAnim: '矢印アニメーション',
      optLabel: '戦術ラベル',
      optRing: '移動先リング',
      optEval: '評価値と勝率バー',
      optMate: '1手詰み警告',
      optSound: '効果音',
      optAutoLoss: '10%自然敗北 (自動)',
      resetPos: '位置をリセット',
      tabAssistant: 'ライブ支援',
      tabAnalyze: '棋譜解析',
      startBtn: 'アシスタント開始 (Alt+S)',
      stopBtn: '停止 (Alt+S)',
      mateAlert: '詰み警告！相手が1手詰みを狙っています。',
      evalTitle: '評価値 / 勝率',
      matEqual: '駒得なし',
      phaseOpen: '序盤',
      phaseMid: '中盤',
      phaseEnd: '終盤',
      eloSec: '1. エンジンElo',
      eloMaxTxt: '最大 (2600+)',
      eloBase: '固定Elo',
      eloVaried: '変動',
      eloMax: '最大パワー',
      minLbl: '最小:',
      maxLbl: '最大:',
      rerollElo: 'Elo再抽選',
      modeSec: '2. モード',
      modeManual: '手動 (矢印1本)',
      modeAuto: '自動',
      execArrow: '▶ 緑矢印を実行 (Alt+M)',
      styleSec: 'AIスタイル',
      styleBal: 'バランス',
      styleAgg: '攻撃的',
      styleSol: '堅実',
      threatsBtn: '脅威 (Alt+T)',
      copyFen: 'FENコピー',
      fenCopied: 'コピー完了!',
      waitStart: '待機中...',
      gamesLbl: '対局:',
      moveNow: '今すぐ指す',
      pauseBtn: '一時停止',
      resumeBtn: '再開',
      explainTitle: '最善手と解説',
      explainIdle: '待機中。「開始」を押してください。',
      explainStop: '停止中。',
      enemyTurnWait: '相手の番（上側）...',
      autoPausedTxt: '自動モード一時停止中',
      turboTxt: '⚡ ターボ (<20秒)...',
      execAutoTxt: '自動着手 (1-3秒)...',
      movedTxt: '着手完了',
      proTitle: '3. プロ棋譜解析',
      proIdle: '対局終了時に自動実行、または下で解析。',
      scanGame: '盤面の棋譜を解析',
      filterErrs: '悪手のみ',
      copyPgn: 'PGNコピー',
      pgnCopied: 'PGN OK!',
      exportTxt: '.TXT保存',
      noMovesBoard: '棋譜が見つかりません。',
      noFilterMoves: '該当する手がありません。',
      bestAlt: '最善代替手:',
      whiteLbl: '白',
      blackLbl: '黒',
      critMoment: '分岐点:',
      goodCnt: '好手',
      inaccCnt: '疑問手',
      mistCnt: '悪手',
      blundCnt: '大悪手',
      checkTag: '王手',
      bestTag: '緑矢印',
      depthTag: '深さ',
      mateDetected: '⚡ 強制詰み検出！緑の矢印に従ってください。',
      hangingEnemy: '🎯 相手の浮き駒！{sq} の {piece} が無防備です。',
      hangingMine: '⚠ {sq} の {piece} が浮いています。',
      reopenTitle: 'Loop Chessを開く'
    },
    fr: {
      optsTitle: 'Options de l’interface',
      resetBtn: 'Réinit.',
      langLbl: 'Langue',
      appearanceLbl: 'Apparence (Thème)',
      themeDark: 'Sombre (Bleu/Noir)',
      themeLight: 'Clair (Orange)',
      opacityLbl: 'Opacité',
      scaleLbl: 'Taille',
      scaleCompact: 'Compact',
      scaleNormal: 'Normal',
      scaleLarge: 'Grand',
      arrowWidthLbl: 'Épaisseur Flèche Verte',
      widthThin: 'Fine',
      widthNormal: 'Moyenne',
      widthThick: 'Épaisse',
      optAnim: 'Animation fluide',
      optLabel: 'Étiquette tactique',
      optRing: 'Anneau de destination',
      optEval: 'Barre Éval & Probabilité',
      optMate: 'Alertes mat en 1',
      optSound: 'Effets sonores',
      optAutoLoss: 'Défaite 10% naturelle (Auto)',
      resetPos: 'Réinitialiser la position',
      tabAssistant: 'Assistant Live',
      tabAnalyze: 'Analyseur',
      startBtn: 'Démarrer (Alt+S)',
      stopBtn: 'Arrêter (Alt+S)',
      mateAlert: 'Danger de mat ! Menace de mat en 1.',
      evalTitle: 'Éval / Victoire',
      matEqual: 'Matériel égal',
      phaseOpen: 'Ouverture',
      phaseMid: 'Milieu de jeu',
      phaseEnd: 'Finale',
      eloSec: '1. Elo Moteur',
      eloMaxTxt: 'Max (2600+)',
      eloBase: 'Elo Base',
      eloVaried: 'Varié',
      eloMax: 'Puiss. Max',
      minLbl: 'Min:',
      maxLbl: 'Max:',
      rerollElo: 'Relancer Elo',
      modeSec: '2. Mode',
      modeManual: 'Manuel (1 Flèche)',
      modeAuto: 'Automatique',
      execArrow: '▶ Jouer la Flèche (Alt+M)',
      styleSec: 'Style IA',
      styleBal: 'Équilibré',
      styleAgg: 'Agressif',
      styleSol: 'Solide',
      threatsBtn: 'Menaces (Alt+T)',
      copyFen: 'Copier FEN',
      fenCopied: 'FEN copié !',
      waitStart: 'En attente...',
      gamesLbl: 'Parties :',
      moveNow: 'Jouer',
      pauseBtn: 'Pause',
      resumeBtn: 'Reprendre',
      explainTitle: 'Meilleur Coup & Explication',
      explainIdle: 'En pause. Appuyez sur Démarrer.',
      explainStop: 'Arrêté.',
      enemyTurnWait: 'Tour adverse (en haut)...',
      autoPausedTxt: 'Mode auto en pause',
      turboTxt: '⚡ Turbo (<20s)...',
      execAutoTxt: 'Coup auto (1-3s)...',
      movedTxt: 'Coup joué',
      proTitle: '3. Analyseur Pro',
      proIdle: 'Automatique en fin de partie ou cliquez ci-dessous.',
      scanGame: 'Analyser la partie',
      filterErrs: 'Erreurs seules',
      copyPgn: 'Copier PGN',
      pgnCopied: 'PGN OK !',
      exportTxt: 'Sauver .TXT',
      noMovesBoard: 'Aucun coup détecté sur l’échiquier.',
      noFilterMoves: 'Aucun coup avec ce filtre.',
      bestAlt: 'Meilleure option :',
      whiteLbl: 'Blancs',
      blackLbl: 'Noirs',
      critMoment: 'Moment clé :',
      goodCnt: 'Bons',
      inaccCnt: 'Impréc.',
      mistCnt: 'Erreurs',
      blundCnt: 'Gaffes',
      checkTag: 'ÉCHEC',
      bestTag: 'Flèche Verte',
      depthTag: 'Prof.',
      mateDetected: '⚡ Mat forcé détecté ! Suivez la flèche verte.',
      hangingEnemy: '🎯 Pièce adverse sans défense : {piece} en {sq}.',
      hangingMine: '⚠ Votre {piece} en {sq} est en prise.',
      reopenTitle: 'Ouvrir Loop Chess'
    },
    it: {
      optsTitle: 'Opzioni Interfaccia',
      resetBtn: 'Ripristina',
      langLbl: 'Lingua',
      appearanceLbl: 'Aspetto (Tema)',
      themeDark: 'Scuro (Blu/Nero)',
      themeLight: 'Chiaro (Arancione)',
      opacityLbl: 'Opacità',
      scaleLbl: 'Dimensione',
      scaleCompact: 'Compatto',
      scaleNormal: 'Normale',
      scaleLarge: 'Grande',
      arrowWidthLbl: 'Spessore Freccia',
      widthThin: 'Sottile',
      widthNormal: 'Media',
      widthThick: 'Spessa',
      optAnim: 'Animazione freccia',
      optLabel: 'Etichetta tattica',
      optRing: 'Anello destinazione',
      optEval: 'Barra Eval e Vittoria',
      optMate: 'Avvisi matto in 1',
      optSound: 'Effetti sonori',
      optAutoLoss: 'Sconfitta 10% (Auto)',
      resetPos: 'Ripristina posizione',
      tabAssistant: 'Assistente Live',
      tabAnalyze: 'Analizzatore',
      startBtn: 'Avvia (Alt+S)',
      stopBtn: 'Ferma (Alt+S)',
      mateAlert: 'Pericolo matto! Minaccia di matto in 1.',
      evalTitle: 'Valutazione / Vittoria',
      matEqual: 'Materiale pari',
      phaseOpen: 'Apertura',
      phaseMid: 'Mediogioco',
      phaseEnd: 'Finale',
      eloSec: '1. Elo Motore',
      eloMaxTxt: 'Max (2600+)',
      eloBase: 'Elo Base',
      eloVaried: 'Variato',
      eloMax: 'Massimo',
      minLbl: 'Min:',
      maxLbl: 'Max:',
      rerollElo: 'Estrai Elo',
      modeSec: '2. Modalità',
      modeManual: 'Manuale (1 Freccia)',
      modeAuto: 'Automatico',
      execArrow: '▶ Gioca Freccia Verde (Alt+M)',
      styleSec: 'Stile IA',
      styleBal: 'Equilibrato',
      styleAgg: 'Aggressivo',
      styleSol: 'Solido',
      threatsBtn: 'Minacce (Alt+T)',
      copyFen: 'Copia FEN',
      fenCopied: 'FEN copiato!',
      waitStart: 'In attesa...',
      gamesLbl: 'Partite:',
      moveNow: 'Muovi ora',
      pauseBtn: 'Pausa',
      resumeBtn: 'Riprendi',
      explainTitle: 'Mossa Migliore & Spiegazione',
      explainIdle: 'In attesa. Premi Avvia.',
      explainStop: 'Fermato.',
      enemyTurnWait: 'Turno avversario (in alto)...',
      autoPausedTxt: 'Auto in pausa',
      turboTxt: '⚡ Turbo (<20s)...',
      execAutoTxt: 'Mossa auto (1-3s)...',
      movedTxt: 'Mossa eseguita',
      proTitle: '3. Analisi Pro',
      proIdle: 'Automatica a fine partita o clicca sotto.',
      scanGame: 'Analizza Partita',
      filterErrs: 'Solo errori',
      copyPgn: 'Copia PGN',
      pgnCopied: 'PGN OK!',
      exportTxt: 'Salva .TXT',
      noMovesBoard: 'Nessuna mossa trovata.',
      noFilterMoves: 'Nessuna mossa con questo filtro.',
      bestAlt: 'Alternativa:',
      whiteLbl: 'Bianchi',
      blackLbl: 'Neri',
      critMoment: 'Momento critico:',
      goodCnt: 'Buone',
      inaccCnt: 'Imprec.',
      mistCnt: 'Errori',
      blundCnt: 'Gravi',
      checkTag: 'SCACCO',
      bestTag: 'Freccia Verde',
      depthTag: 'Prof.',
      mateDetected: '⚡ Matto forzato! Segui la freccia verde.',
      hangingEnemy: '🎯 Pezzo avversario indifeso: {piece} in {sq}.',
      hangingMine: '⚠ Il tuo {piece} in {sq} è indifeso.',
      reopenTitle: 'Apri Loop Chess'
    },
    de: {
      optsTitle: 'Oberflächen-Optionen',
      resetBtn: 'Reset',
      langLbl: 'Sprache',
      appearanceLbl: 'Design (Theme)',
      themeDark: 'Dunkel (Blau/Schwarz)',
      themeLight: 'Hell (Orange)',
      opacityLbl: 'Transparenz',
      scaleLbl: 'Größe',
      scaleCompact: 'Kompakt',
      scaleNormal: 'Normal',
      scaleLarge: 'Groß',
      arrowWidthLbl: 'Pfeilbreite',
      widthThin: 'Dünn',
      widthNormal: 'Mittel',
      widthThick: 'Dick',
      optAnim: 'Pfeil-Animation',
      optLabel: 'Taktik-Label',
      optRing: 'Zielring',
      optEval: 'Eval & Siegwahrscheinlichkeit',
      optMate: 'Matt-in-1 Warnung',
      optSound: 'Soundeffekte',
      optAutoLoss: '10% natürl. Niederlage (Auto)',
      resetPos: 'Position zurücksetzen',
      tabAssistant: 'Live-Assistent',
      tabAnalyze: 'Analyse',
      startBtn: 'Starten (Alt+S)',
      stopBtn: 'Stoppen (Alt+S)',
      mateAlert: 'Mattgefahr! Gegner droht Matt in 1.',
      evalTitle: 'Bewertung / Sieg %',
      matEqual: 'Gleichgewicht',
      phaseOpen: 'Eröffnung',
      phaseMid: 'Mittelspiel',
      phaseEnd: 'Endspiel',
      eloSec: '1. Engine-Elo',
      eloMaxTxt: 'Max (2600+)',
      eloBase: 'Basis-Elo',
      eloVaried: 'Variabel',
      eloMax: 'Max Power',
      minLbl: 'Min:',
      maxLbl: 'Max:',
      rerollElo: 'Elo neu würfeln',
      modeSec: '2. Modus',
      modeManual: 'Manuell (1 Pfeil)',
      modeAuto: 'Automatisch',
      execArrow: '▶ Grünen Pfeil spielen (Alt+M)',
      styleSec: 'KI-Stil',
      styleBal: 'Ausgewogen',
      styleAgg: 'Aggressiv',
      styleSol: 'Solide',
      threatsBtn: 'Drohungen (Alt+T)',
      copyFen: 'FEN kopieren',
      fenCopied: 'FEN kopiert!',
      waitStart: 'Bereit...',
      gamesLbl: 'Spiele:',
      moveNow: 'Jetzt ziehen',
      pauseBtn: 'Pause',
      resumeBtn: 'Weiter',
      explainTitle: 'Bester Zug & Erklärung',
      explainIdle: 'Bereit. Drücke Starten.',
      explainStop: 'Gestoppt.',
      enemyTurnWait: 'Gegner am Zug (oben)...',
      autoPausedTxt: 'Auto-Modus pausiert',
      turboTxt: '⚡ Turbo (<20s)...',
      execAutoTxt: 'Ziehe automatisch (1-3s)...',
      movedTxt: 'Zug ausgeführt',
      proTitle: '3. Pro-Analyse',
      proIdle: 'Läuft automatisch nach Spielende oder unten starten.',
      scanGame: 'Partie analysieren',
      filterErrs: 'Nur Fehler',
      copyPgn: 'PGN kopieren',
      pgnCopied: 'PGN OK!',
      exportTxt: '.TXT speichern',
      noMovesBoard: 'Keine Züge auf dem Brett gefunden.',
      noFilterMoves: 'Keine Züge für diesen Filter.',
      bestAlt: 'Bessere Wahl:',
      whiteLbl: 'Weiß',
      blackLbl: 'Schwarz',
      critMoment: 'Kritisch:',
      goodCnt: 'Gut',
      inaccCnt: 'Ungenau',
      mistCnt: 'Fehler',
      blundCnt: 'Patzer',
      checkTag: 'SCHACH',
      bestTag: 'Grüner Pfeil',
      depthTag: 'Tiefe',
      mateDetected: '⚡ Matt forciert! Folge dem grünen Pfeil.',
      hangingEnemy: '🎯 Gegnerische Figur hängt: {piece} auf {sq}.',
      hangingMine: '⚠ Dein(e) {piece} auf {sq} hängt.',
      reopenTitle: 'Loop Chess öffnen'
    }
  };

  // Localized piece nouns for tactical alerts & explanations
  const PIECE_NAMES = {
    en: { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' },
    es: { p: 'peón', n: 'caballo', b: 'alfil', r: 'torre', q: 'dama', k: 'rey' },
    ru: { p: 'пешка', n: 'конь', b: 'слон', r: 'ладья', q: 'ферзь', k: 'король' },
    pt: { p: 'peão', n: 'cavalo', b: 'bispo', r: 'torre', q: 'dama', k: 'rei' },
    ja: { p: 'ポーン', n: 'ナイト', b: 'ビショップ', r: 'ルーク', q: 'クイーン', k: 'キング' },
    fr: { p: 'pion', n: 'cavalier', b: 'fou', r: 'tour', q: 'dame', k: 'roi' },
    it: { p: 'pedone', n: 'cavallo', b: 'alfiere', r: 'torre', q: 'regina', k: 're' },
    de: { p: 'Bauer', n: 'Springer', b: 'Läufer', r: 'Turm', q: 'Dame', k: 'König' }
  };

  const DEFAULT_UI_OPTS = {
    opacity: 96,
    panelScale: 'normal', // 'compact' | 'normal' | 'large'
    arrowWidth: 'normal', // 'thin' | 'normal' | 'thick'
    animateArrow: true,
    showArrowLabel: true,
    showTargetRing: true,
    showEvalBar: true,
    showMateAlerts: true,
    soundEnabled: true,
    autoLoss10Pct: true
  };

  // Runtime state for panel, engine, and observers
  const state = {
    started: false,
    lang: 'en',             // Default English
    theme: 'dark',          // 'dark' (Blue/Black) | 'light' (Orange/White)
    uiOpts: { ...DEFAULT_UI_OPTS },
    activeTab: 'assistant', // 'assistant' | 'analyze'
    eloMode: 'base',        // 'base' | 'varied' | 'max'
    baseElo: 1500,
    minElo: 1100,
    maxElo: 1900,
    activeElo: 1500,
    mode: 'manual',         // 'manual' | 'auto'
    playStyle: 'balanced',  // 'balanced' | 'aggressive' | 'solid'
    autoPaused: false,
    showThreats: false,
    isLossGame: Math.random() < 0.1,
    minimized: false,
    visible: true,
    optionsOpen: false,
    gamesCount: 1,
    prevDomMovesCount: 0,
    lastBoardSignature: '',
    autoTimerId: null,
    countdownId: null,
    promoTimerId: null,
    retryMoveTimerId: null,
    debounceTimerId: null,
    autoExecuting: false,
    recommendedPromo: null,
    gameFinishedAnalyzed: false,
    lastAudioAlertSig: '',
    lastBestMove: null,
    lastBestTurn: 'w',
    lastBestSig: '',
    analyzeFilterMistakes: false,
    lastReportRows: [],
    lastReportSummary: null
  };

  // Lookup localized string helper
  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
  }

  function pieceName(type) {
    const map = PIECE_NAMES[state.lang] || PIECE_NAMES.en;
    return map[type] || PIECE_NAMES.en[type] || type;
  }

  // Synthesize subtle WebAudio tones for alerts and game end
  let tcAudioCtx = null;
  function playUiTone(kind) {
    if (!state.uiOpts.soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!tcAudioCtx) tcAudioCtx = new AC();
      if (tcAudioCtx.state === 'suspended') tcAudioCtx.resume().catch(() => {});
      const now = tcAudioCtx.currentTime;
      const osc = tcAudioCtx.createOscillator();
      const g = tcAudioCtx.createGain();
      osc.type = 'sine';
      if (kind === 'alert') {
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.16);
      } else {
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(680, now + 0.11);
      }
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(g);
      g.connect(tcAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    } catch (_e) {}
  }

  // Piece values & piece-square evaluation tables (centipawns)
  const PIECE_VAL = { p: 100, n: 320, b: 335, r: 500, q: 900, k: 20000 };

  const PST_PAWN_MID = [
    0,0,0,0,0,0,0,0,
    55,55,55,55,55,55,55,55,
    12,14,22,32,32,22,14,12,
    5,6,14,28,28,14,6,5,
    0,2,4,26,26,4,2,0,
    6,-4,-10,2,2,-10,-4,6,
    6,12,12,-24,-24,12,12,6,
    0,0,0,0,0,0,0,0
  ];
  const PST_PAWN_END = [
    0,0,0,0,0,0,0,0,
    85,85,85,85,85,85,85,85,
    48,48,50,52,52,50,48,48,
    26,26,28,30,30,28,26,26,
    12,12,14,16,16,14,12,12,
    4,4,4,6,6,4,4,4,
    0,0,0,0,0,0,0,0,
    0,0,0,0,0,0,0,0
  ];
  const PST_KNIGHT = [
    -50,-40,-30,-30,-30,-30,-40,-50,
    -40,-20,0,4,4,0,-20,-40,
    -30,4,12,18,18,12,4,-30,
    -30,6,16,22,22,16,6,-30,
    -30,4,16,22,22,16,4,-30,
    -30,6,12,16,16,12,6,-30,
    -40,-20,0,6,6,0,-20,-40,
    -50,-40,-30,-30,-30,-30,-40,-50
  ];
  const PST_BISHOP = [
    -20,-10,-10,-10,-10,-10,-10,-20,
    -10,4,0,0,0,0,4,-10,
    -10,4,8,12,12,8,4,-10,
    -10,8,8,12,12,8,8,-10,
    -10,2,12,12,12,12,2,-10,
    -10,12,12,10,10,12,12,-10,
    -10,8,0,2,2,0,8,-10,
    -20,-10,-10,-10,-10,-10,-10,-20
  ];
  const PST_ROOK = [
    0,0,2,6,6,2,0,0,
    10,16,16,18,18,16,16,10,
    -5,0,0,0,0,0,0,-5,
    -5,0,0,0,0,0,0,-5,
    -5,0,0,0,0,0,0,-5,
    -5,0,0,0,0,0,0,-5,
    -5,0,0,4,4,0,0,-5,
    0,0,4,10,10,4,0,0
  ];
  const PST_KING_MID = [
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -20,-30,-30,-40,-40,-30,-30,-20,
    -10,-20,-20,-20,-20,-20,-20,-10,
    20,20,0,-4,-4,0,20,20,
    22,34,12,0,0,12,34,22
  ];
  const PST_KING_END = [
    -50,-35,-25,-15,-15,-25,-35,-50,
    -30,-15,-5,6,6,-5,-15,-30,
    -25,-5,22,32,32,22,-5,-25,
    -25,-5,32,42,42,32,-5,-25,
    -25,-5,32,42,42,32,-5,-25,
    -25,-5,22,32,32,22,-5,-25,
    -30,-20,0,6,6,0,-20,-30,
    -50,-30,-25,-20,-20,-25,-30,-50
  ];

  // Expanded opening book (24+ mainline replies)
  const OPENING_BOOK = {
    'rnbqkbnr/pppppppp/......../......../......../......../PPPPPPPP/RNBQKBNR:w': ['e2e4', 'd2d4', 'c2c4', 'g1f3'],
    'rnbqkbnr/pppppppp/......../......../....P.../......../PPPP.PPP/RNBQKBNR:b': ['c7c5', 'e7e5', 'e7e6', 'c7c6', 'd7d6'],
    'rnbqkbnr/pppppppp/......../......../...P..../......../PPP.PPPP/RNBQKBNR:b': ['g8f6', 'd7d5', 'e7e6', 'f7f5'],
    'rnbqkbnr/pppppppp/......../......../..P...../......../PP.PPPPP/RNBQKBNR:b': ['e7e5', 'c7c5', 'g8f6', 'e7e6'],
    'rnbqkbnr/pppp.ppp/......../....p.../....P.../......../PPPP.PPP/RNBQKBNR:w': ['g1f3', 'f1c4', 'b1c3', 'f2f4'],
    'rnbqkbnr/pppp.ppp/......../....p.../....P.../.....N../PPPP.PPP/RNBQKB.R:b': ['b8c6', 'g8f6', 'd7d6'],
    'r.bqkbnr/pppp.ppp/..n...../....p.../....P.../.....N../PPPP.PPP/RNBQKB.R:w': ['f1b5', 'f1c4', 'd2d4', 'b1c3'],
    'r.bqkbnr/pppp.ppp/..n...../.B..p.../....P.../.....N../PPPP.PPP/RNBQK..R:b': ['a7a6', 'g8f6', 'f8c5', 'd7d6'],
    'r.bqkbnr/1ppp.ppp/p.n...../.B..p.../....P.../.....N../PPPP.PPP/RNBQK..R:w': ['b5a4', 'b5c6'],
    'r.bqk.nr/pppp.ppp/..n...../..b.p.../..B.P.../.....N../PPPP.PPP/RNBQK..R:w': ['c2c3', 'd2d3', 'e1g1', 'b2b4'],
    'rnbqkb.r/pppp.ppp/.....n../....p.../....P.../.....N../PPPP.PPP/RNBQKB.R:w': ['f3e5', 'd2d4', 'b1c3'],
    'rnbqkbnr/pp.ppppp/......../..p...../....P.../......../PPPP.PPP/RNBQKBNR:w': ['g1f3', 'b1c3', 'c2c3', 'd2d4'],
    'rnbqkbnr/pp.ppppp/......../..p...../....P.../.....N../PPPP.PPP/RNBQKB.R:b': ['d7d6', 'b8c6', 'e7e6', 'g7g6'],
    'rnbqkbnr/pp.ppppp/......../..p...../..P.P.../......../PP.P.PPP/RNBQKBNR:b': ['e7e6', 'c7c6', 'b8c6'],
    'rnbqkbnr/pppp.ppp/....p.../......../....P.../......../PPPP.PPP/RNBQKBNR:w': ['d2d4', 'd2d3'],
    'rnbqkbnr/ppp.pppp/....p.../......../...PP.../......../PPP..PPP/RNBQKBNR:b': ['d7d5'],
    'rnbqkbnr/pp.ppppp/..p...../......../....P.../......../PPPP.PPP/RNBQKBNR:w': ['d2d4', 'b1c3'],
    'rnbqkbnr/ppp.pppp/......../...p..../...P..../......../PPP.PPPP/RNBQKBNR:w': ['c2c4', 'g1f3', 'c1f4'],
    'rnbqkbnr/ppp.pppp/......../...p..../..PP..../......../PP..PPPP/RNBQKBNR:b': ['e7e6', 'c7c6', 'd5c4'],
    'rnbqkb.r/pppppppp/.....n../......../..PP..../......../PP..PPPP/RNBQKBNR:b': ['e7e6', 'g7g6', 'c7c5'],
    'rnbqkb.r/pppppp.p/.....np./......../..PP..../......../PP..PPPP/RNBQKBNR:w': ['b1c3', 'g1f3', 'g2g3'],
    'rnbqkb.r/pppppppp/.....n../......../...P..../.....N../PPP.PPPP/RNBQKB.R:b': ['d7d5', 'g7g6', 'e7e6'],
    'rnbqkbnr/ppp.pppp/......../...p..../...P.B../......../PPP.PPPP/RN.QKBNR:b': ['g8f6', 'c7c5', 'e7e6']
  };

  // Detect common opening name from SAN move prefix
  function detectOpeningName(sans) {
    const line = sans.slice(0, 10).join(' ');
    if (!line) return t('evalTitle');
    if (line.startsWith('e4 e5 Nf3 Nc6 Bb5 a6')) return 'Ruy Lopez (Morphy Defense)';
    if (line.startsWith('e4 e5 Nf3 Nc6 Bb5')) return 'Ruy Lopez';
    if (line.startsWith('e4 e5 Nf3 Nc6 Bc4 Bc5')) return 'Italian Game (Giuoco Piano)';
    if (line.startsWith('e4 e5 Nf3 Nc6 Bc4 Nf6')) return 'Italian (Two Knights)';
    if (line.startsWith('e4 e5 Nf3 Nc6 Bc4')) return 'Italian Game';
    if (line.startsWith('e4 e5 Nf3 Nc6 d4')) return 'Scotch Game';
    if (line.startsWith('e4 e5 Nf3 Nf6')) return 'Petrov Defense';
    if (line.startsWith('e4 e5 f4')) return "King's Gambit";
    if (line.startsWith('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6')) return 'Sicilian Najdorf';
    if (line.startsWith('e4 c5 Nf3')) return 'Open Sicilian';
    if (line.startsWith('e4 c5')) return 'Sicilian Defense';
    if (line.startsWith('e4 e6')) return 'French Defense';
    if (line.startsWith('e4 c6')) return 'Caro-Kann Defense';
    if (line.startsWith('e4 d6')) return 'Pirc Defense';
    if (line.startsWith('d4 d5 c4 e6')) return "Queen's Gambit Declined";
    if (line.startsWith('d4 d5 c4 c6')) return 'Slav Defense';
    if (line.startsWith('d4 d5 c4')) return "Queen's Gambit";
    if (line.startsWith('d4 Nf6 c4 g6')) return "King's Indian Defense";
    if (line.startsWith('d4 Nf6 c4 e6')) return 'Nimzo-Indian / Bogo-Indian';
    if (line.startsWith('d4 d5 Bf4') || line.startsWith('d4 Nf6 Bf4')) return 'London System';
    if (line.startsWith('c4')) return 'English Opening';
    if (line.startsWith('Nf3')) return 'Reti Opening';
    if (line.startsWith('e4 e5')) return 'Open Game';
    return 'Live Game';
  }

  // Shared transposition table across searches
  const TT = new Map();

  function gridToBoardKey(grid) {
    let out = '';
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = grid[r][c];
        if (!sq) out += '.';
        else out += sq.color === 'w' ? sq.type.toUpperCase() : sq.type;
      }
      if (r < 7) out += '/';
    }
    return out;
  }

  function createStartGrid() {
    const back = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
    const g = Array.from({ length: 8 }, () => Array(8).fill(null));
    for (let c = 0; c < 8; c++) {
      g[0][c] = { color: 'b', type: back[c] };
      g[1][c] = { color: 'b', type: 'p' };
      g[6][c] = { color: 'w', type: 'p' };
      g[7][c] = { color: 'w', type: back[c] };
    }
    return g;
  }

  // Locate active Chess.com board element
  function getBoardEl() {
    return document.querySelector('wc-chess-board, chess-board, .board');
  }

  function isFlipped(boardEl) {
    if (!boardEl) return false;
    if (boardEl.classList.contains('flipped')) return true;
    const attr = boardEl.getAttribute('flipped');
    if (attr !== null && attr !== 'false') return true;
    if (boardEl.querySelector('.board.flipped')) return true;
    if (boardEl.shadowRoot && boardEl.shadowRoot.querySelector('.board.flipped')) return true;
    return false;
  }

  // Parse piece positions directly from Chess.com DOM classes
  function readBoardFromDom(boardEl) {
    if (!boardEl) return null;
    let pieces = boardEl.querySelectorAll('.piece');
    if (!pieces.length && boardEl.shadowRoot) {
      pieces = boardEl.shadowRoot.querySelectorAll('.piece');
    }
    if (!pieces.length) return null;

    const grid = Array.from({ length: 8 }, () => Array(8).fill(null));
    pieces.forEach((el) => {
      let type = null, color = null, sq = null;
      el.classList.forEach((cls) => {
        if (/^[wb][pnbrqk]$/.test(cls)) {
          color = cls[0];
          type = cls[1];
        } else if (/^square-\d\d$/.test(cls)) {
          sq = cls.split('-')[1];
        }
      });
      if (type && color && sq) {
        const file = parseInt(sq[0], 10) - 1;
        const rank = parseInt(sq[1], 10) - 1;
        if (file >= 0 && file < 8 && rank >= 0 && rank < 8) {
          grid[7 - rank][file] = { color, type };
        }
      }
    });
    return grid;
  }

  // Read remaining seconds on bottom player clock for automatic Turbo speed-up
  function readBottomClockSeconds() {
    const clockEl = document.querySelector(
      '.clock-bottom .clock-time-monospace, .clock-bottom [class*="clock-time"], .player-bottom .clock-time-monospace'
    );
    if (!clockEl) return null;
    const txt = (clockEl.textContent || '').trim();
    const mmss = txt.match(/(\d+):(\d{2}(?:\.\d+)?)/);
    if (mmss) return parseInt(mmss[1], 10) * 60 + parseFloat(mmss[2]);
    const ss = txt.match(/^(\d+(?:\.\d+)?)$/);
    if (ss) return parseFloat(ss[1]);
    return null;
  }

  // Read SAN move history from Chess.com move list (supports figurine icons)
  function extractMoveListFromDom() {
    const nodes = document.querySelectorAll(
      'wc-simple-move-list .node[data-ply], vertical-move-list .node[data-ply], wc-simple-move-list .node, vertical-move-list .node, .move-list .move-text-component'
    );
    const seenPlies = new Set();
    const sans = [];

    nodes.forEach((n) => {
      const plyAttr = n.getAttribute('data-ply');
      if (plyAttr) {
        if (seenPlies.has(plyAttr)) return;
        seenPlies.add(plyAttr);
      }
      const figEl = n.querySelector('[data-figurine]');
      const fig = figEl ? (figEl.getAttribute('data-figurine') || '').trim() : '';
      const rawTxt = (n.textContent || '').trim().replace(/^\d+\.+/, '').trim();
      if (!rawTxt || /^(1-0|0-1|1\/2-1\/2|\*)$/.test(rawTxt)) return;

      const txt = (fig && /^[KQRBN]$/.test(fig) && !/^[KQRBN]/.test(rawTxt) && !rawTxt.startsWith('O-'))
        ? fig + rawTxt
        : rawTxt;
      sans.push(txt);
    });
    return sans;
  }

  function isChessComGameOver() {
    if (document.querySelector('.game-over-modal-content, .game-over-header-component, .board-modal-component .game-over-message')) {
      return true;
    }
    const resultNode = document.querySelector('wc-simple-move-list .result, .move-list .result, vertical-move-list .result');
    if (resultNode && /(1-0|0-1|1\/2-1\/2)/.test(resultNode.textContent || '')) return true;
    const moves = extractMoveListFromDom();
    if (moves.length > 0 && moves[moves.length - 1].includes('#')) return true;
    return false;
  }

  // Determine whose turn it is using active clock, move count, or last-move highlight
  function inferTurn(boardEl, grid) {
    const bottomActive = document.querySelector('.clock-bottom.clock-player-turn');
    const topActive = document.querySelector('.clock-top.clock-player-turn');
    const flipped = isFlipped(boardEl);
    if (bottomActive) return flipped ? 'b' : 'w';
    if (topActive) return flipped ? 'w' : 'b';

    const activeClock = document.querySelector('.clock-player-turn');
    if (activeClock && boardEl) {
      const br = boardEl.getBoundingClientRect();
      const cr = activeClock.getBoundingClientRect();
      const isBottomClock = cr.top >= br.top + br.height / 2;
      return isBottomClock ? (flipped ? 'b' : 'w') : (flipped ? 'w' : 'b');
    }

    const moves = extractMoveListFromDom();
    if (moves.length > 0) return moves.length % 2 === 0 ? 'w' : 'b';

    const highlights = boardEl ? boardEl.querySelectorAll('.highlight') : [];
    for (const h of highlights) {
      const m = h.className.match(/square-(\d\d)/);
      if (m) {
        const f = parseInt(m[1][0], 10) - 1;
        const r = parseInt(m[1][1], 10) - 1;
        const piece = grid[7 - r]?.[f];
        if (piece) return piece.color === 'w' ? 'b' : 'w';
      }
    }
    return 'w';
  }

  function toAlgebraic(r, c) {
    return String.fromCharCode(97 + c) + (8 - r);
  }

  function moveToUci(m) {
    return toAlgebraic(m.fromR, m.fromC) + toAlgebraic(m.toR, m.toC) + (m.promo || '');
  }

  // Infer castling availability and en passant square from move list
  function inferEpAndCastleRights(grid, turn) {
    const domMoves = extractMoveListFromDom();
    let kingMoved = false, kRookMoved = false, qRookMoved = false;
    for (let i = (turn === 'w' ? 0 : 1); i < domMoves.length; i += 2) {
      const s = domMoves[i];
      if (/^(O-O|O-O-O|K)/.test(s)) kingMoved = true;
      if (/^Rh|^R.*h[18]/.test(s)) kRookMoved = true;
      if (/^Ra|^R.*a[18]/.test(s)) qRookMoved = true;
    }
    let epTarget = null;
    if (domMoves.length > 0) {
      const last = domMoves[domMoves.length - 1].replace(/[+#!?]+$/g, '');
      if (/^[a-h][45]$/.test(last)) {
        const c = last.charCodeAt(0) - 97;
        const rank = parseInt(last[1], 10);
        if (turn === 'w' && rank === 5 && grid[3][c]?.color === 'b' && grid[3][c]?.type === 'p') {
          epTarget = [2, c];
        } else if (turn === 'b' && rank === 4 && grid[4][c]?.color === 'w' && grid[4][c]?.type === 'p') {
          epTarget = [5, c];
        }
      }
    }
    return { kingMoved, kRookMoved, qRookMoved, epTarget };
  }

  function isSquareAttacked(grid, tr, tc, byColor) {
    const inB = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
    const pDir = byColor === 'w' ? 1 : -1;
    for (const dc of [-1, 1]) {
      const pr = tr + pDir, pc = tc + dc;
      if (inB(pr, pc) && grid[pr][pc]?.color === byColor && grid[pr][pc]?.type === 'p') return true;
    }
    for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
      const nr = tr + dr, nc = tc + dc;
      if (inB(nr, nc) && grid[nr][nc]?.color === byColor && grid[nr][nc]?.type === 'n') return true;
    }
    for (const [dr, dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) {
      const nr = tr + dr, nc = tc + dc;
      if (inB(nr, nc) && grid[nr][nc]?.color === byColor && grid[nr][nc]?.type === 'k') return true;
    }
    for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
      let nr = tr + dr, nc = tc + dc;
      while (inB(nr, nc)) {
        const p = grid[nr][nc];
        if (p) {
          if (p.color === byColor && (p.type === 'b' || p.type === 'q')) return true;
          break;
        }
        nr += dr; nc += dc;
      }
    }
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      let nr = tr + dr, nc = tc + dc;
      while (inB(nr, nc)) {
        const p = grid[nr][nc];
        if (p) {
          if (p.color === byColor && (p.type === 'r' || p.type === 'q')) return true;
          break;
        }
        nr += dr; nc += dc;
      }
    }
    return false;
  }

  function findKing(grid, color) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (grid[r][c]?.color === color && grid[r][c]?.type === 'k') return [r, c];
      }
    }
    return null;
  }

  // Generate all strictly legal moves (supports castling, en passant, and all 4 promotions)
  function generateLegalMoves(grid, turn, epTarget, capturesOnly) {
    const pseudo = [];
    const enemy = turn === 'w' ? 'b' : 'w';
    const inB = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

    const addSlide = (r, c, dirs, piece) => {
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (inB(nr, nc)) {
          const tSq = grid[nr][nc];
          if (!tSq) {
            if (!capturesOnly) pseudo.push({ fromR: r, fromC: c, toR: nr, toC: nc, piece, captured: null });
          } else {
            if (tSq.color === enemy) pseudo.push({ fromR: r, fromC: c, toR: nr, toC: nc, piece, captured: tSq.type });
            break;
          }
          nr += dr; nc += dc;
        }
      }
    };

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = grid[r][c];
        if (!sq || sq.color !== turn) continue;
        const p = sq.type;
        if (p === 'p') {
          const dir = turn === 'w' ? -1 : 1;
          const startRow = turn === 'w' ? 6 : 1;
          const promoRow = turn === 'w' ? 0 : 7;
          if (inB(r + dir, c) && !grid[r + dir][c]) {
            if (r + dir === promoRow) {
              for (const pr of ['q', 'r', 'n', 'b']) {
                pseudo.push({ fromR: r, fromC: c, toR: r + dir, toC: c, piece: 'p', captured: null, promo: pr });
              }
            } else if (!capturesOnly) {
              pseudo.push({ fromR: r, fromC: c, toR: r + dir, toC: c, piece: 'p', captured: null });
              if (r === startRow && !grid[r + 2 * dir][c]) {
                pseudo.push({ fromR: r, fromC: c, toR: r + 2 * dir, toC: c, piece: 'p', captured: null, epPush: true });
              }
            }
          }
          for (const dc of [-1, 1]) {
            if (inB(r + dir, c + dc) && grid[r + dir][c + dc]?.color === enemy) {
              const capType = grid[r + dir][c + dc].type;
              if (r + dir === promoRow) {
                for (const pr of ['q', 'r', 'n', 'b']) {
                  pseudo.push({ fromR: r, fromC: c, toR: r + dir, toC: c + dc, piece: 'p', captured: capType, promo: pr });
                }
              } else {
                pseudo.push({ fromR: r, fromC: c, toR: r + dir, toC: c + dc, piece: 'p', captured: capType });
              }
            } else if (epTarget && r + dir === epTarget[0] && c + dc === epTarget[1]) {
              pseudo.push({ fromR: r, fromC: c, toR: r + dir, toC: c + dc, piece: 'p', captured: 'p', isEp: true });
            }
          }
        } else if (p === 'n') {
          for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
            const nr = r + dr, nc = c + dc;
            if (inB(nr, nc) && grid[nr][nc]?.color !== turn) {
              const cap = grid[nr][nc]?.type || null;
              if (!capturesOnly || cap) pseudo.push({ fromR: r, fromC: c, toR: nr, toC: nc, piece: 'n', captured: cap });
            }
          }
        } else if (p === 'b') {
          addSlide(r, c, [[-1,-1],[-1,1],[1,-1],[1,1]], 'b');
        } else if (p === 'r') {
          addSlide(r, c, [[-1,0],[1,0],[0,-1],[0,1]], 'r');
        } else if (p === 'q') {
          addSlide(r, c, [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]], 'q');
        } else if (p === 'k') {
          for (const [dr, dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) {
            const nr = r + dr, nc = c + dc;
            if (inB(nr, nc) && grid[nr][nc]?.color !== turn) {
              const cap = grid[nr][nc]?.type || null;
              if (!capturesOnly || cap) pseudo.push({ fromR: r, fromC: c, toR: nr, toC: nc, piece: 'k', captured: cap });
            }
          }
          if (!capturesOnly) {
            const homeRow = turn === 'w' ? 7 : 0;
            if (r === homeRow && c === 4 && !isSquareAttacked(grid, homeRow, 4, enemy)) {
              if (!grid[homeRow][5] && !grid[homeRow][6] && grid[homeRow][7]?.color === turn && grid[homeRow][7]?.type === 'r' &&
                  !isSquareAttacked(grid, homeRow, 5, enemy) && !isSquareAttacked(grid, homeRow, 6, enemy)) {
                pseudo.push({ fromR: homeRow, fromC: 4, toR: homeRow, toC: 6, piece: 'k', captured: null, castle: 'k' });
              }
              if (!grid[homeRow][3] && !grid[homeRow][2] && !grid[homeRow][1] && grid[homeRow][0]?.color === turn && grid[homeRow][0]?.type === 'r' &&
                  !isSquareAttacked(grid, homeRow, 3, enemy) && !isSquareAttacked(grid, homeRow, 2, enemy)) {
                pseudo.push({ fromR: homeRow, fromC: 4, toR: homeRow, toC: 2, piece: 'k', captured: null, castle: 'q' });
              }
            }
          }
        }
      }
    }

    const legal = [];
    for (const m of pseudo) {
      const savedSrc = grid[m.fromR][m.fromC];
      const savedDst = grid[m.toR][m.toC];
      let epCaptured = null;
      if (m.isEp) { epCaptured = grid[m.fromR][m.toC]; grid[m.fromR][m.toC] = null; }
      grid[m.toR][m.toC] = m.promo ? { color: turn, type: m.promo } : savedSrc;
      grid[m.fromR][m.fromC] = null;

      let rookSaved = null;
      if (m.castle === 'k') { rookSaved = grid[m.fromR][7]; grid[m.fromR][5] = rookSaved; grid[m.fromR][7] = null; }
      else if (m.castle === 'q') { rookSaved = grid[m.fromR][0]; grid[m.fromR][3] = rookSaved; grid[m.fromR][0] = null; }

      const kingPos = findKing(grid, turn);
      const safe = kingPos ? !isSquareAttacked(grid, kingPos[0], kingPos[1], enemy) : true;

      if (m.castle === 'k') { grid[m.fromR][7] = rookSaved; grid[m.fromR][5] = null; }
      else if (m.castle === 'q') { grid[m.fromR][0] = rookSaved; grid[m.fromR][3] = null; }
      grid[m.fromR][m.fromC] = savedSrc;
      grid[m.toR][m.toC] = savedDst;
      if (m.isEp) grid[m.fromR][m.toC] = epCaptured;

      if (safe) legal.push(m);
    }
    return legal;
  }

  function applyMoveMutate(grid, m, turn) {
    const src = grid[m.fromR][m.fromC];
    if (m.isEp) grid[m.fromR][m.toC] = null;
    grid[m.toR][m.toC] = m.promo ? { color: turn, type: m.promo } : src;
    grid[m.fromR][m.fromC] = null;
    if (m.castle === 'k') { grid[m.fromR][5] = grid[m.fromR][7]; grid[m.fromR][7] = null; }
    else if (m.castle === 'q') { grid[m.fromR][3] = grid[m.fromR][0]; grid[m.fromR][0] = null; }
  }

  // Parse and apply SAN notation string to internal board grid (for post-game replay)
  function applySanToGrid(grid, turn, rawSan) {
    const san = rawSan.replace(/[+#!?]+$/g, '');
    const legal = generateLegalMoves(grid, turn, null);
    if (san === 'O-O' || san === '0-0') {
      const m = legal.find((x) => x.castle === 'k');
      if (m) { applyMoveMutate(grid, m, turn); return m; }
      return null;
    }
    if (san === 'O-O-O' || san === '0-0-0') {
      const m = legal.find((x) => x.castle === 'q');
      if (m) { applyMoveMutate(grid, m, turn); return m; }
      return null;
    }
    let clean = san, promo = null;
    if (clean.includes('=')) {
      const parts = clean.split('=');
      clean = parts[0];
      promo = parts[1].toLowerCase();
    }
    const pieceChar = /^[KQRBN]/.test(clean) ? clean[0].toLowerCase() : 'p';
    if (pieceChar !== 'p') clean = clean.slice(1);
    clean = clean.replace('x', '');
    const destStr = clean.slice(-2);
    const disambig = clean.slice(0, -2);
    const destC = destStr.charCodeAt(0) - 97;
    const destR = 8 - parseInt(destStr[1], 10);

    const found = legal.find((m) => {
      if (m.piece !== pieceChar || m.toR !== destR || m.toC !== destC) return false;
      if (promo && m.promo !== promo) return false;
      if (disambig) {
        const fromAlg = toAlgebraic(m.fromR, m.fromC);
        if (disambig.length === 1) {
          if (/[a-h]/.test(disambig) && fromAlg[0] !== disambig) return false;
          if (/[1-8]/.test(disambig) && fromAlg[1] !== disambig) return false;
        } else if (disambig.length === 2 && fromAlg !== disambig) {
          return false;
        }
      }
      return true;
    });
    if (found) { applyMoveMutate(grid, found, turn); return found; }
    return null;
  }

  // Tapered evaluation: material, PST, passed pawns, rook open files, king shield, style
  function evalGridWhite(grid, playStyle) {
    const st = playStyle || state.playStyle || 'balanced';
    let phase = 0, nonPawnW = 0, nonPawnB = 0, wBishops = 0, bBishops = 0;
    const wFilePawns = [0,0,0,0,0,0,0,0], bFilePawns = [0,0,0,0,0,0,0,0];
    const wPawnRanks = [[],[],[],[],[],[],[],[]], bPawnRanks = [[],[],[],[],[],[],[],[]];
    let wK = null, bK = null;

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = grid[r][c];
        if (!sq) continue;
        if (sq.type === 'p') {
          if (sq.color === 'w') { wFilePawns[c]++; wPawnRanks[c].push(r); }
          else { bFilePawns[c]++; bPawnRanks[c].push(r); }
        } else if (sq.type === 'k') {
          if (sq.color === 'w') wK = [r, c]; else bK = [r, c];
        } else {
          if (sq.color === 'w') nonPawnW += PIECE_VAL[sq.type]; else nonPawnB += PIECE_VAL[sq.type];
          if (sq.type === 'n') phase += 1;
          else if (sq.type === 'b') { phase += 1; if (sq.color === 'w') wBishops++; else bBishops++; }
          else if (sq.type === 'r') phase += 2;
          else if (sq.type === 'q') phase += 4;
        }
      }
    }

    const midW = Math.min(24, phase) / 24;
    const endW = 1 - midW;
    let score = 0, aggW = 0, aggB = 0;

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = grid[r][c];
        if (!sq) continue;
        const idx = sq.color === 'w' ? r * 8 + c : (7 - r) * 8 + c;
        let pst = 0;
        if (sq.type === 'p') {
          pst = Math.round(PST_PAWN_MID[idx] * midW + PST_PAWN_END[idx] * endW);
          const enemyRanks = sq.color === 'w' ? bPawnRanks : wPawnRanks;
          let passed = true;
          for (let fc = Math.max(0, c - 1); fc <= Math.min(7, c + 1); fc++) {
            for (const er of enemyRanks[fc]) {
              if (sq.color === 'w' ? er < r : er > r) { passed = false; break; }
            }
            if (!passed) break;
          }
          if (passed) {
            const adv = sq.color === 'w' ? 7 - r : r;
            const bonus = [0, 10, 18, 30, 52, 85, 130, 0][adv] || 0;
            pst += Math.round(bonus * (0.65 + 0.55 * endW));
          }
        } else if (sq.type === 'n') pst = PST_KNIGHT[idx];
        else if (sq.type === 'b') pst = PST_BISHOP[idx];
        else if (sq.type === 'r') {
          pst = PST_ROOK[idx];
          const myP = sq.color === 'w' ? wFilePawns[c] : bFilePawns[c];
          const opP = sq.color === 'w' ? bFilePawns[c] : wFilePawns[c];
          if (myP === 0 && opP === 0) pst += 24;
          else if (myP === 0) pst += 12;
          if ((sq.color === 'w' && r === 1) || (sq.color === 'b' && r === 6)) pst += 22;
        } else if (sq.type === 'q') {
          if (r >= 2 && r <= 5 && c >= 2 && c <= 5) pst = 10;
        } else if (sq.type === 'k') {
          pst = Math.round(PST_KING_MID[idx] * midW + PST_KING_END[idx] * endW);
        }
        if (st === 'aggressive' && midW > 0.3 && sq.type !== 'k' && sq.type !== 'p') {
          if (sq.color === 'w' && r <= 3) aggW += 10;
          else if (sq.color === 'b' && r >= 4) aggB += 10;
        }
        const val = PIECE_VAL[sq.type] + pst;
        score += sq.color === 'w' ? val : -val;
      }
    }

    score += aggW - aggB;
    const structW = st === 'solid' ? 1.35 : st === 'aggressive' ? 0.75 : 1;
    for (let c = 0; c < 8; c++) {
      if (wFilePawns[c] > 1) score -= Math.round((wFilePawns[c] - 1) * 14 * structW);
      if (bFilePawns[c] > 1) score += Math.round((bFilePawns[c] - 1) * 14 * structW);
      if (wFilePawns[c] > 0 && (c === 0 || wFilePawns[c - 1] === 0) && (c === 7 || wFilePawns[c + 1] === 0)) score -= Math.round(10 * structW);
      if (bFilePawns[c] > 0 && (c === 0 || bFilePawns[c - 1] === 0) && (c === 7 || bFilePawns[c + 1] === 0)) score += Math.round(10 * structW);
    }

    const shieldW = st === 'solid' ? 1.35 : st === 'aggressive' ? 0.85 : 1;
    if (midW > 0.25) {
      if (wK && wK[0] >= 6) {
        let sh = 0;
        for (let fc = Math.max(0, wK[1] - 1); fc <= Math.min(7, wK[1] + 1); fc++) {
          if (grid[wK[0] - 1]?.[fc]?.color === 'w' && grid[wK[0] - 1]?.[fc]?.type === 'p') sh += 15;
          if (wFilePawns[fc] === 0 && bFilePawns[fc] === 0) sh -= 16;
        }
        score += Math.round(sh * midW * shieldW);
      }
      if (bK && bK[0] <= 1) {
        let sh = 0;
        for (let fc = Math.max(0, bK[1] - 1); fc <= Math.min(7, bK[1] + 1); fc++) {
          if (grid[bK[0] + 1]?.[fc]?.color === 'b' && grid[bK[0] + 1]?.[fc]?.type === 'p') sh += 15;
          if (wFilePawns[fc] === 0 && bFilePawns[fc] === 0) sh -= 16;
        }
        score -= Math.round(sh * midW * shieldW);
      }
    }

    const bBonus = st === 'solid' ? 44 : 36;
    if (wBishops >= 2) score += bBonus;
    if (bBishops >= 2) score -= bBonus;

    if (endW > 0.55 && wK && bK) {
      if (score >= 300 && nonPawnB <= 500) {
        const edge = Math.abs(bK[0] - 3.5) + Math.abs(bK[1] - 3.5);
        const dist = Math.abs(wK[0] - bK[0]) + Math.abs(wK[1] - bK[1]);
        score += Math.round((edge * 14 + (14 - dist) * 7) * endW);
      } else if (score <= -300 && nonPawnW <= 500) {
        const edge = Math.abs(wK[0] - 3.5) + Math.abs(wK[1] - 3.5);
        const dist = Math.abs(wK[0] - bK[0]) + Math.abs(wK[1] - bK[1]);
        score -= Math.round((edge * 14 + (14 - dist) * 7) * endW);
      }
    }
    return score;
  }

  function computeWinProbSide(whiteEvalCp, side) {
    const cp = side === 'w' ? whiteEvalCp : -whiteEvalCp;
    if (Math.abs(cp) > 85000) return cp > 0 ? 99 : 1;
    const clamped = Math.max(-1800, Math.min(1800, cp));
    return Math.max(1, Math.min(99, Math.round(100 / (1 + Math.pow(10, -clamped / 400)))));
  }

  function computeMaterialAndPhase(grid, playerSide) {
    const vals = { p: 1, n: 3, b: 3, r: 5, q: 9 };
    let wMat = 0, bMat = 0, nonPawnCount = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = grid[r][c];
        if (!sq || sq.type === 'k') continue;
        if (sq.type !== 'p') nonPawnCount++;
        const v = vals[sq.type] || 0;
        if (sq.color === 'w') wMat += v; else bMat += v;
      }
    }
    const diff = playerSide === 'w' ? wMat - bMat : bMat - wMat;
    const diffStr = diff === 0 ? t('matEqual') : (diff > 0 ? '+' + diff + ' mat.' : diff + ' mat.');
    const phase = nonPawnCount >= 11 ? t('phaseOpen') : nonPawnCount >= 5 ? t('phaseMid') : t('phaseEnd');
    return { diff, diffStr, phase };
  }

  // Iterative-deepening Alpha-Beta search with Quiescence, Null-Move, LMR, Killers & TT
  function searchBestMoves(grid, turn, depth, timeLimitMs) {
    const start = performance.now();
    let aborted = false;
    let nodes = 0;
    const enemy = turn === 'w' ? 'b' : 'w';
    const killers = Array.from({ length: 18 }, () => [null, null]);
    const hist = new Map();
    const { kingMoved, kRookMoved, qRookMoved, epTarget } = inferEpAndCastleRights(grid, turn);
    const st = state.playStyle || 'balanced';

    function scoreMove(m, pvUci, ply) {
      const uci = moveToUci(m);
      if (pvUci && uci === pvUci) return 1000000;
      let s = 0;
      if (m.captured) s += 100000 + 10 * PIECE_VAL[m.captured] - PIECE_VAL[m.piece];
      if (m.promo) s += 90000 + PIECE_VAL[m.promo];
      if (m.castle) s += 12000;
      const kp = killers[ply];
      if (kp) {
        if (kp[0] === uci) s += 38000;
        else if (kp[1] === uci) s += 34000;
      }
      s += hist.get(turn + m.piece + m.toR + m.toC) || 0;
      return s;
    }

    function orderList(moves, pvUci, ply) {
      return moves.sort((a, b) => scoreMove(b, pvUci, ply) - scoreMove(a, pvUci, ply));
    }

    function quiescence(g, alpha, beta, side, qd, checkTerminal) {
      nodes++;
      if ((nodes & 255) === 0 && performance.now() - start > timeLimitMs) { aborted = true; return 0; }
      const k = findKing(g, side);
      const opp = side === 'w' ? 'b' : 'w';
      const inChk = Boolean(k && isSquareAttacked(g, k[0], k[1], opp));
      if (checkTerminal || inChk) {
        const lm = generateLegalMoves(g, side, null, false);
        if (!lm.length) return inChk ? -95000 : 0;
      }
      let standPat = (side === 'w' ? 1 : -1) * evalGridWhite(g, st);
      if (inChk) standPat -= 26;
      if (!inChk) {
        if (standPat >= beta) return beta;
        if (alpha < standPat) alpha = standPat;
      }
      if (qd >= 3) return alpha;

      const caps = generateLegalMoves(g, side, null, !inChk)
        .sort((a, b) => ((b.captured ? 10 * PIECE_VAL[b.captured] - PIECE_VAL[b.piece] : 0) + (b.promo ? PIECE_VAL[b.promo] : 0)) -
                        ((a.captured ? 10 * PIECE_VAL[a.captured] - PIECE_VAL[a.piece] : 0) + (a.promo ? PIECE_VAL[a.promo] : 0)));

      for (const m of caps) {
        if (!inChk && !m.promo && m.captured && standPat + PIECE_VAL[m.captured] + 200 < alpha) continue;
        const prevDst = g[m.toR][m.toC], prevSrc = g[m.fromR][m.fromC];
        let epCap = null;
        if (m.isEp) { epCap = g[m.fromR][m.toC]; g[m.fromR][m.toC] = null; }
        g[m.toR][m.toC] = m.promo ? { color: side, type: m.promo } : prevSrc;
        g[m.fromR][m.fromC] = null;
        const sc = -quiescence(g, -beta, -alpha, opp, qd + 1, Boolean(m.promo));
        g[m.fromR][m.fromC] = prevSrc;
        g[m.toR][m.toC] = prevDst;
        if (m.isEp) g[m.fromR][m.toC] = epCap;
        if (aborted) return 0;
        if (sc >= beta) return beta;
        if (sc > alpha) alpha = sc;
      }
      return alpha;
    }

    function negamax(g, d, alpha, beta, side, ply, ep, checkTerminal, allowNull) {
      nodes++;
      if ((nodes & 255) === 0 && performance.now() - start > timeLimitMs) { aborted = true; return 0; }
      const opp = side === 'w' ? 'b' : 'w';
      const kPos = findKing(g, side);
      const inCheck = Boolean(kPos && isSquareAttacked(g, kPos[0], kPos[1], opp));
      if (inCheck && ply < 8) d = Math.max(d, 0) + 1;
      if (d <= 0) return quiescence(g, alpha, beta, side, 0, checkTerminal);

      const key = gridToBoardKey(g) + ':' + side + ':' + st;
      const ttEntry = TT.get(key);
      if (ttEntry && ttEntry.d >= d) {
        if (ttEntry.f === 0) return ttEntry.s;
        if (ttEntry.f === 1 && ttEntry.s >= beta) return ttEntry.s;
        if (ttEntry.f === 2 && ttEntry.s <= alpha) return ttEntry.s;
      }

      if (allowNull && !inCheck && d >= 3) {
        const nullScore = -negamax(g, d - 3, -beta, -beta + 1, opp, ply + 1, null, false, false);
        if (aborted) return 0;
        if (nullScore >= beta) return beta;
      }

      const moves = orderList(generateLegalMoves(g, side, ep), ttEntry?.u || null, ply);
      if (!moves.length) return inCheck ? -95000 + ply * 50 : 0;

      const origAlpha = alpha;
      let best = -Infinity, bestUci = moveToUci(moves[0]);

      for (let i = 0; i < moves.length; i++) {
        const m = moves[i];
        const prevDst = g[m.toR][m.toC], prevSrc = g[m.fromR][m.fromC];
        let epCap = null;
        if (m.isEp) { epCap = g[m.fromR][m.toC]; g[m.fromR][m.toC] = null; }
        g[m.toR][m.toC] = m.promo ? { color: side, type: m.promo } : prevSrc;
        g[m.fromR][m.fromC] = null;
        let rookSaved = null;
        if (m.castle === 'k') { rookSaved = g[m.fromR][7]; g[m.fromR][5] = rookSaved; g[m.fromR][7] = null; }
        else if (m.castle === 'q') { rookSaved = g[m.fromR][0]; g[m.fromR][3] = rookSaved; g[m.fromR][0] = null; }

        const nextEp = m.epPush ? [(m.fromR + m.toR) >> 1, m.fromC] : null;
        const isQuiet = !m.captured && !m.promo;
        let val;
        if (i >= 4 && d >= 3 && isQuiet && !inCheck) {
          val = -negamax(g, d - 2, -alpha - 1, -alpha, opp, ply + 1, nextEp, false, true);
          if (!aborted && val > alpha) val = -negamax(g, d - 1, -beta, -alpha, opp, ply + 1, nextEp, Boolean(m.promo), true);
        } else {
          val = -negamax(g, d - 1, -beta, -alpha, opp, ply + 1, nextEp, Boolean(m.promo), true);
        }

        if (m.castle === 'k') { g[m.fromR][7] = rookSaved; g[m.fromR][5] = null; }
        else if (m.castle === 'q') { g[m.fromR][0] = rookSaved; g[m.fromR][3] = null; }
        g[m.fromR][m.fromC] = prevSrc;
        g[m.toR][m.toC] = prevDst;
        if (m.isEp) g[m.fromR][m.toC] = epCap;

        if (aborted) return 0;
        if (val > best) { best = val; bestUci = moveToUci(m); }
        if (val > alpha) {
          alpha = val;
          if (isQuiet) hist.set(side + m.piece + m.toR + m.toC, Math.min(20000, (hist.get(side + m.piece + m.toR + m.toC) || 0) + d * d * 4));
        }
        if (alpha >= beta) {
          if (isQuiet && killers[ply]) {
            const u = moveToUci(m);
            if (killers[ply][0] !== u) { killers[ply][1] = killers[ply][0]; killers[ply][0] = u; }
          }
          break;
        }
      }

      if (TT.size > 25000) TT.clear();
      TT.set(key, { d, s: best, f: best <= origAlpha ? 2 : best >= beta ? 1 : 0, u: bestUci });
      return best;
    }

    const rootKey = gridToBoardKey(grid) + ':' + turn;
    const bookUcis = new Set(OPENING_BOOK[rootKey] || []);
    const rootTt = TT.get(rootKey);

    const rootMoves = orderList(
      generateLegalMoves(grid, turn, epTarget).filter((m) => {
        if (m.castle === 'k' && (kingMoved || kRookMoved)) return false;
        if (m.castle === 'q' && (kingMoved || qRookMoved)) return false;
        return true;
      }),
      rootTt?.u || null,
      0
    );
    if (!rootMoves.length) return [];

    let scored = rootMoves.map((m) => ({ ...m, score: 0, givesCheck: false, depthReached: 1 }));
    const chkBoost = st === 'aggressive' ? 48 : st === 'solid' ? 18 : 32;
    const cslBoost = st === 'solid' ? 62 : st === 'aggressive' ? 28 : 46;

    for (let d = 1; d <= depth; d++) {
      const next = [];
      for (const m of scored) {
        const prevDst = grid[m.toR][m.toC], prevSrc = grid[m.fromR][m.fromC];
        let epCap = null;
        if (m.isEp) { epCap = grid[m.fromR][m.toC]; grid[m.fromR][m.toC] = null; }
        grid[m.toR][m.toC] = m.promo ? { color: turn, type: m.promo } : prevSrc;
        grid[m.fromR][m.fromC] = null;
        let rookSaved = null;
        if (m.castle === 'k') { rookSaved = grid[m.fromR][7]; grid[m.fromR][5] = rookSaved; grid[m.fromR][7] = null; }
        else if (m.castle === 'q') { rookSaved = grid[m.fromR][0]; grid[m.fromR][3] = rookSaved; grid[m.fromR][0] = null; }

        const enemyKing = findKing(grid, enemy);
        const givesCheck = Boolean(enemyKing && isSquareAttacked(grid, enemyKing[0], enemyKing[1], turn));
        const nextEp = m.epPush ? [(m.fromR + m.toR) >> 1, m.fromC] : null;
        let score = -negamax(grid, d - 1, -Infinity, Infinity, enemy, 1, nextEp, Boolean(m.promo), true);
        if (givesCheck && score > -40000 && score < 85000) score += chkBoost;
        if (m.castle && score > -40000) score += cslBoost;
        if (bookUcis.has(moveToUci(m)) && d <= 3) score += 22;

        if (m.castle === 'k') { grid[m.fromR][7] = rookSaved; grid[m.fromR][5] = null; }
        else if (m.castle === 'q') { grid[m.fromR][0] = rookSaved; grid[m.fromR][3] = null; }
        grid[m.fromR][m.fromC] = prevSrc;
        grid[m.toR][m.toC] = prevDst;
        if (m.isEp) grid[m.fromR][m.toC] = epCap;

        if (aborted) break;
        next.push({ ...m, score, givesCheck, isBook: bookUcis.has(moveToUci(m)), depthReached: d });
      }
      if (aborted) break;
      next.sort((a, b) => b.score - a.score);
      scored = next;
      if (Math.abs(scored[0].score) > 90000 && d >= 2) break;
    }
    return scored;
  }

  function formatMoveShort(m) {
    if (!m) return '';
    if (m.castle === 'k') return 'O-O';
    if (m.castle === 'q') return 'O-O-O';
    const map = { p: '', n: 'N', b: 'B', r: 'R', q: 'Q', k: 'K' };
    const prefix = map[m.piece] || '';
    const cap = m.captured ? 'x' : '';
    const fromFile = m.piece === 'p' && m.captured ? toAlgebraic(m.fromR, m.fromC)[0] : '';
    const promo = m.promo ? '=' + (map[m.promo] || m.promo.toUpperCase()) : '';
    return prefix + fromFile + cap + toAlgebraic(m.toR, m.toC) + promo;
  }

  // Reconstruct Principal Variation line from the Transposition Table
  function extractPvLine(grid, firstMove, turn, maxPlies) {
    if (!firstMove) return '';
    const clone = grid.map((row) => row.map((c) => (c ? { ...c } : null)));
    const st = state.playStyle || 'balanced';
    const out = [formatMoveShort(firstMove)];
    applyMoveMutate(clone, firstMove, turn);
    let side = turn === 'w' ? 'b' : 'w';

    for (let i = 1; i < (maxPlies || 4); i++) {
      const key = gridToBoardKey(clone) + ':' + side + ':' + st;
      const entry = TT.get(key);
      if (!entry || !entry.u) break;
      const legal = generateLegalMoves(clone, side, null, false);
      const found = legal.find((m) => moveToUci(m) === entry.u);
      if (!found) break;
      out.push(formatMoveShort(found));
      applyMoveMutate(clone, found, side);
      side = side === 'w' ? 'b' : 'w';
    }
    return out.join(' → ');
  }

  // Live tactical radar: forced mates, hanging opponent pieces, or undefended own pieces
  function detectLiveTactics(grid, playerSide, bestMove) {
    const enemy = playerSide === 'w' ? 'b' : 'w';
    if (bestMove && bestMove.score > 85000) {
      return { kind: 'good', text: t('mateDetected') };
    }
    let bestHanging = null;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = grid[r][c];
        if (!sq || sq.color !== enemy || sq.type === 'k' || sq.type === 'p') continue;
        if (isSquareAttacked(grid, r, c, playerSide) && !isSquareAttacked(grid, r, c, enemy)) {
          if (!bestHanging || PIECE_VAL[sq.type] > PIECE_VAL[bestHanging.type]) {
            bestHanging = { r, c, type: sq.type };
          }
        }
      }
    }
    if (bestHanging) {
      return {
        kind: 'good',
        text: t('hangingEnemy').replace('{piece}', pieceName(bestHanging.type)).replace('{sq}', toAlgebraic(bestHanging.r, bestHanging.c))
      };
    }
    let endangered = null;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = grid[r][c];
        if (!sq || sq.color !== playerSide || sq.type === 'k' || sq.type === 'p') continue;
        if (isSquareAttacked(grid, r, c, enemy) && !isSquareAttacked(grid, r, c, playerSide)) {
          if (!endangered || PIECE_VAL[sq.type] > PIECE_VAL[endangered.type]) {
            endangered = { r, c, type: sq.type };
          }
        }
      }
    }
    if (endangered) {
      return {
        kind: 'warn',
        text: t('hangingMine').replace('{piece}', pieceName(endangered.type)).replace('{sq}', toAlgebraic(endangered.r, endangered.c))
      };
    }
    return null;
  }

  function hasMateInOneThreat(grid, playerSide) {
    const enemy = playerSide === 'w' ? 'b' : 'w';
    const enemyMoves = generateLegalMoves(grid, enemy, null, false);
    for (const m of enemyMoves) {
      const prevDst = grid[m.toR][m.toC], prevSrc = grid[m.fromR][m.fromC];
      let epCap = null;
      if (m.isEp) { epCap = grid[m.fromR][m.toC]; grid[m.fromR][m.toC] = null; }
      grid[m.toR][m.toC] = m.promo ? { color: enemy, type: m.promo } : prevSrc;
      grid[m.fromR][m.fromC] = null;
      const pk = findKing(grid, playerSide);
      const inChk = Boolean(pk && isSquareAttacked(grid, pk[0], pk[1], enemy));
      const isMate = inChk ? generateLegalMoves(grid, playerSide, null, false).length === 0 : false;
      grid[m.fromR][m.fromC] = prevSrc;
      grid[m.toR][m.toC] = prevDst;
      if (m.isEp) grid[m.fromR][m.toC] = epCap;
      if (isMate) return true;
    }
    return false;
  }

  // Concise move explanation shown in Automatic mode
  function explainCandidate(m) {
    const fromSq = toAlgebraic(m.fromR, m.fromC);
    const toSq = toAlgebraic(m.toR, m.toC);
    const chk = m.givesCheck ? ' (' + t('checkTag') + '!)' : '';
    if (m.promo) return 'Promotion (' + fromSq + '→' + toSq + ') -> ' + pieceName(m.promo).toUpperCase() + chk;
    if (m.castle) return (m.castle === 'k' ? 'Kingside castling O-O' : 'Queenside castling O-O-O') + ' (' + fromSq + '→' + toSq + ')' + chk;
    if (m.captured) return pieceName(m.piece) + ' x ' + pieceName(m.captured) + ' (' + fromSq + '→' + toSq + ')' + chk;
    return pieceName(m.piece) + ' ' + fromSq + '→' + toSq + chk;
  }

  // Always show strictly 1 green arrow for the top engine recommendation
  function selectDisplayArrows(candidates) {
    return candidates.length ? [candidates[0]] : [];
  }

  function clearBoardArrows(boardEl) {
    state.recommendedPromo = null;
    if (!boardEl) return;
    const svg = boardEl.querySelector('#tacticachess-svg-overlay');
    if (svg) svg.innerHTML = '';
    document.querySelectorAll('.tc-promo-circle').forEach((el) => el.classList.remove('tc-promo-circle'));
  }

  function findPromoPieceEl(boardEl, turn, promoType) {
    const win =
      (boardEl && boardEl.querySelector('.promotion-window')) ||
      (boardEl && boardEl.shadowRoot && boardEl.shadowRoot.querySelector('.promotion-window')) ||
      document.querySelector('.promotion-window');
    if (!win) return null;
    const key = turn + promoType;
    const direct =
      win.querySelector('.promotion-piece.' + key) ||
      win.querySelector('[class*="promotion-piece"][class*="' + key + '"]') ||
      win.querySelector('[data-piece="' + key + '"]') ||
      win.querySelector('[data-test-element*="' + key + '"]') ||
      win.querySelector('.' + key);
    if (direct) return direct;
    const items = win.querySelectorAll('.promotion-piece, [class*="promotion"]');
    for (const item of items) {
      const bg = (item.style && item.style.backgroundImage) || window.getComputedStyle(item).backgroundImage || '';
      if (bg.includes('/' + key + '.') || bg.includes(key + '.png') || bg.includes(key + '.svg')) return item;
    }
    return null;
  }

  function syncPromotionPopupCircle() {
    document.querySelectorAll('.tc-promo-circle').forEach((el) => el.classList.remove('tc-promo-circle'));
    if (!state.started || !state.recommendedPromo) return;
    const target = findPromoPieceEl(getBoardEl(), state.recommendedPromo.turn, state.recommendedPromo.promo);
    if (target) target.classList.add('tc-promo-circle');
  }

  function getThreatenedSquares(grid, playerSide) {
    const enemy = playerSide === 'w' ? 'b' : 'w';
    const res = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = grid[r][c];
        if (!p || p.color !== playerSide || p.type === 'k') continue;
        if (isSquareAttacked(grid, r, c, enemy)) {
          if (!isSquareAttacked(grid, r, c, playerSide) || PIECE_VAL[p.type] >= 300) res.push([r, c]);
        }
      }
    }
    return res;
  }

  // Render strictly 1 animated green arrow and optional threat highlights onto board SVG overlay
  function drawArrows(boardEl, displayCandidates, threatSquares) {
    let svg = boardEl.querySelector('#tacticachess-svg-overlay');
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.id = 'tacticachess-svg-overlay';
      svg.setAttribute('viewBox', '0 0 800 800');
      boardEl.appendChild(svg);
    }
    svg.innerHTML = '';
    const flipped = isFlipped(boardEl);

    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = '<filter id="tc-ext-shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity="0.45"/></filter>';
    svg.appendChild(defs);

    if (threatSquares && threatSquares.length) {
      threatSquares.forEach(([tr, tc]) => {
        const col = flipped ? 7 - tc : tc;
        const row = flipped ? 7 - tr : tr;
        const sqRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        sqRect.setAttribute('x', String(col * 100));
        sqRect.setAttribute('y', String(row * 100));
        sqRect.setAttribute('width', '100');
        sqRect.setAttribute('height', '100');
        sqRect.setAttribute('fill', 'rgba(244, 63, 94, 0.32)');
        svg.appendChild(sqRect);
      });
    }

    const best = displayCandidates[0];
    if (!best) return;

    const col1 = flipped ? 7 - best.fromC : best.fromC;
    const row1 = flipped ? 7 - best.fromR : best.fromR;
    const col2 = flipped ? 7 - best.toC : best.toC;
    const row2 = flipped ? 7 - best.toR : best.toR;
    const x1 = col1 * 100 + 50, y1 = row1 * 100 + 50;
    const x2 = col2 * 100 + 50, y2 = row2 * 100 + 50;
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 10) return;

    const aw = state.uiOpts.arrowWidth === 'thin' ? 11 : state.uiOpts.arrowWidth === 'thick' ? 19 : 15;
    const headLen = state.uiOpts.arrowWidth === 'thin' ? 22 : state.uiOpts.arrowWidth === 'thick' ? 30 : 26;
    const headW = state.uiOpts.arrowWidth === 'thin' ? 13 : state.uiOpts.arrowWidth === 'thick' ? 21 : 17;

    const ux = dx / len, uy = dy / len;
    const startX = x1 + ux * 14, startY = y1 + uy * 14;
    const tipX = x2 - ux * 12, tipY = y2 - uy * 12;
    const shaftEndX = tipX - ux * (headLen - 3), shaftEndY = tipY - uy * (headLen - 3);
    const shaftLen = Math.max(10, Math.hypot(shaftEndX - startX, shaftEndY - startY));
    const px = -uy, py = ux;

    if (state.uiOpts.showTargetRing && !best.promo) {
      const targetRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      targetRing.setAttribute('cx', String(x2));
      targetRing.setAttribute('cy', String(y2));
      targetRing.setAttribute('r', '40');
      targetRing.setAttribute('fill', 'rgba(34, 197, 94, 0.14)');
      targetRing.setAttribute('stroke', '#22c55e');
      targetRing.setAttribute('stroke-width', '4');
      targetRing.setAttribute('stroke-dasharray', '10 6');
      targetRing.setAttribute('opacity', '0.75');
      svg.appendChild(targetRing);
    }

    if (best.promo) {
      const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ring.setAttribute('cx', String(x2));
      ring.setAttribute('cy', String(y2));
      ring.setAttribute('r', '42');
      ring.setAttribute('fill', 'none');
      ring.setAttribute('stroke', '#22c55e');
      ring.setAttribute('stroke-width', '7');
      ring.setAttribute('opacity', '0.95');
      svg.appendChild(ring);
    }

    const grp = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    grp.setAttribute('filter', 'url(#tc-ext-shadow)');
    grp.setAttribute('opacity', '0.94');

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', String(startX));
    line.setAttribute('y1', String(startY));
    line.setAttribute('x2', String(shaftEndX));
    line.setAttribute('y2', String(shaftEndY));
    line.setAttribute('stroke', '#22c55e');
    line.setAttribute('stroke-width', String(aw));
    line.setAttribute('stroke-linecap', 'round');
    if (state.uiOpts.animateArrow) {
      line.setAttribute('stroke-dasharray', String(shaftLen));
      line.style.setProperty('--tc-arrow-len', String(shaftLen));
      line.setAttribute('class', 'tc-svg-line');
    }

    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    const p1 = (tipX - ux * headLen + px * headW) + ',' + (tipY - uy * headLen + py * headW);
    const p2 = (tipX - ux * headLen - px * headW) + ',' + (tipY - uy * headLen - py * headW);
    poly.setAttribute('points', tipX + ',' + tipY + ' ' + p1 + ' ' + p2);
    poly.setAttribute('fill', '#22c55e');
    if (state.uiOpts.animateArrow) poly.setAttribute('class', 'tc-svg-head');

    grp.appendChild(line);
    grp.appendChild(poly);

    let badgeText = '';
    if (best.promo) badgeText = '=' + best.promo.toUpperCase();
    else if (best.castle) badgeText = best.castle === 'k' ? 'O-O' : 'O-O-O';
    else if (best.givesCheck) badgeText = t('checkTag');

    if (badgeText && state.uiOpts.showArrowLabel) {
      const mx = (startX + shaftEndX) / 2;
      const my = (startY + shaftEndY) / 2;
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', String(mx - 36));
      rect.setAttribute('y', String(my - 12));
      rect.setAttribute('width', '72');
      rect.setAttribute('height', '24');
      rect.setAttribute('rx', '6');
      rect.setAttribute('fill', '#0c1017');
      rect.setAttribute('stroke', '#22c55e');
      rect.setAttribute('stroke-width', '2');

      const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      txt.setAttribute('x', String(mx));
      txt.setAttribute('y', String(my + 4));
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('fill', '#f8fafc');
      txt.setAttribute('font-size', '11');
      txt.setAttribute('font-weight', '700');
      txt.setAttribute('font-family', 'monospace');
      txt.textContent = badgeText;

      grp.appendChild(rect);
      grp.appendChild(txt);
    }

    svg.appendChild(grp);
  }

  // Dispatch realistic pointer & mouse events for click-move and drag fallback
  function dispatchPointerAndMouse(el, type, x, y, buttonsVal) {
    const pOpts = {
      pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: buttonsVal,
      clientX: x, clientY: y, bubbles: true, cancelable: true, composed: true, view: window
    };
    const mOpts = {
      button: 0, buttons: buttonsVal, which: buttonsVal ? 1 : 0,
      clientX: x, clientY: y, bubbles: true, cancelable: true, composed: true, view: window
    };
    el.dispatchEvent(new PointerEvent(type, pOpts));
    el.dispatchEvent(new MouseEvent(type.replace('pointer', 'mouse'), mOpts));
  }

  function dispatchClickSequence(el, x, y) {
    dispatchPointerAndMouse(el, 'pointerdown', x, y, 1);
    dispatchPointerAndMouse(el, 'pointerup', x, y, 0);
    el.dispatchEvent(new MouseEvent('click', {
      button: 0, buttons: 0, clientX: x, clientY: y, bubbles: true, cancelable: true, composed: true, view: window
    }));
    if (typeof el.click === 'function') el.click();
  }

  // Poll promotion modal and click the exact recommended promotion piece (including Rook)
  function startPromotionWatcher(boardEl, move, turn) {
    if (!move.promo) return;
    if (state.promoTimerId) { clearInterval(state.promoTimerId); state.promoTimerId = null; }
    let attempts = 0;
    state.promoTimerId = setInterval(() => {
      attempts++;
      const promoEl = findPromoPieceEl(boardEl, turn, move.promo);
      if (promoEl) {
        promoEl.classList.add('tc-promo-circle');
        const pr = promoEl.getBoundingClientRect();
        dispatchClickSequence(promoEl, pr.left + pr.width / 2, pr.top + pr.height / 2);
        clearInterval(state.promoTimerId);
        state.promoTimerId = null;
      } else if (attempts >= 32) {
        clearInterval(state.promoTimerId);
        state.promoTimerId = null;
      }
    }, 65);
  }

  // Execute a move on Chess.com via click-to-move first, then drag fallback if unchanged
  function triggerBoardMove(boardEl, move, turn, sigBefore) {
    state.autoExecuting = true;
    const rect = boardEl.getBoundingClientRect();
    const flipped = isFlipped(boardEl);
    const col1 = flipped ? 7 - move.fromC : move.fromC;
    const row1 = flipped ? 7 - move.fromR : move.fromR;
    const col2 = flipped ? 7 - move.toC : move.toC;
    const row2 = flipped ? 7 - move.toR : move.toR;
    const cell = rect.width / 8;

    const sx = rect.left + (col1 + 0.5) * cell + (Math.random() - 0.5) * 4;
    const sy = rect.top + (row1 + 0.5) * cell + (Math.random() - 0.5) * 4;
    const ex = rect.left + (col2 + 0.5) * cell + (Math.random() - 0.5) * 4;
    const ey = rect.top + (row2 + 0.5) * cell + (Math.random() - 0.5) * 4;

    dispatchClickSequence(document.elementFromPoint(sx, sy) || boardEl, sx, sy);

    setTimeout(() => {
      dispatchClickSequence(document.elementFromPoint(ex, ey) || boardEl, ex, ey);
      startPromotionWatcher(boardEl, move, turn);

      state.retryMoveTimerId = setTimeout(() => {
        const curGrid = readBoardFromDom(boardEl);
        const curTurn = curGrid ? inferTurn(boardEl, curGrid) : turn;
        const curSig = curGrid
          ? curGrid.map((r) => r.map((c) => (c ? c.color + c.type : '.')).join('')).join('/') + ':' + curTurn
          : '';
        if (curSig === sigBefore && state.started) {
          dispatchPointerAndMouse(document.elementFromPoint(sx, sy) || boardEl, 'pointerdown', sx, sy, 1);
          setTimeout(() => {
            dispatchPointerAndMouse(boardEl, 'pointermove', (sx + ex) / 2, (sy + ey) / 2, 1);
            dispatchPointerAndMouse(boardEl, 'pointermove', ex, ey, 1);
            dispatchPointerAndMouse(document.elementFromPoint(ex, ey) || boardEl, 'pointerup', ex, ey, 0);
            startPromotionWatcher(boardEl, move, turn);
            setTimeout(() => {
              state.autoExecuting = false;
              state.lastBoardSignature = '';
            }, 340);
          }, 60);
        } else {
          state.autoExecuting = false;
        }
      }, 400);
    }, 80);
  }

  function clearAutoTimers() {
    if (state.autoTimerId) { clearTimeout(state.autoTimerId); state.autoTimerId = null; }
    if (state.countdownId) { clearInterval(state.countdownId); state.countdownId = null; }
    if (state.promoTimerId) { clearInterval(state.promoTimerId); state.promoTimerId = null; }
    if (state.retryMoveTimerId) { clearTimeout(state.retryMoveTimerId); state.retryMoveTimerId = null; }
    state.autoExecuting = false;
  }

  function exportGridFen(grid, turn) {
    let fen = '';
    for (let r = 0; r < 8; r++) {
      let empty = 0;
      for (let c = 0; c < 8; c++) {
        const sq = grid[r][c];
        if (!sq) empty++;
        else {
          if (empty) { fen += empty; empty = 0; }
          fen += sq.color === 'w' ? sq.type.toUpperCase() : sq.type;
        }
      }
      if (empty) fen += empty;
      if (r < 7) fen += '/';
    }
    return fen + ' ' + turn + ' KQkq - 0 1';
  }

  function renderAnalyzeList(panel) {
    const listEl = panel.querySelector('#tc-analyze-list');
    if (!listEl) return;
    const rows = state.analyzeFilterMistakes
      ? state.lastReportRows.filter((r) => r.loss > 60)
      : state.lastReportRows;
    if (!rows.length) {
      listEl.innerHTML = '<div class="tc-muted" style="padding:6px 0;">' + t('noFilterMoves') + '</div>';
      return;
    }
    listEl.innerHTML = rows.map((r) =>
      '<div style="padding:4px 0;border-bottom:1px solid rgba(148,163,184,0.14);">' +
        '<div class="tc-row">' +
          '<span class="tc-mono">' + r.num + (r.turn === 'w' ? '. ' : '... ') + r.san + '</span>' +
          '<span style="color:' + r.color + ';font-weight:600;">' + r.tag + '</span>' +
        '</div>' +
        (r.bestHint ? '<div class="tc-muted">' + t('bestAlt') + ' <span class="tc-mono">' + r.bestHint + '</span></div>' : '') +
      '</div>'
    ).join('');
  }

  // Evaluate full played game moves and render SVG advantage chart + accuracy stats
  function runPostGameAnalysis(panel) {
    const moves = extractMoveListFromDom();
    const listEl = panel.querySelector('#tc-analyze-list');
    const sumEl = panel.querySelector('#tc-analyze-summary');
    const chartEl = panel.querySelector('#tc-analyze-chart');
    const statsEl = panel.querySelector('#tc-analyze-stats');
    if (!moves.length) {
      sumEl.textContent = t('noMovesBoard');
      listEl.innerHTML = '';
      if (chartEl) chartEl.innerHTML = '';
      if (statsEl) statsEl.innerHTML = '';
      state.lastReportRows = [];
      return;
    }

    const grid = createStartGrid();
    let turn = 'w';
    const reportRows = [], evalHistory = [];
    let wAccSum = 0, wCnt = 0, bAccSum = 0, bCnt = 0;
    let goodCnt = 0, inaccCnt = 0, mistCnt = 0, blundCnt = 0;
    let worstRow = null;

    for (let i = 0; i < moves.length; i++) {
      const san = moves[i];
      const beforeEval = evalGridWhite(grid);
      const best = searchBestMoves(grid, turn, 2, 24)[0];
      const bestEvalMover = best ? best.score : (turn === 'w' ? beforeEval : -beforeEval);

      const applied = applySanToGrid(grid, turn, san);
      if (!applied) break;

      const afterEvalWhite = evalGridWhite(grid);
      evalHistory.push(Math.max(-900, Math.min(900, afterEvalWhite)));
      const actualEvalMover = turn === 'w' ? afterEvalWhite : -afterEvalWhite;
      const loss = Math.max(0, bestEvalMover - actualEvalMover);
      const acc = Math.max(10, Math.min(100, 103 * Math.exp(-0.004 * loss) - 3));
      if (turn === 'w') { wAccSum += acc; wCnt++; } else { bAccSum += acc; bCnt++; }

      let tag = '', color = '#94a3b8';
      if (loss > 250) { tag = '?? ' + t('blundCnt'); color = '#f87171'; blundCnt++; }
      else if (loss > 120) { tag = '? ' + t('mistCnt'); color = '#fb923c'; mistCnt++; }
      else if (loss > 60) { tag = '?! ' + t('inaccCnt'); color = '#facc15'; inaccCnt++; }
      else { tag = '★ ' + t('goodCnt'); color = '#4ade80'; goodCnt++; }

      const row = {
        num: Math.floor(i / 2) + 1,
        turn, san, tag, color, loss,
        bestHint: (loss > 65 && best) ? toAlgebraic(best.fromR, best.fromC) + '→' + toAlgebraic(best.toR, best.toC) : null
      };
      reportRows.push(row);
      if (!worstRow || row.loss > worstRow.loss) worstRow = row;
      turn = turn === 'w' ? 'b' : 'w';
    }

    state.lastReportRows = reportRows;
    const wAcc = wCnt ? Math.round(wAccSum / wCnt) : 100;
    const bAcc = bCnt ? Math.round(bAccSum / bCnt) : 100;
    const openingName = detectOpeningName(moves);
    state.lastReportSummary = { wAcc, bAcc, openingName, goodCnt, inaccCnt, mistCnt, blundCnt };

    sumEl.innerHTML = '<strong>' + openingName + '</strong><br/>' +
      t('whiteLbl') + ': <span class="tc-mono" style="color:#4ade80;font-weight:700;">' + wAcc + '%</span> · ' +
      t('blackLbl') + ': <span class="tc-mono" style="font-weight:700;">' + bAcc + '%</span>' +
      (worstRow && worstRow.loss > 90 ? '<br/><span class="tc-muted">' + t('critMoment') + ' <strong style="color:#f87171;">' + worstRow.num + (worstRow.turn === 'w' ? '. ' : '... ') + worstRow.san + '</strong>' + (worstRow.bestHint ? ' (' + worstRow.bestHint + ')' : '') + '</span>' : '');

    if (statsEl) {
      statsEl.innerHTML =
        '<div class="tc-stat-cell"><strong style="color:#4ade80;">' + goodCnt + '</strong><div class="tc-muted">' + t('goodCnt') + '</div></div>' +
        '<div class="tc-stat-cell"><strong style="color:#facc15;">' + inaccCnt + '</strong><div class="tc-muted">' + t('inaccCnt') + '</div></div>' +
        '<div class="tc-stat-cell"><strong style="color:#fb923c;">' + mistCnt + '</strong><div class="tc-muted">' + t('mistCnt') + '</div></div>' +
        '<div class="tc-stat-cell"><strong style="color:#f87171;">' + blundCnt + '</strong><div class="tc-muted">' + t('blundCnt') + '</div></div>';
    }

    if (chartEl && evalHistory.length >= 2) {
      const W = 280, H = 54;
      const pts = evalHistory.map((v, idx) => {
        const x = (idx / (evalHistory.length - 1)) * W;
        const y = H / 2 - (v / 900) * (H / 2 - 4);
        return x.toFixed(1) + ',' + y.toFixed(1);
      }).join(' ');
      const stroke = state.theme === 'light' ? '#ea580c' : '#38bdf8';
      chartEl.innerHTML =
        '<line x1="0" y1="' + (H / 2) + '" x2="' + W + '" y2="' + (H / 2) + '" stroke="rgba(148,163,184,0.3)" stroke-dasharray="3 3" stroke-width="1"/>' +
        '<polyline fill="none" stroke="' + stroke + '" stroke-width="2" points="' + pts + '"/>';
    }

    renderAnalyzeList(panel);
  }

  const FALLBACK_ICON_DARK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAHO0lEQVR42u1ZDWwU1Ram/Ai+IipPAREVEGi73Z2Ze0eMzx/CC7HvPUWNxjx9oMaQgAV/+kO7pd1td2bnb1U0MRqRPBQlBgE1/sSn4RGe+AOaaGnr38NaKXS31La72539m9lVep935rYW7FZq29nmhZuc7NyZe07Od+85555zdsKEs+P/bBSWNc5luO57gKCKwNvzDBBjTzJcsJxyB/40Z1n5pHGrOF33w1IgqG+yip5ifWk0GEEp3szw4fVL1u6bMm4UX3D3y5MBH+ZZJfWjqWTiB+Dt2cpwXeto1/E76dr21YAP1wEhcpBVUr3GGjn5KeXyL8y68vNWbp4IhOh2Y4cVPclwXdX5xftzM62nqluXQzHWQEAcp2qO52cVAODDNUSZLqaug8XvEEKTEEK3I4S2IYSKT+exlXx2LhCjewjfN4VljTOyY/PuQB7edWzztDuwjCifhxA6hBD6ESH0PkLo3sF4Cx7+dCoUYwcxCCBEfdnZfTG61VCADz1FlF+EEDqBEGpACLG/xe/Y1OLA4KGsRW2lDRdbqvziNe9Mg3IyxCr6T46qbxc+XFqFAXyIEPovQmjmGW+CoL6ON4Hhw+ssBcBwwasNGxZjjWT3lyJz/G14crrXG6coRrdZbT53GgAE9XUCYAMxn8nD8qPa9huJM++zFACUEqtMB1R3EwBX/Oy8RcMPBO1/JgAOWG1CN5Cb9eCI5Hi67idydloKgKppuwAqugZlLVlYWj/zd5uit8e4BIE3Um55GIVSnESQYOXvSvrKm+ZCWVNxCkK5/IssB8B4uq5jldRJKGthqvrolcPhXfpEOgcIkT1ZMZ9TTSDyLFHiK3vF17PPhGfGwuU5jKer1nReLeSoapmfNQD5Gz7+AxRj+0kkaaNr2/8Knf7MZlPxzWwgqHvM5C+VgFL8pnFQB3TOgFK8nijVCwT1PwwXXG93Nl+16P63L7eVHl5M155YyfChp6Gs9fTVBnTtiVvGRT3gqD46E8paN+tLYVM6nqmYMU5J0WKsogdI5NmQdeWpmrbpUEq8Rfzg34vXvDuZ4YLLoBT3QDn5GutL74WK/i8oxZ9j+OB99qrvZgFv5DZSP3TT7nY2W7s+DwjqRignj5Aq7Du7s/nSM+FlfekcKMZ8BEQCCOoWyuW//uJr1k4cc8XtlUcugmLsn6yia8Tm01BK7HBUNc8ajpyZYDW+xNb1mZOZ0MXq6doTK8Ywfei+DMrJ7/sqKSjGcKdh7khk2kobpwBvzy1QTu4ya+rUSSjGxia1hlLiVZJCP0vXdbBAUItoT2cR5Q4UAW+kiPWli4AYXZH/4IcZWyeUq20xXkfXdhQBIVoEpbjBh4lyB25mFT2Gwyvl8s8fZZtvnc0qehrKWlthxddTWV96R8ZIIydfBN7w1EHynuWsoocz8S1Y9cpcIERcJEJtGu2eDwSC2sBw3T5yGjugnOxl+ODdrC99ex9BOfkCUegte+WRaQOUX4lDKJQ1P5STq07jedMEsPMSu/NbBxAiTbSnUxxTZzZPIIUYrvuUFsqSB/ZPZPjwZlIrvOHY9H0uwwXvYI3MNdlC1bQt+ZUsRX+MAJhjWRgdYELTB8mPcoAYfYLcDfuAN7Ic1w2O6tYFGWoLA8DCVbsusQ6AksoIoD/WS3Ge+MTHjKfzwozRjQ89bpzAaksB6EMCAHy4BAiRYuANO1lfqhcq2ieO6taLMoTnLADAJqToyFby+Sk+8Edw7wQgRN2sL90LxNgBR1XLFOCNPML6Uj9BOdnAeDrn/PoEwo/3RSFLAUA5eZLxdOGi/No+gmLsUdIm2Wd3Np8/QMk1+KLCFyAQo6fwAG9kJwFwaTaceJB7QHsv/6FD0wex9X+wSkof4h6wDgDl8v+FcvkrKFebQXRdRyXl8m+k3IGH8h88eG7m7PXYCobrrmT4UKXB6w5UMFzQyfAh5/y7duRaU0YKajXwRnZRNcfuGg15ecUfzIJSYhvDh56h3P7zxraQ58NlxExwb3/UjhxK8e0kI31jydq9o//vTV7x+5OAoG4mIfEYw4dsoym/4JHPcqGU2Esuv720OzB6t3L+ho9wL3/3L3l7tAMI6hc4ZwFC5EuT8NygJvJt4LsvBv9+2hpv5OiAQNAKpQQcneMVY8+T6ukQiT6Dk6K/ZNBQa3D4lRIvQll7aQg5u1kllWKVVDtd1zFvhDXvsatxpwGnA8DbM82yfpOg9rXdnxupICOfYTxdK62sufOKD0yCUrwF/+N5IfX3nJEkbVswALvzyK2FFV/StrImylbWQNnK8W9j/2/hRvytkbKVHjappJ4qKKkn8wbK4CtvogpKD/e/Lyj53Hg25/WmPLy2xOQHgvqRka6UHs4dAQB9y1B9HisISvHpI+h99tzM8CEODCBjLqgc60tzrKKb5EuZc1+ag3Ky/xl/A3yYA0Kk/x3mxTJMXo2DsmbySXFTNh/ulwe8PR7K1XbOhLNjHI//AX4gtaSmyb0KAAAAAElFTkSuQmCC';
  const FALLBACK_ICON_LIGHT = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAHV0lEQVR42u1Za2wc1RW+TrI7szu7O7tjr2Pvrp0HxkFA7MRu+oCShoRueZi2VEhtcR+oqiISqa1Kk+y892nHS/xKm8ZJ5ZCQHwkOjQI/oIKolFYEoWruvTv7SAwJSaFQkNJAKSqUR5wyM9fgNF43ju2xVTHS0c69c8/ROfee851z7gLw2fN/9pR6m0M4XvU9JPsySPHvQJKnF8crf6GnI196/Znu+XNW8VyyZhWS2Uc1nnpfizkujEdQZE5ildvwwu5bHHNG8dNDP1iA1EBK450fEiXfQEpgN44H1+sdi+7OpULtSOVUpLDHNN45Yq4RXM/rmbqls678q09smYdk315zh3nqXRwPCid2rWPKrdc7l6yBkgdbRrhf0Tvqr5lVA5AaEMmOnsXJ2lYybfj5XQCAQQDAfZfEyPZVLiT7HiF8x4u9zb5ZUV7PRJYZu274fC4dWW3MVQCwDADwHADgQwDAHwAA3x+P9/gvv0hByXPMMALJvq7Z2X3Zu9tUQOW2k6kGAMDfAAAYAND6v/jzXVctN4yHAv3PUt/KoK3Kv/hgGw0F1zmNpz7KZxuX7tszYEz/CQBwAgDAXf4m+A4bm4BVbr2tBuB45RdMH5Y8OdN1KipWAQAuAABum5ScRHCD5UbePfa6j+S92zRA9h0mUxuJ+yyYVO5Ih79KgvmorQZA0X0PCcAhMrXo4+CNThoI0uGbiQF/tNmFqm4iLnRsSnISwXtJ8jtgL4R21PshT78HBfrdYn8rd8WuqPjNJIgU9n7bYRSKDEGQys1Xwl/sbQpBwfW2UYLomboG2w3AieCNGu88DwXXm3rnkqsmw6sJdAWS2UOWG9rsPv/lAgPEh4uF7usWXg7P26eersCJoGIFL32u0NWweNYMOPHrG91Q8vyeIMkruXTo1peO/Li822y7diGSfYes4s/5Lygyt8+BPmChD4oMJEqNINn3NI5XbixkGz93cu/X60v9LY25VG0bVrlfQYH+x2hvkEvV3jkn+oH81qUcFOi/azGn4Uovl2tmzFPi6Xc0nnrNQh7/xllXXu+o90CReYzEwVMvDt62AMcrV0OJiUPB9Vst5ngS8tTjUGR24XjlDwvZxmqk+L9J+oezuXSodbZ2PYJkdhMU3cOW8u6ThWxj+LIQKOaoQJKna7QJQjI7oGfqvnz2z4PzZlzxwgPXVEHJM6jx1HvE5z+Aont/IXt19WTkvKkPGQi2XuOpV0fdC0kelEuFbplJ3K+Dguul0U4KSZ779UwkNKUbjL4VDqT474SCa8jqqZ3nkeSZmdIaiswj1k55d+aSNa1I9kVzieqong5HkcJGtZgjiiTvuuGdN82fIGauNtblUjVRJHujUGRMPoP0dLhN46l3DHjVM3XTmxvynYtrNJ76wMD6Yvf1lBZz7C+LNIJrH1Y5+tKkF1ij8dRb5fjOHGgPI4WVSW3ETzfWtyDZh3G8qouU0/uh4BrBKvcdLea4a5Sg4HqQKPRYIbuMHpOx2wwIhQL9V1KKj+V51OA5faA9VMg2Lkcyq+cS1ZkZDWbrBJwXcLzqoiuU4YGvzMMq1016hSP5rgYGx6u+ZQQ9FFyn9I76xktk8dQDxIBa22B0jAt5xukVKpDk7SG54ShS/GugyBzLb126pEx7us004GB7yD4DeGdZA0axHopMksTEszhRHSiLbiq3jcSAnQZQExqA1cDPkMzeh5RATIs5R6BAP5/fuqSqTHfXbbnQPTa7EE9dKPW1XBQD5/SDxlWJUSqPIMn7TKGrwYEU9qdazPkRFFwYJ6pryp3A6YPtYVsNgILrPE4Ejab8hlFCkidLcsXRQraRHaPkj4xEZSVA79qLeBT/QdOF7DZggjzwuxM7bvCMs9Pf1Xjnv8vx2XoCeqbua3qmbtMo5VI1m/VMZJOeifzEaHLKZ+JF63C8ajNWuc0mbzq8Cccrt2CV23Lm0L0em+5EfQJS2IfznYu/PR3yhgfWVEPRPYhVboeeiXhntpFXuZ+TXvZlvaN+2o4cSp69pCI98sJvotP/783w7rXzkcz2mJDI03/B8cprp1N+afsqBorup0jyezKXDtdMn/I7Vxt3+UOf1u3e15HsyyOZzSOFLVxEY+dkMpbJuzJmbK0pfrLOHPtPfwoE9Bkoulum63j3kH72OYI+4xNPPWTSRGsM+BXd+6BAPzSBHKM3eF/jna/lUrWRqaFN56LPGzcNRjmAlABt232TzG4gp71rqoiTMq8PE8E2O3vu4V1r50OROQVF9xtvFQ5XTKVoM2/eCtll3yh2X9dc7G5qLvU2m7/FHuN3uTkudV/fXOxpai71rWwyqb+l6Xh/i/Xet6Kp1NNkre1b+cn88f5W890atxhrmkq9K5pL/ZYMJPuetcqVlcxUiraBie557CAoMlee4JDivwOrXAKNIXMs+xIfl8xJjacSUKCTGu80xiZBwZW03p3md6QEEkhmrXHMYfIaMiBPJSFPG/zmNygylmw1kNB4g9eZRIo/oWfqnOCzZw4//wGYANrTBu8jPgAAAABJRU5ErkJggg==';

  function getFallbackIconUrl(theme) {
    return theme === 'light' ? FALLBACK_ICON_LIGHT : FALLBACK_ICON_DARK;
  }

  function getThemeIconUrl(theme) {
    try {
      if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getURL) {
        return chrome.runtime.getURL(theme === 'light' ? 'icons/icon-light-48.png' : 'icons/icon-dark-48.png');
      }
    } catch (_e) {}
    return getFallbackIconUrl(theme);
  }

  const GEAR_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';

  // Build floating assistant panel, options dropdown, and bottom-right reopen button
  function createPanel() {
    const iconSrc = getThemeIconUrl(state.theme);
    const panel = document.createElement('div');
    panel.id = 'tacticachess-panel';
    panel.innerHTML =
      '<div id="tacticachess-header">' +
        '<div class="tc-brand-wrap">' +
          '<img id="tc-brand-logo" src="' + iconSrc + '" class="tc-brand-icon" alt="Loop Chess" />' +
          '<span>Loop Chess</span>' +
        '</div>' +
        '<div class="tc-head-actions">' +
          '<button id="tc-opts-btn" class="tc-opts-btn" title="Options" aria-label="Options">' + GEAR_SVG + '</button>' +
          '<button id="tc-min" class="tc-icon-btn" title="Minimize">—</button>' +
          '<button id="tc-close" class="tc-icon-btn" title="Close">×</button>' +

          '<div id="tc-opts-menu">' +
            '<div class="tc-row" style="border-bottom:1px solid rgba(148,163,184,0.2);padding-bottom:6px;">' +
              '<span class="tc-opt-title" data-i18n="optsTitle">Interface Options</span>' +
              '<button id="tc-opts-reset" class="tc-icon-btn" style="font-size:11px;" data-i18n="resetBtn">Reset</button>' +
            '</div>' +

            '<div>' +
              '<span class="tc-opt-sub" data-i18n="langLbl">Language</span>' +
              '<select id="tc-lang-select" class="tc-select">' +
                '<option value="en">English</option>' +
                '<option value="es">Español</option>' +
                '<option value="ru">Русский</option>' +
                '<option value="pt">Português</option>' +
                '<option value="ja">日本語</option>' +
                '<option value="fr">Français</option>' +
                '<option value="it">Italiano</option>' +
                '<option value="de">Deutsch</option>' +
              '</select>' +
            '</div>' +

            '<div>' +
              '<span class="tc-opt-sub" data-i18n="appearanceLbl">Appearance (Theme & Logo)</span>' +
              '<div class="tc-seg-2" id="tc-theme-tabs">' +
                '<button class="tc-btn active" data-theme="dark" data-i18n="themeDark">Dark (Blue/Black)</button>' +
                '<button class="tc-btn" data-theme="light" data-i18n="themeLight">Light (Orange)</button>' +
              '</div>' +
            '</div>' +

            '<div>' +
              '<div class="tc-row" style="margin-bottom:3px;">' +
                '<span class="tc-opt-sub" style="margin:0;" data-i18n="opacityLbl">Panel Opacity</span>' +
                '<span id="tc-opacity-lbl" class="tc-mono tc-accent-txt">96%</span>' +
              '</div>' +
              '<input id="tc-opacity-range" class="tc-range" type="range" min="75" max="100" step="1" value="96" />' +
            '</div>' +

            '<div>' +
              '<span class="tc-opt-sub" data-i18n="scaleLbl">Panel Size</span>' +
              '<div class="tc-seg-3" id="tc-scale-tabs">' +
                '<button class="tc-btn" data-scale="compact" data-i18n="scaleCompact">Compact</button>' +
                '<button class="tc-btn active" data-scale="normal" data-i18n="scaleNormal">Normal</button>' +
                '<button class="tc-btn" data-scale="large" data-i18n="scaleLarge">Large</button>' +
              '</div>' +
            '</div>' +

            '<div>' +
              '<span class="tc-opt-sub" data-i18n="arrowWidthLbl">Green Arrow Width</span>' +
              '<div class="tc-seg-3" id="tc-awidth-tabs">' +
                '<button class="tc-btn" data-awidth="thin" data-i18n="widthThin">Thin</button>' +
                '<button class="tc-btn active" data-awidth="normal" data-i18n="widthNormal">Medium</button>' +
                '<button class="tc-btn" data-awidth="thick" data-i18n="widthThick">Thick</button>' +
              '</div>' +
            '</div>' +

            '<div>' +
              '<label class="tc-opt-check"><span data-i18n="optAnim">Smooth arrow animation</span><input id="opt-animateArrow" type="checkbox" checked /></label>' +
              '<label class="tc-opt-check"><span data-i18n="optLabel">Tactical arrow label</span><input id="opt-showArrowLabel" type="checkbox" checked /></label>' +
              '<label class="tc-opt-check"><span data-i18n="optRing">Destination target ring</span><input id="opt-showTargetRing" type="checkbox" checked /></label>' +
              '<label class="tc-opt-check"><span data-i18n="optEval">Eval & Win Probability bar</span><input id="opt-showEvalBar" type="checkbox" checked /></label>' +
              '<label class="tc-opt-check"><span data-i18n="optMate">Mate-in-1 danger alerts</span><input id="opt-showMateAlerts" type="checkbox" checked /></label>' +
              '<label class="tc-opt-check"><span data-i18n="optSound">Tactical sound effects</span><input id="opt-soundEnabled" type="checkbox" checked /></label>' +
              '<label class="tc-opt-check"><span data-i18n="optAutoLoss">Natural 10% loss (Auto)</span><input id="opt-autoLoss10Pct" type="checkbox" checked /></label>' +
            '</div>' +

            '<button id="tc-reset-pos" class="tc-secondary-btn" data-i18n="resetPos">Reset panel position</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="tc-tabs" id="tc-main-tabs">' +
        '<button class="tc-tab-btn active" data-tab="assistant" data-i18n="tabAssistant">Live Assistant</button>' +
        '<button class="tc-tab-btn" data-tab="analyze" data-i18n="tabAnalyze">Game Analyzer</button>' +
      '</div>' +

      '<div class="tc-body" id="tc-body-assistant">' +
        '<button id="tc-start-btn" class="tc-start-btn">Start Assistant (Alt+S)</button>' +
        '<div id="tc-mate-alert" class="tc-alert" data-i18n="mateAlert">Mate danger! Enemy threatens checkmate in 1.</div>' +
        '<div id="tc-tactic-badge" class="tc-tactic-badge"></div>' +

        '<div id="tc-eval-box" class="tc-box">' +
          '<div class="tc-row">' +
            '<span id="tc-opening-lbl" class="tc-muted" style="max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Evaluation / Win %</span>' +
            '<span id="tc-eval-lbl" class="tc-mono tc-accent-txt">0.0 · 50%</span>' +
          '</div>' +
          '<div class="tc-win-bar"><div id="tc-win-fill" class="tc-win-fill"></div></div>' +
          '<div class="tc-row" style="margin-top:5px;font-size:10.5px;">' +
            '<span id="tc-mat-lbl" class="tc-muted tc-mono">Equal material · Opening</span>' +
            '<span id="tc-clock-lbl" class="tc-muted tc-mono"></span>' +
          '</div>' +
          '<div id="tc-pv-line" class="tc-pv-line tc-mono" style="display:none;"></div>' +
        '</div>' +

        '<div class="tc-row">' +
          '<span data-i18n="eloSec">1. Engine Elo</span>' +
          '<strong id="tc-elo-val" class="tc-mono tc-accent-txt">1500 Elo</strong>' +
        '</div>' +
        '<div class="tc-seg-3" id="tc-elo-tabs">' +
          '<button class="tc-btn active" data-elo="base" data-i18n="eloBase">Base Elo</button>' +
          '<button class="tc-btn" data-elo="varied" data-i18n="eloVaried">Varied</button>' +
          '<button class="tc-btn" data-elo="max" data-i18n="eloMax">Max Power</button>' +
        '</div>' +
        '<div id="tc-elo-base-box">' +
          '<div class="tc-presets-5" id="tc-elo-presets">' +
            '<button class="tc-preset-btn" data-preset="800">800</button>' +
            '<button class="tc-preset-btn" data-preset="1200">1200</button>' +
            '<button class="tc-preset-btn" data-preset="1600">1600</button>' +
            '<button class="tc-preset-btn" data-preset="2000">2000</button>' +
            '<button class="tc-preset-btn" data-preset="2400">2400</button>' +
          '</div>' +
          '<input id="tc-base-range" class="tc-range" type="range" min="400" max="2400" step="50" value="1500" />' +
        '</div>' +
        '<div id="tc-elo-varied-box" style="display:none;">' +
          '<div class="tc-row tc-muted">' +
            '<span><span data-i18n="minLbl">Min:</span> <strong id="tc-min-lbl" class="tc-mono">1100</strong></span>' +
            '<span><span data-i18n="maxLbl">Max:</span> <strong id="tc-max-lbl" class="tc-mono">1900</strong></span>' +
          '</div>' +
          '<input id="tc-min-range" class="tc-range" type="range" min="400" max="2200" step="50" value="1100" />' +
          '<input id="tc-max-range" class="tc-range" type="range" min="500" max="2400" step="50" value="1900" />' +
          '<button id="tc-reroll-elo" class="tc-secondary-btn" style="margin-top:4px;" data-i18n="rerollElo">Re-roll Elo in range</button>' +
        '</div>' +

        '<div class="tc-row"><span data-i18n="modeSec">2. Assistant Mode</span></div>' +
        '<div class="tc-seg-2" id="tc-mode-tabs">' +
          '<button class="tc-btn active" data-mode="manual" data-i18n="modeManual">Manual (1 Arrow)</button>' +
          '<button class="tc-btn" data-mode="auto" data-i18n="modeAuto">Automatic</button>' +
        '</div>' +

        '<button id="tc-play-arrow-btn" class="tc-exec-btn" disabled data-i18n="execArrow">▶ Execute Green Arrow (Alt+M)</button>' +

        '<div class="tc-row"><span data-i18n="styleSec">AI Tactical Style</span></div>' +
        '<div class="tc-seg-3" id="tc-style-tabs">' +
          '<button class="tc-btn active-blue" data-style="balanced" data-i18n="styleBal">Balanced</button>' +
          '<button class="tc-btn" data-style="aggressive" data-i18n="styleAgg">Aggressive</button>' +
          '<button class="tc-btn" data-style="solid" data-i18n="styleSol">Solid</button>' +
        '</div>' +

        '<div class="tc-seg-2">' +
          '<button id="tc-threats-btn" class="tc-secondary-btn" data-i18n="threatsBtn">Threats (Alt+T)</button>' +
          '<button id="tc-copy-fen" class="tc-secondary-btn" data-i18n="copyFen">Copy FEN</button>' +
        '</div>' +

        '<div id="tc-auto-options" style="display:none;" class="tc-box">' +
          '<div class="tc-row">' +
            '<span id="tc-timer-label">Idle (press Start)...</span>' +
            '<span id="tc-timer-sec" class="tc-mono tc-accent-txt">—</span>' +
          '</div>' +
          '<div class="tc-progress"><div id="tc-progress-bar" class="tc-progress-bar"></div></div>' +
          '<div class="tc-row" style="margin-top:8px;">' +
            '<span class="tc-muted tc-mono" id="tc-stats-lbl">Games: 1</span>' +
            '<div style="display:flex;gap:4px;">' +
              '<button id="tc-move-now-btn" class="tc-secondary-btn" style="width:auto;padding:4px 8px;" data-i18n="moveNow">Move now</button>' +
              '<button id="tc-auto-pause-btn" class="tc-secondary-btn" style="width:auto;padding:4px 10px;" data-i18n="pauseBtn">Pause</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div id="tc-explain-box" class="tc-box" style="display:none;">' +
          '<div class="tc-box-title" data-i18n="explainTitle">Optimal Move & Explanation</div>' +
          '<div id="tc-explain" class="tc-muted">Idle. Press "Start Assistant" to run Automatic mode.</div>' +
          '<div id="tc-cands"></div>' +
        '</div>' +
      '</div>' +

      '<div class="tc-body" id="tc-body-analyze" style="display:none;">' +
        '<div class="tc-box">' +
          '<div class="tc-box-title" data-i18n="proTitle">3. Pro Match Analyzer</div>' +
          '<div id="tc-analyze-summary" class="tc-muted" data-i18n="proIdle">Automatically runs at game end, or click below to scan now.</div>' +
          '<div id="tc-analyze-stats" class="tc-stats-grid"></div>' +
        '</div>' +
        '<svg id="tc-analyze-chart" class="tc-analyze-chart" viewBox="0 0 280 54" preserveAspectRatio="none"></svg>' +
        '<button id="tc-scan-game" class="tc-action" data-i18n="scanGame">Analyze Board Moves</button>' +
        '<div class="tc-seg-3">' +
          '<button id="tc-filter-mistakes" class="tc-secondary-btn" data-i18n="filterErrs">Mistakes only</button>' +
          '<button id="tc-copy-pgn" class="tc-secondary-btn" data-i18n="copyPgn">Copy PGN</button>' +
          '<button id="tc-export-report" class="tc-secondary-btn" data-i18n="exportTxt">Save .TXT</button>' +
        '</div>' +
        '<div id="tc-analyze-list" class="tc-box" style="max-height:200px;overflow-y:auto;font-size:11px;"></div>' +
      '</div>';
    document.body.appendChild(panel);

    const brandLogoEl = panel.querySelector('#tc-brand-logo');
    if (brandLogoEl) {
      brandLogoEl.addEventListener('error', () => {
        if (brandLogoEl.dataset.fallbackApplied === '1') return;
        brandLogoEl.dataset.fallbackApplied = '1';
        brandLogoEl.src = getFallbackIconUrl(state.theme);
      });
    }

    const reopenBtn = document.createElement('button');
    reopenBtn.id = 'tacticachess-reopen-btn';
    reopenBtn.title = t('reopenTitle');
    reopenBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
    document.body.appendChild(reopenBtn);

    const optsBtn = panel.querySelector('#tc-opts-btn');
    const optsMenu = panel.querySelector('#tc-opts-menu');

    const syncStartButton = () => {
      const btn = panel.querySelector('#tc-start-btn');
      if (state.started) {
        btn.textContent = t('stopBtn');
        btn.classList.add('running');
      } else {
        btn.textContent = t('startBtn');
        btn.classList.remove('running');
      }
    };

    const updateEloLabel = () => {
      panel.querySelector('#tc-elo-val').textContent =
        state.eloMode === 'max' ? t('eloMaxTxt') : state.activeElo + ' Elo';
      panel.querySelectorAll('#tc-elo-presets .tc-preset-btn').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.preset) === state.baseElo);
      });
    };

    // Translate all static & dynamic panel labels when language changes
    const applyLanguage = (nextLang) => {
      state.lang = I18N[nextLang] ? nextLang : 'en';
      const langSel = panel.querySelector('#tc-lang-select');
      if (langSel) langSel.value = state.lang;
      panel.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = t(el.dataset.i18n);
      });
      reopenBtn.title = t('reopenTitle');
      const pauseBtn = panel.querySelector('#tc-auto-pause-btn');
      if (pauseBtn) pauseBtn.textContent = state.autoPaused ? t('resumeBtn') : t('pauseBtn');
      const statsLbl = panel.querySelector('#tc-stats-lbl');
      if (statsLbl) statsLbl.textContent = t('gamesLbl') + ' ' + state.gamesCount;
      const timerLbl = panel.querySelector('#tc-timer-label');
      if (timerLbl && !state.started) timerLbl.textContent = t('waitStart');
      const explainEl = panel.querySelector('#tc-explain');
      if (explainEl && !state.started) explainEl.textContent = t('explainIdle');
      syncStartButton();
      updateEloLabel();
      try {
        localStorage.setItem('loop_chess_lang', state.lang);
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
          chrome.storage.local.set({ tc_lang: state.lang });
        }
      } catch (_e) {}
      state.lastBoardSignature = '';
      scheduleTick(10);
    };

    const applyUiOpts = (nextOpts) => {
      state.uiOpts = { ...DEFAULT_UI_OPTS, ...(nextOpts || {}) };
      panel.style.opacity = String(Math.max(0.75, Math.min(1, state.uiOpts.opacity / 100)));
      panel.classList.remove('tc-scale-compact', 'tc-scale-large');
      if (state.uiOpts.panelScale === 'compact') panel.classList.add('tc-scale-compact');
      else if (state.uiOpts.panelScale === 'large') panel.classList.add('tc-scale-large');

      const opRange = panel.querySelector('#tc-opacity-range');
      const opLbl = panel.querySelector('#tc-opacity-lbl');
      if (opRange) opRange.value = String(state.uiOpts.opacity);
      if (opLbl) opLbl.textContent = state.uiOpts.opacity + '%';

      panel.querySelectorAll('#tc-scale-tabs .tc-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.scale === state.uiOpts.panelScale);
      });
      panel.querySelectorAll('#tc-awidth-tabs .tc-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.awidth === state.uiOpts.arrowWidth);
      });

      ['animateArrow', 'showArrowLabel', 'showTargetRing', 'showEvalBar', 'showMateAlerts', 'soundEnabled', 'autoLoss10Pct'].forEach((k) => {
        const el = panel.querySelector('#opt-' + k);
        if (el) el.checked = Boolean(state.uiOpts[k]);
      });

      const evalBox = panel.querySelector('#tc-eval-box');
      if (evalBox) evalBox.style.display = state.uiOpts.showEvalBar ? 'block' : 'none';

      try {
        localStorage.setItem('loop_chess_ui_opts', JSON.stringify(state.uiOpts));
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
          chrome.storage.local.set({ tc_ui_opts: state.uiOpts });
        }
      } catch (_e) {}
    };

    const applyTheme = (nextTheme) => {
      state.theme = nextTheme === 'light' ? 'light' : 'dark';
      const isLight = state.theme === 'light';
      panel.classList.toggle('tc-theme-light', isLight);
      reopenBtn.classList.toggle('tc-theme-light', isLight);
      const logo = panel.querySelector('#tc-brand-logo');
      if (logo) {
        logo.dataset.fallbackApplied = '';
        logo.src = getThemeIconUrl(state.theme);
      }
      panel.querySelectorAll('#tc-theme-tabs .tc-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.theme === state.theme);
      });
      try {
        localStorage.setItem('loop_chess_theme', state.theme);
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
          chrome.storage.local.set({ tc_theme: state.theme });
        }
      } catch (_e) {}
    };

    // Hydrate saved theme, language, and UI options from localStorage + chrome.storage
    try {
      const savedLang = localStorage.getItem('loop_chess_lang');
      if (savedLang && I18N[savedLang]) applyLanguage(savedLang);
      const localSaved = localStorage.getItem('loop_chess_theme');
      if (localSaved === 'light' || localSaved === 'dark') applyTheme(localSaved);
      const localOpts = localStorage.getItem('loop_chess_ui_opts');
      if (localOpts) applyUiOpts(JSON.parse(localOpts));
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(['tc_theme', 'tc_ui_opts', 'tc_lang'], (res) => {
          if (res && res.tc_lang && I18N[res.tc_lang]) applyLanguage(res.tc_lang);
          if (res && (res.tc_theme === 'light' || res.tc_theme === 'dark')) applyTheme(res.tc_theme);
          if (res && res.tc_ui_opts) applyUiOpts(res.tc_ui_opts);
        });
      }
    } catch (_e) {}

    panel.__applyTheme = applyTheme;
    panel.__applyLanguage = applyLanguage;

    const setOptionsOpen = (open) => {
      state.optionsOpen = open;
      optsMenu.classList.toggle('open', open);
      optsBtn.classList.toggle('open', open);
    };

    optsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOptionsOpen(!state.optionsOpen);
    });

    document.addEventListener('mousedown', (e) => {
      if (state.optionsOpen && !e.target.closest('#tc-opts-menu') && !e.target.closest('#tc-opts-btn')) {
        setOptionsOpen(false);
      }
    });

    reopenBtn.addEventListener('click', () => {
      state.visible = true;
      panel.style.display = 'block';
      reopenBtn.style.display = 'none';
    });

    // Enable drag-and-drop repositioning via header bar
    const header = panel.querySelector('#tacticachess-header');
    let dragging = false, ox = 0, oy = 0;
    header.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, input, select, #tc-opts-menu')) return;
      dragging = true;
      const r = panel.getBoundingClientRect();
      ox = e.clientX - r.left;
      oy = e.clientY - r.top;
    });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      panel.style.right = 'auto';
      panel.style.left = Math.max(8, Math.min(window.innerWidth - 360, e.clientX - ox)) + 'px';
      panel.style.top = Math.max(8, Math.min(window.innerHeight - 60, e.clientY - oy)) + 'px';
    });
    window.addEventListener('pointerup', () => { dragging = false; });

    panel.querySelector('#tc-lang-select').addEventListener('change', (e) => {
      applyLanguage(e.target.value);
    });

    panel.querySelector('#tc-reset-pos').addEventListener('click', () => {
      panel.style.left = 'auto';
      panel.style.right = '20px';
      panel.style.top = '74px';
      setOptionsOpen(false);
    });

    panel.querySelector('#tc-opts-reset').addEventListener('click', () => {
      applyUiOpts(DEFAULT_UI_OPTS);
      applyLanguage('en');
    });

    panel.querySelector('#tc-opacity-range').addEventListener('input', (e) => {
      applyUiOpts({ ...state.uiOpts, opacity: parseInt(e.target.value, 10) });
    });

    panel.querySelectorAll('#tc-scale-tabs .tc-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyUiOpts({ ...state.uiOpts, panelScale: btn.dataset.scale }));
    });

    panel.querySelectorAll('#tc-awidth-tabs .tc-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyUiOpts({ ...state.uiOpts, arrowWidth: btn.dataset.awidth });
        state.lastBoardSignature = '';
        scheduleTick(10);
      });
    });

    ['animateArrow', 'showArrowLabel', 'showTargetRing', 'showEvalBar', 'showMateAlerts', 'soundEnabled', 'autoLoss10Pct'].forEach((k) => {
      const el = panel.querySelector('#opt-' + k);
      if (el) {
        el.addEventListener('change', (e) => {
          applyUiOpts({ ...state.uiOpts, [k]: e.target.checked });
          state.lastBoardSignature = '';
          scheduleTick(10);
        });
      }
    });

    const executeRecommendedMoveNow = () => {
      const b = getBoardEl();
      if (!b || !state.started || !state.lastBestMove || state.autoExecuting) return;
      clearAutoTimers();
      const timerLbl = panel.querySelector('#tc-timer-label');
      const timerSec = panel.querySelector('#tc-timer-sec');
      const barEl = panel.querySelector('#tc-progress-bar');
      if (timerLbl) timerLbl.textContent = t('movedTxt');
      if (timerSec) timerSec.textContent = '—';
      if (barEl) barEl.style.width = '0%';
      triggerBoardMove(b, state.lastBestMove, state.lastBestTurn, state.lastBestSig);
    };

    const toggleStarted = () => {
      state.started = !state.started;
      if (state.started) {
        state.gameFinishedAnalyzed = false;
      } else {
        clearAutoTimers();
        clearBoardArrows(getBoardEl());
        state.lastBestMove = null;
        const mateAlert = panel.querySelector('#tc-mate-alert');
        if (mateAlert) mateAlert.style.display = 'none';
        const tactBadge = panel.querySelector('#tc-tactic-badge');
        if (tactBadge) tactBadge.style.display = 'none';
        const pvEl = panel.querySelector('#tc-pv-line');
        if (pvEl) pvEl.style.display = 'none';
        const playBtn = panel.querySelector('#tc-play-arrow-btn');
        if (playBtn) playBtn.disabled = true;
        panel.querySelector('#tc-explain').textContent = t('explainStop');
        panel.querySelector('#tc-cands').innerHTML = '';
      }
      state.lastBoardSignature = '';
      syncStartButton();
      scheduleTick(10);
    };

    const switchMainTab = (tabName) => {
      state.activeTab = tabName;
      panel.querySelectorAll('#tc-main-tabs .tc-tab-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.tab === tabName);
      });
      if (!state.minimized) {
        panel.querySelector('#tc-body-assistant').style.display = tabName === 'assistant' ? 'flex' : 'none';
        panel.querySelector('#tc-body-analyze').style.display = tabName === 'analyze' ? 'flex' : 'none';
      }
    };

    panel.querySelector('#tc-start-btn').addEventListener('click', toggleStarted);
    panel.querySelector('#tc-play-arrow-btn').addEventListener('click', executeRecommendedMoveNow);
    panel.querySelector('#tc-move-now-btn').addEventListener('click', executeRecommendedMoveNow);

    // Keyboard shortcuts: Alt+S, Alt+M, Alt+H, Alt+T, Escape
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.optionsOpen) setOptionsOpen(false);
      else if (e.altKey && e.key.toLowerCase() === 's') { e.preventDefault(); toggleStarted(); }
      else if (e.altKey && e.key.toLowerCase() === 'm') { e.preventDefault(); executeRecommendedMoveNow(); }
      else if (e.altKey && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setOptionsOpen(false);
        state.visible = !state.visible;
        panel.style.display = state.visible ? 'block' : 'none';
        reopenBtn.style.display = state.visible ? 'none' : 'flex';
      } else if (e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        state.showThreats = !state.showThreats;
        panel.querySelector('#tc-threats-btn').classList.toggle('active-toggle', state.showThreats);
        state.lastBoardSignature = '';
        scheduleTick(10);
      }
    });

    panel.querySelector('#tc-min').addEventListener('click', () => {
      setOptionsOpen(false);
      state.minimized = !state.minimized;
      panel.querySelector('#tc-main-tabs').style.display = state.minimized ? 'none' : 'grid';
      panel.querySelector('#tc-body-assistant').style.display =
        state.minimized || state.activeTab !== 'assistant' ? 'none' : 'flex';
      panel.querySelector('#tc-body-analyze').style.display =
        state.minimized || state.activeTab !== 'analyze' ? 'none' : 'flex';
    });

    panel.querySelector('#tc-close').addEventListener('click', () => {
      setOptionsOpen(false);
      state.visible = false;
      panel.style.display = 'none';
      reopenBtn.style.display = 'flex';
    });

    panel.querySelectorAll('#tc-main-tabs .tc-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchMainTab(btn.dataset.tab));
    });

    panel.querySelectorAll('#tc-elo-presets .tc-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.dataset.preset, 10);
        state.baseElo = val;
        state.activeElo = val;
        panel.querySelector('#tc-base-range').value = String(val);
        updateEloLabel();
        state.lastBoardSignature = '';
        scheduleTick(10);
      });
    });

    panel.querySelectorAll('#tc-elo-tabs .tc-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        panel.querySelectorAll('#tc-elo-tabs .tc-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.eloMode = btn.dataset.elo;
        panel.querySelector('#tc-elo-base-box').style.display = state.eloMode === 'base' ? 'block' : 'none';
        panel.querySelector('#tc-elo-varied-box').style.display = state.eloMode === 'varied' ? 'block' : 'none';
        if (state.eloMode === 'base') state.activeElo = state.baseElo;
        else if (state.eloMode === 'varied') state.activeElo = Math.round(state.minElo + Math.random() * (state.maxElo - state.minElo));
        else state.activeElo = 2600;
        updateEloLabel();
        state.lastBoardSignature = '';
        scheduleTick(10);
      });
    });

    panel.querySelector('#tc-base-range').addEventListener('input', (e) => {
      state.baseElo = parseInt(e.target.value, 10);
      if (state.eloMode === 'base') {
        state.activeElo = state.baseElo;
        updateEloLabel();
        state.lastBoardSignature = '';
        scheduleTick(30);
      }
    });

    panel.querySelector('#tc-min-range').addEventListener('input', (e) => {
      state.minElo = Math.min(parseInt(e.target.value, 10), state.maxElo - 50);
      e.target.value = String(state.minElo);
      panel.querySelector('#tc-min-lbl').textContent = String(state.minElo);
      state.activeElo = Math.round(state.minElo + Math.random() * (state.maxElo - state.minElo));
      updateEloLabel();
    });

    panel.querySelector('#tc-max-range').addEventListener('input', (e) => {
      state.maxElo = Math.max(parseInt(e.target.value, 10), state.minElo + 50);
      e.target.value = String(state.maxElo);
      panel.querySelector('#tc-max-lbl').textContent = String(state.maxElo);
      state.activeElo = Math.round(state.minElo + Math.random() * (state.maxElo - state.minElo));
      updateEloLabel();
    });

    panel.querySelector('#tc-reroll-elo').addEventListener('click', () => {
      state.activeElo = Math.round(state.minElo + Math.random() * (state.maxElo - state.minElo));
      updateEloLabel();
      state.lastBoardSignature = '';
      scheduleTick(10);
    });

    panel.querySelectorAll('#tc-mode-tabs .tc-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        panel.querySelectorAll('#tc-mode-tabs .tc-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.mode = btn.dataset.mode;
        panel.querySelector('#tc-auto-options').style.display = state.mode === 'auto' ? 'block' : 'none';
        panel.querySelector('#tc-explain-box').style.display = state.mode === 'auto' ? 'block' : 'none';
        panel.querySelector('#tc-play-arrow-btn').style.display = state.mode === 'auto' ? 'none' : 'block';
        clearAutoTimers();
        state.lastBoardSignature = '';
        scheduleTick(10);
      });
    });

    panel.querySelectorAll('#tc-style-tabs .tc-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        panel.querySelectorAll('#tc-style-tabs .tc-btn').forEach((b) => b.classList.remove('active-blue'));
        btn.classList.add('active-blue');
        state.playStyle = btn.dataset.style;
        state.lastBoardSignature = '';
        scheduleTick(10);
      });
    });

    panel.querySelectorAll('#tc-theme-tabs .tc-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
    });

    panel.querySelector('#tc-auto-pause-btn').addEventListener('click', () => {
      state.autoPaused = !state.autoPaused;
      panel.querySelector('#tc-auto-pause-btn').textContent = state.autoPaused ? t('resumeBtn') : t('pauseBtn');
      if (state.autoPaused) clearAutoTimers();
      else { state.lastBoardSignature = ''; scheduleTick(10); }
    });

    panel.querySelector('#tc-threats-btn').addEventListener('click', () => {
      state.showThreats = !state.showThreats;
      panel.querySelector('#tc-threats-btn').classList.toggle('active-toggle', state.showThreats);
      state.lastBoardSignature = '';
      scheduleTick(10);
    });

    panel.querySelector('#tc-copy-fen').addEventListener('click', () => {
      const b = getBoardEl();
      const g = readBoardFromDom(b);
      if (g) {
        navigator.clipboard.writeText(exportGridFen(g, inferTurn(b, g)));
        const btn = panel.querySelector('#tc-copy-fen');
        btn.textContent = t('fenCopied');
        setTimeout(() => { btn.textContent = t('copyFen'); }, 1500);
      }
    });

    panel.querySelector('#tc-scan-game').addEventListener('click', () => runPostGameAnalysis(panel));

    panel.querySelector('#tc-filter-mistakes').addEventListener('click', () => {
      state.analyzeFilterMistakes = !state.analyzeFilterMistakes;
      panel.querySelector('#tc-filter-mistakes').classList.toggle('active-toggle', state.analyzeFilterMistakes);
      renderAnalyzeList(panel);
    });

    panel.querySelector('#tc-copy-pgn').addEventListener('click', () => {
      const moves = extractMoveListFromDom();
      let pgn = '';
      for (let i = 0; i < moves.length; i += 2) {
        pgn += (Math.floor(i / 2) + 1) + '. ' + moves[i] + (moves[i + 1] ? ' ' + moves[i + 1] + ' ' : ' ');
      }
      navigator.clipboard.writeText(pgn.trim() || t('noMovesBoard'));
      const btn = panel.querySelector('#tc-copy-pgn');
      btn.textContent = t('pgnCopied');
      setTimeout(() => { btn.textContent = t('copyPgn'); }, 1600);
    });

    panel.querySelector('#tc-export-report').addEventListener('click', () => {
      if (!state.lastReportRows.length) runPostGameAnalysis(panel);
      if (!state.lastReportRows.length) return;
      const sum = state.lastReportSummary || {};
      const lines = [
        'Loop Chess · Match Analysis Report',
        'Opening: ' + (sum.openingName || 'Unknown'),
        t('whiteLbl') + ': ' + (sum.wAcc || 0) + '% | ' + t('blackLbl') + ': ' + (sum.bAcc || 0) + '%',
        t('goodCnt') + ': ' + (sum.goodCnt || 0) + ' | ' + t('inaccCnt') + ': ' + (sum.inaccCnt || 0) + ' | ' + t('mistCnt') + ': ' + (sum.mistCnt || 0) + ' | ' + t('blundCnt') + ': ' + (sum.blundCnt || 0),
        '---------------------------------------------'
      ];
      state.lastReportRows.forEach((r) => {
        lines.push(r.num + (r.turn === 'w' ? '. ' : '... ') + r.san + ' [' + r.tag + ']' + (r.bestHint ? ' -> ' + r.bestHint : ''));
      });
      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'loop-chess-analysis.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    panel.__syncStartButton = syncStartButton;
    panel.__switchMainTab = switchMainTab;
  }

  function scheduleTick(delay) {
    if (state.debounceTimerId) clearTimeout(state.debounceTimerId);
    state.debounceTimerId = setTimeout(() => {
      state.debounceTimerId = null;
      tick();
    }, delay ?? 35);
  }

  // Main DOM poll/reaction cycle
  function tick() {
    const panel = document.getElementById('tacticachess-panel');
    const boardEl = getBoardEl();
    if (!panel || !boardEl) return;

    const explainEl = panel.querySelector('#tc-explain');
    const candsEl = panel.querySelector('#tc-cands');
    const evalLbl = panel.querySelector('#tc-eval-lbl');
    const openLbl = panel.querySelector('#tc-opening-lbl');
    const matLbl = panel.querySelector('#tc-mat-lbl');
    const clockLbl = panel.querySelector('#tc-clock-lbl');
    const pvEl = panel.querySelector('#tc-pv-line');
    const tactBadge = panel.querySelector('#tc-tactic-badge');
    const playArrowBtn = panel.querySelector('#tc-play-arrow-btn');
    const winFill = panel.querySelector('#tc-win-fill');
    const mateAlert = panel.querySelector('#tc-mate-alert');

    const domMoves = extractMoveListFromDom();
    if (state.prevDomMovesCount >= 6 && domMoves.length <= 1 && !isChessComGameOver()) {
      state.gameFinishedAnalyzed = false;
      state.gamesCount += 1;
      state.isLossGame = Math.random() < 0.1;
      if (state.eloMode === 'varied') {
        state.activeElo = Math.round(state.minElo + Math.random() * (state.maxElo - state.minElo));
        const eloValEl = panel.querySelector('#tc-elo-val');
        if (eloValEl) eloValEl.textContent = state.activeElo + ' Elo';
      }
    }
    state.prevDomMovesCount = domMoves.length;
    if (openLbl) {
      openLbl.textContent = domMoves.length > 0 ? detectOpeningName(domMoves) : t('evalTitle');
    }

    const clockSec = readBottomClockSeconds();
    const isClockTurbo = clockSec !== null && clockSec > 0 && clockSec <= 20;
    if (clockLbl) {
      clockLbl.textContent = clockSec !== null ? (isClockTurbo ? '⚡ Turbo ' + Math.ceil(clockSec) + 's' : '⏱ ' + Math.floor(clockSec / 60) + ':' + String(Math.floor(clockSec % 60)).padStart(2, '0')) : '';
    }

    if (!state.started) {
      clearBoardArrows(boardEl);
      state.lastBestMove = null;
      if (mateAlert) mateAlert.style.display = 'none';
      if (tactBadge) tactBadge.style.display = 'none';
      if (pvEl) pvEl.style.display = 'none';
      if (playArrowBtn) playArrowBtn.disabled = true;
      return;
    }

    if (isChessComGameOver()) {
      state.started = false;
      state.lastBestMove = null;
      clearAutoTimers();
      clearBoardArrows(boardEl);
      if (mateAlert) mateAlert.style.display = 'none';
      if (tactBadge) tactBadge.style.display = 'none';
      if (pvEl) pvEl.style.display = 'none';
      if (playArrowBtn) playArrowBtn.disabled = true;
      panel.__syncStartButton();
      if (!state.gameFinishedAnalyzed) {
        state.gameFinishedAnalyzed = true;
        playUiTone('end');
        runPostGameAnalysis(panel);
        panel.__switchMainTab('analyze');
      }
      return;
    }

    if (state.autoExecuting) return;

    const grid = readBoardFromDom(boardEl);
    if (!grid) return;

    const playerSide = isFlipped(boardEl) ? 'b' : 'w';
    const turn = inferTurn(boardEl, grid);
    const matInfo = computeMaterialAndPhase(grid, playerSide);
    if (matLbl) matLbl.textContent = matInfo.diffStr + ' · ' + matInfo.phase;

    const sigBase = grid.map((r) => r.map((c) => (c ? c.color + c.type : '.')).join('')).join('/') + ':' + turn;
    const sig = sigBase + ':' + state.mode + ':' + state.playStyle + ':' + state.activeElo + ':' + state.started + ':' + state.showThreats + ':' + state.autoPaused + ':' + state.uiOpts.arrowWidth + ':' + state.uiOpts.showArrowLabel + ':' + state.uiOpts.showTargetRing + ':' + state.uiOpts.animateArrow + ':' + state.lang;

    if (sig === state.lastBoardSignature) return;
    state.lastBoardSignature = sig;
    clearAutoTimers();

    const depth = isClockTurbo ? 2 : (state.eloMode === 'max' ? 4 : state.activeElo >= 1750 ? 4 : state.activeElo >= 1150 ? 3 : 2);
    const budget = isClockTurbo ? 130 : (state.eloMode === 'max' ? 560 : 290);
    const candidates = searchBestMoves(grid, turn, depth, budget);

    if (!candidates.length) {
      state.started = false;
      state.lastBestMove = null;
      clearBoardArrows(boardEl);
      panel.__syncStartButton();
      if (!state.gameFinishedAnalyzed) {
        state.gameFinishedAnalyzed = true;
        playUiTone('end');
        runPostGameAnalysis(panel);
        panel.__switchMainTab('analyze');
      }
      return;
    }

    const bestTop = candidates[0];
    const whiteCp = turn === 'w' ? bestTop.score : -bestTop.score;
    const winProb = computeWinProbSide(whiteCp, playerSide);
    if (evalLbl) {
      const pawnsStr = Math.abs(whiteCp) > 85000 ? (whiteCp > 0 ? '+M' : '-M') : ((whiteCp >= 0 ? '+' : '') + (whiteCp / 100).toFixed(1));
      evalLbl.textContent = pawnsStr + ' · ' + winProb + '%';
    }
    if (winFill) {
      winFill.style.width = winProb + '%';
      winFill.style.background = winProb >= 55 ? '#22c55e' : winProb <= 38 ? '#ef4444' : (state.theme === 'light' ? '#f97316' : '#38bdf8');
    }

    const isMyTurn = turn === playerSide;
    const threatSquares = state.showThreats ? getThreatenedSquares(grid, playerSide) : [];
    const mateDanger = state.uiOpts.showMateAlerts && isMyTurn && hasMateInOneThreat(grid, playerSide);
    if (mateAlert) {
      mateAlert.style.display = mateDanger ? 'block' : 'none';
      if (mateDanger && state.lastAudioAlertSig !== sigBase) {
        state.lastAudioAlertSig = sigBase;
        playUiTone('alert');
      }
    }

    if (!isMyTurn) {
      state.lastBestMove = null;
      if (playArrowBtn) playArrowBtn.disabled = true;
      if (tactBadge) tactBadge.style.display = 'none';
      if (pvEl) pvEl.style.display = 'none';
      clearBoardArrows(boardEl);
      if (threatSquares.length) drawArrows(boardEl, [], threatSquares);
      if (state.mode === 'auto') {
        explainEl.textContent = t('enemyTurnWait');
        candsEl.innerHTML = '';
      }
      return;
    }

    const displayArrows = selectDisplayArrows(candidates);
    const best = displayArrows[0];
    state.lastBestMove = best;
    state.lastBestTurn = turn;
    state.lastBestSig = sigBase;
    if (playArrowBtn) playArrowBtn.disabled = !best || state.mode === 'auto';

    if (pvEl && best) {
      const pvStr = extractPvLine(grid, best, turn, 4);
      pvEl.style.display = 'block';
      pvEl.textContent = (best.isBook ? '📖 Book · ' : 'PV · ') + pvStr;
    }

    if (tactBadge) {
      const tac = detectLiveTactics(grid, playerSide, best);
      if (tac) {
        tactBadge.style.display = 'block';
        tactBadge.className = 'tc-tactic-badge ' + tac.kind;
        tactBadge.textContent = tac.text;
      } else {
        tactBadge.style.display = 'none';
      }
    }

    state.recommendedPromo = best?.promo ? { promo: best.promo, turn } : null;
    drawArrows(boardEl, displayArrows, threatSquares);
    syncPromotionPopupCircle();

    if (state.mode === 'auto') {
      explainEl.textContent = explainCandidate(best);
      const fromSq = toAlgebraic(best.fromR, best.fromC);
      const toSq = toAlgebraic(best.toR, best.toC);
      const pawns = (best.score / 100).toFixed(1);
      candsEl.innerHTML = '<div class="tc-cand-item">' +
        '<div class="tc-row"><span style="color:#22c55e;font-weight:700;" class="tc-mono">' + fromSq + ' → ' + toSq + ' · ' + t('bestTag') + ' (' + t('depthTag') + ' ' + (best.depthReached || depth) + ')</span>' +
        '<span class="tc-mono">' + (Number(pawns) >= 0 ? '+' + pawns : pawns) + '</span></div>' +
        '<div class="tc-muted" style="margin-top:2px;">' + explainCandidate(best) + '</div>' +
      '</div>';

      if (state.autoPaused) {
        const timerLbl = panel.querySelector('#tc-timer-label');
        if (timerLbl) timerLbl.textContent = t('autoPausedTxt');
        return;
      }

      let chosen = candidates[0];
      if (state.uiOpts.autoLoss10Pct && state.isLossGame && state.eloMode !== 'max' && candidates.length >= 3 && Math.random() < 0.38) {
        chosen = candidates[Math.min(candidates.length - 1, 2)];
      } else if (state.eloMode !== 'max' && state.activeElo < 1850 && candidates.length > 1 && Math.random() < (1850 - state.activeElo) / 2800) {
        chosen = candidates[1];
      }

      const gap = candidates.length > 1 ? Math.abs(candidates[0].score - candidates[1].score) : 300;
      const complexity = Math.min(1, Math.max(0.08, (1 - gap / 160) * 0.65 + (candidates.length / 40) * 0.35));
      const delayMs = isClockTurbo
        ? Math.round(420 + Math.random() * 420)
        : Math.round(Math.min(2950, Math.max(1050, 1100 + complexity * 1750)));

      const timerLbl = panel.querySelector('#tc-timer-label');
      const timerSec = panel.querySelector('#tc-timer-sec');
      const barEl = panel.querySelector('#tc-progress-bar');
      const statsLbl = panel.querySelector('#tc-stats-lbl');
      if (statsLbl) statsLbl.textContent = t('gamesLbl') + ' ' + state.gamesCount;

      const startTime = performance.now();
      if (timerLbl) timerLbl.textContent = isClockTurbo ? t('turboTxt') : t('execAutoTxt');

      state.countdownId = setInterval(() => {
        const elapsed = performance.now() - startTime;
        const left = Math.max(0, delayMs - elapsed);
        if (timerSec) timerSec.textContent = (left / 1000).toFixed(1) + 's';
        if (barEl) barEl.style.width = Math.min(100, (elapsed / delayMs) * 100) + '%';
      }, 90);

      state.autoTimerId = setTimeout(() => {
        clearAutoTimers();
        if (timerLbl) timerLbl.textContent = t('movedTxt');
        if (timerSec) timerSec.textContent = '—';
        if (barEl) barEl.style.width = '0%';
        triggerBoardMove(boardEl, chosen, turn, sigBase);
      }, delayMs);
    } else {
      explainEl.textContent = '';
      candsEl.innerHTML = '';
    }
  }

  // Watch Chess.com board mutations instantaneously while ignoring our SVG overlay
  function installBoardObserver() {
    let observedBoard = null;
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.target && (m.target.id === 'tacticachess-svg-overlay' || m.target.closest?.('#tacticachess-svg-overlay'))) {
          continue;
        }
        scheduleTick(35);
        return;
      }
    });

    const attach = () => {
      const b = getBoardEl();
      if (b && b !== observedBoard) {
        mo.disconnect();
        observedBoard = b;
        mo.observe(b, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        scheduleTick(20);
      }
    };

    attach();
    setInterval(() => { attach(); tick(); }, 900);
  }

  // Listen to messages from popup (toggle panel, theme sync, language sync)
  chrome.runtime.onMessage.addListener((msg) => {
    const p = document.getElementById('tacticachess-panel');
    if (msg && msg.type === 'TOGGLE_PANEL') {
      const btn = document.getElementById('tacticachess-reopen-btn');
      if (p) {
        state.visible = !state.visible;
        p.style.display = state.visible ? 'block' : 'none';
        if (btn) btn.style.display = state.visible ? 'none' : 'flex';
      }
    } else if (msg && msg.type === 'SET_THEME' && p && p.__applyTheme) {
      p.__applyTheme(msg.theme);
    } else if (msg && msg.type === 'SET_LANG' && p && p.__applyLanguage) {
      p.__applyLanguage(msg.lang);
    }
  });

  createPanel();
  installBoardObserver();
  setInterval(syncPromotionPopupCircle, 90);
})();