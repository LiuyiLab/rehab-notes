Unicode true
RequestExecutionLevel user
Name "康复病程助手（档案通用版）"
OutFile "RehabNotes-Archive-Universal-v5.5.7-Setup.exe"
InstallDir "$LOCALAPPDATA\Programs\RehabNotes"
SetCompressor /SOLID lzma
Icon "app.ico"
UninstallIcon "app.ico"
VIProductVersion "5.5.7.0"
VIAddVersionKey "ProductName" "康复病程助手（档案通用版）"
VIAddVersionKey "FileDescription" "康复病程助手（档案通用版）· 离线安装程序"
VIAddVersionKey "FileVersion" "5.5.7"
VIAddVersionKey "LegalCopyright" "© LiuyiLab"
!include "MUI2.nsh"
!insertmacro MUI_PAGE_LICENSE "license-utf8.txt"
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\RehabNotes.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "SimpChinese"
!define KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\RehabNotes"
Section
  SetShellVarContext current
  SetOutPath "$INSTDIR"
  File "RehabNotes.exe"
  File /oname=index.html "..\app\康复病程助手.html"
  File /oname=LICENSE.txt "..\LICENSE"
  File "..\LICENSE-BGE.txt"
  SetOutPath "$INSTDIR\assets"
  File "..\app\assets\bge-*.js"
  SetOutPath "$INSTDIR"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$DESKTOP\康复病程助手（档案通用版）.lnk" "$INSTDIR\RehabNotes.exe"
  CreateShortcut "$SMPROGRAMS\康复病程助手（档案通用版）.lnk" "$INSTDIR\RehabNotes.exe"
  WriteRegStr HKCU "${KEY}" "DisplayName" "康复病程助手（档案通用版）"
  WriteRegStr HKCU "${KEY}" "DisplayVersion" "5.5.7"
  WriteRegStr HKCU "${KEY}" "Publisher" "LiuyiLab"
  WriteRegStr HKCU "${KEY}" "DisplayIcon" "$INSTDIR\RehabNotes.exe"
  WriteRegStr HKCU "${KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
SectionEnd
Section "Uninstall"
  SetShellVarContext current
  Delete "$DESKTOP\康复病程助手（档案通用版）.lnk"
  Delete "$SMPROGRAMS\康复病程助手（档案通用版）.lnk"
  Delete "$DESKTOP\康复病程助手.lnk"
  Delete "$SMPROGRAMS\康复病程助手.lnk"
  Delete "$INSTDIR\RehabNotes.exe"
  Delete "$INSTDIR\index.html"
  Delete "$INSTDIR\LICENSE.txt"
  Delete "$INSTDIR\LICENSE-BGE.txt"
  Delete "$INSTDIR\assets\bge-*.js"
  RMDir "$INSTDIR\assets"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${KEY}"
  MessageBox MB_OK "已卸载程序。浏览器资料仍在本机 %LOCALAPPDATA%\RehabNotesData，请按单位规定保管或清理。"
SectionEnd
