// ============================================================
// IKER CM&P Total360 - Paquete de Actualizacion de Firmas
// Version de Base: 2026.12.01 (Compatible v1.09)
// Disenado por: Ing. Paul Nelson Curasi Condori
// ============================================================

rule Total360_EICAR_Test_Signature {
    strings:
        $eicar = "X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*"
    condition:
        any of them
}

rule Total360_Test_Marker {
    strings:
        $marker = "IKER_TOTAL360_TEST_MALWARE_SIGNATURE"
    condition:
        any of them
}

rule Total360_Suspicious_NOP_Sled_And_Shellcode {
    strings:
        $nop_sled = { 90 90 90 90 90 90 90 90 }
    condition:
        any of them
}

rule Total360_USB_Shortcut_Worm_2026 {
    strings:
        $cmd_lnk = "cmd.exe /c start"
        $vbs_drop = "WScript.Shell"
    condition:
        all of them
}

rule Total360_Suspicious_PowerShell_Encoded_2026 {
    strings:
        $ps1 = "powershell -nop -w hidden -enc"
        $ps2 = "powershell.exe -ExecutionPolicy Bypass -WindowStyle Hidden"
    condition:
        any of them
}

rule Total360_Ransomware_Note_2026 {
    strings:
        $r1 = "YOUR FILES HAVE BEEN ENCRYPTED"
        $r2 = "BITCOIN"
    condition:
        all of them
}

rule Total360_Process_Injection_API_Pattern_2026 {
    strings:
        $api1 = "VirtualAllocEx"
        $api2 = "WriteProcessMemory"
        $api3 = "CreateRemoteThread"
    condition:
        all of them
}
