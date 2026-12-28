Unicode true
RequestExecutionLevel user
SilentInstall silent
AutoCloseWindow true
Name "康复病程助手（档案通用版）"
Icon "app.ico"
OutFile "RehabNotes.exe"
VIProductVersion "5.5.7.0"
VIAddVersionKey "ProductName" "康复病程助手（档案通用版）"
VIAddVersionKey "FileDescription" "康复病程助手（档案通用版）· 本机启动器"
VIAddVersionKey "FileVersion" "5.5.7"
VIAddVersionKey "LegalCopyright" "© LiuyiLab"
Section
  InitPluginsDir
  IfFileExists "$EXEDIR\index.html" +3
    MessageBox MB_ICONSTOP "程序文件不完整，请重新安装。"
    Quit
  StrCpy $0 "$PROGRAMFILES32\Microsoft\Edge\Application\msedge.exe"
  IfFileExists "$0" launch
  StrCpy $0 "$PROGRAMFILES64\Microsoft\Edge\Application\msedge.exe"
  IfFileExists "$0" launch
  StrCpy $0 "$LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe"
  IfFileExists "$0" launch
  StrCpy $0 "$PROGRAMFILES64\Google\Chrome\Application\chrome.exe"
  IfFileExists "$0" launch
  StrCpy $0 "$PROGRAMFILES32\Google\Chrome\Application\chrome.exe"
  IfFileExists "$0" launch
  StrCpy $0 "$LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
  IfFileExists "$0" launch
  MessageBox MB_ICONSTOP "未找到 Microsoft Edge 或 Google Chrome。请先安装浏览器，或用它打开安装目录中的 index.html。"
  Quit
launch:
  StrCpy $1 "$EXEDIR\index.html"
  System::Call 'shlwapi::UrlCreateFromPathW(w r1, w .r2, *i ${NSIS_MAX_STRLEN}, i 0) i .r3'
  IntCmp $3 0 open fallback open
open:
  ClearErrors
  Exec '"$0" --user-data-dir="$LOCALAPPDATA\RehabNotesData" --no-first-run --app="$2"'
  IfErrors fallback
  SetErrorLevel 0
  Goto done
fallback:
  MessageBox MB_ICONSTOP "启动失败，请检查安装目录和浏览器。"
  SetErrorLevel 1
done:
SectionEnd
