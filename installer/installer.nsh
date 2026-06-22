; PhreeDee installer customization
; Shows a model-selection tip on the finish page.

!macro customInstall
  WriteUninstaller "$INSTDIR\uninstall.exe"
!macroend

!macro preInit
  ; Create the resources directory on first launch
  SetOutPath "$INSTDIR\resources"
!macroend
