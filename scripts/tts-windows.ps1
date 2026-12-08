# Step 2: synthesize every word (English, Zira) and meaning (Korean, Heami) to WAV with Windows SAPI.
# usage: powershell -File scripts/tts-windows.ps1 -List <list.json> -OutDir <wavdir>
param([Parameter(Mandatory)] [string]$List, [Parameter(Mandatory)] [string]$OutDir)

Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$fmt = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(22050, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
$items = Get-Content -Raw -Encoding UTF8 $List | ConvertFrom-Json
New-Item -ItemType Directory -Force (Join-Path $OutDir 'en'), (Join-Path $OutDir 'ko') | Out-Null

function Save-Clip([string]$voice, [int]$rate, [string]$text, [string]$path) {
  $synth.SelectVoice($voice)
  $synth.Rate = $rate
  $synth.SetOutputToWaveFile($path, $fmt)
  $synth.Speak($text)
  $synth.SetOutputToNull()
}

$i = 0
foreach ($it in $items) {
  Save-Clip 'Microsoft Zira Desktop' -1 $it.en (Join-Path $OutDir "en\$($it.word).wav")
  Save-Clip 'Microsoft Heami Desktop' 0 $it.ko (Join-Path $OutDir "ko\$($it.word).wav")
  $i++
  if ($i % 100 -eq 0) { Write-Output "$i / $($items.Count)" }
}
$synth.Dispose()
Write-Output "done: $i words"
