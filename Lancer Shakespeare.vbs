Option Explicit
Dim shell, fs, root, edge, page
Set shell = CreateObject("WScript.Shell")
Set fs = CreateObject("Scripting.FileSystemObject")
root = fs.GetParentFolderName(WScript.ScriptFullName)
edge = shell.ExpandEnvironmentStrings("%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe")
page = "file:///" & Replace(Replace(Replace(Replace(root, "%", "%25"), "#", "%23"), " ", "%20"), "\", "/") & "/index.html"
If fs.FileExists(edge) Then
  shell.Run Chr(34) & edge & Chr(34) & " --app=" & Chr(34) & page & Chr(34), 1, False
Else
  shell.Run Chr(34) & root & "\index.html" & Chr(34), 1, False
End If
